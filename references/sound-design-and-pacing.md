# Sound Design & Pacing Map

Audio drives perceived speed. In the reference clip, visual cuts feel effortless because every major transition and UI interaction is **frame-locked within `±1 frame (33ms)`** to a dedicated SFX transient over a driving rhythmic bed.

---

## 1. Layer Architecture (4 Audio Stems)

| Stem | Role | Target Level (Relative) | Notes |
|---|---|---|---|
| **1. Music Bed** | Upbeat electronic / house groove (`~124 BPM`, `~484ms/beat`) | `-18 LUFS` (ducked under VO) | Keeps forward momentum during hold beats (`4.5–6.0s`, `13.3–14.6s`) |
| **2. Voiceover (VO)** | Crisp dry close-mic narration | `-14 LUFS` (lead) | Short rhythmic phrases (`"What took developers hours..."`, `"Now takes one look."`, `"Meet Claude."`, `"Simply drag the code to the AI..."`, `"and watch the magic."`, `"Simple. Claude."`) |
| **3. Transition SFX** | Filtered whooshes, risers, sub-drops, optical shimmers | `-12 to -9 dBFS` peaks | Pre-lead cuts by `-120ms to -180ms` (`4–5 frames`) |
| **4. Tactile UI SFX** | Mechanical clicks, popups, keystroke ticks, shockwave thump | `-10 to -6 dBFS` peaks | Zero latency; land on exact frame of visual state change |

---

## 2. Verified Transient Sync Map (from `audio.wav` RMS Analysis)

| Timestamp | Measured Peak / RMS | Visual Anchor | Required SFX Type |
|---|---|---|---|
| `0.20s` | `rms 3974` | Focal Orb streaks onto dark stage | Soft airy swipe-in (`180ms`) |
| `1.20s` | `peak 23375` | `"hours"` snaps in + underline begins | Tight resonant pop + sub tick |
| `1.50s–1.60s` | `rms 7078` | Underline finishes stroke | Short upward tonal swell |
| `2.00s–2.30s` | `rms 7249` / `peak 25057` | Blur-wipe into `"Now takes one look."` | Directional whip whoosh (`250ms`) |
| `2.83s–3.10s` | `rms 9907` / `peak 27374` | `3.4×` macro punch-in + CRT dot | Low sub-bass punch (`60Hz` drop) |
| `3.93s–4.05s` | `rms 10202` / `peak 29462` | **Tonal Inversion** to Cream 3D Claude | Loudest impact: sub-boom + bright glass shimmer |
| `6.17s–6.70s` | `rms 3126` | Radial bloom -> `"Welcome, Robi"` | Reverse-suction whoosh -> warm UI chime |
| `7.70s` | `rms 6424` | Diagonal whip-zoom to model dropdown | Tight fast zoom whoosh (`180ms`) |
| `8.25s–8.55s` | `peak 29407` | Pill glow + Dropdown unfold | Crisp double mechanical switch click + soft pop |
| `8.90s` | `peak 24593` | `Opus 5` selection click | Single crisp tactile click |
| `9.50s–9.75s` | `rms 7218` | Zoom-out + `Code.txt` projectile launch | Wide stereo swoosh |
| `10.45s–10.60s` | `rms 6832` | Squircle absorbs file chip | Liquid/magnetic UI snap (`pop`) |
| `10.80s–11.45s` | `peak 28754` | `"Fix me this code please"` burst typing | Rapid pitch-varied mechanical key ticks (`40–50ms` spacing) |
| `12.65s–12.90s` | `rms 8290` / `peak 28742` | Orb strikes Send button -> **3-ring shockwave** | Deep thump + crisp click + airy energy ring tail |
| `14.90s–15.10s` | `rms 4920` | White flash outro card | Clean bright tonal chime / flash wash |
| `15.76s` | `peak 18830` | Hard snap cut to black `"Robi"` | Dry vinyl/switch stop click -> clean tail silence |

---

## 3. Rules for Editing to Sound

1. **Anticipate Motion by 3–5 Frames (`100–160ms`)**: Start whoosh risers *before* the visual cut frame so the peak of the whoosh lands *on* the cut frame (`f0` of incoming shot).
2. **Silence Sells Impact**: Drop music/SFX RMS briefly (`-6dB` pocket at `1.8–1.9s`, `8.1s`, `9.2s`, `11.9s`, `15.6s`) right before a loud hit (`2.0s`, `8.2s`, `9.5s`, `12.6s`, `15.7s`).
3. **Final Mastering**: Target `-14 LUFS` integrated (or `-16 LUFS` for social feeds) with `-1.0 dBTP` true-peak limiter so clicks and sub-drops punch cleanly on phone speakers.
