export type HoldOverlayKind =
  | 'pressure-halo'
  | 'radar-sweep'
  | 'sonar-rings'
  | 'vortex-spiral'
  | 'dual-shutters'
  | 'prism-beam'
  | 'laser-crosshair'
  | 'matrix-scan'
  | 'orbit-satellites'
  | 'neon-strobe'
  | 'gravity-iris'
  | 'sonic-eq'
  | 'portal-tunnel'
  | 'crt-scanlines'
  | 'aurora-wash'
  | 'nova-rays'
  | 'plasma-grid'
  | 'liquid-ripple';

export interface InteractiveEventProfile {
  index: number;
  id: string;
  label: string;
  clickLabel: string;
  holdLabel: string;
  accent: string;
  secondary: string;
  sparks: number;
  shape: 'circle' | 'diamond' | 'bar' | 'cross';
  overlay: HoldOverlayKind;
  // Unique parametric values per individual item (so no two items move identically)
  rotDeg: number;
  tiltXDeg: number;
  tiltYDeg: number;
  skewDeg: number;
  hueDeg: number;
  shiftX: number;
  shiftY: number;
  holdScale: number;
  freqMs: number;
}

const EVENT_SPECS: Omit<
  InteractiveEventProfile,
  'index' | 'rotDeg' | 'tiltXDeg' | 'tiltYDeg' | 'skewDeg' | 'hueDeg' | 'shiftX' | 'shiftY' | 'holdScale' | 'freqMs'
>[] = [
  { id: 'shockwave', label: 'SHOCKWAVE', clickLabel: 'PULSE RING', holdLabel: 'MEGA BLAST', accent: '#E0313F', secondary: '#38BDF8', sparks: 8, shape: 'circle', overlay: 'pressure-halo' },
  { id: 'plasma', label: 'PLASMA ARC', clickLabel: 'SPARK HIT', holdLabel: 'CORONA CHARGE', accent: '#38BDF8', secondary: '#A855F7', sparks: 10, shape: 'diamond', overlay: 'plasma-grid' },
  { id: 'flip3d', label: '3D SLAM', clickLabel: 'YAW FLIP', holdLabel: 'Z-CRUSH', accent: '#F59E0B', secondary: '#E0313F', sparks: 6, shape: 'bar', overlay: 'pressure-halo' },
  { id: 'glitch', label: 'RGB GLITCH', clickLabel: 'CHROMA TEAR', holdLabel: 'SIGNAL CORRUPT', accent: '#EC4899', secondary: '#22D3EE', sparks: 9, shape: 'bar', overlay: 'crt-scanlines' },
  { id: 'radar', label: 'SONAR LOCK', clickLabel: 'PING WAVE', holdLabel: 'TARGET LOCKED', accent: '#10B981', secondary: '#6EE7B7', sparks: 6, shape: 'cross', overlay: 'radar-sweep' },
  { id: 'vortex', label: 'VORTEX PULL', clickLabel: 'SPIN KICK', holdLabel: 'SINGULARITY', accent: '#8B5CF6', secondary: '#F472B6', sparks: 10, shape: 'circle', overlay: 'vortex-spiral' },
  { id: 'cyber-latch', label: 'CYBER LATCH', clickLabel: 'STATE TOGGLE', holdLabel: 'HARD LOCK', accent: '#06B6D4', secondary: '#FDE047', sparks: 6, shape: 'cross', overlay: 'dual-shutters' },
  { id: 'prism', label: 'PRISM BEAM', clickLabel: 'HOLO FLASH', holdLabel: 'SPECTRUM MAX', accent: '#F43F5E', secondary: '#38BDF8', sparks: 8, shape: 'diamond', overlay: 'prism-beam' },
  { id: 'catapult', label: 'CATAPULT', clickLabel: 'SPRING POP', holdLabel: 'SLING TENSION', accent: '#F97316', secondary: '#FACC15', sparks: 7, shape: 'circle', overlay: 'pressure-halo' },
  { id: 'laser-lock', label: 'LASER SIGHT', clickLabel: 'SNAP RETICLE', holdLabel: 'BEAM FIRE', accent: '#EF4444', secondary: '#F8FAFC', sparks: 8, shape: 'cross', overlay: 'laser-crosshair' },
  { id: 'matrix-burst', label: 'HEX STREAM', clickLabel: '0xFF BURST', holdLabel: 'ROOT OVERFLOW', accent: '#22C55E', secondary: '#4ADE80', sparks: 9, shape: 'bar', overlay: 'matrix-scan' },
  { id: 'seismic', label: 'SEISMIC', clickLabel: 'BASS DROP', holdLabel: 'QUAKE 9.0', accent: '#EAB308', secondary: '#EF4444', sparks: 8, shape: 'diamond', overlay: 'sonar-rings' },
  { id: 'orbit-surge', label: 'ORBIT SURGE', clickLabel: 'RING FLARE', holdLabel: 'HYPER ORBIT', accent: '#6366F1', secondary: '#38BDF8', sparks: 10, shape: 'circle', overlay: 'orbit-satellites' },
  { id: 'neon-strobe', label: 'NEON STROBE', clickLabel: 'ARC FLASH', holdLabel: 'VOLT OVERDRIVE', accent: '#D946EF', secondary: '#22D3EE', sparks: 8, shape: 'diamond', overlay: 'neon-strobe' },
  { id: 'gravity-well', label: 'GRAVITY WELL', clickLabel: 'WARP SNAP', holdLabel: 'MASS IMPLOSION', accent: '#0EA5E9', secondary: '#E0313F', sparks: 9, shape: 'circle', overlay: 'gravity-iris' },
  { id: 'crystal-shard', label: 'SHARD BURST', clickLabel: 'PRISM CUT', holdLabel: 'CRYSTAL SHATTER', accent: '#14B8A6', secondary: '#A5F3FC', sparks: 10, shape: 'diamond', overlay: 'prism-beam' },
  { id: 'sonic-eq', label: 'SONIC EQ', clickLabel: 'BEAT PEAK', holdLabel: 'AMP OVERLOAD', accent: '#FB7185', secondary: '#FBBF24', sparks: 7, shape: 'bar', overlay: 'sonic-eq' },
  { id: 'portal-warp', label: 'PORTAL WARP', clickLabel: 'PHASE SHIFT', holdLabel: 'GATE OPEN', accent: '#A855F7', secondary: '#34D399', sparks: 8, shape: 'circle', overlay: 'portal-tunnel' },
  { id: 'brutal-stamp', label: 'BRUTAL STAMP', clickLabel: 'INK SLAM', holdLabel: 'PRESSURIZE', accent: '#FACC15', secondary: '#111012', sparks: 6, shape: 'bar', overlay: 'dual-shutters' },
  { id: 'ripple-tide', label: 'LIQUID TIDE', clickLabel: 'DROP WAVE', holdLabel: 'TSUNAMI RING', accent: '#0284C7', secondary: '#67E8F9', sparks: 8, shape: 'circle', overlay: 'liquid-ripple' },
  { id: 'gyro-rpm', label: 'GYRO RPM', clickLabel: 'TORQUE SPIN', holdLabel: 'TURBO 9000', accent: '#84CC16', secondary: '#22D3EE', sparks: 9, shape: 'cross', overlay: 'vortex-spiral' },
  { id: 'quantum-split', label: 'PHASE SPLIT', clickLabel: 'GHOST SHEAR', holdLabel: 'ENTANGLE', accent: '#FB923C', secondary: '#818CF8', sparks: 8, shape: 'bar', overlay: 'crt-scanlines' },
  { id: 'arc-spark', label: 'TESLA COIL', clickLabel: 'ZAP STRIKE', holdLabel: 'ARC DISCHARGE', accent: '#38BDF8', secondary: '#FDE047', sparks: 10, shape: 'cross', overlay: 'plasma-grid' },
  { id: 'reactor-core', label: 'CORE REACTOR', clickLabel: 'FUSION TICK', holdLabel: 'MELTDOWN', accent: '#E0313F', secondary: '#FACC15', sparks: 10, shape: 'diamond', overlay: 'nova-rays' },
  { id: 'origami-fold', label: 'ORIGAMI FOLD', clickLabel: 'CREASE SNAP', holdLabel: '3D FOLDLOCK', accent: '#EC4899', secondary: '#FDE047', sparks: 7, shape: 'diamond', overlay: 'dual-shutters' },
  { id: 'heartbeat-ekg', label: 'EKG PULSE', clickLabel: 'BEAT SPIKE', holdLabel: 'ADRENALINE', accent: '#EF4444', secondary: '#FCA5A5', sparks: 8, shape: 'cross', overlay: 'sonar-rings' },
  { id: 'levitate-float', label: 'ZERO-G FLOAT', clickLabel: 'ANTI-GRAV', holdLabel: 'HOVER LIFT', accent: '#38BDF8', secondary: '#A5F3FC', sparks: 8, shape: 'circle', overlay: 'aurora-wash' },
  { id: 'iris-aperture', label: 'IRIS SHUTTER', clickLabel: 'OPTIC SNAP', holdLabel: 'FOCUS LOCK', accent: '#F59E0B', secondary: '#FEF3C7', sparks: 9, shape: 'circle', overlay: 'gravity-iris' },
  { id: 'hologram-scan', label: 'HOLO SCAN', clickLabel: 'SCAN PASS', holdLabel: 'DEPTH MAP', accent: '#06B6D4', secondary: '#C084FC', sparks: 7, shape: 'bar', overlay: 'crt-scanlines' },
  { id: 'spring-pendulum', label: 'PENDULUM', clickLabel: 'SWING KICK', holdLabel: 'TORQUE ARC', accent: '#10B981', secondary: '#F59E0B', sparks: 8, shape: 'circle', overlay: 'orbit-satellites' },
  { id: 'magnet-repel', label: 'MAGNET FIELD', clickLabel: 'POLE FLIP', holdLabel: 'FLUX VECTOR', accent: '#3B82F6', secondary: '#F43F5E', sparks: 9, shape: 'cross', overlay: 'laser-crosshair' },
  { id: 'mirror-flip', label: 'COIN FLIP', clickLabel: 'MIRROR AXIS', holdLabel: 'TURBO FLIP', accent: '#A855F7', secondary: '#FDE047', sparks: 8, shape: 'diamond', overlay: 'prism-beam' },
  { id: 'pixel-step', label: 'ARCADE STEP', clickLabel: '8-BIT HOP', holdLabel: 'COMBO RUSH', accent: '#84CC16', secondary: '#F97316', sparks: 8, shape: 'bar', overlay: 'matrix-scan' },
  { id: 'aurora-wave', label: 'AURORA DRIFT', clickLabel: 'SKY BLOOM', holdLabel: 'SOLAR STORM', accent: '#2DD4BF', secondary: '#818CF8', sparks: 9, shape: 'circle', overlay: 'aurora-wash' },
  { id: 'compression-press', label: 'HYDRO PRESS', clickLabel: 'CLAMP HIT', holdLabel: 'CRUSH FORCE', accent: '#F97316', secondary: '#38BDF8', sparks: 7, shape: 'bar', overlay: 'dual-shutters' },
  { id: 'nova-flare', label: 'NOVA FLARE', clickLabel: 'STAR POP', holdLabel: 'SUPERNOVA', accent: '#FBBF24', secondary: '#E0313F', sparks: 12, shape: 'diamond', overlay: 'nova-rays' },
];

export const HOLD_EVENT_MODE_COUNT = EVENT_SPECS.length;

function deterministicHash(index: number, seed: string): number {
  let hash = (index * 2654435761) >>> 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash * 33) ^ seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getInteractiveEventProfile(index: number, seed = ''): InteractiveEventProfile {
  const hash = deterministicHash(index, seed);
  // Guarantee adjacent indices never land on the same mechanic, plus hash spreads across all 36 modes
  const idx = (index + (hash % 7) * 5) % EVENT_SPECS.length;
  const spec = EVENT_SPECS[idx];

  const sign1 = hash % 2 === 0 ? 1 : -1;
  const sign2 = (hash >> 3) % 2 === 0 ? 1 : -1;
  const rotDeg = sign1 * (8 + (hash % 28));
  const tiltXDeg = sign2 * (10 + ((hash >> 4) % 20));
  const tiltYDeg = sign1 * (10 + ((hash >> 8) % 22));
  const skewDeg = sign2 * (3 + ((hash >> 6) % 10));
  const hueDeg = ((hash >> 5) % 180) - 90;
  const shiftX = sign1 * (4 + ((hash >> 7) % 10));
  const shiftY = sign2 * (4 + ((hash >> 9) % 10));
  const holdScale = Number((0.82 + ((hash % 24) * 0.014)).toFixed(3));
  const freqMs = 240 + ((hash >> 2) % 360);

  return {
    index: idx,
    ...spec,
    rotDeg,
    tiltXDeg,
    tiltYDeg,
    skewDeg,
    hueDeg,
    shiftX,
    shiftY,
    holdScale,
    freqMs,
  };
}

export const INTERACTIVE_EVENTS_CSS = `
.ev-stage {
  position: relative;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  cursor: pointer;
}
.ev-mount {
  position: relative;
  z-index: 2;
  transition: transform 0.2s cubic-bezier(0.22, 1.35, 0.36, 1), filter 0.2s ease;
  will-change: transform, filter;
}

/* Unique per-mode Press-and-Hold physical animations driven by per-element CSS custom vars */
.ev-stage[data-ev="shockwave"].is-holding .ev-mount {
  transform: scale(calc(1 + var(--hold-pct, 0) * 0.14)) translate(calc(var(--ev-dx, 4px) * var(--hold-pct, 0)), calc(var(--ev-dy, -4px) * var(--hold-pct, 0)));
  filter: drop-shadow(0 0 16px var(--ev-accent));
}
.ev-stage[data-ev="plasma"].is-holding .ev-mount {
  animation: evPlasmaBuzz var(--ev-freq, 260ms) steps(3) infinite;
}
.ev-stage[data-ev="flip3d"].is-holding .ev-mount {
  transform: perspective(540px) rotateX(calc(var(--ev-tx, 20deg) * var(--hold-pct, 0))) rotateY(calc(var(--ev-ty, -22deg) * var(--hold-pct, 0))) scale(calc(1 - var(--hold-pct, 0) * 0.08));
}
.ev-stage[data-ev="glitch"].is-holding .ev-mount,
.ev-stage[data-ev="glitch"].is-clicked .ev-mount {
  animation: evGlitch 0.32s steps(2) infinite;
}
.ev-stage[data-ev="radar"].is-holding .ev-mount {
  transform: scale(calc(1 - var(--hold-pct, 0) * 0.06));
  filter: hue-rotate(calc(var(--ev-hue, 30deg) * var(--hold-pct, 0))) drop-shadow(0 0 12px var(--ev-accent));
}
.ev-stage[data-ev="vortex"].is-holding .ev-mount {
  transform: scale(calc(1 - var(--hold-pct, 0) * 0.16)) rotate(calc(var(--ev-rot, 180deg) * var(--hold-pct, 0) * 3));
}
.ev-stage[data-ev="cyber-latch"].is-holding .ev-mount {
  transform: skewX(calc(var(--ev-skew, 8deg) * var(--hold-pct, 0))) scaleX(calc(1 - var(--hold-pct, 0) * 0.12));
  filter: contrast(1.25);
}
.ev-stage[data-ev="prism"].is-holding .ev-mount {
  transform: perspective(500px) rotateY(calc(var(--ev-ty, 18deg) * var(--hold-pct, 0))) scale(calc(1 + var(--hold-pct, 0) * 0.1));
  filter: hue-rotate(calc(240deg * var(--hold-pct, 0))) saturate(1.5);
}
.ev-stage[data-ev="catapult"].is-holding .ev-mount {
  transform: translateY(calc(14px * var(--hold-pct, 0))) scaleX(calc(1 + var(--hold-pct, 0) * 0.2)) scaleY(calc(1 - var(--hold-pct, 0) * 0.24));
}
.ev-stage[data-ev="laser-lock"].is-holding .ev-mount {
  transform: scale(calc(0.95 + var(--hold-pct, 0) * 0.12)) rotate(calc(var(--ev-rot, 12deg) * 0.25 * var(--hold-pct, 0)));
  filter: drop-shadow(0 0 14px var(--ev-accent));
}
.ev-stage[data-ev="matrix-burst"].is-holding .ev-mount {
  animation: evMatrixPulse 0.28s steps(2) infinite;
}
.ev-stage[data-ev="seismic"].is-holding .ev-mount {
  animation: evSeismic 0.12s linear infinite;
}
.ev-stage[data-ev="orbit-surge"].is-holding .ev-mount {
  transform: scale(calc(1 - var(--hold-pct, 0) * 0.1)) rotate(calc(var(--ev-rot, -16deg) * var(--hold-pct, 0)));
  filter: drop-shadow(0 0 18px var(--ev-sec));
}
.ev-stage[data-ev="neon-strobe"].is-holding .ev-mount {
  animation: evStrobe 0.24s steps(2) infinite;
}
.ev-stage[data-ev="gravity-well"].is-holding .ev-mount {
  transform: scale(calc(1 - var(--hold-pct, 0) * 0.24)) rotate(calc(var(--ev-rot, 24deg) * var(--hold-pct, 0)));
  filter: contrast(1.35) brightness(0.92);
}
.ev-stage[data-ev="crystal-shard"].is-holding .ev-mount {
  transform: perspective(500px) skewY(calc(var(--ev-skew, -8deg) * var(--hold-pct, 0))) scale(calc(1 + var(--hold-pct, 0) * 0.08));
  filter: drop-shadow(0 0 14px var(--ev-accent)) brightness(1.18);
}
.ev-stage[data-ev="sonic-eq"].is-holding .ev-mount {
  animation: evEqBounce 0.26s ease-in-out infinite alternate;
}
.ev-stage[data-ev="portal-warp"].is-holding .ev-mount {
  transform: perspective(420px) translateZ(calc(80px * var(--hold-pct, 0))) rotate(calc(var(--ev-rot, 22deg) * var(--hold-pct, 0)));
  filter: hue-rotate(calc(180deg * var(--hold-pct, 0)));
}
.ev-stage[data-ev="brutal-stamp"].is-holding .ev-mount {
  transform: translate(calc(var(--ev-dx, 6px) * var(--hold-pct, 0)), calc(var(--ev-dy, 6px) * var(--hold-pct, 0))) rotate(calc(var(--ev-rot, -10deg) * 0.4 * var(--hold-pct, 0)));
}
.ev-stage[data-ev="ripple-tide"].is-holding .ev-mount {
  animation: evLiquidWobble 0.48s ease-in-out infinite alternate;
}
.ev-stage[data-ev="gyro-rpm"].is-holding .ev-mount {
  animation: evGyroSpin 0.42s linear infinite;
}
.ev-stage[data-ev="quantum-split"].is-holding .ev-mount {
  animation: evQuantum 0.34s ease-in-out infinite alternate;
}
.ev-stage[data-ev="arc-spark"].is-holding .ev-mount {
  animation: evPlasmaBuzz 0.18s steps(2) infinite;
}
.ev-stage[data-ev="reactor-core"].is-holding .ev-mount {
  transform: scale(calc(1 + var(--hold-pct, 0) * 0.14));
  filter: brightness(calc(1 + var(--hold-pct, 0) * 0.65)) saturate(1.7) drop-shadow(0 0 20px #FACC15);
}
.ev-stage[data-ev="origami-fold"].is-holding .ev-mount {
  transform: perspective(460px) rotateX(calc(var(--ev-tx, 26deg) * var(--hold-pct, 0))) skewY(calc(var(--ev-skew, 9deg) * var(--hold-pct, 0)));
}
.ev-stage[data-ev="heartbeat-ekg"].is-holding .ev-mount {
  animation: evHeartbeat 0.52s ease-in-out infinite;
}
.ev-stage[data-ev="levitate-float"].is-holding .ev-mount {
  transform: translateY(calc(-16px * var(--hold-pct, 0))) rotate(calc(var(--ev-rot, 8deg) * 0.3 * var(--hold-pct, 0)));
  filter: drop-shadow(0 16px 14px rgba(0, 0, 0, 0.35));
}
.ev-stage[data-ev="iris-aperture"].is-holding .ev-mount {
  transform: scale(calc(1 - var(--hold-pct, 0) * 0.15));
  filter: contrast(1.2) drop-shadow(0 0 12px var(--ev-accent));
}
.ev-stage[data-ev="hologram-scan"].is-holding .ev-mount {
  opacity: calc(1 - var(--hold-pct, 0) * 0.25);
  filter: drop-shadow(-3px 0 0 var(--ev-sec)) drop-shadow(3px 0 0 var(--ev-accent));
}
.ev-stage[data-ev="spring-pendulum"].is-holding .ev-mount {
  animation: evPendulum 0.56s ease-in-out infinite alternate;
}
.ev-stage[data-ev="magnet-repel"].is-holding .ev-mount {
  transform: translate(calc(var(--ev-dx, 8px) * var(--hold-pct, 0)), calc(var(--ev-dy, -8px) * var(--hold-pct, 0))) rotate(calc(var(--ev-rot, 14deg) * var(--hold-pct, 0)));
}
.ev-stage[data-ev="mirror-flip"].is-holding .ev-mount {
  animation: evMirrorSpin 0.65s ease-in-out infinite;
}
.ev-stage[data-ev="pixel-step"].is-holding .ev-mount {
  animation: evPixelHop 0.32s steps(4) infinite;
}
.ev-stage[data-ev="aurora-wave"].is-holding .ev-mount {
  transform: scale(calc(1 + var(--hold-pct, 0) * 0.08)) translateY(calc(-8px * var(--hold-pct, 0)));
  filter: hue-rotate(calc(var(--ev-hue, 60deg) * var(--hold-pct, 0))) saturate(1.4);
}
.ev-stage[data-ev="compression-press"].is-holding .ev-mount {
  transform: scaleX(calc(1 - var(--hold-pct, 0) * 0.26)) scaleY(calc(1 + var(--hold-pct, 0) * 0.18));
}
.ev-stage[data-ev="nova-flare"].is-holding .ev-mount {
  transform: scale(calc(1 + var(--hold-pct, 0) * 0.18)) rotate(calc(var(--ev-rot, 15deg) * var(--hold-pct, 0)));
  filter: brightness(calc(1 + var(--hold-pct, 0) * 0.5)) drop-shadow(0 0 22px var(--ev-accent));
}

/* Click & Release Animations */
.ev-stage.is-clicked .ev-mount {
  animation: evParametricClick 0.48s cubic-bezier(0.22, 1.4, 0.36, 1);
}
.ev-stage[data-ev="flip3d"].is-clicked .ev-mount,
.ev-stage[data-ev="mirror-flip"].is-clicked .ev-mount {
  animation: evFlip3d 0.52s cubic-bezier(0.22, 1.3, 0.36, 1);
}
.ev-stage[data-ev="catapult"].is-clicked .ev-mount,
.ev-stage[data-ev="catapult"].is-overdrive .ev-mount {
  animation: evCatapult 0.52s cubic-bezier(0.22, 1.45, 0.36, 1);
}
.ev-stage[data-ev="quantum-split"].is-clicked .ev-mount {
  animation: evQuantum 0.42s ease;
}
.ev-stage[data-ev="brutal-stamp"].is-clicked .ev-mount {
  animation: evStamp 0.36s cubic-bezier(0.2, 1.4, 0.4, 1);
}
.ev-stage.is-overdrive .ev-mount {
  animation: evOverdriveBoom 0.62s cubic-bezier(0.22, 1.45, 0.36, 1);
}

/* Live Mode-Specific Hold Visual Overlays */
.ev-fx-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}
.ev-radar-beam {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 240px;
  height: 240px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 0deg 260deg, var(--ev-accent) 360deg);
  opacity: 0.42;
  animation: evRotateSlow 0.85s linear infinite;
}
.ev-shutter-l,
.ev-shutter-r {
  position: absolute;
  top: 0;
  bottom: 0;
  background: linear-gradient(90deg, var(--ev-accent), transparent);
  opacity: 0.28;
  transition: width 0.08s linear;
}
.ev-shutter-l { left: 0; }
.ev-shutter-r { right: 0; background: linear-gradient(270deg, var(--ev-sec), transparent); }
.ev-prism-sweep {
  position: absolute;
  inset: -40%;
  background: linear-gradient(120deg, transparent 35%, rgba(255,255,255,0.45) 48%, var(--ev-accent) 52%, var(--ev-sec) 56%, transparent 68%);
  animation: evSweepDiag 0.65s linear infinite;
}
.ev-scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, transparent 0 4px, rgba(255,255,255,0.12) 4px 6px);
  animation: evScanMove 0.35s linear infinite;
}
.ev-eq-wrap {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 26px;
  height: 36px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 5px;
  pointer-events: none;
  z-index: 1;
}
.ev-eq-bar {
  width: 6px;
  border-radius: 3px 3px 0 0;
  background: linear-gradient(180deg, var(--ev-sec), var(--ev-accent));
  animation: evEqBar 0.28s ease-in-out infinite alternate;
}
.ev-orbit-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  box-shadow: 0 0 10px currentColor;
  animation: evOrbitAround 0.72s linear infinite;
}
.ev-iris-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 2.5px dashed var(--ev-accent);
  transform: translate(-50%, -50%);
  transition: width 0.08s linear, height 0.08s linear;
}
.ev-nova-star {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 140px;
  height: 140px;
  transform: translate(-50%, -50%);
  background:
    radial-gradient(circle, var(--ev-accent) 0%, transparent 55%),
    conic-gradient(from 0deg, var(--ev-sec), transparent 30deg, var(--ev-accent) 90deg, transparent 120deg, var(--ev-sec) 180deg, transparent 210deg, var(--ev-accent) 270deg, transparent 300deg);
  clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%);
  animation: evRotateSlow 0.9s linear infinite;
}

/* Expanding Shockwave Ring */
.ev-ring {
  position: absolute;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2.5px solid var(--ev-accent, #E0313F);
  pointer-events: none;
  z-index: 3;
  transform: translate(-50%, -50%) scale(0.3);
  animation: evRingBurst 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.ev-ring-diamond {
  border-radius: 4px;
  transform: translate(-50%, -50%) rotate(45deg) scale(0.3);
  animation: evRingDiamond 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Hold Progress Halo */
.ev-charge-bar {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--ev-accent, #E0313F), var(--ev-sec, #38BDF8));
  pointer-events: none;
  z-index: 4;
  transition: opacity 0.18s ease;
}

/* Particle Sparks */
.ev-spark {
  position: absolute;
  pointer-events: none;
  z-index: 4;
  animation: evSparkFly 0.62s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.ev-spark-circle { width: 7px; height: 7px; border-radius: 50%; }
.ev-spark-diamond { width: 7px; height: 7px; transform: rotate(45deg); }
.ev-spark-bar { width: 11px; height: 3px; border-radius: 2px; }
.ev-spark-cross {
  width: 8px;
  height: 8px;
  clip-path: polygon(35% 0, 65% 0, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0 65%, 0 35%, 35% 35%);
}

/* Laser Corner Reticles during Hold / Latch */
.ev-reticle {
  position: absolute;
  inset: 8px;
  pointer-events: none;
  z-index: 3;
  opacity: 0;
  transition: opacity 0.16s ease, inset 0.16s ease;
}
.ev-stage.is-holding .ev-reticle,
.ev-stage.is-latched .ev-reticle {
  opacity: 1;
  inset: 12px;
}
.ev-reticle::before,
.ev-reticle::after {
  content: "";
  position: absolute;
  width: 14px;
  height: 14px;
  border: 2px solid var(--ev-accent, #E0313F);
}
.ev-reticle::before { top: 0; left: 0; border-right: 0; border-bottom: 0; }
.ev-reticle::after { bottom: 0; right: 0; border-left: 0; border-top: 0; }

@keyframes evParametricClick {
  0% { transform: scale(var(--ev-scale, 0.9)) rotate(calc(var(--ev-rot, 10deg) * -0.35)); }
  45% { transform: translate(var(--ev-dx, 4px), calc(var(--ev-dy, -6px) * 0.7)) scale(1.08) rotate(calc(var(--ev-rot, 10deg) * 0.25)); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}
@keyframes evPlasmaBuzz {
  0% { transform: translate(-2px, 1px) skewX(var(--ev-skew, 4deg)); filter: drop-shadow(0 0 12px var(--ev-accent)); }
  50% { transform: translate(2px, -2px) skewX(calc(var(--ev-skew, 4deg) * -1)); filter: drop-shadow(0 0 18px var(--ev-sec)) brightness(1.3); }
  100% { transform: translate(0, 0); }
}
@keyframes evMatrixPulse {
  0%, 100% { filter: hue-rotate(0deg) contrast(1.2); transform: translateY(0); }
  50% { filter: hue-rotate(var(--ev-hue, 50deg)) contrast(1.5) drop-shadow(0 0 12px #22C55E); transform: translateY(-2px); }
}
@keyframes evStrobe {
  0%, 100% { filter: drop-shadow(0 0 14px var(--ev-accent)) brightness(1.25); transform: scale(1.05); }
  50% { filter: drop-shadow(0 0 18px var(--ev-sec)) brightness(0.92); transform: scale(0.96); }
}
@keyframes evEqBounce {
  0% { transform: scaleY(0.88) scaleX(1.08); }
  100% { transform: scaleY(1.12) scaleX(0.94); }
}
@keyframes evLiquidWobble {
  0% { transform: scale(1.08, 0.92) rotate(calc(var(--ev-rot, 6deg) * -0.4)); }
  100% { transform: scale(0.92, 1.08) rotate(calc(var(--ev-rot, 6deg) * 0.4)); }
}
@keyframes evHeartbeat {
  0%, 100% { transform: scale(1); }
  18% { transform: scale(1.14); filter: drop-shadow(0 0 14px #EF4444); }
  34% { transform: scale(0.97); }
  52% { transform: scale(1.18); filter: drop-shadow(0 0 20px #EF4444); }
}
@keyframes evPendulum {
  0% { transform: rotate(calc(var(--ev-rot, 16deg) * -1)) translateX(-6px); }
  100% { transform: rotate(var(--ev-rot, 16deg)) translateX(6px); }
}
@keyframes evMirrorSpin {
  0% { transform: perspective(500px) rotateY(0deg); }
  50% { transform: perspective(500px) rotateY(180deg) scale(1.06); }
  100% { transform: perspective(500px) rotateY(360deg); }
}
@keyframes evPixelHop {
  0% { transform: translate(0, 0); }
  25% { transform: translate(var(--ev-dx, 4px), -8px); }
  50% { transform: translate(0, -12px); }
  75% { transform: translate(calc(var(--ev-dx, 4px) * -1), -6px); }
}
@keyframes evRotateSlow {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
@keyframes evSweepDiag {
  from { transform: translateX(-65%); }
  to { transform: translateX(65%); }
}
@keyframes evScanMove {
  from { background-position: 0 0; }
  to { background-position: 0 12px; }
}
@keyframes evEqBar {
  from { height: 22%; }
  to { height: 100%; }
}
@keyframes evOrbitAround {
  from { transform: translate(-50%, -50%) rotate(0deg) translateX(52px) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg) translateX(52px) rotate(-360deg); }
}
@keyframes evRingBurst {
  0% { opacity: 0.95; transform: translate(-50%, -50%) scale(0.35); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(4.2); }
}
@keyframes evRingDiamond {
  0% { opacity: 0.95; transform: translate(-50%, -50%) rotate(45deg) scale(0.35); }
  100% { opacity: 0; transform: translate(-50%, -50%) rotate(135deg) scale(3.9); }
}
@keyframes evSparkFly {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) translate(0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate(var(--tx, 40px), var(--ty, -40px)) scale(0.15) rotate(160deg);
  }
}
@keyframes evFlip3d {
  0% { transform: perspective(600px) rotateY(0) scale(1); }
  45% { transform: perspective(600px) rotateY(190deg) scale(1.1); }
  100% { transform: perspective(600px) rotateY(360deg) scale(1); }
}
@keyframes evGlitch {
  0% { transform: translate(0, 0) skewX(0); filter: hue-rotate(0deg); }
  25% { transform: translate(-4px, 2px) skewX(8deg); filter: hue-rotate(80deg) saturate(1.8); }
  50% { transform: translate(4px, -2px) skewX(-6deg); }
  75% { transform: translate(-2px, -1px) skewX(4deg); filter: hue-rotate(-70deg); }
  100% { transform: translate(0, 0) skewX(0); }
}
@keyframes evSeismic {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(-4px, 3px); }
  50% { transform: translate(4px, -3px); }
  75% { transform: translate(-3px, -2px); }
}
@keyframes evGyroSpin {
  from { transform: rotate(0deg) scale(0.95); }
  to { transform: rotate(360deg) scale(0.95); }
}
@keyframes evCatapult {
  0% { transform: scale(1.18, 0.8); }
  45% { transform: translateY(-18px) scale(0.92, 1.12); }
  75% { transform: translateY(3px) scale(1.04, 0.96); }
  100% { transform: translateY(0) scale(1, 1); }
}
@keyframes evQuantum {
  0% { opacity: 1; transform: translateX(0); }
  35% { opacity: 0.35; transform: translateX(-14px) skewX(-16deg); filter: blur(1.5px); }
  70% { opacity: 0.7; transform: translateX(10px) skewX(10deg); }
  100% { opacity: 1; transform: translateX(0); filter: blur(0); }
}
@keyframes evStamp {
  0% { transform: scale(1.24) rotate(-5deg); }
  50% { transform: scale(0.88) rotate(2deg); }
  100% { transform: scale(1) rotate(0deg); }
}
@keyframes evOverdriveBoom {
  0% { transform: scale(0.84); filter: brightness(1.7); }
  40% { transform: scale(1.14) rotate(calc(var(--ev-rot, 12deg) * 0.25)); filter: brightness(1.35) saturate(1.4); }
  100% { transform: scale(1); filter: brightness(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ev-mount, .ev-ring, .ev-spark, .ev-radar-beam, .ev-prism-sweep, .ev-scanlines, .ev-eq-bar, .ev-orbit-dot, .ev-nova-star {
    animation: none !important;
    transition: none !important;
  }
}
`;

export const STANDALONE_EVENT_RUNTIME_JS = `<script>
(function(){
  var stages = document.querySelectorAll('[class*="-stage"]');
  stages.forEach(function(stage){
    var mount = stage.querySelector('[class*="-mount"]') || stage;
    var holdTimer = 0;
    var holdStart = 0;
    var holding = false;
    var firedHold = false;
    var clicks = 0;

    var bar = document.createElement('div');
    bar.style.cssText = 'position:absolute;left:0;bottom:0;height:3px;width:0%;background:linear-gradient(90deg,var(--ui-primary,#E0313F),var(--ui-secondary,#38BDF8));pointer-events:none;transition:opacity .15s;z-index:10;';
    stage.appendChild(bar);

    var badge = document.createElement('div');
    badge.style.cssText = 'position:absolute;bottom:8px;right:10px;font:700 10px/1 monospace;padding:4px 7px;background:rgba(17,18,22,.82);color:#fff;border:1px solid rgba(255,255,255,.18);pointer-events:none;z-index:10;letter-spacing:.08em;text-transform:uppercase;';
    badge.textContent = stage.getAttribute('data-event-mode') ? (stage.getAttribute('data-event-mode').toUpperCase() + ' · HOLD') : 'CLICK / HOLD';
    stage.appendChild(badge);

    function spawnBurst(cx, cy, count, big){
      var rect = stage.getBoundingClientRect();
      var x = cx - rect.left;
      var y = cy - rect.top;
      var ring = document.createElement('span');
      ring.style.cssText = 'position:absolute;left:'+x+'px;top:'+y+'px;width:28px;height:28px;border-radius:50%;border:2px solid var(--ui-primary,#E0313F);transform:translate(-50%,-50%) scale(.4);opacity:1;pointer-events:none;transition:transform .55s cubic-bezier(.16,1,.3,1),opacity .55s ease;z-index:9;';
      stage.appendChild(ring);
      requestAnimationFrame(function(){
        ring.style.transform = 'translate(-50%,-50%) scale('+(big?5:3.4)+')';
        ring.style.opacity = '0';
      });
      setTimeout(function(){ ring.remove(); }, 600);

      for(var i=0;i<count;i++){
        var sp = document.createElement('span');
        var ang = (Math.PI*2/count)*i + Math.random()*0.4;
        var dist = (big ? 78 : 48) + Math.random()*28;
        sp.style.cssText = 'position:absolute;left:'+x+'px;top:'+y+'px;width:6px;height:6px;border-radius:50%;background:'+(i%2===0?'var(--ui-primary,#E0313F)':'var(--ui-secondary,#38BDF8)')+';transform:translate(-50%,-50%);opacity:1;pointer-events:none;transition:transform .55s cubic-bezier(.16,1,.3,1),opacity .55s ease;z-index:9;';
        stage.appendChild(sp);
        (function(el, a, d){
          requestAnimationFrame(function(){
            el.style.transform = 'translate(-50%,-50%) translate('+(Math.cos(a)*d)+'px,'+(Math.sin(a)*d)+'px) scale(.2)';
            el.style.opacity = '0';
          });
        })(sp, ang, dist);
        setTimeout(function(el){ el.remove(); }, 600, sp);
      }
    }

    function stopHold(ev){
      if(!holding) return;
      holding = false;
      cancelAnimationFrame(holdTimer);
      stage.removeAttribute('data-event-state');
      stage.style.setProperty('--hold-pct', '0');
      bar.style.opacity = '0';
      setTimeout(function(){ bar.style.width = '0%'; }, 180);

      if(firedHold){
        stage.setAttribute('data-event-state', 'overdrive');
        mount.style.transform = 'scale(1.1)';
        badge.textContent = 'OVERDRIVE x' + clicks;
        spawnBurst(ev.clientX, ev.clientY, 12, true);
        setTimeout(function(){ mount.style.transform = ''; stage.removeAttribute('data-event-state'); }, 450);
      } else {
        clicks++;
        stage.setAttribute('data-event-state', 'clicked');
        badge.textContent = 'EVENT x' + clicks;
        spawnBurst(ev.clientX, ev.clientY, 7, false);
        setTimeout(function(){ stage.removeAttribute('data-event-state'); }, 420);
      }
    }

    stage.addEventListener('pointerdown', function(){
      holding = true;
      firedHold = false;
      holdStart = performance.now();
      bar.style.opacity = '1';
      stage.setAttribute('data-event-state', 'holding');
      function tick(now){
        if(!holding) return;
        var p = Math.min(1, (now - holdStart) / 520);
        stage.style.setProperty('--hold-pct', p.toFixed(3));
        bar.style.width = (p * 100).toFixed(1) + '%';
        badge.textContent = p >= 1 ? 'RELEASE BLAST!' : 'HOLD ' + Math.round(p * 100) + '%';
        if(p >= 1 && !firedHold){
          firedHold = true;
          clicks++;
        }
        holdTimer = requestAnimationFrame(tick);
      }
      holdTimer = requestAnimationFrame(tick);
    });

    stage.addEventListener('pointerup', stopHold);
    stage.addEventListener('pointerleave', function(ev){ if(holding) stopHold(ev); });
    stage.addEventListener('pointercancel', stopHold);
  });
})();
</script>`;
