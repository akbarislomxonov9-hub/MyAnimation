export type PieceId = 'visor' | 'mask' | 'hood' | 'sling' | 'shell';

export interface KitPiece {
  id: PieceId;
  name: string;
  specs: [string, string, string];
}

export const KIT_PIECES: Record<PieceId, KitPiece> = {
  visor: {
    id: 'visor',
    name: 'EYE FOCUS',
    specs: [
      'Centered in 1440x900 stage',
      'Repels UI planes on pointer move',
      '100% full original portrait frame',
    ],
  },
  mask: {
    id: 'mask',
    name: 'FULL FRAME PORTRAIT',
    specs: [
      'Original photo preserved uncut',
      'Zero cropping across L, S & P tiers',
      'Revealed beneath live WebGL code veil',
    ],
  },
  hood: {
    id: 'hood',
    name: 'DEV PROFILE',
    specs: [
      'Creative coder & builder',
      'GLSL + TypeScript architecture',
      'Full-viewport interactive hero',
    ],
  },
  sling: {
    id: 'sling',
    name: 'PEACE GESTURE',
    specs: [
      'Left-foreground V gesture intact',
      'Framed within clean HUD margins',
      'Dynamic multi-layer parallax',
    ],
  },
  shell: {
    id: 'shell',
    name: 'OBSIDIAN PUFFER',
    specs: [
      'High-contrast matte outerwear',
      'Layered over MONS wordmark',
      'Responsive scaling across screens',
    ],
  },
};

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

/**
 * Hit-tests zones of the intact 820x780 photograph centered at (310, 60)
 * inside 1440x900 design frame coordinates.
 */
export function hitTestKitPiece(fx: number, fy: number): KitPiece | null {
  // Outside the centered full photo box (310..1130, 60..840)
  if (fx < 310 || fx > 1130 || fy < 60 || fy > 840) {
    return null;
  }

  // 1. EYE FOCUS
  if (fx >= 635 && fx <= 905 && fy >= 285 && fy <= 395) {
    return KIT_PIECES.visor;
  }

  // 2. FULL FRAME PORTRAIT (lower face & chin)
  if (fx >= 635 && fx <= 895 && fy > 395 && fy <= 545) {
    return KIT_PIECES.mask;
  }

  // 3. DEV PROFILE (head & hair)
  const hx = (fx - 768) / 195;
  const hy = (fy - 270) / 230;
  if (hx * hx + hy * hy <= 1) {
    return KIT_PIECES.hood;
  }

  // 4. PEACE GESTURE (raised fingers on left side of photo)
  if (
    distToSegment(fx, fy, 330, 680, 520, 445) <= 54 ||
    distToSegment(fx, fy, 350, 710, 575, 550) <= 52
  ) {
    return KIT_PIECES.sling;
  }

  // 5. OBSIDIAN PUFFER (jacket/chest area)
  if (fy >= 540) {
    return KIT_PIECES.shell;
  }

  return KIT_PIECES.mask;
}
