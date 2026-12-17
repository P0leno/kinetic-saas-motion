# Optical & Analog VFX Stack

Every digital UI/text element in the reel passes through subtle analog lens physics so flat vectors feel physically photographed on glass/OLED.

---

## 1. Lateral RGB Chromatic Dispersion

Observed on macro text (`2.87–3.87s`) and spinning 3D starburst edges (`4.00–4.60s`).

- **Behavior**: Red channel shifts `+1.5px to +3px` right/outward; Blue/Cyan channel shifts `-1.5px to -3px` left/inward; Green stays anchored.
- **When to apply**:
  - Macro zoom punches (`scale >= 2.5×`)
  - High-velocity blur frames (`blur >= 10px`)
  - High-contrast silhouettes on cream/white inversions
- **CSS / SVG Implementation**:
  - CSS text approximation: `text-shadow: -2px 0 rgba(0, 220, 255, 0.45), 2px 0 rgba(255, 70, 40, 0.45);`
  - True SVG `<filter>` channel split (for any DOM/canvas element): offset `R` and `B` channels via `<feColorMatrix>` + `<feOffset dx="±2">` + `<feBlend mode="screen">`.
- **After Effects / DaVinci**: `VR Chromatic Aberration` or `Optics Compensation` + 2px Red/Blue channel shift; scale intensity dynamically with camera velocity.

---

## 2. CRT / LCD Vertical Subpixel Grille

Observed inside the macro orange dot and thick white text at `2.87–3.80s` (`hi_macro.png`).

- **Structure**: `2px` horizontal pitch (`1px` lit subpixel column, `1px` `rgba(0,0,0,0.22)` dark gap) clipped to glowing/bright foregrounds during `>2.5×` macro shots.
- **Why it works**: Breaks sterile vector gradients during extreme close-ups, giving the illusion of filming an OLED display with a macro lens.
- **CSS Overlay**:
  ```css
  background-image: repeating-linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.24) 0px,
    rgba(0, 0, 0, 0.24) 1px,
    transparent 1px,
    transparent 3px
  );
  mix-blend-mode: multiply;
  ```

---

## 3. Horizon Ambient Glow Wave (`0.00–2.83s`)

- **Geometry**: Wide soft organic mound along bottom `18–25%` of frame, peaking asymmetrically behind the active text focal point.
- **Color**: `#fd8a4a` core blending into `#7a2e10` and `#060606` void.
- **Motion**: Slow sinusoidal height/X-offset drift (`±30px` X, `±8px` Y over `2s`) + `filter: blur(44px)`.
- **Exit**: Dissolves instantly on the hard macro punch-in (`2.83s`) so the macro shot sits on pure dark `#060606`.

---

## 4. 3D Extruded Bevel & Rotating Key Light (`3.93–6.07s`)

- **Geometry**: 11-ray organic asymmetric starburst extruded along Z-depth (`~14–18%` of radius) with softly chamfered edges.
- **Lighting Rig**:
  - **Key Light**: Warm specular highlight `#ffaf82` / `#fff1e6` sweeping clockwise around the rim (`4.47–6.07s`), creating razor-bright highlights on one side of the rays.
  - **Core Face**: Terracotta `#d97757` -> `#fa8240`.
  - **Shadow Wall**: Deep burnt umber `#3a1c0d` on the averted bevel faces.
- **Motion**: Initial tumble entry (`rotateX: -45° -> 8°`, `rotateY: 35° -> -6°`, `rotateZ: -25° -> 0°`), then continuous gentle gimbal oscillation (`±10°` over `1.8s`).

---

## 5. Triple-Ring Organic Shockwave (`12.67–12.93s`)

Triggered when the Focal Orb clicks the square terracotta Send button (`↑`):

1. **Impact Flash (`12.67s`, `f380`)**: Button overexposes to `#fff4eb` core + `box-shadow: 0 0 48px #ff9c75`.
2. **3 Concentric Wave Rings (`12.73–12.93s`, `f382–f388`)**:
   - Rounded squircle paths (`border-radius: 28–36%` with slight organic asymmetric rotation offsets: `-12°`, `+18°`, `+42°`).
   - Stroke: `1.5px solid #ffcdb8`, `drop-shadow(0 0 8px #fd8a4a)`.
   - Staggered expansion: `scale(0.85 -> 1.55)`, `opacity(0.95 -> 0)` over `240ms`, staggered by `33ms` (`1 frame` @ 30fps).
3. **Micro Arrow Kick**: Inside the button, the `↑` icon shifts `translate(3px, -4px)` and snaps back cleanly (`120ms spring`).

---

## 6. Drag Projectile Sparks (`9.60–10.60s`)

- `2–4` soft amber bokeh orbs (`8–18px`, `#fab364`, `blur(6–10px)`) trailing behind the tilted `</> Code.txt` file card along its parabolic drag curve.
- Kept sparse (`<=4` particles) and low-opacity (`0.35–0.75`) so they read as lens flare/energy rather than noisy confetti.

---

## 7. Peripheral Vignette Discipline

Every single scene — dark, cream, and white — carries a soft radial vignette:
- **Dark scenes (`#060606`)**: Subtle center lift `#101012` fading to `#060606` edges (`radial-gradient(ellipse at center, #101012 0%, #060606 72%)`).
- **Cream scene (`#eee5d8`)**: Heavy warm vignette `#eee5d8` (0–52%) -> `#b8b2a6` (78%) -> `#5a564e` (100% corners).
- **White outro (`#ffffff`)**: `#ffffff` (0–55%) -> `#a4a4a4` (92%) -> `#6c6c6c` (100% corners).
