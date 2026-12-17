/**
 * Remotion / React Kinetic SaaS Reel Blueprint
 * Implements the core motion primitives extracted from the 17s reference reel:
 * 1. Persistent FocalOrb trajectory across beats
 * 2. Word-by-word unblur stagger + SVG underline draw
 * 3. Macro chromatic-split + CRT subpixel grille
 * 4. Glow-to-Vector UI materialization
 * 5. Triple-ring organic shockwave + left-to-right code blur-stream
 */
import React from "react";
import { COLORS, CURVES, BEATS } from "../resources/easing-presets";

// Lightweight frame interpolation helpers (compatible with Remotion's interpolate/spring)
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

const cubicOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/**
 * 1. Persistent Focal Anchor Orb
 * Bridges headline bullet -> sweeping transition comet -> period -> clicker.
 */
export const FocalOrb: React.FC<{ frame: number }> = ({ frame }) => {
  let x = 38;
  let y = 50;
  let size = 18;
  let stretchX = 1;

  if (frame < 56) {
    // Beat 1: sweeps from right (68%) to bullet slot (28%)
    const t = cubicOut(frame / 14);
    x = lerp(68, 28, t);
    y = 50;
    stretchX = frame < 6 ? 1.8 : 1;
  } else if (frame < 85) {
    // Beat 2: drops, comets underneath, shrinks into sentence period
    const t = clamp01((frame - 56) / 16);
    x = lerp(28, 63, cubicOut(t));
    y = 50 + Math.sin(t * Math.PI) * 10;
    size = lerp(18, 8, t);
    stretchX = t < 0.7 ? 1.9 : 1;
  } else if (frame < 118) {
    // Beat 3: Macro rising sun with CRT grille
    const t = clamp01((frame - 85) / 28);
    x = 58;
    y = lerp(42, 18, t);
    size = 86;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) scaleX(${stretchX})`,
        borderRadius: "9999px",
        background: `radial-gradient(circle, #fff3e6 0%, ${COLORS.orbCore} 48%, transparent 76%)`,
        boxShadow: `0 0 ${size * 1.4}px ${COLORS.glowAmber}`,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * 2. Glow-First UI Container ("Energy-to-Vector")
 */
export const GlowCondenseBox: React.FC<{
  localFrame: number;
  children: React.ReactNode;
}> = ({ localFrame, children }) => {
  // 0..3f: bloom shell | 3..7f: condense into 1px crisp glass
  const p = clamp01(localFrame / 7);
  const glowAlpha = lerp(0.5, 0, p);
  const scale = lerp(0.95, 1, cubicOut(p));

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        padding: "18px 22px",
        background:
          p < 0.45
            ? `rgba(253, 138, 74, ${lerp(0.45, 0.15, p / 0.45)})`
            : COLORS.glassBg,
        border: `1px solid ${
          p < 0.5 ? `rgba(255, 180, 120, ${1 - p * 0.8})` : COLORS.glassBorder
        }`,
        boxShadow: `0 0 ${lerp(48, 0, p)}px rgba(250, 130, 64, ${glowAlpha})`,
        transform: `scale(${scale})`,
        color: COLORS.textPrimary,
      }}
    >
      <div style={{ filter: `blur(${lerp(6, 0, p)}px)`, opacity: clamp01((localFrame - 1) / 4) }}>
        {children}
      </div>
    </div>
  );
};

/**
 * 3. Triple-Ring Organic Shockwave on Send Click
 */
export const SendShockwave: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const rings = [
    { delay: 0, rot: -12, rad: "30%" },
    { delay: 1, rot: 18, rad: "34%" },
    { delay: 2, rot: 42, rad: "28%" },
  ];

  return (
    <div style={{ position: "relative", width: 84, height: 84 }}>
      {rings.map((r, i) => {
        const p = clamp01((localFrame - r.delay) / 8);
        if (localFrame < r.delay || p >= 1) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: r.rad,
              border: `1.5px solid ${COLORS.ringStroke}`,
              boxShadow: `0 0 10px ${COLORS.glowAmber}`,
              opacity: 1 - p,
              transform: `scale(${lerp(0.9, 1.65, cubicOut(p))}) rotate(${r.rot + p * 12}deg)`,
            }}
          />
        );
      })}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 18,
          background: COLORS.peachHi,
          display: "grid",
          placeItems: "center",
          color: "#fff",
          fontSize: 36,
          fontWeight: 600,
        }}
      >
        ↑
      </div>
    </div>
  );
};

/**
 * 4. Code Blur-Stream Card (left-to-right per-line blur reveal + continuous micro-drift)
 */
export const CodeBlurStream: React.FC<{
  localFrame: number;
  lines: string[];
}> = ({ localFrame, lines }) => {
  const driftX = localFrame * 0.35;
  const driftY = localFrame * -0.4;

  return (
    <pre
      style={{
        margin: 0,
        padding: 24,
        borderRadius: 14,
        background: COLORS.glassBg,
        border: `1px solid ${COLORS.glassBorder}`,
        color: COLORS.textPrimary,
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 15,
        lineHeight: 1.5,
        transform: `translate3d(${driftX}px, ${driftY}px, 0) scale(${1 + localFrame * 0.0005})`,
      }}
    >
      {lines.map((line, idx) => {
        const lineStart = idx * 2.5;
        const p = clamp01((localFrame - lineStart) / 4);
        const rightInset = (1 - cubicOut(p)) * 100;
        const blurPx = (1 - p) * 10;
        return (
          <div
            key={idx}
            style={{
              clipPath: `inset(0 ${rightInset}% 0 0)`,
              filter: `blur(${blurPx}px)`,
              opacity: p > 0 ? 1 : 0,
              color: line.startsWith("//") ? COLORS.textMuted : COLORS.textPrimary,
            }}
          >
            {line || " "}
          </div>
        );
      })}
    </pre>
  );
};
