import { useEffect, useRef } from 'react';

const TOKENS = [
  'const',
  'async',
  'await',
  'vec2',
  '0xE0313F',
  '<T>',
  '=>',
  '{ }',
  'fn()',
  'u_trail',
  '01101',
  'return',
  'struct',
  '::sys',
  '[08]',
  'smoothstep()',
];

interface DriftGlyph {
  x: number;
  y: number;
  vy: number;
  text: string;
  alpha: number;
  isRed: boolean;
  size: number;
}

export default function DevBgCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    const glyphs: DriftGlyph[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.014 + (i % 5) * 0.005,
      text: TOKENS[i % TOKENS.length],
      alpha: 0.14 + (i % 4) * 0.06,
      isRed: i % 6 === 0,
      size: 10 + (i % 3),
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

      for (const g of glyphs) {
        if (!reduced) {
          g.y -= g.vy * dt;
          if (g.y < -0.05) {
            g.y = 1.05;
            g.x = Math.random();
          }
        }

        const px = g.x * width;
        const py = g.y * height;

        // Keep central portrait zone clean
        const dx = (px - width * 0.5) / (width * 0.34);
        const dy = (py - height * 0.5) / (height * 0.42);
        const centerDist = Math.hypot(dx, dy);
        if (centerDist < 0.72) continue;

        const fade = Math.min(1, (centerDist - 0.72) / 0.55);
        ctx.font = `600 ${g.size}px "JB Mono", monospace`;
        ctx.fillStyle = g.isRed
          ? `rgba(224, 49, 63, ${(g.alpha * fade).toFixed(3)})`
          : `rgba(77, 74, 78, ${(g.alpha * fade).toFixed(3)})`;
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
