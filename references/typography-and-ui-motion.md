# Typography & UI Choreography

Exact patterns for kinetic headlines, UI component animation, drag-and-drop interactions, and code streaming.

---

## 1. Word-by-Word Staggered Reveal (`0.27–1.27s`)

- **Cadence**: `180–220ms` stagger per logical chunk (`"What"` -> `"took"` -> `"developers"` -> `"hours"`).
- **Per-Word Entry**:
  - `opacity: 0 -> 1`
  - `filter: blur(8px) -> blur(0px)`
  - `transform: translateY(6px) scale(1.04) -> translateY(0) scale(1)`
  - Duration: `130–180ms`, `cubic-bezier(0.22, 1, 0.36, 1)`
- **Accent Word Treatment (`"hours"`)**:
  - Preceded by a `66ms` micro horizontal blur pulse on the preceding phrase (`1.13–1.20s`) to signal punchline arrival.
  - Accent word tinted `#ea8c68` (`terracotta-text`), followed immediately (`+66ms`) by a **hand-drawn SVG underline** (`stroke-dasharray`, `stroke-dashoffset: 100% -> 0%`, `180ms ease-out`, two overlapping warm strokes `#fd8a4a`).

---

## 2. Hero Greeting Lockup (`6.60–6.87s`)

- **Brand + Serif Contrast**: Geometric/humanist serif `"Welcome, Robi"` (`#f7f7f6`) paired with the flat terracotta 11-ray icon (`1:1` cap-height match).
- **Choreography**:
  1. Compact starburst holds right-of-center (`6.33–6.53s`).
  2. Starburst slides left (`220ms ease-out`) to its final inline slot.
  3. Text blooms in *behind* the wake of the icon with an initial warm orange glow + horizontal motion unblur (`blurX(12px -> 0)`, `#fd8a4a -> #f7f7f6`).

---

## 3. Glassmorphic Dropdown Choreography (`8.27–9.40s`)

1. **Trigger Highlight (`8.27s`)**: Target pill (`Sonnet 5 Medium v`) flashes warm amber border/fill (`rgba(253, 138, 74, 0.35)`) for `100ms`.
2. **Bloom Container (`8.40–8.60s`)**: Dropdown spawns as an amber glow rectangle (`8.40s`), then expands `scaleY(0.45 -> 1.0)` from `transform-origin: top center` (`180ms cubic-bezier(0.16, 1, 0.3, 1)`).
   - Surface: `rgba(14, 14, 16, 0.88)`, `backdrop-filter: blur(14px)`, `1px solid rgba(255, 255, 255, 0.22)`, `border-radius: 14px`.
3. **Row Hierarchy**:
   - Title (`14px` `#f5f5f5`, `500`) + subtitle (`11px` `#8e8e93`, `400`).
   - Active indicator: crisp `#0776ef` checkmark on right.
4. **Hover Pill Glide (`8.67–9.00s`)**: Soft translucent pill (`rgba(255, 255, 255, 0.07)`, `border-radius: 8px`) slides smoothly from row 1 (`Fable 5`) to row 2 (`Opus 5`) over `180ms`, then triggers a subtle brightness click-flash (`8.90s`).

---

## 4. 3D File Drag & Squircle Absorption (`9.60–10.67s`)

- **Card Geometry**: Rounded terracotta file tile (`</>`) with folded corner + tiny `"Code.txt"` label beneath.
- **3D Arc Flight**:
  - Enters from bottom-center tilted `rotateZ(-8°) rotateY(16deg)` (`9.60s`).
  - Arcs along a smooth quadratic curve toward the `+` button inside the composer (`9.73–10.40s`), tilting further (`rotateZ(-28°)`) and scaling down (`1.0 -> 0.55`).
- **Absorption Ring (`10.47–10.60s`)**:
  - At drop contact, card morphs into a pulsing bright peach squircle/ring (`box-shadow: 0 0 28px #fd8a4a`) for `130ms`, then snaps down into the compact gray `[Code.txt]` chip (`#3a3a3e`, `12px`).

---

## 5. Burst Typing Cadence (`10.73–11.67s`)

- Text: `"Fix me this code please"` (`23 chars` in `~940ms` = `~41ms/char`, i.e., `1–2 chars` every 30fps frame).
- **No blinking block cursor** — clean inline text growth feels faster and more polished in macro promos than a slow terminal cursor.
- **Burst feel**: Slight natural jitter (`1` char on frame N, `2` chars on frame N+1, `30ms` micro-pause between words `"code"` and `"please"`).

---

## 6. Code Output Left-to-Right Blur-Stream (`13.13–14.67s`)

Instead of classic `typewriter` per character:
- Reveal **one full line every `65–100ms`** (`2–3 frames` @ 30fps).
- Each arriving line wipes in left-to-right (`clip-path: inset(0 100% 0 0) -> inset(0 0 0 0)`) with a **leading horizontal motion-blur gradient (`blurX(10px -> 0)`)** on its active right edge (`13.13s`, `13.40s`, `13.87s`, `14.07s`).
- Keep syntax understated (`#ece9e8` light neutral monospace, subtle dim `#8e8e93` comments) so the motion stays legible at speed.
- Simultaneously translate the entire card container smoothly upward/right (`~18px` over `1.5s`) for continuous depth.
