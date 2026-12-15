import { useEffect, useState } from 'react';

type IdentityStage = 'akow' | 'instagram' | 'instagram_biz' | 'telegram';

interface StageConfig {
  id: IdentityStage;
  text: string;
  accent: string;
  href?: string;
  tag: string;
}

const STAGES: StageConfig[] = [
  {
    id: 'akow',
    text: 'Akow',
    accent: '#22C55E',
    tag: 'USR // DEV',
  },
  {
    id: 'instagram',
    text: '@1slomkhanow',
    accent: '#E1306C',
    href: 'https://instagram.com/1slomkhanow',
    tag: 'IG // PERSONAL',
  },
  {
    id: 'instagram_biz',
    text: '@Akbarbek_busines',
    accent: '#F59E0B',
    href: 'https://instagram.com/Akbarbek_busines',
    tag: 'IG // BUSINESS',
  },
  {
    id: 'telegram',
    text: '@Islomxonow',
    accent: '#2AABEE',
    href: 'https://t.me/Islomxonow',
    tag: 'TG // LIVE',
  },
];

const SCRAMBLE_CHARS = '01#@$%&*<>[]/_';

function InstagramGlyph({ gold = false }: { gold?: boolean }) {
  const gradId = gold ? 'ig-grad-biz' : 'ig-grad';
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        {gold ? (
          <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        ) : (
          <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        )}
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={`url(#${gradId})`} strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4.3" stroke={`url(#${gradId})`} strokeWidth="2.1" />
      <circle cx="17.4" cy="6.6" r="1.3" fill={gold ? '#F59E0B' : '#DD2A7B'} />
    </svg>
  );
}

function TelegramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="10" fill="#2AABEE" />
      <path
        d="M17.2 7.4L15.1 17.1C14.95 17.78 14.54 17.95 13.97 17.62L10.86 15.33L9.36 16.77C9.19 16.94 9.05 17.08 8.73 17.08L8.95 13.92L14.7 8.73C14.95 8.51 14.65 8.38 14.32 8.6L7.21 13.08L4.15 12.12C3.48 11.91 3.47 11.45 4.29 11.13L16.25 6.52C16.8 6.32 17.29 6.65 17.2 7.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function HackerIdentityTicker({ compact = false }: { compact?: boolean }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'hold' | 'erasing'>('typing');
  const [glitchChar, setGlitchChar] = useState('');
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  }, []);

  const stage = STAGES[stageIdx];

  useEffect(() => {
    if (reduced) {
      setCharCount(stage.text.length);
      setGlitchChar('');
      return;
    }

    let timer = 0;

    if (phase === 'typing') {
      if (charCount < stage.text.length) {
        timer = window.setTimeout(() => {
          setGlitchChar(
            SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          );
          setCharCount((c) => c + 1);
        }, 68);
      } else {
        setGlitchChar('');
        timer = window.setTimeout(() => setPhase('hold'), 1550);
      }
    } else if (phase === 'hold') {
      setPhase('erasing');
    } else {
      if (charCount > 0) {
        timer = window.setTimeout(() => {
          setGlitchChar('');
          setCharCount((c) => c - 1);
        }, 38);
      } else {
        timer = window.setTimeout(() => {
          setStageIdx((i) => (i + 1) % STAGES.length);
          setPhase('typing');
        }, 160);
      }
    }

    return () => clearTimeout(timer);
  }, [charCount, phase, reduced, stage.text.length]);

  const visibleText = stage.text.slice(0, charCount);
  const showLogo =
    stage.id !== 'akow' && (charCount > 0 || phase === 'typing');

  const tickerCard = (
    <div
      className={`hacker-ticker ${compact ? 'hacker-ticker--compact' : ''}`}
      style={{ '--ticker-accent': stage.accent } as React.CSSProperties}
    >
      <div className="hacker-ticker-meta">
        <span className="hacker-ticker-tag">{stage.tag}</span>
        <span className="hacker-ticker-sep" aria-hidden="true">
          /
        </span>
        <span className="hacker-ticker-hex">0x{(stageIdx + 1).toString(16).toUpperCase()}404</span>
      </div>

      <div className="hacker-ticker-line" aria-live="polite">
        {showLogo && (
          <span className="hacker-ticker-icon" key={stage.id}>
            {stage.id === 'instagram' && <InstagramGlyph />}
            {stage.id === 'instagram_biz' && <InstagramGlyph gold />}
            {stage.id === 'telegram' && <TelegramGlyph />}
          </span>
        )}
        <span className="hacker-ticker-text">
          {visibleText}
          {phase === 'typing' && charCount < stage.text.length && glitchChar && (
            <span className="hacker-ticker-scramble">{glitchChar}</span>
          )}
        </span>
        <span className="hacker-ticker-caret" aria-hidden="true" />
      </div>
    </div>
  );

  return (
    <div className="inline-flex flex-col gap-1.5 pointer-events-auto">
      {stage.href ? (
        <a
          href={stage.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hacker-ticker-link"
          onClick={(e) => e.stopPropagation()}
          title={`Open ${stage.text}`}
        >
          {tickerCard}
        </a>
      ) : (
        tickerCard
      )}

      {/* Always-accessible quick social links including Instagram Business @Akbarbek_busines */}
      <div
        className="flex flex-wrap items-center gap-1.5 font-['JB_Mono',monospace] text-[9.5px]"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href="https://instagram.com/1slomkhanow"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-0.5 bg-[#111216]/90 hover:bg-[#E1306C] text-[#E9EAEC] hover:text-white border border-white/15 no-underline transition-colors whitespace-nowrap"
        >
          IG @1slomkhanow
        </a>
        <a
          href="https://instagram.com/Akbarbek_busines"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-0.5 bg-[#111216]/90 hover:bg-[#F59E0B] text-[#FDE68A] hover:text-[#111012] border border-[#F59E0B]/45 no-underline font-bold transition-colors whitespace-nowrap"
          title="Instagram Business Profile"
        >
          BIZ @Akbarbek_busines
        </a>
        <a
          href="https://t.me/Islomxonow"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-0.5 bg-[#111216]/90 hover:bg-[#2AABEE] text-[#E9EAEC] hover:text-white border border-white/15 no-underline transition-colors whitespace-nowrap"
        >
          TG @Islomxonow
        </a>
      </div>
    </div>
  );
}
