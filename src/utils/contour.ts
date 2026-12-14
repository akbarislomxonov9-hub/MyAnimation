function hash2D(ix: number, iy: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number, scale: number): number {
  const sx = x / scale;
  const sy = y / scale;
  const x0 = Math.floor(sx);
  const y0 = Math.floor(sy);
  const fx = smoothstep(sx - x0);
  const fy = smoothstep(sy - y0);

  const v00 = hash2D(x0, y0);
  const v10 = hash2D(x0 + 1, y0);
  const v01 = hash2D(x0, y0 + 1);
  const v11 = hash2D(x0 + 1, y0 + 1);

  const nx0 = v00 + (v10 - v00) * fx;
  const nx1 = v01 + (v11 - v01) * fx;
  return nx0 + (nx1 - nx0) * fy;
}

function fbm(x: number, y: number): number {
  return (
    valueNoise(x, y, 260) * 0.65 +
    valueNoise(x + 137.4, y + 83.2, 120) * 0.25 +
    valueNoise(x + 419.1, y + 271.7, 55) * 0.1
  );
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function buildContourDataUrl(): string {
  const W = 1440;
  const H = 900;
  const step = 12;
  const cols = W / step; // 120
  const rows = H / step; // 75

  const field = new Float32Array((cols + 1) * (rows + 1));
  for (let r = 0; r <= rows; r++) {
    const y = r * step;
    for (let c = 0; c <= cols; c++) {
      const x = c * step;
      field[r * (cols + 1) + c] = fbm(x, y);
    }
  }

  // 4 opacity groups: .18, .36, .55, .75
  const paths: string[][] = [[], [], [], []];
  const opacities = [0.18, 0.36, 0.55, 0.75];

  const interp = (a: number, b: number, iso: number): number => {
    const d = b - a;
    if (Math.abs(d) < 1e-6) return 0.5;
    return clamp01((iso - a) / d);
  };

  for (let isoIdx = 0; isoIdx <= 17; isoIdx++) {
    const iso = 0.3 + isoIdx * 0.03;
    if (iso > 0.801) break;

    for (let r = 0; r < rows; r++) {
      const y0 = r * step;
      const y1 = y0 + step;
      for (let c = 0; c < cols; c++) {
        const x0 = c * step;
        const x1 = x0 + step;

        const cx = x0 + step * 0.5;
        const cy = y0 + step * 0.5;
        const dx = (cx - 720) / 720;
        const dy = (cy - 450) / 450;
        const w = clamp01((Math.max(Math.abs(dx) * 1.05, Math.abs(dy) * 0.6) - 0.35) / 0.5);
        if (w <= 0.05) continue;

        const tl = field[r * (cols + 1) + c];
        const tr = field[r * (cols + 1) + c + 1];
        const br = field[(r + 1) * (cols + 1) + c + 1];
        const bl = field[(r + 1) * (cols + 1) + c];

        let mask = 0;
        if (tl >= iso) mask |= 8;
        if (tr >= iso) mask |= 4;
        if (br >= iso) mask |= 2;
        if (bl >= iso) mask |= 1;

        if (mask === 0 || mask === 15) continue;

        // Edge points: 0=top, 1=right, 2=bottom, 3=left
        const pt = (edge: number): [number, number] => {
          switch (edge) {
            case 0:
              return [x0 + step * interp(tl, tr, iso), y0];
            case 1:
              return [x1, y0 + step * interp(tr, br, iso)];
            case 2:
              return [x0 + step * interp(bl, br, iso), y1];
            default:
              return [x0, y0 + step * interp(tl, bl, iso)];
          }
        };

        const addSeg = (eA: number, eB: number) => {
          const [ax, ay] = pt(eA);
          const [bx, by] = pt(eB);
          const g = Math.min(3, Math.floor(((w - 0.05) / 0.95) * 4));
          paths[g].push(`M${ax.toFixed(1)},${ay.toFixed(1)}L${bx.toFixed(1)},${by.toFixed(1)}`);
        };

        switch (mask) {
          case 1:
          case 14:
            addSeg(3, 2);
            break;
          case 2:
          case 13:
            addSeg(2, 1);
            break;
          case 3:
          case 12:
            addSeg(3, 1);
            break;
          case 4:
          case 11:
            addSeg(0, 1);
            break;
          case 5: {
            const center = (tl + tr + br + bl) * 0.25;
            if (center >= iso) {
              addSeg(3, 0);
              addSeg(2, 1);
            } else {
              addSeg(3, 2);
              addSeg(0, 1);
            }
            break;
          }
          case 6:
          case 9:
            addSeg(0, 2);
            break;
          case 7:
          case 8:
            addSeg(3, 0);
            break;
          case 10: {
            const center = (tl + tr + br + bl) * 0.25;
            if (center >= iso) {
              addSeg(0, 1);
              addSeg(3, 2);
            } else {
              addSeg(3, 0);
              addSeg(2, 1);
            }
            break;
          }
        }
      }
    }
  }

  const groups = paths
    .map((segs, idx) => {
      if (segs.length === 0) return '';
      return `<g stroke="#9AA0A6" stroke-width="1" stroke-linecap="round" fill="none" stroke-opacity="${opacities[idx]}"><path d="${segs.join('')}"/></g>`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">${groups}</svg>`;
  const encoded = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${encoded}`;
}
