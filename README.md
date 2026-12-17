# Kinetic SaaS Motion & Editing Skill

Forensic motion-design, VFX, and montage playbook for Antigravity / AI coding agents — reverse-engineered frame-by-frame from a 17s (510f @ 30fps) kinetic AI product promo reel.

## What's Inside

- **8-Beat Kinetic Arc (`0.00s–17.00s`)**: Exact 30fps timestamps, durations, curves, and SFX sync points.
- **Signature Camera & Transitions**:
  - Persistent **Focal Anchor Orb** bridging cuts (`bullet -> comet -> period -> clicker`)
  - Velocity-matched **Directional Whip** & **1-Frame Rack-Focus Defocus**
  - **Glow-First Materialization ("Energy-to-Vector")** for glassmorphic UI cards
  - **Tonal Polarity Cadence** (`Obsidian #060606 -> Cream #eee5d8 -> Obsidian -> White #ffffff -> Black`)
  - Continuous `1.5–3%` micro-dolly drift (zero dead frames)
- **Optical & Analog VFX**: Lateral RGB chromatic dispersion, `2px` vertical CRT subpixel grille, rotating 3D extruded bevel light rig, triple-ring organic shockwave, peripheral vignette discipline.
- **UI & Typography Choreography**: Word unblur stagger + SVG underline stroke, glassmorphic dropdown pill glide, 3D file drag-and-absorb squircle, burst typing, and left-to-right code blur-streaming.
- **Drop-In Assets & Analyzer**: Ready-to-use CSS keyframes (`resources/motion-tokens.css`), TypeScript/Remotion presets (`resources/easing-presets.ts`, `examples/remotion-reel-blueprint.tsx`), and an FFmpeg/PIL forensic analyzer (`scripts/analyze_edit.py`).

## Installation

### Via Skills CLI
```bash
npx skills add P0leno/kinetic-saas-motion
```

### Manual (Antigravity Global Skill)
```bash
git clone https://github.com/P0leno/kinetic-saas-motion.git ~/.gemini/config/skills/kinetic-saas-motion
```

## Directory Layout

```text
kinetic-saas-motion/
├── SKILL.md
├── references/
│   ├── timeline-deconstruction.md
│   ├── camera-and-transitions.md
│   ├── optical-and-vfx.md
│   ├── typography-and-ui-motion.md
│   ├── sound-design-and-pacing.md
│   └── tokens-and-curves.md
├── resources/
│   ├── motion-tokens.css
│   └── easing-presets.ts
├── examples/
│   └── remotion-reel-blueprint.tsx
└── scripts/
    └── analyze_edit.py
```

## License

MIT
