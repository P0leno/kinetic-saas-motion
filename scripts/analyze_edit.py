#!/usr/bin/env python3
"""
Forensic Reference Reel Analyzer for Kinetic SaaS Motion.
Extracts 15fps labeled contact sheets, scene-cut timestamps, dominant palette samples,
and 100ms audio RMS/peak transient bins from any reference MP4/MOV.

Usage:
    python3 analyze_edit.py input.mp4 --out ./analysis
"""

import argparse
import glob
import math
import os
import statistics
import struct
import subprocess
import wave
from PIL import Image, ImageDraw


def run(cmd: list[str]) -> str:
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    return res.stdout + "\n" + res.stderr


def extract_frames(video: str, frames_dir: str, fps: int = 15) -> list[str]:
    os.makedirs(frames_dir, exist_ok=True)
    for old in glob.glob(os.path.join(frames_dir, "f_*.png")):
        os.remove(old)
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", f"fps={fps}", os.path.join(frames_dir, "f_%04d.png")],
        check=True,
    )
    return sorted(glob.glob(os.path.join(frames_dir, "f_*.png")))


def build_contact_sheets(frames: list[str], sheets_dir: str, fps: int = 15) -> list[str]:
    os.makedirs(sheets_dir, exist_ok=True)
    cols, rows = 5, 6
    per_sheet = cols * rows
    tw, th = 384, 216
    outputs = []

    for s_idx in range(math.ceil(len(frames) / per_sheet)):
        chunk = frames[s_idx * per_sheet : (s_idx + 1) * per_sheet]
        canvas = Image.new("RGB", (cols * tw, rows * th), (15, 15, 15))
        draw = ImageDraw.Draw(canvas)
        for i, fp in enumerate(chunk):
            g_idx = s_idx * per_sheet + i
            t_sec = g_idx / float(fps)
            im = Image.open(fp).resize((tw, th), Image.Resampling.LANCZOS)
            r, c = divmod(i, cols)
            x, y = c * tw, r * th
            canvas.paste(im, (x, y))
            label = f"{t_sec:.2f}s (s{g_idx})"
            draw.rectangle([x + 4, y + 4, x + 120, y + 22], fill=(0, 0, 0))
            draw.text((x + 8, y + 7), label, fill=(255, 220, 120))
        out = os.path.join(sheets_dir, f"sheet_{s_idx + 1:02d}.png")
        canvas.save(out)
        outputs.append(out)
    return outputs


def detect_cuts(video: str, threshold: float = 0.15) -> list[str]:
    out = run(["ffmpeg", "-v", "info", "-i", video, "-vf", f"select='gt(scene,{threshold})',showinfo", "-f", "null", "-"])
    cuts = []
    for line in out.splitlines():
        if "pts_time:" in line:
            for part in line.split():
                if part.startswith("pts_time:"):
                    cuts.append(part.split(":", 1)[1])
    return cuts


def sample_palette(frames: list[str], step: int = 15) -> list[str]:
    lines = []
    for idx in range(0, len(frames), step):
        im = Image.open(frames[idx]).convert("RGB")
        w, h = im.size
        bg = im.getpixel((w - 15, 15))
        accs = []
        for y in range(25, h - 10, 6):
            for x in range(10, w - 10, 6):
                r, g, b = im.getpixel((x, y))
                sat = max(r, g, b) - min(r, g, b)
                lum = 0.299 * r + 0.587 * g + 0.114 * b
                if sat > 55 and lum > 80:
                    accs.append((r, g, b, lum))
        acc_hex = "none"
        if accs:
            accs.sort(key=lambda t: t[3], reverse=True)
            top = accs[: max(1, len(accs) // 4)]
            med = tuple(int(statistics.median([t[i] for t in top])) for i in range(3))
            acc_hex = "#{:02x}{:02x}{:02x}".format(*med)
        lines.append(f"{idx / 15.0:5.2f}s | bg=#{bg[0]:02x}{bg[1]:02x}{bg[2]:02x} | accent={acc_hex}")
    return lines


def analyze_audio(video: str, wav_path: str) -> list[str]:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-ac", "1", "-ar", "44100", wav_path], check=True)
    with wave.open(wav_path, "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        samples = struct.unpack(f"<{n}h", w.readframes(n))
    win = sr // 10
    rows = []
    for b in range(0, len(samples), win):
        seg = samples[b : b + win]
        if not seg:
            continue
        rms = math.sqrt(sum(x * x for x in seg) / len(seg))
        peak = max(abs(x) for x in seg)
        rows.append(f"{b / sr:5.1f}s | rms={rms:6.0f} peak={peak:5d} | {'#' * int(rms / 500)}")
    return rows


def main() -> None:
    parser = argparse.ArgumentParser(description="Forensic video motion & SFX analyzer")
    parser.add_argument("video", help="Path to MP4/MOV reference video")
    parser.add_argument("--out", default="./edit_analysis", help="Output directory")
    parser.add_argument("--fps", type=int, default=15, help="Sample FPS for contact sheets")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    frames = extract_frames(args.video, os.path.join(args.out, "frames"), fps=args.fps)
    sheets = build_contact_sheets(frames, os.path.join(args.out, "sheets"), fps=args.fps)
    cuts = detect_cuts(args.video)
    palette = sample_palette(frames, step=args.fps)
    audio = analyze_audio(args.video, os.path.join(args.out, "audio.wav"))

    report_path = os.path.join(args.out, "report.txt")
    with open(report_path, "w") as f:
        f.write(f"Frames extracted: {len(frames)}\n")
        f.write(f"Contact sheets: {len(sheets)}\n")
        f.write("Scene cuts (s): " + ", ".join(cuts) + "\n\n")
        f.write("=== Palette Samples ===\n" + "\n".join(palette) + "\n\n")
        f.write("=== Audio RMS (100ms) ===\n" + "\n".join(audio) + "\n")
    print(f"Done. Report: {report_path} | Sheets: {len(sheets)} | Cuts: {len(cuts)}")


if __name__ == "__main__":
    main()
