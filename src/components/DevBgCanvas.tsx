import { useEffect, useRef } from 'react';

const HACKER_TOKENS = [
  '0x404',
  'Akow',
  '@1slomkhanow',
  '@Akbarbek_busines',
  '@Islomxonow',
  'ROOT://',
  '010110',
  'SSH_AUTH',
  '0xE0313F',
  'KERNEL()',
  'BYPASS',
  'async fn',
  'vec2()',
  'cipher[]',
  'SYS::08',
  'DECRYPT',
  '<HTML5/>',
  'smoothstep',
  'TRACE_OK',
];

interface DriftNode {
  bx: number;
  by: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  driftSpeed: number;
  text: string;
  alpha: number;
  tone: 'dark' | 'red' | 'green';
  size: number;
}

export default function DevBgCanvas({
  pointerNormRef,
  siteTheme = 'light',
}: {
  pointerNormRef?: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  siteTheme?: 'light' | 'dark';
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(siteTheme);
  themeRef.current = siteTheme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    const nodes: DriftNode[] = Array.from({ length: 64 }, (_, i) => ({
      bx: (i * 0.6180339) % 1,
      by: Math.random(),
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      driftSpeed: 0.016 + (i % 5) * 0.007,
      text: HACKER_TOKENS[i % HACKER_TOKENS.length],
      alpha: 0.22 + (i % 4) * 0.07,
      tone: i % 5 === 0 ? 'red' : i % 4 === 0 ? 'green' : 'dark',
      size: 10 + (i % 3) * 1.5,
    }));

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = 'middle';

      const pActive = pointerNormRef?.current.active ?? false;
      const ptrX = (pointerNormRef?.current.x ?? 0.5) * width;
      const ptrY = (pointerNormRef?.current.y ?? 0.5) * height;
      const influenceR = Math.min(width, height) * 0.42;

      // Cursor-reactive cyber radar crosshair + radial grid vectors in background
      if (!reduced && pActive) {
        ctx.save();
        ctx.strokeStyle = 'rgba(224, 49, 63, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ptrX, ptrY, influenceR * 0.48, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(22, 163, 74, 0.14)';
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(ptrX, ptrY, influenceR * 0.78, now * 0.0005, now * 0.0005 + Math.PI * 1.5);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < nodes.length; i++) {
        const g = nodes[i];
        if (!reduced) {
          g.by -= g.driftSpeed * dt;
          if (g.by < -0.06) {
            g.by = 1.06;
            g.bx = Math.random();
            g.ox = 0;
            g.oy = 0;
            g.vx = 0;
            g.vy = 0;
          }
        }

        const basePx = g.bx * width;
        const basePy = g.by * height;

        // Strong spring-repel field around cursor so background visibly shifts & ripples!
        if (!reduced && pActive) {
          const dx = basePx + g.ox - ptrX;
          const dy = basePy + g.oy - ptrY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < influenceR) {
            const force = (1 - dist / influenceR) * 34;
            g.vx += (dx / dist) * force * dt * 26;
            g.vy += (dy / dist) * force * dt * 26;
          }
        }

        g.vx = (g.vx - g.ox * 0.07) * 0.86;
        g.vy = (g.vy - g.oy * 0.07) * 0.86;
        g.ox += g.vx;
        g.oy += g.vy;

        const px = basePx + g.ox;
        const py = basePy + g.oy;

        // Keep center face portrait zone clean
        const cx = (px - width * 0.5) / (width * 0.30);
        const cy = (py - height * 0.5) / (height * 0.38);
        const centerDist = Math.hypot(cx, cy);
        if (centerDist < 0.72) continue;

        const fade = Math.min(1, (centerDist - 0.72) / 0.5);
        const speedGlow = Math.min(0.45, Math.hypot(g.vx, g.vy) * 0.04);
        const a = Math.min(0.95, (g.alpha + speedGlow) * fade);

        // Draw short hacker link line back toward origin when displaced by cursor
        const disp = Math.hypot(g.ox, g.oy);
        if (disp > 4) {
          ctx.strokeStyle =
            g.tone === 'red'
              ? `rgba(224, 49, 63, ${(a * 0.45).toFixed(3)})`
              : `rgba(22, 163, 74, ${(a * 0.38).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(basePx, basePy);
          ctx.lineTo(px, py);
          ctx.stroke();
        }

        ctx.font = `700 ${g.size}px "JB Mono", monospace`;
        if (g.tone === 'red') {
          ctx.fillStyle = `rgba(224, 49, 63, ${a.toFixed(3)})`;
        } else if (g.tone === 'green') {
          ctx.fillStyle =
            themeRef.current === 'dark'
              ? `rgba(74, 222, 128, ${a.toFixed(3)})`
              : `rgba(21, 128, 61, ${a.toFixed(3)})`;
        } else {
          ctx.fillStyle =
            themeRef.current === 'dark'
              ? `rgba(226, 232, 240, ${(a * 0.72).toFixed(3)})`
              : `rgba(17, 16, 18, ${(a * 0.75).toFixed(3)})`;
        }
        ctx.fillText(g.text, px, py);
      }

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pointerNormRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
