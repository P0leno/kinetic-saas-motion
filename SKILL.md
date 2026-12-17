---
name: kinetic-saas-motion
description: >-
  High-craft SaaS and AI product promo editing and motion-graphics playbook
  reverse-engineered from a 17s 30fps kinetic reel. Covers persistent focal-orb
  anchoring, velocity-matched blur transitions, glow-to-vector UI materialization,
  macro CRT/chromatic dispersion, tonal contrast inversions (obsidian/cream/white),
  glassmorphic UI choreography, code blur-streaming, and frame-locked SFX sync.
  Use when designing, scripting, or implementing kinetic product launch videos,
  Remotion/Motion/After Effects SaaS promos, UI walkthrough edits, or analyzing
  motion reels.
---

# Kinetic SaaS Motion & Editing System

Production montage and motion-design playbook built from a frame-accurate forensic deconstruction of a 17s (510 frames @ 30fps) kinetic AI product promo. Engineered for **Remotion**, **Motion (Framer Motion)**, **GSAP**, **After Effects**, and **NLE/DaVinci** workflows.

## Modes & Commands

| Command | Scope | Primary Reference |
|---|---|---|
| `blueprint` *(Default)* | Full 8-beat 15–20s SaaS/AI reel structure | [references/timeline-deconstruction.md](./references/timeline-deconstruction.md) |
| `camera` | Whip-pans, macro punch-ins, blur-wipes, continuous micro-drift | [references/camera-and-transitions.md](./references/camera-and-transitions.md) |
| `vfx` | Chromatic RGB split, CRT subpixel grille, glow-first materialize, 3-ring shockwave, 3D bevel | [references/optical-and-vfx.md](./references/optical-and-vfx.md) |
| `ui-choreo` | Word stagger, SVG underline, dropdown pill glide, drag-and-absorb chip, code blur-stream | [references/typography-and-ui-motion.md](./references/typography-and-ui-motion.md) |
| `sfx` | Frame-locked transient sync (`±1f`), whoosh anticipation, mechanical clicks, LUFS mastering | [references/sound-design-and-pacing.md](./references/sound-design-and-pacing.md) |
| `tokens` | Exact hex palette, cubic-bezier/spring presets, CSS/TS drop-ins | [references/tokens-and-curves.md](./references/tokens-and-curves.md) |
| `analyze <video>` | Extract 15fps contact sheets, scene cuts, hex palette & audio RMS transients | [scripts/analyze_edit.py](./scripts/analyze_edit.py) |

## The 8-Beat Kinetic Arc (17s / 510f @ 30fps)

| Beat | Timecode | Duration | Technique Stack |
|---|---|---|---|
| **1. Problem Hook** | `0.00s–1.93s` | `58f` | Obsidian void `#060606`, rising amber horizon `#fd8a4a`, Focal Orb lead-in, word stagger + SVG underline draw on accent word |
| **2. Pivot Punchline** | `1.93s–2.83s` | `27f` | Directional blur-wipe cut, Focal Orb arcs underneath text to land as sentence period |
| **3. Macro Optical Punch** | `2.83s–3.93s` | `33f` | Hard `3.4×` scale cut onto phrase tail, lateral RGB chromatic split, `2px` vertical CRT grille on orb |
| **4. Tonal Inversion Hero** | `3.93s–6.17s` | `67f` | Exposure bloom flash `#060606 -> #eee5d8` cream vignette, 3D extruded bevel logo rotation + bottom micro-caption |
| **5. Logo-to-UI Morph** | `6.17s–7.67s` | `45f` | Radial blur-out, logo settles inline next to greeting, amber neon rect condenses into `1px` glass composer |
| **6. Whip-Zoom Interaction** | `7.67s–9.47s` | `54f` | Diagonal whip-zoom to model picker, amber pill glow, frosted dropdown bloom, hover highlight glide + click flash |
| **7. Drag & Type Choreo** | `9.47s–12.13s` | `80f` | Zoom-blur back out, 3D tilted file card (`rotateZ/Y`) + flare trail arcs into `+` zone -> squircle absorb -> burst typing |
| **8. Shockwave -> Output -> Sign-off** | `12.13s–17.00s` | `146f` | Isolated Send button + 3-ring organic shockwave -> morph to code card (left-to-right blur stream) -> white badge flash -> black wordmark snap |

## Non-Negotiable Editing & Motion Laws

1. **Zero Dead Frames**: Even "hold" beats (`7.13–7.60s`, `8.60–9.40s`, `13.30–14.67s`) carry `1.5–3%` slow dolly-in or `0.5–1.5°` subtle drift. Static frames kill retention.
2. **One Persistent Focal Anchor**: Route a single glowing orb/cursor across hard cuts (`bullet -> comet -> period -> clicker -> morph seed`) so the viewer's eye locks on one continuous trajectory.
3. **Blur-Matched Cuts, Never Raw Crossfades**: Peak directional blur (`blurX(18–28px)` + `scaleX(1.25–1.4)`) or optical radial defocus directly across cut boundaries (`120–260ms`).
4. **Energy-to-Vector Materialization**: Spawn UI containers as overexposed amber/peach glow rectangles (`100–160ms`), then condense into crisp `1px rgba(255,255,255,0.22)` dark glass outlines.
5. **Contrast Cadence (`Dark -> Cream -> Dark -> White -> Black`)**: Hold 75% runtime in obsidian `#060606` to make the two high-key inversions (`#eee5d8` at `3.93s` and `#ffffff` at `14.80s`) hit like camera flashes.
6. **Optical Imperfection Over Sterile Vector**: Add peripheral vignettes, `1.5–4px` RGB dispersion on macro/high-contrast edges, and `2px` vertical subpixel grilles on zoomed luminescence.
7. **Frame-Locked Audio (`±1f` / `33ms`)**: Pre-lead whip transitions with `-150ms` rising whooshes; land UI clicks, shockwaves, and tonal flips on exact transient peaks.

## Code & Asset Directory

- **Forensic Reference Docs**:
  - [references/timeline-deconstruction.md](./references/timeline-deconstruction.md)
  - [references/camera-and-transitions.md](./references/camera-and-transitions.md)
  - [references/optical-and-vfx.md](./references/optical-and-vfx.md)
  - [references/typography-and-ui-motion.md](./references/typography-and-ui-motion.md)
  - [references/sound-design-and-pacing.md](./references/sound-design-and-pacing.md)
  - [references/tokens-and-curves.md](./references/tokens-and-curves.md)
- **Drop-In Presets & Blueprint**:
  - [resources/motion-tokens.css](./resources/motion-tokens.css) — CSS tokens, glow-condense, blur-reveal, RGB split, CRT grille, shockwave keyframes
  - [resources/easing-presets.ts](./resources/easing-presets.ts) — TypeScript/Remotion/Motion bezier & spring constants + beat timings
  - [examples/remotion-reel-blueprint.tsx](./examples/remotion-reel-blueprint.tsx) — Complete multi-beat React/Remotion blueprint
- **Forensic Analyzer Tool**:
  - [scripts/analyze_edit.py](./scripts/analyze_edit.py) — Run `python3 scripts/analyze_edit.py <input.mp4> --out <dir>` to generate 15fps labeled contact sheets, scene-cut timestamps, palette samples, and audio RMS profile.
