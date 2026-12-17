// Kinetic SaaS Motion Presets (30fps reference timeline)

export const FPS = 30;
export const TOTAL_FRAMES = 510; // 17.00s

export const COLORS = {
  bgVoid: "#060606",
  bgStageCenter: "#101012",
  bgCreamCenter: "#eee5d8",
  bgCreamEdge: "#8d8b83",
  bgWhiteCenter: "#ffffff",
  bgWhiteEdge: "#a4a4a4",
  orbCore: "#fa8240",
  glowAmber: "#fd8a4a",
  terracotta: "#d97757",
  peachHi: "#ff9c75",
  textWarm: "#ea8c68",
  flareGold: "#fab364",
  ringStroke: "#ffcdb8",
  glassBg: "rgba(14, 14, 16, 0.88)",
  glassBorder: "rgba(255, 255, 255, 0.22)",
  hoverPill: "rgba(255, 255, 255, 0.07)",
  checkBlue: "#0776ef",
  textPrimary: "#f7f7f6",
  textMuted: "#8e8e93",
  textOnCream: "#1a1917",
} as const;

export const CURVES = {
  whipOut: [0.16, 1, 0.3, 1] as const,
  whipIn: [0.7, 0, 0.84, 0] as const,
  smoothSettle: [0.22, 1, 0.36, 1] as const,
} as const;

export const SPRINGS = {
  hero3D: { stiffness: 180, damping: 18, mass: 1 },
  shockwave: { stiffness: 260, damping: 20, mass: 0.8 },
  pillSlide: { stiffness: 320, damping: 26, mass: 0.7 },
} as const;

/** Exact frame ranges for the 8-beat arc at 30fps */
export const BEATS = {
  problemHook: { start: 0, end: 58 },      // 0.00s - 1.93s
  pivotPunchline: { start: 58, end: 85 },  // 1.93s - 2.83s
  macroOptical: { start: 85, end: 118 },   // 2.83s - 3.93s
  creamHero3D: { start: 118, end: 185 },   // 3.93s - 6.17s
  logoToUI: { start: 185, end: 230 },      // 6.17s - 7.67s
  whipDropdown: { start: 230, end: 284 },  // 7.67s - 9.47s
  dragAndType: { start: 284, end: 364 },   // 9.47s - 12.13s
  shockwaveAndOut: { start: 364, end: 510 } // 12.13s - 17.00s
} as const;

/** Convert milliseconds to exact 30fps frame count */
export const msToFrames = (ms: number, fps = FPS) => Math.round((ms / 1000) * fps);
