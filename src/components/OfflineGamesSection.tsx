import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildStandaloneGameHtml } from '../data/offlineGameCode';
import {
  OFFLINE_GAMES_100,
  type OfflineGameEngine,
  type OfflineGameSpec,
} from '../data/offlineGames100';

const ENGINE_TABS: { id: 'all' | OfflineGameEngine; label: string }[] = [
  { id: 'all', label: 'All Games (100)' },
  { id: 'dino', label: 'Dino · 10' },
  { id: 'surf', label: 'Surf · 10' },
  { id: 'shooter', label: 'Space · 10' },
  { id: 'flappy', label: 'Flappy · 10' },
  { id: 'snake', label: 'Snake · 10' },
  { id: 'brick', label: 'Bricks · 10' },
  { id: 'dodge', label: 'Dodge · 10' },
  { id: 'pong', label: 'Pong · 10' },
  { id: 'jumper', label: 'Jump · 10' },
  { id: 'aim', label: 'Aim · 10' },
];

const BEST_STORAGE_KEY = 'mons-offline-best-v1';

/* ── Pixel-Art Bitmaps for Authentic Chrome T-Rex Dino ── */
const DINO_SPRITES = {
  idle: [
    '          ########  ',
    '         ########## ',
    '         ## ####### ',
    '         ########## ',
    '         ########## ',
    '         #####      ',
    '         ########   ',
    '#       ######      ',
    '#      ########     ',
    '##    ###########   ',
    '###  ########## #   ',
    '###############     ',
    '###############     ',
    ' #############      ',
    '  ###########       ',
    '   #########        ',
    '    ###  ###        ',
    '    ##    ##        ',
    '    ##    ##        ',
    '    ###   ###       ',
  ],
  blink: [
    '          ########  ',
    '         ########## ',
    '         ########## ',
    '         ########## ',
    '         ########## ',
    '         #####      ',
    '         ########   ',
    '#       ######      ',
    '#      ########     ',
    '##    ###########   ',
    '###  ########## #   ',
    '###############     ',
    '###############     ',
    ' #############      ',
    '  ###########       ',
    '   #########        ',
    '    ###  ###        ',
    '    ##    ##        ',
    '    ##    ##        ',
    '    ###   ###       ',
  ],
  run1: [
    '          ########  ',
    '         ########## ',
    '         ## ####### ',
    '         ########## ',
    '         ########## ',
    '         #####      ',
    '         ########   ',
    '#       ######      ',
    '#      ########     ',
    '##    ###########   ',
    '###  ########## #   ',
    '###############     ',
    '###############     ',
    ' #############      ',
    '  ###########       ',
    '   #########        ',
    '    ###  ###        ',
    '    ##    ###       ',
    '    ###             ',
    '                    ',
  ],
  run2: [
    '          ########  ',
    '         ########## ',
    '         ## ####### ',
    '         ########## ',
    '         ########## ',
    '         #####      ',
    '         ########   ',
    '#       ######      ',
    '#      ########     ',
    '##    ###########   ',
    '###  ########## #   ',
    '###############     ',
    '###############     ',
    ' #############      ',
    '  ###########       ',
    '   #########        ',
    '    ###  ###        ',
    '    ###   ##        ',
    '          ###       ',
    '                    ',
  ],
  duck1: [
    '               ########  ',
    '              ########## ',
    '              ## ####### ',
    '#   ########  ########## ',
    '## ########## ########## ',
    '######################## ',
    ' ####################### ',
    '  ##################     ',
    '    ############         ',
    '     ###   ###           ',
    '     ##     ###          ',
    '     ###                 ',
  ],
  duck2: [
    '               ########  ',
    '              ########## ',
    '              ## ####### ',
    '#   ########  ########## ',
    '## ########## ########## ',
    '######################## ',
    ' ####################### ',
    '  ##################     ',
    '    ############         ',
    '     ###   ###           ',
    '     ###    ##           ',
    '           ###           ',
  ],
  crash: [
    '          ########  ',
    '         ########## ',
    '         #  ####### ',
    '         #  ####### ',
    '         ########## ',
    '         #####      ',
    '         ########   ',
    '#       ######      ',
    '#      ########     ',
    '##    ###########   ',
    '###  ########## #   ',
    '###############     ',
    '###############     ',
    ' #############      ',
    '  ###########       ',
    '   #########        ',
    '    ###  ###        ',
    '    ##    ##        ',
    '    ##    ##        ',
    '    ###   ###       ',
  ],
  pteroUp: [
    '     ###         ',
    '    ####         ',
    '   #####         ',
    '### #######      ',
    ' ############    ',
    '   ############  ',
    '      #######    ',
  ],
  pteroDown: [
    '###              ',
    ' ###########     ',
    '   ############  ',
    '    #########    ',
    '    #####        ',
    '    ####         ',
    '     ##          ',
  ],
};

function drawBitmap(
  ctx: CanvasRenderingContext2D,
  grid: string[],
  x: number,
  y: number,
  px: number,
  color: string
) {
  ctx.fillStyle = color;
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') {
        ctx.fillRect(Math.round(x + c * px), Math.round(y + r * px), px, px);
      }
    }
  }
}

function drawPixelCactusCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  h: number,
  count: number,
  color: string
) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const cx = Math.round(x + i * 16);
    const ch = Math.max(22, h - (i % 2) * 8);
    // Main trunk
    ctx.fillRect(cx + 5, groundY - ch, 6, ch);
    ctx.fillRect(cx + 6, groundY - ch - 2, 4, 2);
    // Left arm
    ctx.fillRect(cx, groundY - ch + 8, 3, 10);
    ctx.fillRect(cx, groundY - ch + 15, 6, 3);
    // Right arm
    ctx.fillRect(cx + 13, groundY - ch + 5, 3, 12);
    ctx.fillRect(cx + 10, groundY - ch + 14, 6, 3);
  }
}

function loadBestScores(): Record<string, number> {
  try {
    const raw = localStorage.getItem(BEST_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function GameGlyph({ engine, accent }: { engine: OfflineGameEngine; accent: string }) {
  switch (engine) {
    case 'dino':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M14 4h7v5h-3v3h3v3h-4v7h-3v-4h-3v4H8v-8H5v-3h4V7h5V4Z" fill={accent} />
          <rect x="17" y="6" width="2" height="2" fill="#fff" />
        </svg>
      );
    case 'surf':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M4 20c3-2 6 2 10 0s7-2 10 0" stroke={accent} strokeWidth="2.5" />
          <polygon points="14,5 20,17 8,17" fill={accent} />
        </svg>
      );
    case 'shooter':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <polygon points="14,4 22,22 14,18 6,22" fill={accent} />
        </svg>
      );
    case 'flappy':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="13" cy="14" r="7" fill={accent} />
          <polygon points="19,13 25,15 19,17" fill="#FBBF24" />
          <circle cx="15" cy="12" r="1.5" fill="#fff" />
        </svg>
      );
    case 'snake':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="4" y="16" width="12" height="5" fill={accent} />
          <rect x="11" y="8" width="12" height="5" fill={accent} />
          <rect x="11" y="13" width="5" height="5" fill={accent} />
        </svg>
      );
    case 'brick':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="9" height="4" fill={accent} />
          <rect x="15" y="6" width="9" height="4" fill={accent} opacity="0.7" />
          <rect x="7" y="21" width="14" height="3" fill={accent} />
          <circle cx="14" cy="15" r="2.5" fill={accent} />
        </svg>
      );
    case 'dodge':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <polygon points="8,5 12,13 4,13" fill={accent} />
          <polygon points="20,9 24,17 16,17" fill={accent} opacity="0.7" />
          <rect x="9" y="21" width="10" height="4" fill={accent} />
        </svg>
      );
    case 'pong':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="3" height="12" fill={accent} />
          <rect x="21" y="10" width="3" height="12" fill={accent} />
          <circle cx="14" cy="14" r="3" fill={accent} />
        </svg>
      );
    case 'jumper':
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="6" y="20" width="16" height="3" fill={accent} />
          <circle cx="14" cy="11" r="4.5" fill={accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="8" stroke={accent} strokeWidth="2.2" />
          <circle cx="14" cy="14" r="3" fill={accent} />
        </svg>
      );
  }
}

interface KeyVisualState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

export default function OfflineGamesSection({
  siteTheme,
}: {
  siteTheme: 'light' | 'dark';
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [activeGame, setActiveGame] = useState<OfflineGameSpec>(OFFLINE_GAMES_100[0]);
  const [consoleDark, setConsoleDark] = useState<boolean>(siteTheme === 'dark');
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [showCode, setShowCode] = useState<boolean>(true);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const [filterEngine, setFilterEngine] = useState<'all' | OfflineGameEngine>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [dinoWaiting, setDinoWaiting] = useState(true);
  const [paused, setPaused] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);
  const [bestScores, setBestScores] = useState<Record<string, number>>(() => loadBestScores());
  const [pressedKeys, setPressedKeys] = useState<KeyVisualState>({
    left: false,
    right: false,
    up: false,
    down: false,
  });

  // Sync console theme when user toggles site-wide dark/light
  useEffect(() => {
    setConsoleDark(siteTheme === 'dark');
  }, [siteTheme]);

  const soundOnRef = useRef(soundOn);
  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const playSfx = useCallback((freq: number, dur: number, type: OscillatorType = 'square') => {
    if (!soundOnRef.current) return;
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AC();
      }
      const ac = audioCtxRef.current;
      if (ac.state === 'suspended') {
        void ac.resume();
      }
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(0.035, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch {
      // Ignore blocked Web Audio contexts
    }
  }, []);

  // Mutable live input refs so canvas runs at smooth 60fps
  const keysRef = useRef({ left: false, right: false, up: false, down: false, fire: false });
  const actionTapRef = useRef(false);
  const clickTargetRef = useRef<{ x: number; y: number } | null>(null);
  const pointerNormRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const setVirtualKey = useCallback(
    (key: 'left' | 'right' | 'up' | 'down', downState: boolean) => {
      keysRef.current[key] = downState;
      if (key === 'up') {
        keysRef.current.fire = downState;
        if (downState) actionTapRef.current = true;
      }
      setPressedKeys((prev) =>
        prev[key] === downState ? prev : { ...prev, [key]: downState }
      );
    },
    []
  );

  const commitBestScore = useCallback((gameId: string, nextScore: number) => {
    setBestScores((prev) => {
      if ((prev[gameId] ?? 0) >= nextScore) return prev;
      const updated = { ...prev, [gameId]: nextScore };
      try {
        localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage restrictions
      }
      return updated;
    });
  }, []);

  // Keyboard listener active whenever arcade section is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12;
      if (!inView) return;

      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
      }
      if (k === 'arrowleft' || k === 'a') setVirtualKey('left', true);
      if (k === 'arrowright' || k === 'd') setVirtualKey('right', true);
      if (k === 'arrowup' || k === 'w' || k === ' ') setVirtualKey('up', true);
      if (k === 'arrowdown' || k === 's') setVirtualKey('down', true);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') setVirtualKey('left', false);
      if (k === 'arrowright' || k === 'd') setVirtualKey('right', false);
      if (k === 'arrowup' || k === 'w' || k === ' ') setVirtualKey('up', false);
      if (k === 'arrowdown' || k === 's') setVirtualKey('down', false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [setVirtualKey]);

  // Main 10-Engine Interactive Arcade Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 720;
    const H = 320;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    let over = false;
    let curScore = 0;
    let tickCount = 0;
    let lastMilestone = 0;
    let milestoneFlash = 0;
    let milestoneScore = 0;
    setScore(0);
    setGameOver(false);

    // Classic Chrome Dino starts standing ready until user hits Jump / Space (or starts after Restart > 0)
    let dinoStarted = activeGame.engine !== 'dino' || resetNonce > 0;
    setDinoWaiting(!dinoStarted);

    const spd = activeGame.speedScale;
    const grav = activeGame.gravityScale;
    const dens = activeGame.density;
    const accent = activeGame.accent;
    const sec = activeGame.secondary;

    // 1. Authentic Chrome Dino State
    const DINO_GROUND_Y = H - 46;
    const DINO_HEIGHT = 40; // 20 rows * 2px
    let dinoY = DINO_GROUND_Y - DINO_HEIGHT;
    let dinoVy = 0;
    let dinoSpeed = 6.0 * spd;
    let nextDinoSpawn = 75;
    const dinoObs: {
      kind: 'cactus' | 'ptero';
      x: number;
      y: number;
      w: number;
      h: number;
      count: number;
    }[] = [];
    const dinoClouds = [
      { x: 140, y: 66, spd: 0.14 },
      { x: 380, y: 44, spd: 0.18 },
      { x: 610, y: 82, spd: 0.12 },
    ];
    const dinoPebbles = Array.from({ length: 28 }, (_, i) => ({
      x: i * 28 + (i % 3) * 7,
      w: 2 + (i % 5) * 2,
      yOff: 5 + (i % 3) * 6,
    }));
    const nightStars = Array.from({ length: 14 }, (_, i) => ({
      x: 45 + ((i * 97) % (W - 90)),
      y: 28 + ((i * 43) % 110),
    }));

    // 2. Surf
    let surfX = W * 0.5;
    const surfObs: { x: number; y: number; r: number; kind: number }[] = [];

    // 3. Shooter
    let shipX = W * 0.5;
    let shotCd = 0;
    const bullets: { x: number; y: number }[] = [];
    const foes: { x: number; y: number; hp: number }[] = [];

    // 4. Flappy
    let birdY = H * 0.45;
    let birdVy = 0;
    const pipes: { x: number; gapY: number; passed: boolean }[] = [
      { x: W + 80, gapY: 140, passed: false },
      { x: W + 320, gapY: 185, passed: false },
    ];

    // 5. Snake
    const cell = 16;
    const cols = Math.floor(W / cell);
    const rows = Math.floor(H / cell);
    const snake: { x: number; y: number }[] = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    let sDir = { x: 1, y: 0 };
    let food = { x: 22, y: 10 };

    // 6. Brick Breaker
    let padX = W * 0.5 - 48;
    let ballX = W * 0.5;
    let ballY = H - 48;
    let ballVx = 3.6 * spd;
    let ballVy = -3.8 * spd;
    const makeBricks = () =>
      Array.from({ length: 36 }, (_, idx) => ({
        x: 34 + (idx % 9) * 74,
        y: 34 + Math.floor(idx / 9) * 24,
        alive: true,
      }));
    let bricks = makeBricks();

    // 7. Dodge
    let dodgeX = W * 0.5;
    const meteors: { x: number; y: number; vy: number; r: number; bonus: boolean }[] = [];

    // 8. Pong
    let pongPadY = H * 0.5 - 32;
    let botPadY = H * 0.5 - 32;
    let pBallX = W * 0.5;
    let pBallY = H * 0.5;
    let pBallVx = -4.2 * spd;
    let pBallVy = 2.6 * spd;

    // 9. Jumper
    let jmpX = W * 0.5;
    let jmpY = H - 60;
    let jmpVy = -9;
    const plats: { x: number; y: number; w: number }[] = Array.from({ length: 8 }, (_, idx) => ({
      x: 80 + ((idx * 173) % (W - 220)),
      y: H - 30 - idx * 42,
      w: 84,
    }));
    plats[0].x = W * 0.5 - 42;

    // 10. Aim Targets
    const targets: { x: number; y: number; r: number; life: number }[] = [
      { x: W * 0.35, y: H * 0.5, r: 24, life: 120 },
      { x: W * 0.65, y: H * 0.4, r: 22, life: 140 },
    ];

    const triggerGameOver = () => {
      if (over) return;
      over = true;
      setGameOver(true);
      playSfx(165, 0.18, 'sawtooth');
      commitBestScore(activeGame.id, Math.floor(curScore));
    };

    const addPoints = (pts: number) => {
      curScore += pts;
      const floored = Math.floor(curScore);
      setScore(floored);
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (paused) return;

      // Chrome Dino flips day/night automatically every 700 pts
      const dinoNightCycle =
        activeGame.engine === 'dino' && Math.floor(curScore / 700) % 2 === 1;
      const effectiveDark = dinoNightCycle ? !consoleDark : consoleDark;

      const bg = effectiveDark ? '#12151C' : '#F7F7F7';
      const ink = effectiveDark ? '#ECEEF2' : '#535353';
      const subtle = effectiveDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,16,18,0.06)';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      if (activeGame.engine !== 'dino') {
        ctx.strokeStyle = subtle;
        ctx.lineWidth = 1;
        for (let gx = 0; gx < W; gx += 36) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, H);
          ctx.stroke();
        }
        for (let gy = 0; gy < H; gy += 36) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(W, gy);
          ctx.stroke();
        }
      }

      if (!over) {
        tickCount++;
        const keys = keysRef.current;
        const tapped = actionTapRef.current;
        actionTapRef.current = false;

        switch (activeGame.engine) {
          case 'dino': {
            const groundY = DINO_GROUND_Y;
            const isDown = keys.down;

            if (!dinoStarted && (tapped || keys.up)) {
              dinoStarted = true;
              setDinoWaiting(false);
              dinoVy = -11.8 * Math.sqrt(grav);
              playSfx(560, 0.07);
            }

            // Night stars + crescent moon
            if (effectiveDark) {
              ctx.fillStyle = 'rgba(255,255,255,0.45)';
              for (const s of nightStars) {
                if ((tickCount + s.x) % 50 > 8) {
                  ctx.fillRect(s.x, s.y, 2, 2);
                }
              }
              ctx.fillStyle = 'rgba(255,255,255,0.6)';
              ctx.beginPath();
              ctx.arc(W - 96, 56, 12, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = bg;
              ctx.beginPath();
              ctx.arc(W - 90, 53, 10, 0, Math.PI * 2);
              ctx.fill();
            }

            // Pixel clouds
            ctx.fillStyle = effectiveDark ? 'rgba(255,255,255,0.16)' : 'rgba(83,83,83,0.22)';
            for (const c of dinoClouds) {
              if (dinoStarted) c.x -= dinoSpeed * c.spd;
              if (c.x < -70) c.x = W + 40;
              ctx.fillRect(Math.round(c.x), c.y, 46, 8);
              ctx.fillRect(Math.round(c.x + 8), c.y - 6, 26, 6);
              ctx.fillRect(Math.round(c.x + 14), c.y - 10, 14, 4);
            }

            // Desert Horizon Ground & Pebbles
            ctx.fillStyle = ink;
            ctx.fillRect(0, groundY, W, 2);
            for (const pb of dinoPebbles) {
              if (dinoStarted) pb.x -= dinoSpeed;
              if (pb.x < -16) pb.x = W + Math.random() * 24;
              ctx.fillRect(Math.round(pb.x), groundY + pb.yOff, pb.w, 2);
            }

            if (dinoStarted) {
              if (tapped && dinoY >= groundY - DINO_HEIGHT - 1 && !isDown) {
                dinoVy = -11.8 * Math.sqrt(grav);
                playSfx(560, 0.07);
              }
              // Fast fall when pressing Down mid-air
              const fallAccel = isDown && dinoY < groundY - DINO_HEIGHT ? 1.25 : 0.62;
              dinoVy += fallAccel * grav;
              dinoY += dinoVy;
              if (dinoY > groundY - DINO_HEIGHT) {
                dinoY = groundY - DINO_HEIGHT;
                dinoVy = 0;
              }

              dinoSpeed = Math.min(13.8, 6.0 * spd + curScore * 0.0024);

              nextDinoSpawn--;
              if (nextDinoSpawn <= 0) {
                const isPtero = curScore > 160 && Math.random() < 0.28;
                if (isPtero) {
                  const altitudes = [groundY - 26, groundY - 54, groundY - 84];
                  const py = altitudes[Math.floor(Math.random() * altitudes.length)];
                  dinoObs.push({ kind: 'ptero', x: W + 30, y: py, w: 34, h: 16, count: 1 });
                } else {
                  const count = 1 + Math.floor(Math.random() * (curScore > 120 ? 3 : 2));
                  const h = 28 + Math.floor(Math.random() * 18);
                  dinoObs.push({
                    kind: 'cactus',
                    x: W + 30,
                    y: groundY - h,
                    w: count * 15,
                    h,
                    count,
                  });
                }
                nextDinoSpawn = Math.max(42, Math.round((88 - dinoSpeed * 2.8) + Math.random() * 34));
              }

              const milestone = Math.floor(curScore / 100);
              if (milestone > lastMilestone && milestone > 0) {
                lastMilestone = milestone;
                milestoneScore = milestone * 100;
                milestoneFlash = 36;
                playSfx(780, 0.09);
              }
              addPoints(0.18 * (dinoSpeed / 6.0));
            }

            const isDucking = dinoStarted && isDown && dinoY >= groundY - DINO_HEIGHT - 1;
            const dinoBox = isDucking
              ? { x: 56, y: groundY - 22, w: 46, h: 20 }
              : { x: 56, y: dinoY + 4, w: 28, h: 34 };

            for (let i = dinoObs.length - 1; i >= 0; i--) {
              const ob = dinoObs[i];
              if (dinoStarted) ob.x -= dinoSpeed;
              if (ob.kind === 'ptero') {
                const flap = Math.floor(tickCount / 10) % 2 === 0 ? DINO_SPRITES.pteroUp : DINO_SPRITES.pteroDown;
                drawBitmap(ctx, flap, ob.x, ob.y, 2, accent);
              } else {
                drawPixelCactusCluster(ctx, ob.x, groundY, ob.h, ob.count, ink);
              }

              if (
                dinoBox.x < ob.x + ob.w - 4 &&
                dinoBox.x + dinoBox.w > ob.x + 4 &&
                dinoBox.y < ob.y + ob.h - 3 &&
                dinoBox.y + dinoBox.h > ob.y + 3
              ) {
                drawBitmap(ctx, DINO_SPRITES.crash, 52, dinoY, 2, accent);
                triggerGameOver();
              }
              if (ob.x < -75) dinoObs.splice(i, 1);
            }

            if (!over) {
              if (!dinoStarted) {
                const blink = tickCount % 160 > 152;
                drawBitmap(ctx, blink ? DINO_SPRITES.blink : DINO_SPRITES.idle, 52, dinoY, 2, ink);
              } else if (isDucking) {
                const duckFrame = Math.floor(tickCount / 5) % 2 === 0 ? DINO_SPRITES.duck1 : DINO_SPRITES.duck2;
                drawBitmap(ctx, duckFrame, 52, groundY - 24, 2, ink);
              } else if (dinoY < groundY - DINO_HEIGHT - 1) {
                drawBitmap(ctx, DINO_SPRITES.idle, 52, dinoY, 2, ink);
              } else {
                const runFrame = Math.floor(tickCount / 5) % 2 === 0 ? DINO_SPRITES.run1 : DINO_SPRITES.run2;
                drawBitmap(ctx, runFrame, 52, dinoY, 2, ink);
              }
            }

            if (!dinoStarted) {
              ctx.fillStyle = ink;
              ctx.font = '700 13px "JB Mono", monospace';
              ctx.textAlign = 'center';
              ctx.fillText('NO INTERNET · PRESS SPACE / ↑ OR TAP JUMP TO START', W / 2, 118);
              ctx.textAlign = 'left';
            }
            break;
          }

          case 'surf': {
            if (keys.left) surfX -= 5.2 * spd;
            if (keys.right) surfX += 5.2 * spd;
            if (pointerNormRef.current.active) {
              surfX += (pointerNormRef.current.x * W - surfX) * 0.14;
            }
            surfX = Math.max(24, Math.min(W - 24, surfX));

            if (tickCount % Math.max(18, Math.round(32 / dens)) === 0) {
              surfObs.push({
                x: 24 + Math.random() * (W - 48),
                y: H + 20,
                r: 10 + Math.random() * 10,
                kind: Math.floor(Math.random() * 2),
              });
            }

            ctx.strokeStyle = sec;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(surfX - 10, 56);
            ctx.lineTo(surfX - 24, 24);
            ctx.moveTo(surfX + 10, 56);
            ctx.lineTo(surfX + 24, 24);
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.moveTo(surfX, 74);
            ctx.lineTo(surfX - 12, 48);
            ctx.lineTo(surfX + 12, 48);
            ctx.closePath();
            ctx.fill();

            for (let i = surfObs.length - 1; i >= 0; i--) {
              const ob = surfObs[i];
              ob.y -= 4.2 * spd;
              ctx.fillStyle = ob.kind === 0 ? ink : sec;
              ctx.beginPath();
              ctx.arc(ob.x, ob.y, ob.r, 0, Math.PI * 2);
              ctx.fill();

              if (Math.hypot(ob.x - surfX, ob.y - 60) < ob.r + 9) {
                triggerGameOver();
              }
              if (ob.y < -30) surfObs.splice(i, 1);
            }
            addPoints(0.3 * spd);
            break;
          }

          case 'shooter': {
            if (keys.left) shipX -= 5.6 * spd;
            if (keys.right) shipX += 5.6 * spd;
            if (pointerNormRef.current.active) {
              shipX += (pointerNormRef.current.x * W - shipX) * 0.18;
            }
            shipX = Math.max(24, Math.min(W - 24, shipX));

            shotCd--;
            if ((keys.fire || tickCount % 14 === 0) && shotCd <= 0) {
              bullets.push({ x: shipX, y: H - 46 });
              shotCd = keys.fire ? 8 : 15;
              if (keys.fire) playSfx(640, 0.04);
            }

            if (tickCount % Math.max(22, Math.round(46 / dens)) === 0) {
              foes.push({ x: 30 + Math.random() * (W - 60), y: -16, hp: 1 });
            }

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.moveTo(shipX, H - 46);
            ctx.lineTo(shipX - 16, H - 20);
            ctx.lineTo(shipX + 16, H - 20);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = sec;
            for (let i = bullets.length - 1; i >= 0; i--) {
              bullets[i].y -= 8.5;
              ctx.fillRect(bullets[i].x - 2, bullets[i].y - 10, 4, 12);
              if (bullets[i].y < -16) bullets.splice(i, 1);
            }

            for (let i = foes.length - 1; i >= 0; i--) {
              const f = foes[i];
              f.y += 1.9 * spd;
              ctx.fillStyle = ink;
              ctx.fillRect(f.x - 13, f.y - 10, 26, 20);
              ctx.fillStyle = accent;
              ctx.fillRect(f.x - 6, f.y - 4, 4, 4);
              ctx.fillRect(f.x + 2, f.y - 4, 4, 4);

              if ((f.y > H - 26 && Math.abs(f.x - shipX) < 24) || f.y > H + 10) {
                triggerGameOver();
              }

              for (let j = bullets.length - 1; j >= 0; j--) {
                if (Math.hypot(bullets[j].x - f.x, bullets[j].y - f.y) < 18) {
                  bullets.splice(j, 1);
                  foes.splice(i, 1);
                  addPoints(15);
                  break;
                }
              }
            }
            break;
          }

          case 'flappy': {
            if (tapped) {
              birdVy = -6.8 * Math.sqrt(grav);
              playSfx(520, 0.06);
            }
            birdVy += 0.36 * grav;
            birdY += birdVy;
            if (birdY > H - 14 || birdY < 10) triggerGameOver();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(140, birdY, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FBBF24';
            ctx.fillRect(150, birdY - 3, 9, 6);

            for (const p of pipes) {
              p.x -= 3.2 * spd;
              const gapH = 108;
              ctx.fillStyle = ink;
              ctx.fillRect(p.x, 0, 44, p.gapY - gapH / 2);
              ctx.fillRect(p.x, p.gapY + gapH / 2, 44, H - (p.gapY + gapH / 2));

              if (152 > p.x && 128 < p.x + 44) {
                if (birdY - 12 < p.gapY - gapH / 2 || birdY + 12 > p.gapY + gapH / 2) {
                  triggerGameOver();
                }
              }
              if (!p.passed && p.x + 44 < 140) {
                p.passed = true;
                addPoints(10);
              }
              if (p.x < -56) {
                p.x = W + 60;
                p.gapY = 82 + Math.random() * (H - 164);
                p.passed = false;
              }
            }
            break;
          }

          case 'snake': {
            if (keys.left && sDir.x === 0) sDir = { x: -1, y: 0 };
            if (keys.right && sDir.x === 0) sDir = { x: 1, y: 0 };
            if (keys.up && sDir.y === 0) sDir = { x: 0, y: -1 };
            if (keys.down && sDir.y === 0) sDir = { x: 0, y: 1 };

            const stepInterval = Math.max(4, Math.round(9 / spd));
            if (tickCount % stepInterval === 0) {
              const nh = {
                x: (snake[0].x + sDir.x + cols) % cols,
                y: (snake[0].y + sDir.y + rows) % rows,
              };
              if (snake.some((seg) => seg.x === nh.x && seg.y === nh.y)) {
                triggerGameOver();
              } else {
                snake.unshift(nh);
                if (nh.x === food.x && nh.y === food.y) {
                  addPoints(15);
                  playSfx(700, 0.06);
                  food = {
                    x: Math.floor(Math.random() * cols),
                    y: Math.floor(Math.random() * rows),
                  };
                } else {
                  snake.pop();
                }
              }
            }

            ctx.fillStyle = sec;
            ctx.fillRect(food.x * cell + 2, food.y * cell + 2, cell - 4, cell - 4);
            snake.forEach((seg, idx) => {
              ctx.fillStyle = idx === 0 ? accent : ink;
              ctx.fillRect(seg.x * cell + 1, seg.y * cell + 1, cell - 2, cell - 2);
            });
            break;
          }

          case 'brick': {
            if (keys.left) padX -= 6.5 * spd;
            if (keys.right) padX += 6.5 * spd;
            if (pointerNormRef.current.active) {
              padX += (pointerNormRef.current.x * W - 48 - padX) * 0.22;
            }
            padX = Math.max(8, Math.min(W - 104, padX));

            ballX += ballVx;
            ballY += ballVy;
            if (ballX < 8 || ballX > W - 8) ballVx *= -1;
            if (ballY < 8) ballVy *= -1;
            if (ballY > H - 28 && ballY < H - 14 && ballX > padX && ballX < padX + 96) {
              ballVy = -Math.abs(ballVy);
              const offset = (ballX - (padX + 48)) / 48;
              ballVx = offset * 5.5 * spd;
              playSfx(440, 0.04);
            }
            if (ballY > H + 12) triggerGameOver();

            let aliveCount = 0;
            for (const b of bricks) {
              if (!b.alive) continue;
              aliveCount++;
              ctx.fillStyle = accent;
              ctx.fillRect(b.x, b.y, 64, 14);
              if (ballX > b.x && ballX < b.x + 64 && ballY > b.y && ballY < b.y + 14) {
                b.alive = false;
                ballVy *= -1;
                addPoints(10);
                playSfx(620, 0.04);
              }
            }
            if (aliveCount === 0) bricks = makeBricks();

            ctx.fillStyle = ink;
            ctx.fillRect(padX, H - 22, 96, 10);
            ctx.fillStyle = sec;
            ctx.beginPath();
            ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          case 'dodge': {
            if (keys.left) dodgeX -= 5.8 * spd;
            if (keys.right) dodgeX += 5.8 * spd;
            if (pointerNormRef.current.active) {
              dodgeX += (pointerNormRef.current.x * W - dodgeX) * 0.16;
            }
            dodgeX = Math.max(20, Math.min(W - 20, dodgeX));

            if (tickCount % Math.max(12, Math.round(24 / dens)) === 0) {
              meteors.push({
                x: 20 + Math.random() * (W - 40),
                y: -16,
                vy: (3 + Math.random() * 2.5) * spd,
                r: 9 + Math.random() * 8,
                bonus: Math.random() < 0.18,
              });
            }

            ctx.fillStyle = accent;
            ctx.fillRect(dodgeX - 16, H - 30, 32, 16);

            for (let i = meteors.length - 1; i >= 0; i--) {
              const m = meteors[i];
              m.y += m.vy;
              ctx.fillStyle = m.bonus ? '#22C55E' : ink;
              ctx.beginPath();
              ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
              ctx.fill();

              if (Math.hypot(m.x - dodgeX, m.y - (H - 22)) < m.r + 14) {
                if (m.bonus) {
                  addPoints(25);
                  playSfx(740, 0.06);
                  meteors.splice(i, 1);
                  continue;
                } else {
                  triggerGameOver();
                }
              }
              if (m.y > H + 20) meteors.splice(i, 1);
            }
            addPoints(0.2 * spd);
            break;
          }

          case 'pong': {
            if (keys.up) pongPadY -= 5.8 * spd;
            if (keys.down) pongPadY += 5.8 * spd;
            if (pointerNormRef.current.active) {
              pongPadY += (pointerNormRef.current.y * H - 34 - pongPadY) * 0.22;
            }
            pongPadY = Math.max(8, Math.min(H - 76, pongPadY));

            botPadY += (pBallY - 34 - botPadY) * (0.065 * spd);
            botPadY = Math.max(8, Math.min(H - 76, botPadY));

            pBallX += pBallVx;
            pBallY += pBallVy;
            if (pBallY < 8 || pBallY > H - 8) pBallVy *= -1;

            if (pBallX < 34 && pBallY > pongPadY && pBallY < pongPadY + 68) {
              pBallVx = Math.abs(pBallVx) * 1.03;
              addPoints(10);
              playSfx(520, 0.04);
            }
            if (pBallX > W - 34 && pBallY > botPadY && pBallY < botPadY + 68) {
              pBallVx = -Math.abs(pBallVx);
            }
            if (pBallX < 0) triggerGameOver();
            if (pBallX > W) {
              addPoints(40);
              pBallX = W * 0.5;
              pBallY = H * 0.5;
              pBallVx = -4.2 * spd;
            }

            ctx.fillStyle = accent;
            ctx.fillRect(20, pongPadY, 10, 68);
            ctx.fillStyle = ink;
            ctx.fillRect(W - 30, botPadY, 10, 68);
            ctx.fillStyle = sec;
            ctx.beginPath();
            ctx.arc(pBallX, pBallY, 7, 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          case 'jumper': {
            if (keys.left) jmpX -= 5.4 * spd;
            if (keys.right) jmpX += 5.4 * spd;
            if (pointerNormRef.current.active) {
              jmpX += (pointerNormRef.current.x * W - jmpX) * 0.16;
            }
            if (jmpX < 0) jmpX = W;
            if (jmpX > W) jmpX = 0;

            jmpVy += 0.34 * grav;
            jmpY += jmpVy;

            if (jmpVy > 0) {
              for (const pl of plats) {
                if (jmpX > pl.x - 10 && jmpX < pl.x + pl.w + 10 && jmpY > pl.y - 10 && jmpY < pl.y + 8) {
                  jmpVy = -9.6 * Math.sqrt(grav);
                  addPoints(10);
                  playSfx(500, 0.04);
                }
              }
            }

            if (jmpY < H * 0.4) {
              const dy = H * 0.4 - jmpY;
              jmpY = H * 0.4;
              for (const pl of plats) {
                pl.y += dy;
                if (pl.y > H + 10) {
                  pl.y = -10;
                  pl.x = 40 + Math.random() * (W - 140);
                }
              }
            }
            if (jmpY > H + 20) triggerGameOver();

            ctx.fillStyle = ink;
            for (const pl of plats) ctx.fillRect(pl.x, pl.y, pl.w, 8);
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(jmpX, jmpY - 8, 11, 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          default: {
            if (tickCount % Math.max(30, Math.round(62 / (spd * dens * 0.7))) === 0) {
              targets.push({
                x: 42 + Math.random() * (W - 84),
                y: 42 + Math.random() * (H - 84),
                r: 24,
                life: 140,
              });
            }

            const hit = clickTargetRef.current;
            clickTargetRef.current = null;

            for (let i = targets.length - 1; i >= 0; i--) {
              const t = targets[i];
              t.life -= spd;
              if (hit && Math.hypot(hit.x - t.x, hit.y - t.y) <= t.r + 12) {
                addPoints(25);
                playSfx(680, 0.05);
                targets.splice(i, 1);
                continue;
              }
              if (t.life <= 0) {
                targets.splice(i, 1);
                if (targets.length === 0) triggerGameOver();
                continue;
              }

              const ratio = Math.max(0.25, t.life / 140);
              ctx.strokeStyle = sec;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(t.x, t.y, t.r * ratio + 6, 0, Math.PI * 2);
              ctx.stroke();

              ctx.fillStyle = accent;
              ctx.beginPath();
              ctx.arc(t.x, t.y, t.r * 0.65, 0, Math.PI * 2);
              ctx.fill();
            }
            break;
          }
        }
      }

      // Authentic Chrome HI Score + Error Label HUD inside canvas
      const bestVal = Math.max(Math.floor(curScore), bestScores[activeGame.id] ?? 0);
      const displayNum = milestoneFlash > 0 ? milestoneScore : Math.floor(curScore);
      if (milestoneFlash > 0) milestoneFlash--;

      ctx.fillStyle = ink;
      ctx.font = '700 11px "JB Mono", monospace';
      ctx.fillText(`${activeGame.errorCode} // ${activeGame.title}`, 14, 22);

      ctx.textAlign = 'right';
      ctx.fillStyle = effectiveDark ? 'rgba(255,255,255,0.55)' : 'rgba(83,83,83,0.65)';
      ctx.fillText(`HI ${String(bestVal).padStart(5, '0')}`, W - 78, 22);
      ctx.fillStyle = milestoneFlash > 0 && milestoneFlash % 8 < 4 ? accent : ink;
      ctx.fillText(String(displayNum).padStart(5, '0'), W - 14, 22);
      ctx.textAlign = 'left';
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [activeGame, consoleDark, paused, resetNonce, commitBestScore, playSfx]);

  const standaloneHtml = useMemo(() => buildStandaloneGameHtml(activeGame), [activeGame]);
  const codeLineCount = useMemo(() => standaloneHtml.split('\n').length, [standaloneHtml]);

  const copyGameCode = async () => {
    try {
      await navigator.clipboard.writeText(standaloneHtml);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const downloadGameHtml = () => {
    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeGame.id.toLowerCase()}-${activeGame.engine}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OFFLINE_GAMES_100.filter((g) => {
      if (filterEngine !== 'all' && g.engine !== filterEngine) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.errorCode.toLowerCase().includes(q) ||
        g.engineLabel.toLowerCase().includes(q)
      );
    });
  }, [filterEngine, search]);

  const shownGames = filteredGames.slice(0, visibleCount);
  const remaining = filteredGames.length - shownGames.length;

  const isSiteDark = siteTheme === 'dark';

  const selectGame = (game: OfflineGameSpec) => {
    setActiveGame(game);
    setResetNonce((n) => n + 1);
    setPaused(false);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="games"
      ref={sectionRef}
      className={`border-t px-4 sm:px-6 md:px-12 lg:px-16 py-16 lg:py-24 transition-colors ${
        isSiteDark
          ? 'bg-[#0F1116] text-[#F3F4F6] border-white/12'
          : 'bg-[#E6E8EA] text-[#111012] border-[#111012]/12'
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b ${
            isSiteDark ? 'border-white/12' : 'border-[#111012]/12'
          }`}
        >
          <div className="max-w-2xl">
            <div className="font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase text-[#E0313F] mb-3">
              04. 100 Playable Offline / No-Internet Games
            </div>
            <h2
              className="font-['Sora',sans-serif] font-semibold tracking-[-0.025em] leading-[1.08] m-0"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.8rem)', textWrap: 'balance' }}
            >
              Authentic Chrome Dino, Edge Surf & 98 offline arcade games.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="px-3.5 py-2.5 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border border-white/15 font-['JB_Mono',monospace] text-[11px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {soundOn ? 'SFX: ON' : 'SFX: OFF'}
            </button>
            <button
              type="button"
              onClick={() => setConsoleDark((d) => !d)}
              className="px-3.5 py-2.5 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border border-white/15 font-['JB_Mono',monospace] text-[11px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {consoleDark ? '☀ Light Console' : '☾ Dark Console'}
            </button>
            <button
              type="button"
              onClick={() => setShowCode((c) => !c)}
              className="px-3.5 py-2.5 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border border-white/15 font-['JB_Mono',monospace] text-[11px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {showCode ? '</> Hide Code' : '</> Show Code'}
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = OFFLINE_GAMES_100.findIndex((g) => g.id === activeGame.id);
                selectGame(OFFLINE_GAMES_100[(idx + 1) % OFFLINE_GAMES_100.length]);
              }}
              className="px-3.5 py-2.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[11px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Next Game →
            </button>
          </div>
        </div>

        {/* Playable Arcade Console Stage */}
        <div
          className={`mt-8 border ${
            consoleDark ? 'bg-[#14161D] border-white/15 text-white' : 'bg-[#F5F6F8] border-[#111012]/15 text-[#111012]'
          }`}
        >
          <div
            className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
              consoleDark ? 'border-white/10' : 'border-[#111012]/10'
            }`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2 py-0.5 bg-[#E0313F] text-white font-['JB_Mono',monospace] text-[11px] font-bold">
                {activeGame.id} / 100
              </span>
              <span className="font-['Sora',sans-serif] text-sm font-semibold">
                {activeGame.title}
              </span>
              <span className="font-['JB_Mono',monospace] text-[11px] opacity-70">
                {activeGame.engine === 'dino'
                  ? 'SPACE / ↑ Jump · ↓ Duck'
                  : activeGame.controlsHint}
              </span>
            </div>

            <div className="flex items-center gap-3 font-['JB_Mono',monospace] text-xs font-bold tabular-nums">
              <span>SCORE: {score}</span>
              <span className="text-[#E0313F]">
                BEST: {Math.max(score, bestScores[activeGame.id] ?? 0)}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="px-3 py-1.5 bg-[#1B1C1F] text-white border-0 text-[10px] uppercase cursor-pointer whitespace-nowrap"
              >
                {paused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={() => setResetNonce((n) => n + 1)}
                className="px-3 py-1.5 bg-[#E0313F] text-white border-0 text-[10px] uppercase cursor-pointer whitespace-nowrap"
              >
                Restart
              </button>
            </div>
          </div>

          {/* Responsive Arcade Viewport */}
          <div className="relative flex justify-center bg-black/5">
            <canvas
              ref={canvasRef}
              style={{ imageRendering: 'pixelated' }}
              className="w-full max-w-[920px] min-h-[205px] aspect-[16/9] sm:aspect-[9/4] block cursor-crosshair touch-none select-none"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                pointerNormRef.current = {
                  x: (e.clientX - rect.left) / Math.max(1, rect.width),
                  y: (e.clientY - rect.top) / Math.max(1, rect.height),
                  active: true,
                };
              }}
              onPointerLeave={() => {
                pointerNormRef.current.active = false;
              }}
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 720;
                const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 320;
                clickTargetRef.current = { x: nx, y: ny };
                actionTapRef.current = true;
                if (gameOver) setResetNonce((n) => n + 1);
              }}
            />

            {gameOver && (
              <div className="absolute inset-0 bg-black/74 flex flex-col items-center justify-center gap-3 p-4 text-white text-center">
                <div className="font-['JB_Mono',monospace] text-xs tracking-[0.16em] text-[#FF8A93] uppercase">
                  {activeGame.errorCode} · GAME OVER
                </div>
                <div className="font-['Sora',sans-serif] text-xl sm:text-2xl font-bold">
                  Score: {score} · Best: {Math.max(score, bestScores[activeGame.id] ?? 0)}
                </div>
                <button
                  type="button"
                  onClick={() => setResetNonce((n) => n + 1)}
                  className="min-h-[44px] px-6 py-2.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer"
                >
                  Play Again
                </button>
              </div>
            )}
          </div>

          {/* Live Keycaps + Ergonomic Mobile Touch Pad */}
          <div
            className={`px-3 sm:px-4 py-3 border-t flex flex-col md:flex-row md:items-center justify-between gap-3 ${
              consoleDark ? 'border-white/10 bg-black/15' : 'border-[#111012]/10 bg-black/[0.02]'
            }`}
          >
            {/* Live Pressed Key Visualizers */}
            <div className="flex flex-wrap items-center gap-2 font-['JB_Mono',monospace] text-[10.5px]">
              <span className="uppercase opacity-70 mr-1">Active Keys:</span>
              <span
                className={`px-2 py-1 border font-bold transition-transform ${
                  pressedKeys.up
                    ? 'bg-[#E0313F] text-white border-[#E0313F] translate-y-[1px]'
                    : 'border-current/25 opacity-75'
                }`}
              >
                SPACE / ↑ JUMP
              </span>
              <span
                className={`px-2 py-1 border font-bold transition-transform ${
                  pressedKeys.down
                    ? 'bg-[#E0313F] text-white border-[#E0313F] translate-y-[1px]'
                    : 'border-current/25 opacity-75'
                }`}
              >
                ↓ / S DUCK
              </span>
              <span
                className={`px-2 py-1 border font-bold transition-transform ${
                  pressedKeys.left
                    ? 'bg-[#E0313F] text-white border-[#E0313F] translate-y-[1px]'
                    : 'border-current/25 opacity-75'
                }`}
              >
                ← / A
              </span>
              <span
                className={`px-2 py-1 border font-bold transition-transform ${
                  pressedKeys.right
                    ? 'bg-[#E0313F] text-white border-[#E0313F] translate-y-[1px]'
                    : 'border-current/25 opacity-75'
                }`}
              >
                → / D
              </span>
              {dinoWaiting && activeGame.engine === 'dino' && (
                <span className="text-[#E0313F] font-bold">· Ready to Run</span>
              )}
            </div>

            {/* Mobile & Touch Gamepad (>= 48px Ergonomic Targets) */}
            <div className="grid grid-cols-4 sm:flex sm:items-center gap-2 font-['JB_Mono',monospace] text-[11px] font-bold">
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setVirtualKey('left', true);
                }}
                onPointerUp={() => setVirtualKey('left', false)}
                onPointerCancel={() => setVirtualKey('left', false)}
                onPointerLeave={() => setVirtualKey('left', false)}
                className={`min-h-[48px] px-3 py-2 border cursor-pointer select-none touch-none transition-colors whitespace-nowrap ${
                  pressedKeys.left
                    ? 'bg-[#E0313F] text-white border-[#E0313F]'
                    : 'bg-[#1B1C1F] text-white border-white/15'
                }`}
              >
                ← LEFT
              </button>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setVirtualKey('down', true);
                }}
                onPointerUp={() => setVirtualKey('down', false)}
                onPointerCancel={() => setVirtualKey('down', false)}
                onPointerLeave={() => setVirtualKey('down', false)}
                className={`min-h-[48px] px-3 py-2 border cursor-pointer select-none touch-none transition-colors whitespace-nowrap ${
                  pressedKeys.down
                    ? 'bg-[#E0313F] text-white border-[#E0313F]'
                    : 'bg-[#1B1C1F] text-white border-white/15'
                }`}
              >
                ↓ DUCK
              </button>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setVirtualKey('right', true);
                }}
                onPointerUp={() => setVirtualKey('right', false)}
                onPointerCancel={() => setVirtualKey('right', false)}
                onPointerLeave={() => setVirtualKey('right', false)}
                className={`min-h-[48px] px-3 py-2 border cursor-pointer select-none touch-none transition-colors whitespace-nowrap ${
                  pressedKeys.right
                    ? 'bg-[#E0313F] text-white border-[#E0313F]'
                    : 'bg-[#1B1C1F] text-white border-white/15'
                }`}
              >
                RIGHT →
              </button>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setVirtualKey('up', true);
                  if (gameOver) setResetNonce((n) => n + 1);
                }}
                onPointerUp={() => setVirtualKey('up', false)}
                onPointerCancel={() => setVirtualKey('up', false)}
                onPointerLeave={() => setVirtualKey('up', false)}
                className={`min-h-[48px] px-4 py-2 border-0 cursor-pointer select-none touch-none transition-transform whitespace-nowrap ${
                  pressedKeys.up
                    ? 'bg-[#b71d29] text-white scale-[0.98]'
                    : 'bg-[#E0313F] text-white'
                }`}
              >
                ↑ JUMP
              </button>
            </div>
          </div>

          {/* Complete Copyable & Downloadable Standalone HTML/JS Source Code */}
          {showCode && (
            <div
              className={`border-t ${
                consoleDark ? 'border-white/10 bg-[#0D0F14]' : 'border-[#111012]/12 bg-[#14161D] text-[#E6E8EA]'
              }`}
            >
              <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[#E6E8EA]">
                <div className="font-['JB_Mono',monospace] text-[11px] flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#FF8A93]">
                    {activeGame.id} · Complete Standalone HTML + CSS + JS
                  </span>
                  <span className="opacity-65">({codeLineCount} lines · Offline ready)</span>
                </div>
                <div className="flex items-center gap-2 font-['JB_Mono',monospace] text-[10.5px] font-bold">
                  <button
                    type="button"
                    onClick={copyGameCode}
                    className="px-3 py-1.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 uppercase cursor-pointer whitespace-nowrap"
                  >
                    {copiedCode ? '✓ Copied HTML' : 'Copy Code'}
                  </button>
                  <button
                    type="button"
                    onClick={downloadGameHtml}
                    className="px-3 py-1.5 bg-[#242834] hover:bg-white hover:text-[#111012] text-white border border-white/15 uppercase cursor-pointer whitespace-nowrap transition-colors"
                  >
                    Download .html
                  </button>
                </div>
              </div>

              <pre className="m-0 p-4 overflow-auto max-h-[300px] text-[11.5px] leading-relaxed font-['JB_Mono',monospace] text-[#CBD5E1] select-text">
                <code>{standaloneHtml}</code>
              </pre>
            </div>
          )}
        </div>

        {/* 100 Games Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-8">
          <div className="flex flex-wrap gap-1.5">
            {ENGINE_TABS.map((t) => {
              const active = filterEngine === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setFilterEngine(t.id);
                    setVisibleCount(24);
                  }}
                  className={`px-3 py-1.5 font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase border cursor-pointer whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#E0313F] text-white border-[#E0313F]'
                      : isSiteDark
                        ? 'bg-[#181A22] text-[#CBD7D7] border-white/15 hover:border-white'
                        : 'bg-[#F0F2F4] text-[#4D4A4E] border-[#111012]/15 hover:border-[#111012]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Dino, Surf, Snake, 404..."
            aria-label="Search 100 offline games"
            className={`w-full lg:w-64 px-3.5 py-2 border text-xs font-['JB_Mono',monospace] focus:outline-none focus:border-[#E0313F] ${
              isSiteDark
                ? 'bg-[#181A22] border-white/18 text-white placeholder:text-white/50'
                : 'bg-[#F0F2F4] border-[#111012]/20 text-[#111012] placeholder:text-[#4D4A4E]/70'
            }`}
          />
        </div>

        {/* 100 Offline Games Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {shownGames.map((game) => {
            const isActive = activeGame.id === game.id;
            const best = bestScores[game.id] ?? 0;
            return (
              <div
                key={game.id}
                className={`p-4 border flex flex-col justify-between gap-3 transition-colors ${
                  isActive
                    ? 'border-[#E0313F] bg-[#1B1C1F] text-white'
                    : isSiteDark
                      ? 'border-white/12 bg-[#161820] text-[#F3F4F6] hover:border-white/35'
                      : 'border-[#111012]/14 bg-[#F4F5F7] text-[#111012] hover:border-[#111012]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-['JB_Mono',monospace] text-[10px] font-bold uppercase text-[#E0313F]">
                      {game.id} · {game.engineLabel}
                    </div>
                    <div className="font-['Sora',sans-serif] text-sm font-semibold mt-1">
                      {game.title}
                    </div>
                    <div className="font-['JB_Mono',monospace] text-[9.5px] opacity-65 mt-0.5 truncate">
                      {game.errorCode}
                    </div>
                  </div>
                  <div className="shrink-0 p-1.5 border border-current/15">
                    <GameGlyph engine={game.engine} accent={game.accent} />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-current/10">
                  <span className="font-['JB_Mono',monospace] text-[10px] tabular-nums opacity-75">
                    BEST: {best} · {game.speedScale}x
                  </span>
                  <button
                    type="button"
                    onClick={() => selectGame(game)}
                    className={`min-h-[36px] px-3 py-1 border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#E0313F] text-white'
                        : 'bg-[#1B1C1F] hover:bg-[#E0313F] text-white'
                    }`}
                  >
                    {isActive ? 'Playing' : 'Play Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {remaining > 0 && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="px-5 py-2.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer"
            >
              Load +{Math.min(24, remaining)} More Games ({remaining} left) ↓
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filteredGames.length)}
              className={`px-5 py-2.5 bg-transparent border font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer ${
                isSiteDark
                  ? 'border-white/25 text-white hover:bg-white hover:text-[#111012]'
                  : 'border-[#111012]/25 text-[#111012] hover:bg-[#1B1C1F] hover:text-white'
              }`}
            >
              Show All {filteredGames.length} Games
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
