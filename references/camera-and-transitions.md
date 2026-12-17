# Camera & Transition Mechanics

How to eliminate static "slide-deck" pacing and stitch UI/text scenes into one continuous kinetic flow.

---

## 1. The Persistent Focal Anchor (Guide Orb)

Never make the viewer search each new cut for the focal point. Anchor attention with a single continuous entity (`#fa8240` core, `0 0 24px #fd8a4a` bloom) that bridges cuts:

- **Beat 1 (`0.27–1.87s`)**: Acts as a floating bullet point beside headline text.
- **Cut 1->2 (`1.87–2.33s`)**: Drops below the baseline, elongates along its velocity vector (`scaleX(1.8)`), arcs beneath the incoming line, shrinks (`28px -> 9px`), and **becomes the period** at the end of `"Now takes one look."`
- **Cut 2->3 (`2.83–3.87s`)**: Detaches from the period at macro zoom (`~85px`), rising like a sun with CRT scanlines.
- **Cut 7->8 (`12.20–12.80s`)**: Re-enters as the pointing orb that strikes the Send button to trigger the shockwave.

**Rule**: Before cutting to a new composition, move the anchor toward the screen coordinates where the next scene's primary element will appear.

---

## 2. Blur-as-Transition (Motion-Matched Whip & Rack-Focus)

Raw `opacity` crossfades look amateur. Every cut in this system uses **one of three optical blurs** peaking directly across the edit point (`120–260ms`):

### A. Directional Horizontal Whip (`160–220ms`)
Used for lateral text swaps (`1.93s`) and UI whip-zooms (`7.67s`, `9.47s`):
- **Out-frame (`-66ms` to `0ms`)**: Apply `filter: blur(0px -> 20px)` + directional stretch `scaleX(1.0 -> 1.28)` + fast ease-in translation (`cubic-bezier(0.7, 0, 0.84, 0)`).
- **In-frame (`0ms` to `+140ms`)**: Enter at `scaleX(1.22)` + `blur(18px)` and snap to `scaleX(1.0)` + `blur(0px)` via `cubic-bezier(0.16, 1, 0.3, 1)`.

### B. 1-Frame Rack-Focus Defocus (`33–66ms`)
Used right before a **hard macro punch-in** (`2.80s -> 2.83s`) or **button cut** (`12.13s`):
- Defocus the outgoing frame (`blur(16px)`) for 1–2 frames (`33–66ms`) *immediately before* a razor-sharp `3.4×` scale jump. The eye reads the scale jump as a physical camera snap-focus rather than a jarring cut.

### C. Radial Exposure Bloom (`200–260ms`)
Used when flipping **luminance polarity** (`3.93s` dark->cream, `6.17s` cream->dark, `14.80s` dark->white):
- Blur the outgoing hero (`blur(24px)`), expand a radial glow (`#fd8a4a` or `#eee5d8`) from the focal center across `100%` of the frame over `100ms`, then resolve the inverted background as the blur clears.

---

## 3. Glow-First UI Materialization ("Energy-to-Vector")

UI cards and popups must never simply fade in at `1px` border thickness. Spawn them in two phases (`200ms` total):

1. **Phase 1 — Bloom Shell (`0–80ms`)**: Render a solid/translucent warm peach-amber rounded rect (`rgba(253, 138, 74, 0.45)`) with heavy outer bloom (`box-shadow: 0 0 42px rgba(250, 130, 64, 0.65)`) and `scale(0.94 -> 1.01)`.
2. **Phase 2 — Vector Condense (`80–200ms`)**: Cross-fade/condense the bloom into `#0e0e10` dark glass with a razor-sharp `1px solid rgba(255, 255, 255, 0.22)` border while text layers unblur (`blur(6px -> 0)`) inside.

Observed at:
- `6.93s–7.13s`: Chat prompt composer spawn
- `8.40s–8.60s`: Model selector dropdown spawn
- `10.47s–10.67s`: `[Code.txt]` chip absorption
- `12.67s–13.13s`: Send button -> Code output card morph

---

## 4. Tonal Polarity Rhythm

Hold `~75%` of the timeline in obsidian `#060606` so high-luminance breaks feel cinematic:

```text
Obsidian (#060606, 0.00–3.93s)
   ──[Exposure Bloom]──> Warm Cream Vignette (#eee5d8, 3.93–6.17s)
   ──[Radial Collapse]─> Obsidian (#060606, 6.17–14.73s)
   ──[White Flash]─────> Pure White Vignette (#ffffff, 14.80–15.76s)
   ──[Hard Snap Cut]───> Obsidian Sign-off (#060606, 15.76–17.00s)
```

**Final Cut Rule**: The penultimate bright white card (`14.80–15.76s`) cuts **hard (`0ms`, zero blur)** into the black signature wordmark (`15.76s`). That retinal afterimage makes a tiny `14px` wordmark feel massive.

---

## 5. Continuous Micro-Drift (Zero Dead Frames)

Even during "readable hold" segments (`1.33–1.87s`, `2.33–2.73s`, `7.13–7.60s`, `8.60–9.40s`, `13.30–14.67s`):
- Apply constant slow dolly scale: `1.00 -> 1.025` over `0.6–1.2s` (`linear` or gentle `ease-out`).
- Or slow lateral/vertical drift (`translate3d(-12px, -4px, 0)`) as seen on the code card (`13.30–14.67s`) and dropdown (`8.60–9.40s`).
- Never leave velocity at `0.000` for more than 2 consecutive frames.
