import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { getInteractiveEventProfile } from '../utils/interactiveEvents';

interface BurstRing {
  id: number;
  x: number;
  y: number;
  diamond: boolean;
}

interface BurstSpark {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  shape: 'circle' | 'diamond' | 'bar' | 'cross';
}

export default function InteractiveStageWrapper({
  index,
  seed,
  darkStage,
  stageChrome,
  className = '',
  children,
}: {
  index: number;
  seed: string;
  darkStage: boolean;
  stageChrome?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const holdStartRef = useRef(0);
  const holdingRef = useRef(false);
  const holdReadyRef = useRef(false);
  const phaseTimerRef = useRef(0);
  const cleanupTimerRef = useRef(0);
  const burstIdRef = useRef(0);

  const profile = useMemo(() => getInteractiveEventProfile(index, seed), [index, seed]);

  const [isHolding, setIsHolding] = useState(false);
  const [holdPct, setHoldPct] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'clicked' | 'overdrive'>('idle');
  const [isLatched, setIsLatched] = useState(false);
  const [count, setCount] = useState(0);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [rings, setRings] = useState<BurstRing[]>([]);
  const [sparks, setSparks] = useState<BurstSpark[]>([]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
      if (cleanupTimerRef.current) clearTimeout(cleanupTimerRef.current);
    };
  }, []);

  const spawnBurst = (clientX: number, clientY: number, isOverdrive: boolean) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX ? clientX - rect.left : rect.width * 0.5;
    const y = clientY ? clientY - rect.top : rect.height * 0.5;

    const ringBatch: BurstRing[] = [
      {
        id: ++burstIdRef.current,
        x,
        y,
        diamond: profile.shape === 'diamond' || isOverdrive,
      },
    ];
    if (isOverdrive) {
      ringBatch.push({
        id: ++burstIdRef.current,
        x,
        y,
        diamond: profile.shape !== 'diamond',
      });
    }

    const sparkCount = profile.sparks + (isOverdrive ? 6 : 0);
    const sparkBatch: BurstSpark[] = Array.from({ length: sparkCount }, (_, i) => {
      const ang = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
      const dist = (isOverdrive ? 64 : 38) + Math.random() * 34;
      return {
        id: ++burstIdRef.current,
        x,
        y,
        tx: Math.round(Math.cos(ang) * dist),
        ty: Math.round(Math.sin(ang) * dist),
        color: i % 2 === 0 ? profile.accent : profile.secondary,
        shape: profile.shape,
      };
    });

    setRings((prev) => [...prev.slice(-3), ...ringBatch]);
    setSparks((prev) => [...prev.slice(-16), ...sparkBatch]);

    if (cleanupTimerRef.current) clearTimeout(cleanupTimerRef.current);
    cleanupTimerRef.current = window.setTimeout(() => {
      setRings([]);
      setSparks([]);
    }, 680);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-stage-util="true"]')) return;

    holdingRef.current = true;
    holdReadyRef.current = false;
    holdStartRef.current = performance.now();
    setIsHolding(true);
    setHoldPct(0);
    setStatusLabel('HOLD...');

    const tick = (now: number) => {
      if (!holdingRef.current) return;
      const pct = Math.min(1, (now - holdStartRef.current) / 520);
      setHoldPct(pct);
      stageRef.current?.style.setProperty('--hold-pct', pct.toFixed(3));
      if (pct >= 1) {
        holdReadyRef.current = true;
        setStatusLabel(`⚡ ${profile.holdLabel}`);
      } else {
        setStatusLabel(`HOLD ${Math.round(pct * 100)}%`);
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const finishInteraction = (clientX: number, clientY: number, cancelled = false) => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    setIsHolding(false);
    setHoldPct(0);
    stageRef.current?.style.setProperty('--hold-pct', '0');

    if (cancelled) {
      setStatusLabel(null);
      return;
    }

    const wasOverdrive = holdReadyRef.current;
    holdReadyRef.current = false;

    setCount((c) => c + 1);
    setIsLatched((l) => !l);
    setPhase(wasOverdrive ? 'overdrive' : 'clicked');
    setStatusLabel(wasOverdrive ? `★ ${profile.holdLabel}` : `✓ ${profile.clickLabel}`);
    spawnBurst(clientX, clientY, wasOverdrive);

    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    phaseTimerRef.current = window.setTimeout(() => {
      setPhase('idle');
    }, wasOverdrive ? 620 : 480);
  };

  const styleVars = {
    '--ev-accent': profile.accent,
    '--ev-sec': profile.secondary,
    '--ev-rot': `${profile.rotDeg}deg`,
    '--ev-tx': `${profile.tiltXDeg}deg`,
    '--ev-ty': `${profile.tiltYDeg}deg`,
    '--ev-skew': `${profile.skewDeg}deg`,
    '--ev-hue': `${profile.hueDeg}deg`,
    '--ev-dx': `${profile.shiftX}px`,
    '--ev-dy': `${profile.shiftY}px`,
    '--ev-scale': `${profile.holdScale}`,
    '--ev-freq': `${profile.freqMs}ms`,
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      data-ev={profile.id}
      style={styleVars}
      onPointerDown={handlePointerDown}
      onPointerUp={(e) => finishInteraction(e.clientX, e.clientY, false)}
      onPointerLeave={() => finishInteraction(0, 0, true)}
      onPointerCancel={() => finishInteraction(0, 0, true)}
      className={`ev-stage relative ${isHolding ? 'is-holding' : ''} ${phase === 'clicked' ? 'is-clicked' : ''} ${
        phase === 'overdrive' ? 'is-overdrive' : ''
      } ${isLatched ? 'is-latched' : ''} ${className}`}
    >
      {/* Full-stage Corner Controls / Badges (never inside .ev-mount so zero overlap!) */}
      {stageChrome}

      {/* Mode-Specific Live Press-and-Hold Overlay Effects */}
      {isHolding && (
        <div className="ev-fx-layer" aria-hidden="true">
          {profile.overlay === 'radar-sweep' && <div className="ev-radar-beam" />}
          {profile.overlay === 'vortex-spiral' && (
            <div
              className="ev-radar-beam"
              style={{
                width: `${Math.round(220 - holdPct * 90)}px`,
                height: `${Math.round(220 - holdPct * 90)}px`,
              }}
            />
          )}
          {profile.overlay === 'dual-shutters' && (
            <>
              <div className="ev-shutter-l" style={{ width: `${Math.round(holdPct * 46)}%` }} />
              <div className="ev-shutter-r" style={{ width: `${Math.round(holdPct * 46)}%` }} />
            </>
          )}
          {profile.overlay === 'prism-beam' && <div className="ev-prism-sweep" />}
          {(profile.overlay === 'crt-scanlines' || profile.overlay === 'matrix-scan') && (
            <div className="ev-scanlines" />
          )}
          {profile.overlay === 'sonic-eq' && (
            <div className="ev-eq-wrap">
              {[0, 1, 2, 3, 4, 5, 6].map((b) => (
                <span
                  key={b}
                  className="ev-eq-bar"
                  style={{
                    animationDelay: `${b * 45}ms`,
                    opacity: 0.45 + holdPct * 0.55,
                  }}
                />
              ))}
            </div>
          )}
          {profile.overlay === 'orbit-satellites' && (
            <>
              {[0, 1, 2].map((o) => (
                <span
                  key={o}
                  className="ev-orbit-dot"
                  style={{
                    color: o % 2 === 0 ? profile.accent : profile.secondary,
                    backgroundColor: o % 2 === 0 ? profile.accent : profile.secondary,
                    animationDelay: `${-o * 240}ms`,
                  }}
                />
              ))}
            </>
          )}
          {profile.overlay === 'gravity-iris' && (
            <div
              className="ev-iris-ring"
              style={{
                width: `${Math.round(170 - holdPct * 105)}px`,
                height: `${Math.round(170 - holdPct * 105)}px`,
              }}
            />
          )}
          {profile.overlay === 'nova-rays' && (
            <div className="ev-nova-star" style={{ opacity: 0.25 + holdPct * 0.65 }} />
          )}
          {(profile.overlay === 'pressure-halo' ||
            profile.overlay === 'aurora-wash' ||
            profile.overlay === 'plasma-grid' ||
            profile.overlay === 'liquid-ripple' ||
            profile.overlay === 'portal-tunnel' ||
            profile.overlay === 'neon-strobe' ||
            profile.overlay === 'sonar-rings') && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 50%, ${profile.accent}${Math.round(18 + holdPct * 38).toString(16).padStart(2, '0')}, transparent 68%)`,
              }}
            />
          )}
        </div>
      )}

      {/* Laser/Target Reticle */}
      <div className="ev-reticle" aria-hidden="true" />

      {/* Shockwave Rings */}
      {rings.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`ev-ring ${r.diamond ? 'ev-ring-diamond' : ''}`}
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
        />
      ))}

      {/* Directional Vector Sparks */}
      {sparks.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          className={`ev-spark ev-spark-${s.shape}`}
          style={
            {
              left: `${s.x}px`,
              top: `${s.y}px`,
              backgroundColor: s.color,
              '--tx': `${s.tx}px`,
              '--ty': `${s.ty}px`,
            } as CSSProperties
          }
        />
      ))}

      {/* Isolated Component Mount */}
      <div className="ev-mount">{children}</div>

      {/* Hold Progress Bar */}
      <div
        aria-hidden="true"
        className="ev-charge-bar"
        style={{
          width: `${Math.round(holdPct * 100)}%`,
          opacity: isHolding ? 1 : 0,
        }}
      />

      {/* Event Mode & Live Interaction Telemetry Badge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 z-10 px-1.5 py-0.5 font-['JB_Mono',monospace] text-[9px] font-bold uppercase tracking-[0.06em] border transition-colors ${
          statusLabel
            ? 'bg-[#111216]/90 text-white border-current'
            : darkStage
              ? 'bg-white/6 text-white/65 border-white/12'
              : 'bg-black/6 text-[#4D4A4E] border-black/10'
        }`}
        style={statusLabel ? { borderColor: profile.accent, color: profile.accent } : undefined}
      >
        {statusLabel
          ? `${statusLabel}${count > 0 ? ` ×${count}` : ''}`
          : `${profile.label} · CLICK/HOLD`}
      </div>
    </div>
  );
}
