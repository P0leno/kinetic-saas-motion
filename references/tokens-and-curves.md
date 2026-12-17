# Design Tokens, Curves & Duration Budgets

Exact extracted values from the reference clip (`1024×576`, 30fps).

---

## 1. Color System

| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-void` | `#060606` | Primary dark obsidian stage edges & vignette outer ring |
| `--bg-stage-center` | `#101012` | Subtle center radial lift on dark scenes |
| `--bg-cream-center` | `#eee5d8` | Tonal inversion #1 (3D hero mark backdrop) |
| `--bg-cream-edge` | `#8d8b83` | Cream vignette mid-falloff (corners darken to `#4a4740`) |
| `--bg-white-center` | `#ffffff` | Tonal inversion #2 (outro icon badge canvas) |
| `--bg-white-edge` | `#a4a4a4` | White vignette peripheral falloff |
| `--accent-orb-core` | `#fa8240` | Focal Anchor orb core & horizon wave core |
| `--accent-glow-amber` | `#fd8a4a` | Bloom shells, underline stroke, horizon glow |
| `--accent-terracotta` | `#d97757` | Claude brand starburst & icon fill |
| `--accent-peach-hi` | `#ff9c75` | Send button face, 3D specular highlights |
| `--accent-text-warm` | `#ea8c68` | Inline kinetic emphasis (`"hours"`) |
| `--accent-flare-gold` | `#fab364` | Drag projectile & typing flare particles |
| `--accent-ring-stroke` | `#ffcdb8` | Triple-ring shockwave strokes |
| `--ui-glass-bg` | `rgba(14, 14, 16, 0.88)` | Composer & dropdown backdrop |
| `--ui-glass-border` | `rgba(255, 255, 255, 0.22)` | Razor-sharp `1px` UI border |
| `--ui-hover-pill` | `rgba(255, 255, 255, 0.07)` | Dropdown active row highlight |
| `--ui-check-blue` | `#0776ef` | Active model selection checkmark |
| `--text-primary` | `#f7f7f6` | Main dark-mode headlines & code |
| `--text-muted` | `#8e8e93` | Placeholder & dropdown subtitles |
| `--text-on-cream` | `#1a1917` | `"Meet Claude."` micro-caption |

---

## 2. Typography Pairing

| Role | Style | Size (at 1080p ref) | Tracking / Styling |
|---|---|---|---|
| **Kinetic Headline** | Clean Geometric Sans (e.g. `Inter`, `Geist`, `SF Pro Display`) | `54–64px` (`180px+` at macro `3.4×`) | `-0.025em`, italic on punchline (`"Now takes one look."`) |
| **UI Greeting** | High-contrast Editorial Serif (e.g. `Newsreader`, `Source Serif 4`, `Georgia`) | `46–52px` | `-0.02em`, weight `400` |
| **UI Controls / Dropdown** | System / Inter Sans | `13–15px` title, `11px` subtitle | `0em` |
| **Code Stream** | Crisp Monospace (`JetBrains Mono`, `Geist Mono`, `SF Mono`) | `14–16px` | `line-height: 1.48` |
| **Micro Caption / Sign-off** | Geometric Sans | `14–16px` | `+0.02em` |

---

## 3. Easing Curves & Springs

| Preset Name | Curve / Spring Config | Use Case |
|---|---|---|
| `CURVE_WHIP_OUT` | `cubic-bezier(0.16, 1, 0.3, 1)` | Whip-zoom landings, orb arrival, dropdown open |
| `CURVE_WHIP_IN` | `cubic-bezier(0.7, 0, 0.84, 0)` | Outgoing whip-zoom / pan-off acceleration |
| `CURVE_SMOOTH_SETTLE` | `cubic-bezier(0.22, 1, 0.36, 1)` | Word unblur, greeting lockup, SVG underline |
| `CURVE_LINEAR_DRIFT` | `linear` | Continuous `1.5–3%` micro camera dolly during holds |
| `SPRING_HERO_3D` | `stiffness: 180, damping: 18, mass: 1` | 3D starburst tumble entry (`3.93s`) |
| `SPRING_SHOCKWAVE` | `stiffness: 260, damping: 20, mass: 0.8` | Send button arrow pop & absorb pulse |

---

## 4. Duration Budgets (at 30fps)

- **1-Frame Rack Defocus**: `33–66ms` (`1–2f`)
- **Word Unblur Entry**: `133ms` (`4f`)
- **SVG Underline Draw**: `180–200ms` (`5–6f`)
- **Glow-to-Vector Materialize**: `200ms` (`6f` total: `80ms` bloom + `120ms` condense)
- **Whip-Zoom / Blur-Wipe**: `166–233ms` (`5–7f`)
- **Triple-Ring Shockwave**: `240–266ms` (`7–8f`, `33ms` stagger/ring)
- **Readable UI Hold (with Drift)**: `500–900ms` (`15–27f`)
- **Hard Snap Tail Fade**: `266ms` (`8f`)
