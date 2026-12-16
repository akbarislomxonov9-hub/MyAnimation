import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DevBgCanvas from './components/DevBgCanvas';
import GlobalClickHoldLayer from './components/GlobalClickHoldLayer';
import HackerIdentityTicker from './components/HackerIdentityTicker';
import MonsSections from './components/MonsSections';
import { initCodeVeilWebGL, type CodeVeilController } from './utils/codeVeilWebgl';
import { buildDevBackgroundDataUrl } from './utils/devBackground';
import { hitTestKitPiece, KIT_PIECES, type KitPiece } from './utils/kitPieces';
import { loadAndPrepareModelLayers, type PreparedModelLayers } from './utils/maskGenerator';
import { initUnmaskWebGL, type UnmaskController } from './utils/unmaskWebgl';

const MODEL_IMAGE_SRC = '/assets/aistudio/image_e6494894.png';

type Tier = 'L' | 'S' | 'P';
type NavTab = 'studio' | 'animations' | 'motion' | 'games' | 'uiverse';

interface SpecState {
  piece: KitPiece;
  left: number;
  top: number;
}

const SLICE_COUNT = 6;
const LOADER_STRIPS = 10;
const ERROR_404_CHARS = ['4', '0', '4', ' ', 'E', 'R', 'R', 'O', 'R'];

export default function App() {
  const devBgUrl = useMemo(() => buildDevBackgroundDataUrl(), []);

  const heroWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const texRef = useRef<HTMLDivElement>(null);
  const chevLRef = useRef<SVGSVGElement>(null);
  const chevTRRef = useRef<SVGSVGElement>(null);
  const wmRef = useRef<HTMLDivElement>(null);
  const g1Ref = useRef<HTMLDivElement>(null);
  const g2Ref = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const veilCanvasRef = useRef<HTMLCanvasElement>(null);
  const decoRef = useRef<SVGSVGElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const tag1Ref = useRef<HTMLButtonElement>(null);
  const tag2Ref = useRef<HTMLButtonElement>(null);
  const bracketsRef = useRef<HTMLDivElement>(null);
  const bgTickerRef = useRef<HTMLDivElement>(null);

  const glCtrlRef = useRef<UnmaskController | null>(null);
  const veilCtrlRef = useRef<CodeVeilController | null>(null);
  const layersRef = useRef<PreparedModelLayers | null>(null);
  const scaleRef = useRef({ s: 1, fx: 0, fy: 0, k: 1, tier: 'L' as Tier });
  const reducedMotionRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const pointerNormRef = useRef({ x: 0.5, y: 0.5, active: false });

  // Parallax state
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const parallaxCurrRef = useRef({ x: 0, y: 0 });
  const parallaxRafRef = useRef(0);
  const parallaxLastTimeRef = useRef(0);

  const [tier, setTier] = useState<Tier>('L');
  const [hideTags, setHideTags] = useState(false);
  const [fallbackSrc, setFallbackSrc] = useState<string>(MODEL_IMAGE_SRC);
  const [glReady, setGlReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState<NavTab | null>(null);
  const [siteTheme, setSiteTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('mons-site-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = siteTheme;
    try {
      localStorage.setItem('mons-site-theme', siteTheme);
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [siteTheme]);

  const toggleSiteTheme = useCallback(() => {
    setSiteTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Intro & loader states
  const [loaderMounted, setLoaderMounted] = useState(true);
  const [showSlices, setShowSlices] = useState(true);
  const [loaderWordFade, setLoaderWordFade] = useState(false);
  const [barProgress, setBarProgress] = useState<'init' | 'mid' | 'full'>('init');
  const [stripsOut, setStripsOut] = useState(false);
  const stripDelays = useMemo(
    () => Array.from({ length: LOADER_STRIPS }, (_, i) => (i * 53 + 29) % 170),
    []
  );
  const sliceOffsets = useMemo(() => [-92, 68, -118, 84, -56, 108], []);

  // Interaction states: front code veil starts CLOSED (revealed = false) until user wipes cursor or clicks Reveal Scene
  const [hoveredPiece, setHoveredPiece] = useState<KitPiece | null>(null);
  const [spec, setSpec] = useState<SpecState | null>(null);
  const [sceneRevealed, setSceneRevealed] = useState(false);

  const computeLayout = useCallback(() => {
    const stage = stageRef.current;
    const wrap = heroWrapRef.current;
    if (!stage || !wrap) return;

    const vw = wrap.clientWidth || window.innerWidth;
    const vh = wrap.clientHeight || window.innerHeight;
    const aspect = vw / Math.max(1, vh);

    let nextTier: Tier = 'L';
    if (aspect >= 1.05 && vh >= 560) {
      nextTier = 'L';
    } else if (aspect >= 1.05 && vh < 560) {
      nextTier = 'S';
    } else {
      nextTier = 'P';
    }

    let s = 1;
    let fx = 0;
    let fy = 0;
    let k = 1;
    let colw = 260;
    let colR = 0;

    if (nextTier === 'L') {
      s = Math.min(vw / 1440, vh / 900);
      fx = (vw - 1440 * s) / 2;
      fy = (vh - 900 * s) / 2;
      k = s;
    } else if (nextTier === 'S') {
      s = vh / 900;
      fx = 0.64 * vw - 720 * s;
      fy = 0;
      k = s;
      colw = Math.max(190, Math.min(330, fx + 300 * s - 32));
      colR = 16 + colw;
    } else {
      k = Math.min(1, vw / 900);
      const cardH = cardRef.current?.offsetHeight || 110;
      const hintH = hintRef.current?.offsetHeight || 68;
      const hintTop = 64 + cardH + 10;
      stage.style.setProperty('--hint-top', `${hintTop}px`);
      const stackBottom = hintTop + hintH + 12;
      s = Math.min(vw / 860, Math.max(0.24, (vh - stackBottom) / 860));
      fx = vw / 2 - 720 * s;
      fy = vh - 860 * s;
    }

    scaleRef.current = { s, fx, fy, k, tier: nextTier };
    setTier(nextTier);
    setHideTags((nextTier === 'P' && vw < 640) || (nextTier === 'S' && vw < 700));

    document.documentElement.style.setProperty('--k', String(k));
    stage.style.setProperty('--s', String(s));
    stage.style.setProperty('--fx', `${fx}px`);
    stage.style.setProperty('--fy', `${fy}px`);
    stage.style.setProperty('--k', String(k));
    stage.style.setProperty('--colw', `${colw}px`);

    if (nextTier === 'L') {
      stage.style.setProperty('--wm-left', '70px');
      stage.style.setProperty('--wm-top', '96px');
      stage.style.setProperty('--wm-size', '326px');
      stage.style.setProperty('--clx', `${-fx / s}px`);
      stage.style.setProperty('--crx', `${(vw - fx) / s - 1440}px`);
      stage.style.setProperty('--tagx', '0px');
    } else {
      const winL = ((nextTier === 'S' ? colR : 0) - fx) / s + 20 / s;
      const winR = (vw - fx) / s - 20 / s;
      const avail = Math.max(120, winR - winL);
      const font = 326 * Math.min(1, avail / 1280);
      const wmLeft = (winL + winR) / 2 - 2.005 * font;
      const wmTop = 131 - 0.107 * font;
      const clx = -fx / s;
      const crx = (vw - fx) / s - 1440;
      const tagx = Math.max(0, (colR - fx) / s + 16 / s - 255);

      stage.style.setProperty('--wm-left', `${wmLeft}px`);
      stage.style.setProperty('--wm-top', `${wmTop}px`);
      stage.style.setProperty('--wm-size', `${font}px`);
      stage.style.setProperty('--clx', `${clx}px`);
      stage.style.setProperty('--crx', `${crx}px`);
      stage.style.setProperty('--tagx', `${tagx}px`);
    }

    glCtrlRef.current?.resizeBackingStore(s);
    veilCtrlRef.current?.resize(vw, vh);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMq);

    computeLayout();
    window.addEventListener('resize', computeLayout);

    const ro = new ResizeObserver(() => {
      if (scaleRef.current.tier === 'P') computeLayout();
    });
    if (cardRef.current) ro.observe(cardRef.current);
    if (hintRef.current) ro.observe(hintRef.current);

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', computeLayout);
      ro.disconnect();
    };
  }, [computeLayout]);

  // Scroll progress & active section spy
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      setScrollProgress(Math.max(0, Math.min(1, y / maxScroll)));

      const sections: NavTab[] = ['studio', 'animations', 'motion', 'games', 'uiverse'];
      let current: NavTab | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.42) {
            current = id;
          }
        }
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Amplified background cursor-parallax loop (background shifts boldly while portrait anchors center)
  const applyParallax = useCallback((cx: number, cy: number) => {
    const k = scaleRef.current.k;
    const setTranslate = (el: HTMLElement | SVGElement | null, d: number) => {
      if (!el) return;
      el.style.translate = `${(-cx * d).toFixed(2)}px ${(-cy * d * 0.85).toFixed(2)}px`;
    };
    setTranslate(texRef.current, 58);
    setTranslate(chevLRef.current, 64);
    setTranslate(chevTRRef.current, 64);
    setTranslate(bgTickerRef.current, 52);
    setTranslate(decoRef.current, 48);
    setTranslate(tagsRef.current, 44);
    setTranslate(wmRef.current, 40);
    setTranslate(g1Ref.current, 26);
    setTranslate(g2Ref.current, 26);
    setTranslate(modelRef.current, -8);
    setTranslate(cardRef.current, 14 * k);
    setTranslate(hintRef.current, 12 * k);
  }, []);

  const startParallaxLoop = useCallback(() => {
    if (reducedMotionRef.current || parallaxRafRef.current) return;
    parallaxLastTimeRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - parallaxLastTimeRef.current);
      parallaxLastTimeRef.current = now;
      const alpha = 1 - Math.exp(-dt / 150);
      const curr = parallaxCurrRef.current;
      const tgt = parallaxTargetRef.current;

      curr.x += (tgt.x - curr.x) * alpha;
      curr.y += (tgt.y - curr.y) * alpha;
      applyParallax(curr.x, curr.y);

      if (Math.hypot(tgt.x - curr.x, tgt.y - curr.y) > 0.0008) {
        parallaxRafRef.current = requestAnimationFrame(tick);
      } else {
        curr.x = tgt.x;
        curr.y = tgt.y;
        applyParallax(curr.x, curr.y);
        parallaxRafRef.current = 0;
      }
    };
    parallaxRafRef.current = requestAnimationFrame(tick);
  }, [applyParallax]);

  // Opening sequence + asset/WebGL initialization
  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    const addTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const forceDone = () => {
      document.documentElement.classList.add('done', 'wm-solid');
      setShowSlices(false);
      setLoaderMounted(false);
    };

    if (reducedMotionRef.current) {
      forceDone();
      loadAndPrepareModelLayers(MODEL_IMAGE_SRC)
        .then((layers) => {
          if (cancelled) return;
          layersRef.current = layers;
          setFallbackSrc(layers.layerB.toDataURL('image/png'));
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }

    requestAnimationFrame(() => setBarProgress('mid'));

    addTimer(() => {
      if (!cancelled) forceDone();
    }, 5000);

    const minDelayPromise = new Promise<void>((r) => addTimer(r, 1050));
    const fontsPromise = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((r) => addTimer(r, 1500)),
    ]);
    const layersPromise = loadAndPrepareModelLayers(MODEL_IMAGE_SRC).catch(() => null);

    Promise.all([minDelayPromise, fontsPromise, layersPromise]).then(([, , layers]) => {
      if (cancelled) return;

      // Initialize full-screen live animated code veil (closed by default on open)
      if (veilCanvasRef.current) {
        const vw = heroWrapRef.current?.clientWidth || window.innerWidth;
        const vh = heroWrapRef.current?.clientHeight || window.innerHeight;
        veilCtrlRef.current = initCodeVeilWebGL(veilCanvasRef.current, vw, vh);
      }

      if (layers) {
        layersRef.current = layers;
        setFallbackSrc(layers.layerB.toDataURL('image/png'));
        if (canvasRef.current) {
          const ctrl = initUnmaskWebGL(canvasRef.current, layers, scaleRef.current.s);
          if (ctrl) {
            // Show exact clear face underneath when user wipes the live code veil
            ctrl.setFullReveal(true);
            glCtrlRef.current = ctrl;
            setGlReady(true);
          }
        }
      }

      setBarProgress('full');

      addTimer(() => {
        if (cancelled) return;
        setLoaderWordFade(true);
        setStripsOut(true);

        addTimer(() => {
          const sliceEls = wmRef.current?.querySelectorAll<HTMLElement>('.wm-slice');
          sliceEls?.forEach((el, idx) => {
            const offset = sliceOffsets[idx] ?? 0;
            el.animate(
              [
                { transform: `translateX(${offset}px)`, opacity: 0 },
                { transform: `translateX(${-offset * 0.25}px)`, opacity: 1, offset: 0.6 },
                { transform: 'translateX(0px)', opacity: 1 },
              ],
              { duration: 360, easing: 'steps(5)', fill: 'forwards' }
            );
          });
        }, 60);

        addTimer(() => {
          modelRef.current?.animate(
            [
              { opacity: 0, filter: 'brightness(1.9) contrast(0.6)' },
              { opacity: 1, filter: 'brightness(1) contrast(1)' },
            ],
            { duration: 420, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'forwards' }
          );
        }, 120);

        addTimer(() => {
          chevLRef.current?.animate(
            [
              { transform: 'translateX(calc(var(--clx) - 420px))', opacity: 0 },
              { transform: 'translateX(var(--clx))', opacity: 1 },
            ],
            { duration: 520, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
          );
        }, 180);

        addTimer(() => {
          chevTRRef.current?.animate(
            [
              { transform: 'translateX(calc(var(--crx) + 420px))', opacity: 0 },
              { transform: 'translateX(var(--crx))', opacity: 1 },
            ],
            { duration: 520, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
          );
        }, 240);

        const hudOrder: { el: Element | null; y: number; fadeOnly?: boolean }[] = [
          { el: logoRef.current, y: 8 },
          { el: navRef.current, y: 0, fadeOnly: true },
          { el: decoRef.current, y: 8 },
          { el: g1Ref.current, y: 8 },
          { el: g2Ref.current, y: 8 },
          { el: tag1Ref.current, y: 8 },
          { el: tag2Ref.current, y: 8 },
          { el: bracketsRef.current, y: 8 },
          { el: bgTickerRef.current, y: 10 },
          { el: cardRef.current, y: 14 },
          { el: hintRef.current, y: 14 },
        ];

        hudOrder.forEach((item, i) => {
          addTimer(() => {
            if (!item.el) return;
            const keyframes = item.fadeOnly
              ? [{ opacity: 0 }, { opacity: 1 }]
              : [
                  { opacity: 0, transform: `translateY(${item.y}px)` },
                  { opacity: 1, transform: 'translateY(0px)' },
                ];
            (item.el as HTMLElement).animate(keyframes, {
              duration: 900,
              easing: 'cubic-bezier(0.16, 0.84, 0.24, 1)',
              fill: 'forwards',
            });
          }, 360 + i * 55);
        });

        addTimer(() => {
          document.documentElement.classList.add('wm-solid');
        }, 440);

        addTimer(() => {
          setShowSlices(false);
        }, 520);

        // Loader lifts to reveal the CLOSED animated code veil (user wipes cursor to reveal underneath)
        addTimer(() => {
          document.documentElement.classList.add('done');
          setLoaderMounted(false);
        }, 700);
      }, 90);
    });

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      glCtrlRef.current?.destroy();
      glCtrlRef.current = null;
      veilCtrlRef.current?.destroy();
      veilCtrlRef.current = null;
      if (parallaxRafRef.current) cancelAnimationFrame(parallaxRafRef.current);
    };
  }, [sliceOffsets]);

  const openSpecAt = useCallback((piece: KitPiece, clientX: number, clientY: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = 260;
    const cardH = 190;

    let left: number;
    let top: number;
    if (vw < 640) {
      left = Math.round((vw - cardW) / 2);
      top = Math.max(16, vh - cardH - 20);
    } else {
      left = clientX + 20;
      if (left + cardW > vw - 16) {
        left = Math.max(16, clientX - cardW - 20);
      }
      top = Math.max(16, Math.min(vh - cardH - 16, clientY - cardH / 2));
    }
    setSpec({ piece, left, top });
  }, []);

  useEffect(() => {
    veilCtrlRef.current?.setFullReveal(sceneRevealed);
  }, [sceneRevealed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSpec(null);
      } else if (
        e.code === 'Space' &&
        !reducedMotionRef.current &&
        window.scrollY < window.innerHeight * 0.5 &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setSceneRevealed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const clientToFrame = (clientX: number, clientY: number) => {
    const rect = heroWrapRef.current?.getBoundingClientRect();
    const localX = clientX - (rect?.left ?? 0);
    const localY = clientY - (rect?.top ?? 0);
    const { s, fx, fy } = scaleRef.current;
    return {
      x: (localX - fx) / s,
      y: (localY - fy) / s,
    };
  };

  const clientToNorm = (clientX: number, clientY: number) => {
    const rect = heroWrapRef.current?.getBoundingClientRect();
    const w = rect?.width || window.innerWidth;
    const h = rect?.height || window.innerHeight;
    return {
      nx: (clientX - (rect?.left ?? 0)) / w,
      ny: (clientY - (rect?.top ?? 0)) / h,
    };
  };

  const positionTip = (clientX: number, clientY: number) => {
    const tip = tipRef.current;
    if (!tip) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const tw = tip.offsetWidth || 160;
    const th = tip.offsetHeight || 52;
    const x = clientX + 18 + tw > vw - 8 ? clientX - tw - 14 : clientX + 18;
    const y = clientY + 16 + th > vh - 8 ? clientY - th - 14 : clientY + 16;
    tip.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      isPointerDownRef.current = true;
    }
    const { x, y } = clientToFrame(e.clientX, e.clientY);
    const { nx, ny } = clientToNorm(e.clientX, e.clientY);
    pointerNormRef.current = { x: nx, y: ny, active: true };

    if (!reducedMotionRef.current) {
      veilCtrlRef.current?.stampViewport(nx, ny, true);
      glCtrlRef.current?.stampPointer(x, y, true);
      if (e.pointerType !== 'mouse') {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        parallaxTargetRef.current = {
          x: Math.max(-1, Math.min(1, (e.clientX / vw) * 2 - 1)),
          y: Math.max(-1, Math.min(1, (e.clientY / vh) * 2 - 1)),
        };
        startParallaxLoop();
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const { x, y } = clientToFrame(e.clientX, e.clientY);
    const { nx, ny } = clientToNorm(e.clientX, e.clientY);
    pointerNormRef.current = { x: nx, y: ny, active: true };

    if (!reducedMotionRef.current) {
      if (e.pointerType === 'mouse' || isPointerDownRef.current) {
        veilCtrlRef.current?.stampViewport(nx, ny, false);
        glCtrlRef.current?.stampPointer(x, y, false);
        parallaxTargetRef.current = {
          x: Math.max(-1, Math.min(1, (e.clientX / vw) * 2 - 1)),
          y: Math.max(-1, Math.min(1, (e.clientY / vh) * 2 - 1)),
        };
        startParallaxLoop();
      }
    }

    if (e.pointerType === 'mouse') {
      const hit = hitTestKitPiece(x, y);
      setHoveredPiece(hit);
      if (hit) {
        positionTip(e.clientX, e.clientY);
      }
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      isPointerDownRef.current = false;
      pointerNormRef.current.active = false;
      veilCtrlRef.current?.resetTrailPointer();
      glCtrlRef.current?.resetTrailPointer();
      parallaxTargetRef.current = { x: 0, y: 0 };
      startParallaxLoop();
    }
  };

  const handlePointerLeave = () => {
    setHoveredPiece(null);
    pointerNormRef.current.active = false;
    veilCtrlRef.current?.resetTrailPointer();
    glCtrlRef.current?.resetTrailPointer();
    parallaxTargetRef.current = { x: 0, y: 0 };
    startParallaxLoop();
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('#spec') ||
      target.closest('.hud-nav') ||
      target.closest('.tag-btn') ||
      target.closest('.hint-toggle') ||
      target.closest('.hint-scroll-btn') ||
      target.closest('.hacker-ticker') ||
      target.closest('.hacker-ticker-link')
    ) {
      return;
    }

    const { x, y } = clientToFrame(e.clientX, e.clientY);
    const hit = hitTestKitPiece(x, y);
    if (hit) {
      openSpecAt(hit, e.clientX, e.clientY);
    } else {
      setSpec(null);
    }
  };

  const handleTagClick = (pieceId: KitPiece['id'], e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    openSpecAt(KIT_PIECES[pieceId], rect.right, rect.top + rect.height / 2);
  };

  const scrollToSection = (id: string) => {
    setSpec(null);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotionRef.current ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Fixed Header HUD */}
      <a
        ref={logoRef}
        href="#hero-wrap"
        className="hud-logo rv"
        aria-label="MONS home"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('hero-wrap');
        }}
      >
        <span className="logo-bar" />
        <span className="logo-bar" />
        <span className="logo-bar" />
      </a>

      <nav ref={navRef} data-tier={tier} className="hud-nav rv" aria-label="Primary navigation">
        {(['studio', 'animations', 'motion', 'games', 'uiverse'] as NavTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            className="hud-nav-link"
            aria-current={activeNav === tab ? 'page' : undefined}
            onClick={(e) => {
              e.stopPropagation();
              scrollToSection(tab);
            }}
          >
            {tab === 'games' ? '100 Games' : tab === 'uiverse' ? 'Uiverse' : tab}
          </button>
        ))}
        <button
          type="button"
          className="hud-theme-btn"
          aria-pressed={siteTheme === 'dark'}
          aria-label={siteTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={(e) => {
            e.stopPropagation();
            toggleSiteTheme();
          }}
        >
          {siteTheme === 'dark' ? '☀ Light' : '☾ Dark'}
        </button>
      </nav>

      {/* HERO SECTION (100dvh) */}
      <div id="hero-wrap" ref={heroWrapRef}>
        <div
          id="stage"
          ref={stageRef}
          data-tier={tier}
          className={`${hideTags ? 'hide-tags' : ''} ${hoveredPiece ? 'is-pointer' : ''}`}
          aria-label="MONS interactive hero"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          onPointerLeave={handlePointerLeave}
          onClick={handleStageClick}
        >
          {/* 5.1 Programming Blueprint Grid & Cursor-Reactive Hacker Matrix */}
          <div
            ref={texRef}
            className="tex"
            aria-hidden="true"
            style={{ backgroundImage: `url("${devBgUrl}")`, opacity: 0.88 }}
          />
          <DevBgCanvas pointerNormRef={pointerNormRef} siteTheme={siteTheme} />

          {/* 1440x900 Design Frame */}
          <div id="frame">
            {/* 5.2 Chevrons */}
            <svg
              id="chevTR"
              ref={chevTRRef}
              className="chev"
              viewBox="0 0 1440 900"
              aria-hidden="true"
            >
              <polygon points="560,-400 723,-400 1515,195 1352,195" />
            </svg>

            <svg
              id="chevL"
              ref={chevLRef}
              className="chev"
              viewBox="0 0 1440 900"
              aria-hidden="true"
            >
              <polygon points="-54,462 101,462 281,642 281,660 -60,926 -60,792 134,636" />
            </svg>

            {/* 5.3 Wordmark + Frosted Glass Panels */}
            <div id="wm" ref={wmRef} aria-hidden="true">
              <span className="wm-copy wm-band">MONS</span>

              {showSlices &&
                Array.from({ length: SLICE_COUNT }, (_, j) => {
                  const topPct = (j / SLICE_COUNT) * 100;
                  const botPct = ((SLICE_COUNT - 1 - j) / SLICE_COUNT) * 100;
                  return (
                    <span
                      key={j}
                      className="wm-copy wm-slice"
                      style={{ clipPath: `inset(${topPct}% 0 ${botPct}% 0)` }}
                    >
                      MONS
                    </span>
                  );
                })}

              <div ref={g1Ref} className="glass glass-1 rv" />
              <div ref={g2Ref} className="glass glass-2 rv">
                <svg className="glass-2-border" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    points="13,0 100,0 100,100 0,100 0,22"
                    fill="none"
                    stroke="rgba(255,255,255,0.75)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <div className="glass-hatch" />
              </div>
            </div>

            {/* 5.4 Model */}
            <div id="model" ref={modelRef} className={glReady ? 'gl' : ''}>
              <img
                className="model-img"
                src={fallbackSrc}
                alt="Portrait in black jacket making peace sign"
                crossOrigin="anonymous"
              />
              <canvas ref={canvasRef} className="model-gl" />
            </div>

            {/* 5.5 Decorative SVG */}
            <svg
              id="deco"
              ref={decoRef}
              className="rv"
              viewBox="0 0 1440 900"
              fill="none"
              stroke="#4D4A4E"
              aria-hidden="true"
            >
              <g className="deco-leaders" strokeWidth="1" strokeOpacity="0.85">
                <path
                  d="M403 411 H447 L527 448"
                  stroke={hoveredPiece?.id === 'hood' ? '#E0313F' : '#4D4A4E'}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M430 465 H462 L498 486"
                  stroke={
                    hoveredPiece?.id === 'shell' || hoveredPiece?.id === 'sling'
                      ? '#E0313F'
                      : '#4D4A4E'
                  }
                  vectorEffect="non-scaling-stroke"
                />
              </g>
              <line
                x1="282"
                y1="626"
                x2="462"
                y2="497"
                strokeWidth="1"
                strokeOpacity="0.55"
                vectorEffect="non-scaling-stroke"
              />
              {[
                [265, 83],
                [980, 433],
                [1188, 578],
              ].map(([cx, cy]) => (
                <g
                  key={`${cx}-${cy}`}
                  className="deco-crosshair"
                  strokeWidth="1.2"
                  strokeOpacity="0.8"
                >
                  <circle cx={cx} cy={cy} r="7" vectorEffect="non-scaling-stroke" />
                  <line
                    x1={cx - 13}
                    y1={cy}
                    x2={cx + 13}
                    y2={cy}
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1={cx}
                    y1={cy - 13}
                    x2={cx}
                    y2={cy + 13}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}
            </svg>

            {/* 5.6 Portrait Zone Tags */}
            <div id="tags" ref={tagsRef}>
              <button
                ref={tag1Ref}
                type="button"
                className="tag-btn tag-1 rv"
                onClick={(e) => handleTagClick('hood', e)}
              >
                TRK 01 / PROFILE
              </button>
              <button
                ref={tag2Ref}
                type="button"
                className="tag-btn tag-2 rv"
                onClick={(e) => handleTagClick('shell', e)}
              >
                TRK 02 / GESTURE + SHELL
              </button>

              <div ref={bracketsRef} className="rv" aria-hidden="true">
                <div className="tag-bracket tag-bracket-tl" style={{ left: 281, top: 393 }} />
                <div className="tag-bracket tag-bracket-br" style={{ left: 396, top: 419 }} />
                <div className="tag-bracket tag-bracket-tl" style={{ left: 255, top: 447 }} />
                <div className="tag-bracket tag-bracket-br" style={{ left: 423, top: 473 }} />
              </div>
            </div>

            {/* Background Kinetic Identity Terminal (Akow <-> Instagram @1slomkhanow <-> Telegram @Islomxonow) */}
            {!hideTags && (
              <div ref={bgTickerRef} className="hero-bg-identity rv">
                <HackerIdentityTicker />
              </div>
            )}
          </div>

          {/* 5.8 Copy Card */}
          <aside ref={cardRef} className="card rv" aria-label="MONS overview">
            <svg
              className="card-crosshair"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
            </svg>
            <div className="card-eyebrow">Interactive System 08</div>
            <h1 className="card-head">
              Built with code.
              <br />
              Driven by motion.
            </h1>
            <div className="hero-identity-dock">
              <HackerIdentityTicker compact />
            </div>
          </aside>

          {/* FULL-SCREEN LIVE TYPING CODE VEIL (Closed on first open; cursor wipes through it) */}
          <canvas id="code-veil-gl" ref={veilCanvasRef} aria-hidden="true" />

          {/* 5.9 Hint Panel */}
          <div ref={hintRef} className="hint rv">
            <div className="hint-hatch" aria-hidden="true" />
            <div className="hint-row">
              <div>
                <div className="hint-line">Sweep cursor to wipe code / reveal</div>
                <button
                  type="button"
                  className="hint-line hint-scroll-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToSection('studio');
                  }}
                >
                  Scroll ↓
                </button>
              </div>
              <button
                type="button"
                className={`hint-toggle ${sceneRevealed ? 'is-active' : ''}`}
                aria-pressed={sceneRevealed}
                onClick={(e) => {
                  e.stopPropagation();
                  setSceneRevealed((prev) => !prev);
                }}
              >
                {sceneRevealed ? 'Cover Code' : 'Reveal All'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SCROLLABLE HTML STUDIO, 900 ANIMATIONS, PHYSICS LAB & 100 OFFLINE GAMES */}
      <MonsSections siteTheme={siteTheme} onToggleSiteTheme={toggleSiteTheme} />

      {/* 5.10 Hover Tip */}
      <div
        id="tip"
        ref={tipRef}
        className={hoveredPiece && sceneRevealed ? 'show' : ''}
        aria-hidden="true"
      >
        <div className="tip-label">{hoveredPiece?.name ?? ''}</div>
        <div className="tip-sub">
          CLICK TO VIEW <span>[SPECS]</span>
        </div>
      </div>

      {/* 5.10 Spec Card */}
      <div
        id="spec"
        className={spec ? 'open' : ''}
        role="dialog"
        aria-modal="false"
        aria-label={spec ? `${spec.piece.name} specifications` : 'Kit specifications'}
        style={spec ? { left: `${spec.left}px`, top: `${spec.top}px` } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="spec-close"
          aria-label="Close specifications"
          onClick={() => setSpec(null)}
        >
          ×
        </button>
        <div className="spec-head">
          <span className="spec-sq" aria-hidden="true" />
          <span className="spec-title">{spec?.piece.name ?? ''}</span>
        </div>
        <ul className="spec-list">
          {spec?.piece.specs.map((line) => (
            <li key={line} className="spec-item">
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* 7. Opening Sequence Loader (#ld) */}
      {loaderMounted && (
        <div id="ld" aria-hidden="true">
          <div className="ld-strips">
            {stripDelays.map((delay, idx) => {
              const dir = idx % 2 === 0 ? '-104%' : '104%';
              return (
                <div
                  key={idx}
                  className="ld-strip"
                  style={{
                    transform: stripsOut ? `translateX(${dir})` : 'translateX(0)',
                    transition: stripsOut
                      ? `transform 260ms cubic-bezier(0.7, 0, 0.3, 1) ${delay}ms`
                      : 'none',
                  }}
                />
              );
            })}
          </div>

          <div
            className="ld-word-wrap"
            style={{
              opacity: loaderWordFade ? 0 : 1,
              transition: loaderWordFade ? 'opacity 70ms linear' : 'none',
            }}
          >
            <div className="ld-word">
              {ERROR_404_CHARS.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  className="ld-ch"
                  style={{
                    animation: `ldFlicker 210ms steps(4) ${40 + idx * 55}ms forwards${
                      idx === 0 || idx === 4 ? ', ldJump 120ms steps(2) 340ms forwards' : ''
                    }`,
                  }}
                >
                  {(idx === 0 || idx === 4) && <span className="ld-ghost">{ch}</span>}
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </div>
            <div className="ld-error-sub">
              HTTP/404 :: OVERRIDING ROUTE → LOADING AKOW SYSTEM...
            </div>
          </div>

          <div
            className="ld-bar"
            style={{
              opacity: loaderWordFade ? 0 : 1,
              transform:
                barProgress === 'init'
                  ? 'scaleX(0)'
                  : barProgress === 'mid'
                    ? 'scaleX(0.8)'
                    : 'scaleX(1)',
              transition:
                barProgress === 'mid'
                  ? 'transform 420ms cubic-bezier(0.3, 0.6, 0.3, 1)'
                  : barProgress === 'full'
                    ? 'transform 90ms linear, opacity 70ms linear'
                    : 'none',
            }}
          />
        </div>
      )}
      {/* Site-Wide Pointer Click Pulse & Press-and-Hold Charge FX */}
      <GlobalClickHoldLayer />
    </>
  );
}
