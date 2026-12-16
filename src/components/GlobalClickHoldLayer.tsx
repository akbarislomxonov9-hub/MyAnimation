import { useEffect, useRef } from 'react';

/**
 * Lightweight site-wide pointer feedback layer (outside .ev-stage cards and game canvases)
 * so pressing or pressing-and-holding any button, nav item, hero badge, or background
 * across the entire application emits an unmistakable Click pulse or Hold charge supernova.
 */
export default function GlobalClickHoldLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    interface Burst {
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
      color: string;
      particles: { ang: number; dist: number; speed: number; size: number; color: string }[];
    }

    const bursts: Burst[] = [];
    const holdState = { active: false, x: 0, y: 0, start: 0, pct: 0 };
    let raf = 0;

    const palette = ['#E0313F', '#38BDF8', '#10B981', '#F59E0B', '#A855F7'];

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      // Card stages already render 24 tailored Click/Hold effects; game canvases handle gameplay
      if (target?.closest('.ev-stage') || target?.tagName === 'CANVAS') {
        if (!target?.closest('#hero-wrap')) return;
      }
      holdState.active = true;
      holdState.x = e.clientX;
      holdState.y = e.clientY;
      holdState.start = performance.now();
      holdState.pct = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!holdState.active) return;
      holdState.x = e.clientX;
      holdState.y = e.clientY;
    };

    const spawn = (x: number, y: number, big: boolean) => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = big ? 14 : 7;
      const particles = Array.from({ length: count }, (_, i) => ({
        ang: (Math.PI * 2 * i) / count + Math.random() * 0.35,
        dist: 4,
        speed: (big ? 4.8 : 2.6) + Math.random() * 2.4,
        size: big ? 3.5 : 2.2,
        color: i % 2 === 0 ? color : '#FFFFFF',
      }));
      bursts.push({
        x,
        y,
        r: 8,
        maxR: big ? 96 : 46,
        alpha: 0.95,
        color,
        particles,
      });
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!holdState.active) return;
      const heldMs = performance.now() - holdState.start;
      holdState.active = false;
      spawn(e.clientX, e.clientY, heldMs >= 420);
      holdState.pct = 0;
    };

    const onPointerCancel = () => {
      holdState.active = false;
      holdState.pct = 0;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerCancel, { passive: true });

    const loop = (now: number) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (holdState.active) {
        const elapsed = now - holdState.start;
        if (elapsed > 140) {
          holdState.pct = Math.min(1, (elapsed - 140) / 380);
          const cx = holdState.x * dpr;
          const cy = holdState.y * dpr;
          const rad = (20 + holdState.pct * 18) * dpr;

          ctx.strokeStyle = 'rgba(224, 49, 63, 0.28)';
          ctx.lineWidth = 2.5 * dpr;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = holdState.pct >= 1 ? '#38BDF8' : '#E0313F';
          ctx.lineWidth = 3 * dpr;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * holdState.pct);
          ctx.stroke();
        }
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.r += (b.maxR - b.r) * 0.16;
        b.alpha *= 0.91;

        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(b.x * dpr, b.y * dpr, b.r * dpr, 0, Math.PI * 2);
        ctx.stroke();

        for (const p of b.particles) {
          p.dist += p.speed;
          p.speed *= 0.94;
          const px = (b.x + Math.cos(p.ang) * p.dist) * dpr;
          const py = (b.y + Math.sin(p.ang) * p.dist) * dpr;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (b.alpha < 0.04) bursts.splice(i, 1);
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
    />
  );
}
