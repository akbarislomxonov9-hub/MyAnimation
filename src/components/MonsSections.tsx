import { useEffect, useRef, useState } from 'react';
import HtmlAnimationStudio from './HtmlAnimationStudio';
import OfflineGamesSection from './OfflineGamesSection';
import UiverseGallerySection from './UiverseGallerySection';

type PhysicsPreset = 'magnetic' | 'lattice' | 'interference' | 'orbital';

const PHYSICS_PRESETS: {
  id: PhysicsPreset;
  index: string;
  name: string;
  metric: string;
  detail: string;
}[] = [
  {
    id: 'magnetic',
    index: '01',
    name: 'Magnetic Field',
    metric: '16x10 Vector Grid',
    detail:
      'Orientation needles align smoothly away from or toward your pointer while shifting hue intensity across the force radius.',
  },
  {
    id: 'lattice',
    index: '02',
    name: 'Elastic Lattice',
    metric: 'Spring Damping 0.88',
    detail:
      'An interconnected particle mesh bends under cursor velocity and snaps back with underdamped spring inertia.',
  },
  {
    id: 'interference',
    index: '03',
    name: 'Wave Interference',
    metric: 'Radial Ripples',
    detail:
      'Click or sweep across the viewport to launch expanding concentric phase rings that interfere across the grid.',
  },
  {
    id: 'orbital',
    index: '04',
    name: 'Orbital Swarm',
    metric: '72 Kinetic Nodes',
    detail:
      'Autonomous particles orbit an interactive attractor center, accelerating into glowing red arcs as your cursor passes.',
  },
];

function useRevealInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function AnimatedMetric({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const start = performance.now();
          const dur = 850;
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(target * eased));
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString()} {suffix}
    </span>
  );
}

/* ── Interactive 60fps Physics Sandbox Canvas (#motion) ── */
function InteractivePhysicsSandbox({
  preset,
  forceStrength,
  pulseNonce,
}: {
  preset: PhysicsPreset;
  forceStrength: number;
  pulseNonce: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false, holding: false, holdStart: 0 });
  const shockwavesRef = useRef<{ x: number; y: number; r: number; alpha: number }[]>([]);

  useEffect(() => {
    if (pulseNonce > 0) {
      const c = canvasRef.current;
      shockwavesRef.current.push({
        x: (c?.width ?? 700) * 0.5,
        y: (c?.height ?? 400) * 0.5,
        r: 8,
        alpha: 1,
      });
    }
  }, [pulseNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(300, Math.round(rect.width * dpr));
      const h = Math.max(260, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const cols = 16;
    const rows = 10;
    const lattice = Array.from({ length: cols * rows }, () => ({ ox: 0, oy: 0, vx: 0, vy: 0 }));
    const orbiters = Array.from({ length: 72 }, (_, i) => ({
      angle: (i / 72) * Math.PI * 2,
      radius: 40 + (i % 9) * 20,
      speed: (0.4 + (i % 5) * 0.18) * (i % 2 === 0 ? 1 : -1),
      size: 2 + (i % 3),
    }));

    let raf = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const t = reduced ? 0.5 : (now - start) * 0.001;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = '#141518';
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.active
        ? pointerRef.current.x * w
        : w * (0.5 + 0.25 * Math.sin(t * 0.9));
      const py = pointerRef.current.active
        ? pointerRef.current.y * h
        : h * (0.5 + 0.22 * Math.cos(t * 1.25));

      const radius = 120 + forceStrength * 140;

      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const sw = shockwavesRef.current[i];
        sw.r += 7;
        sw.alpha *= 0.955;
        ctx.strokeStyle = `rgba(224, 49, 63, ${sw.alpha.toFixed(3)})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        if (sw.alpha < 0.03) shockwavesRef.current.splice(i, 1);
      }

      if (preset === 'magnetic') {
        const cellW = w / (cols + 1);
        const cellH = h / (rows + 1);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = (c + 1) * cellW;
            const y = (r + 1) * cellH;
            const dx = px - x;
            const dy = py - y;
            const d = Math.hypot(dx, dy);
            const influence = Math.max(0, 1 - d / radius);
            const ang = Math.atan2(dy, dx) + Math.PI * influence * forceStrength;
            const len = 10 + influence * 14;

            ctx.strokeStyle =
              influence > 0.25
                ? `rgba(224, 49, 63, ${0.45 + influence * 0.55})`
                : 'rgba(203, 215, 215, 0.38)';
            ctx.lineWidth = 1.6 + influence * 1.4;
            ctx.beginPath();
            ctx.moveTo(x - Math.cos(ang) * len * 0.5, y - Math.sin(ang) * len * 0.5);
            ctx.lineTo(x + Math.cos(ang) * len * 0.5, y + Math.sin(ang) * len * 0.5);
            ctx.stroke();
          }
        }
      } else if (preset === 'lattice') {
        const cellW = w / (cols + 1);
        const cellH = h / (rows + 1);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const nd = lattice[idx];
            const bx = (c + 1) * cellW;
            const by = (r + 1) * cellH;
            const dx = bx + nd.ox - px;
            const dy = by + nd.oy - py;
            const d = Math.hypot(dx, dy) || 1;
            if (d < radius) {
              const f = ((1 - d / radius) * 28 * forceStrength) / Math.max(18, d * 0.2);
              nd.vx += (dx / d) * f * 12;
              nd.vy += (dy / d) * f * 12;
            }
            nd.vx = (nd.vx - nd.ox * 0.08) * 0.88;
            nd.vy = (nd.vy - nd.oy * 0.08) * 0.88;
            nd.ox += nd.vx;
            nd.oy += nd.vy;
          }
        }

        ctx.lineWidth = 1.2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nd = lattice[r * cols + c];
            const x = (c + 1) * cellW + nd.ox;
            const y = (r + 1) * cellH + nd.oy;
            const disp = Math.hypot(nd.ox, nd.oy);
            const activeColor =
              disp > 4 ? `rgba(224, 49, 63, ${Math.min(1, disp / 26)})` : 'rgba(203,215,215,0.28)';

            if (c < cols - 1) {
              const nr = lattice[r * cols + c + 1];
              ctx.strokeStyle = activeColor;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo((c + 2) * cellW + nr.ox, (r + 1) * cellH + nr.oy);
              ctx.stroke();
            }
            if (r < rows - 1) {
              const nb = lattice[(r + 1) * cols + c];
              ctx.strokeStyle = activeColor;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo((c + 1) * cellW + nb.ox, (r + 2) * cellH + nb.oy);
              ctx.stroke();
            }
          }
        }
      } else if (preset === 'interference') {
        const rings = 9;
        const maxR = Math.max(w, h) * 0.45;
        for (let i = 0; i < rings; i++) {
          const r1 = (t * 95 + i * (maxR / rings)) % maxR;
          const alpha1 = 1 - r1 / maxR;
          ctx.strokeStyle = `rgba(224, 49, 63, ${(alpha1 * 0.85).toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, r1, 0, Math.PI * 2);
          ctx.stroke();

          const ox = w - px;
          const oy = h - py;
          ctx.strokeStyle = `rgba(203, 215, 215, ${(alpha1 * 0.45).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(ox, oy, r1, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        orbiters.forEach((p, idx) => {
          const ang = p.angle + t * p.speed * (0.6 + forceStrength);
          const rad = p.radius * (0.65 + 0.45 * forceStrength);
          const nx = px + Math.cos(ang) * rad;
          const ny = py + Math.sin(ang * 1.15) * rad * 0.68;

          ctx.fillStyle = idx % 3 === 0 ? '#E0313F' : 'rgba(233, 234, 236, 0.78)';
          ctx.beginPath();
          ctx.arc(nx, ny, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (pointerRef.current.holding) {
        const pct = Math.min(1, (now - pointerRef.current.holdStart) / 600);
        const hr = 18 + pct * 44;
        ctx.strokeStyle = pct >= 1 ? '#38BDF8' : '#F59E0B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, hr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
        ctx.stroke();

        ctx.fillStyle = `rgba(224, 49, 63, ${(0.08 + pct * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, hr * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#E0313F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.stroke();

      if (!reduced) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [preset, forceStrength]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full min-h-[340px] block cursor-crosshair"
      onPointerDown={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          active: true,
          holding: true,
          holdStart: performance.now(),
        };
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointerRef.current.y = (e.clientY - rect.top) / Math.max(1, rect.height);
        pointerRef.current.active = true;
      }}
      onPointerUp={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const dprX = canvasRef.current ? canvasRef.current.width / rect.width : 1;
        const dprY = canvasRef.current ? canvasRef.current.height / rect.height : 1;
        const cx = (e.clientX - rect.left) * dprX;
        const cy = (e.clientY - rect.top) * dprY;
        const held = performance.now() - pointerRef.current.holdStart;
        pointerRef.current.holding = false;
        const burstCount = held >= 450 ? 3 : 1;
        for (let b = 0; b < burstCount; b++) {
          shockwavesRef.current.push({
            x: cx,
            y: cy,
            r: 8 + b * 14,
            alpha: 1 - b * 0.15,
          });
        }
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
        pointerRef.current.holding = false;
      }}
      onPointerCancel={() => {
        pointerRef.current.holding = false;
      }}
    />
  );
}

export default function MonsSections({
  siteTheme,
  onToggleSiteTheme,
}: {
  siteTheme: 'light' | 'dark';
  onToggleSiteTheme: () => void;
}) {
  const [preset, setPreset] = useState<PhysicsPreset>('magnetic');
  const [forceStrength, setForceStrength] = useState(0.75);
  const [pulseNonce, setPulseNonce] = useState(0);

  const motionReveal = useRevealInView(0.1);
  const isDark = siteTheme === 'dark';

  return (
    <main
      className={`relative z-10 transition-colors ${
        isDark ? 'bg-[#0D0F13] text-[#F3F4F6]' : 'bg-[#E6E8EA] text-[#111012]'
      }`}
    >
      {/* Animated Marquee Ribbon Divider */}
      <div className="border-t border-b border-[#111012]/12 bg-[#1B1C1F] text-[#E9EAEC] overflow-hidden py-3 select-none">
        <div className="marquee-track font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap">
          <span>900 HTML & CSS Animations · 100 Offline Dino & Arcade Games · 400 Uiverse Elements · @Akbarbek_busines ·</span>
          <span>900 HTML & CSS Animations · 100 Offline Dino & Arcade Games · 400 Uiverse Elements · @Akbarbek_busines ·</span>
        </div>
      </div>

      {/* SECTION 1 & 2: LIVE HTML/CSS WORKBENCH (#studio) + 900 ANIMATIONS GRID (#animations) */}
      <HtmlAnimationStudio siteTheme={siteTheme} />

      {/* SECTION 3: INTERACTIVE MOTION PHYSICS SANDBOX (#motion) */}
      <section
        id="motion"
        className={`border-t px-6 md:px-12 lg:px-16 py-20 lg:py-24 max-w-[1440px] mx-auto ${
          isDark ? 'border-white/12' : 'border-[#111012]/12'
        }`}
      >
        <div
          ref={motionReveal.ref}
          className={`reveal-block ${motionReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="max-w-2xl mb-12">
            <div
              className={`font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase mb-3 ${
                isDark ? 'text-[#9CA3AF]' : 'text-[#4D4A4E]'
              }`}
            >
              03. Kinetic Physics Lab
            </div>
            <h2
              className={`font-['Sora',sans-serif] font-semibold tracking-[-0.025em] leading-[1.08] m-0 ${
                isDark ? 'text-white' : 'text-[#111012]'
              }`}
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)', textWrap: 'balance' }}
            >
              Move your cursor inside the simulation field.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div
              className={`lg:col-span-5 flex flex-col justify-between border p-6 ${
                isDark
                  ? 'border-white/14 bg-[#161922] text-[#F3F4F6]'
                  : 'border-[#111012]/12 bg-[#F0F2F4] text-[#111012]'
              }`}
            >
              <div className="flex flex-col divide-y divide-[#111012]/10">
                {PHYSICS_PRESETS.map((item) => {
                  const isActive = item.id === preset;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPreset(item.id)}
                      className="text-left py-4 bg-transparent border-0 cursor-pointer flex items-center justify-between gap-4 group"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-['JB_Mono',monospace] text-xs font-bold tabular-nums transition-colors ${
                            isActive ? 'text-[#E0313F]' : 'text-[#4D4A4E]'
                          }`}
                        >
                          {item.index}.
                        </span>
                        <span
                          className={`font-['Sora',sans-serif] text-base font-semibold transition-colors ${
                            isActive
                              ? isDark
                                ? 'text-white'
                                : 'text-[#111012]'
                              : isDark
                                ? 'text-white/60 group-hover:text-white'
                                : 'text-[#4D4A4E] group-hover:text-[#111012]'
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <span
                        className={`font-['JB_Mono',monospace] text-[11px] tracking-[0.06em] uppercase ${
                          isDark ? 'text-[#9CA3AF]' : 'text-[#4D4A4E]'
                        }`}
                      >
                        {item.metric}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-current/15 space-y-4">
                <p className="font-['Sora',sans-serif] text-sm leading-relaxed m-0">
                  {PHYSICS_PRESETS.find((p) => p.id === preset)?.detail}
                </p>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between font-['JB_Mono',monospace] text-[11px] uppercase tracking-[0.08em] text-[#4D4A4E]">
                    <label htmlFor="force-slider">Field Intensity</label>
                    <span className="tabular-nums text-[#111012] font-bold">
                      {Math.round(forceStrength * 100)}%
                    </span>
                  </div>
                  <input
                    id="force-slider"
                    type="range"
                    min={0.2}
                    max={1.2}
                    step={0.05}
                    value={forceStrength}
                    onChange={(e) => setForceStrength(parseFloat(e.target.value))}
                    className="w-full accent-[#E0313F] cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setPulseNonce((n) => n + 1)}
                  className="w-full py-2.5 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-xs font-bold tracking-[0.08em] uppercase cursor-pointer transition-colors whitespace-nowrap"
                >
                  Trigger Pulse Wave
                </button>
              </div>
            </div>

            <div
              className="lg:col-span-7 overflow-hidden bg-[#141518] min-h-[360px]"
              style={{
                clipPath:
                  'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)',
              }}
            >
              <InteractivePhysicsSandbox
                preset={preset}
                forceStrength={forceStrength}
                pulseNonce={pulseNonce}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-10 border-t border-current/12">
            <div>
              <div className="font-['JB_Mono',monospace] text-[11px] tracking-[0.1em] uppercase opacity-70 mb-1">
                HTML & CSS Presets
              </div>
              <div className="font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold">
                <AnimatedMetric target={900} suffix="demos" />
              </div>
            </div>
            <div>
              <div className="font-['JB_Mono',monospace] text-[11px] tracking-[0.1em] uppercase opacity-70 mb-1">
                Offline Arcade Games
              </div>
              <div className="font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold">
                <AnimatedMetric target={100} suffix="games" />
              </div>
            </div>
            <div>
              <div className="font-['JB_Mono',monospace] text-[11px] tracking-[0.1em] uppercase opacity-70 mb-1">
                Target Frame Rate
              </div>
              <div className="font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold">
                <AnimatedMetric target={60} suffix="FPS" />
              </div>
            </div>
            <div>
              <div className="font-['JB_Mono',monospace] text-[11px] tracking-[0.1em] uppercase opacity-70 mb-1">
                Active Orbital Nodes
              </div>
              <div className="font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold">
                <AnimatedMetric target={72} suffix="nodes" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 100 PLAYABLE OFFLINE NO-INTERNET ARCADE GAMES (#games) */}
      <OfflineGamesSection siteTheme={siteTheme} />

      {/* SECTION 5: UIVERSE.IO ELEMENTS UNIVERSE AT BOTTOM OF SITE (#uiverse) */}
      <UiverseGallerySection siteTheme={siteTheme} />

      {/* Quiet Footer */}
      <footer className="bg-[#1B1C1F] border-t border-white/12 text-[#CBD7D7]/75 px-6 md:px-12 lg:px-16 py-10">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-6 bg-[#111012] flex items-center justify-center gap-[3px]"
              style={{
                clipPath:
                  'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)',
              }}
              aria-hidden="true"
            >
              <span className="w-1 h-2 bg-[#E0313F] -skew-x-[20deg]" />
              <span className="w-1 h-2 bg-[#E0313F] -skew-x-[20deg]" />
              <span className="w-1 h-2 bg-[#E0313F] -skew-x-[20deg]" />
            </div>
            <span className="font-['JB_Mono',monospace] text-xs tracking-[0.1em] uppercase">
              MONS · 900 Animations · 100 Offline Games · 400 Uiverse · @Akbarbek_busines
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-['JB_Mono',monospace] text-[11px] tracking-[0.1em] uppercase">
            <button
              type="button"
              onClick={onToggleSiteTheme}
              className="px-3 py-1.5 bg-[#E0313F] text-white border-0 font-bold cursor-pointer whitespace-nowrap"
            >
              {isDark ? '☀ Light Mode' : '☾ Dark Mode'}
            </button>
            <a href="#hero-wrap" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              Hero ↑
            </a>
            <a href="#studio" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              Studio
            </a>
            <a href="#animations" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              900 Animations
            </a>
            <a href="#games" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              100 Games
            </a>
            <a href="#uiverse" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              Uiverse 400
            </a>
            <a href="#motion" className="text-[#CBD7D7]/80 hover:text-[#E0313F] no-underline transition-colors">
              Motion
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
