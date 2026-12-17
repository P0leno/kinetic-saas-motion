# Timeline Deconstruction (0.00s–17.00s @ 30fps, 510 Frames)

Forensic frame-by-frame breakdown of the reference clip (`1024×576`, 16:9, 30fps, AAC 44.1kHz stereo). Every cut, easing behavior, VFX layer, and audio transient is mapped to exact timestamps.

---

## Beat 1 — Problem Hook & Kinetic Underline (`0.00s–1.93s` | `f0–f58`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `0.00s–0.20s` | `f0–f6` | Obsidian canvas (`#060606`) + bottom warm horizon wave (`#fd8a4a`, `blur(48px)`). Focal Orb streaks in from right (`x: 68% -> 48%`) with horizontal motion-blur trail. | Fast decelerate `cubic-bezier(0.16, 1, 0.3, 1)` | Soft filtered air whoosh (`0.2s` RMS rise) |
| `0.27s–0.40s` | `f8–f12` | Word `"What"` fades + unblurs below-right of orb; orb settles left of text (`x: 42% -> 28%`) acting as kinetic bullet. | `opacity 0->1`, `blur(8px->0)` over `133ms` | Sub-pulse + voiceover starts (`"What..."`) |
| `0.47s–0.67s` | `f14–f20` | `"took"` slides/unblurs in (`0.47s`), then `"developers"` (`0.67s`). Previous words stay locked while orb gently drifts left (`+1.5%` breathing room). | Staggered word cadence `~180–200ms/word` | Voiceover continues (`"...took developers..."`) |
| `1.13s–1.27s` | `f34–f38` | Micro motion-blur pulse (`blurX(10px)`) sweeps across `"What took developers"` as `"hours"` snaps in (`1.27s`) tinted `#ea8c68`. | Snap anticipation `100ms` blur pulse | Transient peak (`1.2s` `peak=23375`) on `"hours"` |
| `1.33s–1.60s` | `f40–f48` | Curved/double hand-drawn underline (`#fd8a4a`) draws left-to-right beneath `"hours"`. | `stroke-dashoffset` draw `180ms ease-out` | Peak emphasis swell (`1.5s–1.6s` `rms=7078`) |
| `1.67s–1.93s` | `f50–f58` | Slow camera push-in (`1.0x -> 1.03x`). At `1.87s`, orb drops downward toward bottom wave and elongates horizontally; text begins defocusing. | Smooth ramp into whip transition | Dip before transition (`1.8s–1.9s` `rms=1328`) |

---

## Beat 2 — Pivot Punchline & Orb-as-Period (`1.93s–2.83s` | `f58–f85`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `1.93s–2.13s` | `f58–f64` | Directional blur-wipe: old line smears out while `"Now takes"` fades in blurred (`blurX(14px)`); orb comets beneath the baseline from left to right. | Cross-velocity whip `200ms` | Whip whoosh (`2.0s–2.3s` `rms=6750–7249`) |
| `2.20s–2.33s` | `f66–f70` | `"one look."` sharpens into focus (`#f7f7f6`, italic geometric sans). Orb curves upward behind the period position and shrinks (`28px -> 9px`), **becoming the glowing period `.`**! | `scale(2.8->1.0)` + arc Bezier path | Voiceover `"now takes one look"` hits at `2.3s` (`peak=25057`) |
| `2.33s–2.73s` | `f70–f82` | Crisp lock hold with subtle `1.5%` micro-dolly forward and gentle horizon wave undulation (`#fd8a4a`). | Linear drift `1.00 -> 1.02` | Clean beat pocket (`2.4s–2.7s`) |
| `2.80s` | `f84` | **1-frame heavy Gaussian rack-defocus** (`blur(16px)`) on entire frame just before macro cut. | Anticipation defocus `33–66ms` | Transition transient (`2.8s` `peak=19129`) |

---

## Beat 3 — Macro Optical Punch & CRT Dispersion (`2.83s–3.93s` | `f85–f118`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `2.83s–2.93s` | `f85–f88` | **Hard punch-in (`3.4×` scale)** framing `"takes one look."` tightly across lower-middle third. Horizon wave removed -> pure obsidian `#060606` + heavy vignette. | Hard cut (zero crossfade) | Heavy bass hit (`2.9s–3.1s` `rms=9907`, `peak=27374`) |
| `2.87s–3.60s` | `f86–f108` | **Visual Signature Stack**: (1) Lateral RGB chromatic aberration (`cyan -2px`, `red +2px`) on text edges; (2) Detached orange orb (`~85px` diameter) rises smoothly from text baseline to upper-right; (3) **`2px` vertical CRT/LCD subpixel grille** visible inside orb and bright letters. | Continuous smooth upward orb float + slow `2%` text drift | Bass sustain + rising shimmer (`3.0s–3.6s`) |
| `3.67s–3.87s` | `f110–f116` | Fast upward camera pan / drop-away: `"takes one look."` and orb accelerate off the top edge of the viewport. | `cubic-bezier(0.7, 0, 0.84, 0)` (ease-in exit) | Riser swell (`3.8s` `rms=6629`) |

---

## Beat 4 — Tonal Inversion & 3D Hero Mark (`3.93s–6.17s` | `f118–f185`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `3.93s–4.07s` | `f118–f122` | **Tonal Inversion Flash**: Background flips to warm cream `#eee5d8` with heavy dark corner vignette (`#8d8b83`). 3D extruded 11-ray starburst logo tumbles up from below with chromatic dispersion and directional motion blur. | Overshoot spring (`stiffness: 180, damping: 18`) | Massive impact drop + shimmer (`3.9s–4.0s` `rms=10202`, `peak=29462` — loudest frame in reel!) |
| `4.13s–4.40s` | `f124–f132` | Logo settles to center (`scale: 1.0`, slight 3D tilt). Bottom-center micro-caption `"Meet Claude."` (`~13px` `#1a1917`) sharpens into view. | Ease-out settle `260ms` | Voiceover: `"Meet Claude."` (`4.1s–4.4s` `rms=7128`) |
| `4.47s–6.07s` | `f134–f182` | **3D Lighting Showcase**: Starburst holds position while executing a slow 3D orbital rock (`rotateY/X/Z ±12°`) and **sweeping key-light rotation** — specular rim gleams bright peach `#ffaf82` on left bevels while opposite bevels fall into deep burnt umber `#3a1c0d`. | Continuous slow 3D gimbal oscillation | Ambient musical groove (`4.5s–6.0s` low steady bed) |

---

## Beat 5 — Logo-to-UI Morph & Glow Materialization (`6.17s–7.67s` | `f185–f230`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `6.13s–6.27s` | `f184–f188` | **Radial Bloom Out**: Starburst blurs heavily (`blur(22px)`), background cross-dissolves rapidly from cream `#eee5d8` back to obsidian `#060606` as logo shrinks (`1.0 -> 0.22`) and flies right-upward. | `200ms` exponential out | Transition whoosh (`6.1s–6.2s` `rms=2656`) |
| `6.33s–6.53s` | `f190–f196` | Compact 2D terracotta starburst settles at right-center, waiting `200ms` as anchor. | Spring settle | Brief breath before UI spawn |
| `6.60s–6.87s` | `f198–f206` | Starburst glides left (`x: 68% -> 39%`) while `"Welcome, Robi"` (`#f7f7f6` serif display) **blooms in with warm orange glow + horizontal unblur** to its right. | `260ms` `cubic-bezier(0.22, 1, 0.36, 1)` | UI materialize chime (`6.6s–6.8s` `rms=3126`) |
| `6.93s–7.13s` | `f208–f214` | **Energy-to-Vector Materialization**: Below `"Welcome, Robi"`, an overexposed glowing amber rounded rectangle (`#eaa58b` / `#fd8a4a`) pops in (`6.93s`), then condenses over `200ms` into a razor-sharp `1px rgba(255,255,255,0.22)` dark composer box (`How can I help you today?`, `+`, `Chat`, `Cowork`, `Sonnet 5 Medium v`, mic, waveform). | `glow-condense` (`200ms`) | Soft resonant lock |
| `7.20s–7.60s` | `f216–f228` | Clean full-UI hold with `2%` subtle push-in. | Linear micro-dolly | Voiceover lead-in |

---

## Beat 6 — Whip-Zoom UI Interaction & Dropdown (`7.67s–9.47s` | `f230–f284`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `7.67s–7.87s` | `f230–f236` | **Diagonal Whip-Zoom**: Camera rockets down-right into the `Sonnet 5 Medium v` selector (`scale 1.0 -> 2.85`, `blurX(24px)` peaking at `7.73s`). | `200ms` expo-in-out | Whip zoom whoosh (`7.7s` `rms=6424`) |
| `8.27s–8.33s` | `f248–f250` | **Pill Highlight Pulse**: `Sonnet 5 Medium` pill flashes warm amber `#fd8a4a` glow (`opacity 0->0.45->0.25`) simulating focus/click. | `100ms` snappy pulse | Crisp mechanical click (`8.2s–8.3s` `peak=28530`) |
| `8.40s–8.60s` | `f252–f258` | **Glow-First Dropdown Spawn**: Below pill, glowing amber glass box spawns (`8.40s`) -> unfolds downward (`8.47s–8.60s`) revealing 4 model rows (`Fable 5`, `Opus 5`, `Sonnet 5 ✓` with `#0776ef` checkmark, `Haiku 4.5`). | `scaleY(0.4->1)` + `glow-condense` `200ms` | Popup open pop (`8.5s` `peak=29407`) |
| `8.67s–9.40s` | `f260–f282` | Translucent pill highlight glides smoothly down from `Fable 5` to `Opus 5` (`8.80s–9.00s`); subtle slow camera drift left so `Cowork` peeks in; `Opus 5` click flash at `8.90s`. | `180ms` pill slide | Selection click (`8.9s` `peak=24593`) |

---

## Beat 7 — Drag-and-Absorb & Burst Typing (`9.47s–12.13s` | `f284–f364`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `9.47s–9.67s` | `f284–f290` | **Zoom-Blur Out**: Camera whips back out to full composer (`Opus 5` now active!). Simultaneously, a 3D-tilted terracotta `</> Code.txt` file badge rockets up from bottom-right surrounded by warm flare particles. | `200ms` zoom-out + projectile arc | Zoom whoosh (`9.5s–9.7s` `rms=7218`, voiceover `"Simply drag the code..."`) |
| `9.73s–10.40s` | `f292–f312` | File badge rotates dynamically (`rotateZ(-8° -> -28°)`) and arcs left across the input box toward the `+` zone, trailing glowing sparks. | Cubic Bezier arc trajectory | Swoosh + sparkle |
| `10.47s–10.67s` | `f314–f320` | **Squircle Absorption**: At left input edge, badge dissolves inside a **pulsing glowing squircle/heart-ring** (`10.47s–10.53s`) which collapses cleanly into a compact `[Code.txt]` attachment pill (`10.67s`). | `160ms` absorb pulse | Absorb pop (`10.4s–10.6s` `rms=6832`) |
| `10.73s–11.67s` | `f322–f350` | **Burst Typing**: `"Fix me this code please"` types at `~20 chars/sec` (1–2 chars per frame) while soft warm flare specks drift subtly across the box (`10.93s–11.20s`). | Linear-burst typing cadence | Tactile mechanical keystroke ticks (`10.8s–11.4s` `peak=28754`) |
| `11.73s–12.00s` | `f352–f360` | Completed prompt hold with `1.5%` slow camera creep. | Steady drift | Voiceover `"to the AI..."` |

---

## Beat 8 — Shockwave, Code Blur-Stream & Sign-off (`12.13s–17.00s` | `f364–f510`)

| Timecode | Frame | Visual Event & Layer Stack | Motion / Easing | Audio / SFX |
|---|---|---|---|---|
| `12.13s–12.33s` | `f364–f370` | **Blur Cut to Send Button**: Input blurs out (`12.13s`); camera cuts to isolated square terracotta Send button (`↑`, `#ff9c75`) + Focal Orb approaching from top-left (`12.20s–12.60s`). | `160ms` blur dissolve + orb approach | Riser into impact (`12.1s–12.6s`) |
| `12.67s–12.93s` | `f378–f388` | **Triple-Ring Shockwave**: Orb strikes button -> intense white-peach flare (`12.67s`) -> **3 concentric organic glowing stroke rings** expand outward (`12.73s–12.87s`) while the `↑` arrow pops up-right inside the button. | `260ms` radial shockwave + arrow micro-spring | Heavy impact hit (`12.7s–12.9s` `rms=8290`, `peak=28742`) |
| `13.00s–13.13s` | `f390–f394` | **Button-to-Card Morph**: Square button stretches/blooms upward (`#604030` warm glass) as `↑` rocket-exits top-center, opening into a dark `1px` bordered code window. | `133ms` morph stretch | Morph whoosh + `"and watch the magic"` |
| `13.13s–14.67s` | `f394–f440` | **Code Blur-Stream**: Lines of Express/Redis JS (`// routes/dashboard.js` ... `const cached = await redis.get(cacheKey);`) stream rapidly downward; each new line reveals left-to-right behind a **trailing horizontal motion-blur mask**, while the whole code window drifts subtly upward/right. | Staggered `~80ms/line` + horizontal wipe blur | Rapid synth/code ticks (`13.2s–14.0s`) |
| `14.73s–15.73s` | `f442–f472` | **White Flash Outro**: Code card zoom-blurs (`14.73s`) -> orange core dot blooms outward (`14.80s–14.93s`) -> settles on **Pure White `#ffffff` canvas** with heavy peripheral vignette (`#a4a4a4`) and centered terracotta Claude icon badge (`15.00s–15.73s`). | `260ms` optical flash bloom | Shimmer hit (`14.9s–15.1s` `rms=4920`) + `"Simple. Claude."` |
| `15.76s–17.00s` | `f473–f510` | **Hard Snap Signature**: Instant cut (`0ms`) to obsidian `#060606` with tiny centered crisp wordmark `"Robi"` (`15.76s–16.73s`), fading smoothly to `#060606` over final `270ms`. | Hard cut + `270ms` linear alpha tail | Final click (`15.7s` `peak=18830`) -> clean tail fade |
