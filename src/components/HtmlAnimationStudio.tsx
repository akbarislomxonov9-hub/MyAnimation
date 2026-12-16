import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildStandaloneHtmlDoc,
  HTML_ANIMATIONS,
  type AnimCategory,
  type AnimLayout,
  type AnimNode,
  type HtmlAnimationItem,
} from '../data/htmlAnimations';
import { buildProCodePackage } from '../utils/proCodeFormatter';
import { INTERACTIVE_EVENTS_CSS } from '../utils/interactiveEvents';
import InteractiveStageWrapper from './InteractiveStageWrapper';

function getStudioProCode(item: HtmlAnimationItem, darkStage: boolean) {
  return buildProCodePackage({
    id: `#${item.id}`,
    cls: `a${item.id}`,
    title: item.title,
    category: item.category,
    rawHtml: item.html,
    rawCss: item.css,
    darkStage,
  });
}

function SafeAnimTree({ node }: { node: AnimNode }) {
  const Tag = node.tag;
  if (Tag === 'input') {
    return (
      <input
        className={node.className}
        type={node.type}
        name={node.name}
        placeholder={node.placeholder}
        defaultChecked={node.defaultChecked}
        defaultValue={node.defaultValue}
        aria-label={node.placeholder || node.name || 'Interactive animation input'}
      />
    );
  }
  return (
    <Tag className={node.className}>
      {node.text ?? null}
      {node.children?.map((child, idx) => (
        <SafeAnimTree key={idx} node={child} />
      ))}
    </Tag>
  );
}

interface ChapterMeta {
  id: AnimCategory;
  num: string;
  label: string;
  heading: string;
  summary: string;
  accent: string;
  band: 'light' | 'obsidian' | 'reactor';
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 'buttons',
    num: '01',
    label: 'Buttons',
    heading: '300 Tactile Button Architectures',
    summary: 'Micro badges, circular beacons, dual-pane consoles, 3D cubes, tall telemetry tags & polygons — separated in an editorial light studio.',
    accent: '#E0313F',
    band: 'light',
  },
  {
    id: 'hover',
    num: '02A',
    label: 'Hover Effects',
    heading: 'Hover & Micro-Surface Effects',
    summary: '3D perspective cards, RGB chromatic splits, laser zones, card fans, and kinetic equalizers inside a high-contrast cyber band.',
    accent: '#38BDF8',
    band: 'obsidian',
  },
  {
    id: 'active',
    num: '02B',
    label: 'Active & Click',
    heading: 'Active, Click & Form Consoles',
    summary: 'Multi-segment radio bars, circular tap bursts, hold-to-charge tracks, recoil pads, and accordion consoles.',
    accent: '#10B981',
    band: 'obsidian',
  },
  {
    id: 'cursors',
    num: '02C',
    label: 'Cursors & Pointer',
    heading: 'Custom SVG & Pointer Arenas',
    summary: 'Wide resize tracks, circular crosshair scopes, 3x2 cell matrices, and vertical splitter rails.',
    accent: '#F59E0B',
    band: 'obsidian',
  },
  {
    id: 'motion',
    num: '03',
    label: 'Motion & 3D',
    heading: '300 Kinetic 3D Motion & Reactor Vault',
    summary: 'Full-width spectrum waves, multi-ring gyroscopes, 3D wireframe cubes, DNA helices, and origami spinners.',
    accent: '#A855F7',
    band: 'reactor',
  },
];

type FilterMode = 'all' | 'animations' | AnimCategory;
type RangeFilter = 'all' | '1-300' | '301-600' | '601-900';
type DensityMode = 'bento' | 'compact' | 'showcase';

const ANIMATION_SUBCATS: AnimCategory[] = ['hover', 'active', 'cursors'];

const CATEGORIES: { id: FilterMode; label: string; count: number }[] = [
  { id: 'all', label: 'All Sections', count: HTML_ANIMATIONS.length },
  {
    id: 'buttons',
    label: '01 · Buttons',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'buttons').length,
  },
  {
    id: 'animations',
    label: '02 · Animations',
    count: HTML_ANIMATIONS.filter((a) => ANIMATION_SUBCATS.includes(a.category)).length,
  },
  {
    id: 'hover',
    label: '02A · Hover',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'hover').length,
  },
  {
    id: 'active',
    label: '02B · Active',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'active').length,
  },
  {
    id: 'cursors',
    label: '02C · Cursors',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'cursors').length,
  },
  {
    id: 'motion',
    label: '03 · Motion & 3D',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'motion').length,
  },
];

const INITIAL_LIMITS: Record<AnimCategory, number> = {
  buttons: 12,
  hover: 12,
  active: 12,
  cursors: 12,
  motion: 12,
};

const STUDIO_CODE_ANIM_CSS = `
.code-strip {
  position: relative;
  overflow: hidden;
  background: #111216;
  border-top: 1px solid rgba(17, 16, 18, 0.14);
  padding: 9px 12px;
  font-family: "JB Mono", monospace;
  font-size: 10px;
  line-height: 1.45;
  color: #CBD7D7;
}
.code-strip::after {
  content: "";
  position: absolute;
  top: 0;
  left: -60%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.14), rgba(224, 49, 63, 0.12), transparent);
  transition: left 0.55s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}
.anim-card:hover .code-strip::after {
  left: 130%;
}
.code-strip-row {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.code-strip-tag {
  color: #4ADE80;
  font-weight: 700;
  flex-shrink: 0;
}
.code-strip-css {
  color: #E0313F;
  font-weight: 700;
  flex-shrink: 0;
}
.code-strip-val {
  overflow: hidden;
  text-overflow: ellipsis;
  color: #E9EAEC;
}
.code-drawer {
  animation: codeDrawerIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes codeDrawerIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .code-strip::after { display: none; }
  .code-drawer { animation: none; }
}
`;

function extractKeyRule(css: string): string {
  const lines = css
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('@keyframes'));
  const animLine = lines.find(
    (l) =>
      l.includes('animation:') ||
      l.includes('transition:') ||
      l.includes('transform:') ||
      l.includes('cursor:')
  );
  return (animLine || lines[1] || lines[0] || '').slice(0, 68);
}

function getCardSpanClass(layout: AnimLayout, density: DensityMode): string {
  if (density === 'compact') return '';
  if (density === 'showcase') return 'lg:col-span-2';
  if (layout === 'wide' || layout === 'featured') return 'sm:col-span-2';
  return '';
}

function getStageHeightClass(layout: AnimLayout, density: DensityMode): string {
  if (density === 'compact') return 'h-[132px]';
  if (density === 'showcase') return 'h-[208px]';
  switch (layout) {
    case 'compact':
      return 'h-[126px]';
    case 'tall':
      return 'h-[192px]';
    case 'featured':
      return 'h-[184px]';
    case 'wide':
      return 'h-[156px]';
    default:
      return 'h-[150px]';
  }
}

function getChapterCardChrome(category: AnimCategory, isSelected: boolean, isDarkBand: boolean): string {
  if (isSelected) {
    return isDarkBand
      ? 'border-[#E0313F] bg-[#1F222A] shadow-[0_0_24px_rgba(224,49,63,0.22)]'
      : 'border-[#E0313F] bg-[#F5F6F8] shadow-[0_10px_24px_rgba(224,49,63,0.14)]';
  }
  switch (category) {
    case 'buttons':
      return 'border-[#111012]/14 bg-[#F0F2F4] rounded-none';
    case 'hover':
      return 'border-white/14 bg-[#1B1D23] rounded-xl overflow-hidden';
    case 'active':
      return 'border-[#10B981]/25 bg-[#151A1D] rounded-md overflow-hidden';
    case 'cursors':
      return 'border-dashed border-[#F59E0B]/35 bg-[#191815] rounded-lg overflow-hidden';
    case 'motion':
      return 'border-[#A855F7]/28 bg-[#12131A] rounded-2xl overflow-hidden';
  }
}

const INITIAL_STUDIO_ITEM = HTML_ANIMATIONS[0];
const INITIAL_STUDIO_PKG = getStudioProCode(
  INITIAL_STUDIO_ITEM,
  Boolean(INITIAL_STUDIO_ITEM.darkStage)
);

export default function HtmlAnimationStudio({
  siteTheme = 'light',
}: {
  siteTheme?: 'light' | 'dark';
}) {
  const studioRef = useRef<HTMLElement>(null);
  const typeTimerRef = useRef<number>(0);
  const isSiteDark = siteTheme === 'dark';

  const [selectedItem, setSelectedItem] = useState<HtmlAnimationItem>(INITIAL_STUDIO_ITEM);
  const [editHtml, setEditHtml] = useState(INITIAL_STUDIO_PKG.proHtml);
  const [editCss, setEditCss] = useState(INITIAL_STUDIO_PKG.proCss);
  const [previewDark, setPreviewDark] = useState<boolean>(
    siteTheme === 'dark' || Boolean(INITIAL_STUDIO_ITEM.darkStage)
  );
  const [codeTab, setCodeTab] = useState<'split' | 'full'>('split');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isTypingCode, setIsTypingCode] = useState(false);

  const [filter, setFilter] = useState<FilterMode>('all');
  const [range, setRange] = useState<RangeFilter>('all');
  const [density, setDensity] = useState<DensityMode>('bento');
  const [search, setSearch] = useState('');
  const [inlineCodeId, setInlineCodeId] = useState<string | null>(null);
  const [chapterLimits, setChapterLimits] = useState<Record<AnimCategory, number>>(INITIAL_LIMITS);

  useEffect(() => {
    return () => {
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    };
  }, []);

  const stopTypePlayback = () => {
    if (typeTimerRef.current) {
      clearInterval(typeTimerRef.current);
      typeTimerRef.current = 0;
    }
    setIsTypingCode(false);
  };

  const fullDoc = useMemo(
    () => buildStandaloneHtmlDoc(editHtml, editCss, previewDark),
    [editHtml, editCss, previewDark]
  );

  const editHtmlLines = useMemo(() => editHtml.split('\n').length, [editHtml]);
  const editCssLines = useMemo(() => editCss.split('\n').length, [editCss]);
  const fullDocLines = useMemo(() => fullDoc.split('\n').length, [fullDoc]);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HTML_ANIMATIONS.filter((item) => {
      if (filter === 'animations') {
        if (!ANIMATION_SUBCATS.includes(item.category)) return false;
      } else if (filter !== 'all' && item.category !== filter) {
        return false;
      }

      if (range === '1-300' && (item.num < 1 || item.num > 300)) return false;
      if (range === '301-600' && (item.num < 301 || item.num > 600)) return false;
      if (range === '601-900' && (item.num < 601 || item.num > 900)) return false;

      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.includes(q) ||
        item.trigger.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.layout.toLowerCase().includes(q) ||
        item.html.toLowerCase().includes(q)
      );
    });
  }, [filter, range, search]);

  const visibleChapters = useMemo(() => {
    if (filter === 'all') return CHAPTERS;
    if (filter === 'animations') {
      return CHAPTERS.filter((ch) => ANIMATION_SUBCATS.includes(ch.id));
    }
    return CHAPTERS.filter((ch) => ch.id === filter);
  }, [filter]);

  const chapterGroups = useMemo(() => {
    const hasSearch = Boolean(search.trim());
    const hasFocusedFilter = filter !== 'all' || range !== 'all' || hasSearch;

    return visibleChapters
      .map((chapter) => {
        const items = filteredList.filter((a) => a.category === chapter.id);
        const baseLimit = chapterLimits[chapter.id];
        const effectiveLimit = hasSearch
          ? items.length
          : hasFocusedFilter
            ? Math.max(baseLimit, 36)
            : baseLimit;
        const shown = items.slice(0, effectiveLimit);
        return { chapter, items, shown, hasSearch };
      })
      .filter((g) => g.items.length > 0);
  }, [visibleChapters, filteredList, chapterLimits, filter, range, search]);

  // Inject CSS rules strictly for mounted items + active studio item for 60fps scalability across 900 items
  const activeScopedCss = useMemo(() => {
    const seen = new Set<string>();
    const chunks: string[] = [STUDIO_CODE_ANIM_CSS, INTERACTIVE_EVENTS_CSS];

    seen.add(selectedItem.id);
    chunks.push(selectedItem.css);

    for (const grp of chapterGroups) {
      for (const item of grp.shown) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          chunks.push(item.css);
        }
      }
    }
    return chunks.join('\n');
  }, [chapterGroups, selectedItem]);

  const loadIntoWorkbench = (item: HtmlAnimationItem, scrollToStudio = true, animate = false) => {
    stopTypePlayback();
    const dark = Boolean(item.darkStage);
    const pkg = getStudioProCode(item, dark);
    setSelectedItem(item);
    setPreviewDark(dark);
    if (scrollToStudio) {
      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEditHtml(pkg.proHtml);
      setEditCss(pkg.proCss);
      return;
    }

    setIsTypingCode(true);
    let hIdx = 0;
    let cIdx = 0;
    setEditHtml('');
    setEditCss('');

    typeTimerRef.current = window.setInterval(() => {
      if (hIdx < pkg.proHtml.length) {
        hIdx = Math.min(pkg.proHtml.length, hIdx + 18);
        setEditHtml(pkg.proHtml.slice(0, hIdx));
      } else if (cIdx < pkg.proCss.length) {
        cIdx = Math.min(pkg.proCss.length, cIdx + 64);
        setEditCss(pkg.proCss.slice(0, cIdx));
      } else {
        stopTypePlayback();
      }
    }, 16);
  };

  const stepWorkbench = (delta: number) => {
    const idx = HTML_ANIMATIONS.findIndex((a) => a.id === selectedItem.id);
    const nextIdx = (idx + delta + HTML_ANIMATIONS.length) % HTML_ANIMATIONS.length;
    loadIntoWorkbench(HTML_ANIMATIONS[nextIdx], false);
  };

  const copyText = async (text: string, tag: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(tag);
      window.setTimeout(() => setCopiedId((prev) => (prev === tag ? null : prev)), 1600);
    } catch {
      // Ignore clipboard permission denials in restricted frames
    }
  };

  const adjustChapterLimit = (id: AnimCategory, nextLimit: number) => {
    setChapterLimits((prev) => ({ ...prev, [id]: nextLimit }));
  };

  const jumpToChapter = (id: AnimCategory) => {
    if (filter !== 'all') {
      setFilter('all');
      window.setTimeout(() => {
        document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderCard = (item: HtmlAnimationItem, isDarkBand: boolean) => {
    const isSelected = selectedItem.id === item.id;
    const showingCode = inlineCodeId === item.id;
    const oneLineHtml = item.html.replace(/\s+/g, ' ').trim();
    const keyCssRule = extractKeyRule(item.css);
    const spanCls = getCardSpanClass(item.layout, density);
    const heightCls = getStageHeightClass(item.layout, density);
    const chromeCls = getChapterCardChrome(item.category, isSelected, isDarkBand);
    const cardProPkg = showingCode ? getStudioProCode(item, Boolean(item.darkStage)) : null;

    const stageBg = item.darkStage
      ? 'bg-[#0F1014] text-white'
      : isDarkBand
        ? 'bg-[#E6E8EA] text-[#111012]'
        : 'bg-[#E6E8EA] text-[#111012]';

    return (
      <article
        key={item.id}
        className={`anim-card flex flex-col justify-between border transition-colors ${spanCls} ${chromeCls}`}
      >
        {/* Card Header with Category Badge & Shape/Size Indicator */}
        <div
          className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 ${
            isDarkBand ? 'border-white/10' : 'border-[#111012]/10'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="font-['JB_Mono',monospace] text-[11px] font-bold tabular-nums text-[#E0313F]">
              #{item.id}
            </span>
            <span
              className={`px-1.5 py-0.5 font-['JB_Mono',monospace] text-[9px] uppercase tracking-[0.06em] ${
                isDarkBand ? 'bg-white/10 text-[#CBD7D7]' : 'bg-[#111012]/8 text-[#4D4A4E]'
              }`}
            >
              {item.layout}
            </span>
          </div>
          <span
            className={`font-['JB_Mono',monospace] text-[10px] uppercase tracking-[0.06em] truncate ${
              isDarkBand ? 'text-[#CBD7D7]/80' : 'text-[#4D4A4E]'
            }`}
          >
            {item.trigger}
          </span>
        </div>

        {/* Interactive Live Preview Stage OR Full Pro 150+ Line Code View */}
        {showingCode && cardProPkg ? (
          <div
            className={`code-drawer ${heightCls} overflow-auto p-3 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-[10px] leading-relaxed`}
          >
            <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-white/10">
              <span className="text-[#4ADE80] font-bold">
                PRO CODE · {cardProPkg.cssLines}L CSS
              </span>
              <span className="text-white/60">{cardProPkg.totalLines}L TOTAL</span>
            </div>
            <div className="text-[#4ADE80] font-bold mb-1">HTML:</div>
            <pre className="m-0 mb-2 whitespace-pre-wrap break-all text-[#E9EAEC]">
              {cardProPkg.proHtml}
            </pre>
            <div className="text-[#E0313F] font-bold mb-1">CSS ({cardProPkg.cssLines} lines):</div>
            <pre className="m-0 whitespace-pre-wrap break-all">{cardProPkg.proCss}</pre>
          </div>
        ) : (
          <InteractiveStageWrapper
            index={item.num}
            seed={item.id}
            darkStage={Boolean(item.darkStage)}
            className={`${heightCls} px-4 pt-4 pb-9 flex items-center justify-center overflow-hidden ${stageBg}`}
          >
            <SafeAnimTree node={item.node} />
          </InteractiveStageWrapper>
        )}

        {/* Live Animated Code Strip directly on every card */}
        <div className="code-strip" aria-label="HTML and CSS code summary">
          <div className="code-strip-row">
            <span className="code-strip-tag">HTML</span>
            <span className="code-strip-val">{oneLineHtml}</span>
          </div>
          <div className="code-strip-row mt-0.5">
            <span className="code-strip-css">CSS</span>
            <span className="code-strip-val">{keyCssRule}</span>
          </div>
        </div>

        {/* Card Footer */}
        <div
          className={`px-4 py-3 border-t flex flex-col gap-2.5 ${
            isDarkBand ? 'border-white/10' : 'border-[#111012]/10'
          }`}
        >
          <div
            className={`font-['Sora',sans-serif] text-sm font-semibold truncate ${
              isDarkBand ? 'text-white' : 'text-[#111012]'
            }`}
          >
            {item.title}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => loadIntoWorkbench(item, true, true)}
              className="flex-1 py-1.5 px-2 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap"
            >
              Animate Code
            </button>
            <button
              type="button"
              onClick={() => setInlineCodeId((prev) => (prev === item.id ? null : item.id))}
              className={`py-1.5 px-2.5 bg-transparent border font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors ${
                isDarkBand
                  ? 'border-white/25 text-[#E9EAEC] hover:border-white'
                  : 'border-[#111012]/20 text-[#111012] hover:border-[#111012]'
              }`}
            >
              {showingCode ? 'Preview' : '150+L'}
            </button>
            <button
              type="button"
              onClick={() =>
                copyText(getStudioProCode(item, Boolean(item.darkStage)).fullStandaloneHtml, item.id)
              }
              className={`py-1.5 px-2.5 bg-transparent border font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors ${
                isDarkBand
                  ? 'border-white/25 text-[#E9EAEC] hover:border-[#E0313F] hover:text-[#FF8A93]'
                  : 'border-[#111012]/20 text-[#111012] hover:border-[#E0313F] hover:text-[#E0313F]'
              }`}
            >
              {copiedId === item.id ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      <style>{activeScopedCss}</style>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 1: LIVE HTML + CSS PREVIEW WORKBENCH (#studio)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="studio"
        ref={studioRef}
        className={`px-6 md:px-12 lg:px-16 py-20 lg:py-24 max-w-[1440px] mx-auto ${
          isSiteDark ? 'text-[#F3F4F6]' : 'text-[#111012]'
        }`}
      >
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b ${
            isSiteDark ? 'border-white/12' : 'border-[#111012]/12'
          }`}
        >
          <div className="max-w-2xl">
            <div
              className={`font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase mb-3 ${
                isSiteDark ? 'text-[#9CA3AF]' : 'text-[#4D4A4E]'
              }`}
            >
              01. Live HTML & CSS Workbench
            </div>
            <h2
              className="font-['Sora',sans-serif] font-semibold tracking-[-0.025em] leading-[1.08] m-0"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)', textWrap: 'balance' }}
            >
              Edit or animate HTML & CSS and view the exact output live.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => stepWorkbench(-1)}
              className="px-3.5 py-2 bg-[#F0F2F4] text-[#111012] hover:bg-[#1B1C1F] hover:text-white border border-[#111012]/15 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Prev
            </button>
            <div className="px-4 py-2 bg-[#1B1C1F] text-white font-['JB_Mono',monospace] text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
              #{selectedItem.id} / {HTML_ANIMATIONS.length} · {selectedItem.title}
            </div>
            <button
              type="button"
              onClick={() => stepWorkbench(1)}
              className="px-3.5 py-2 bg-[#F0F2F4] text-[#111012] hover:bg-[#1B1C1F] hover:text-white border border-[#111012]/15 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Next
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8 items-stretch">
          {/* LEFT: Live Sandboxed HTML+CSS Output */}
          <div className="lg:col-span-5 flex flex-col border border-[#111012]/15 bg-[#F0F2F4]">
            <div className="px-4 py-3 border-b border-[#111012]/10 flex items-center justify-between gap-3">
              <div className="font-['JB_Mono',monospace] text-[11px] font-bold uppercase tracking-[0.08em] text-[#111012]">
                Live Preview · {selectedItem.trigger}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    isTypingCode
                      ? loadIntoWorkbench(selectedItem, false, false)
                      : loadIntoWorkbench(selectedItem, false, true)
                  }
                  className="px-2.5 py-1 bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isTypingCode ? 'Skip Typing' : 'Type Code'}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDark((d) => !d)}
                  className="px-2.5 py-1 bg-[#1B1C1F] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  {previewDark ? 'Light BG' : 'Dark BG'}
                </button>
                <button
                  type="button"
                  onClick={() => loadIntoWorkbench(selectedItem, false, false)}
                  className="px-2.5 py-1 bg-transparent border border-[#111012]/25 text-[#111012] hover:border-[#E0313F] hover:text-[#E0313F] font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[300px]">
              <iframe
                title={`Live HTML preview for ${selectedItem.title}`}
                sandbox="allow-scripts"
                srcDoc={fullDoc}
                className="w-full h-full min-h-[300px] border-0 block"
              />
            </div>

            <div className="px-4 py-2.5 border-t border-[#111012]/10 flex items-center justify-between gap-3 bg-[#E6E8EA]/70">
              <span className="font-['JB_Mono',monospace] text-[11px] text-[#4D4A4E] tabular-nums">
                Pro Sandbox · {editCssLines}L CSS · {fullDocLines}L Doc
              </span>
              <button
                type="button"
                onClick={() => copyText(fullDoc, 'studio-full')}
                className="px-3 py-1.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[11px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'studio-full' ? 'Copied HTML' : 'Copy Full HTML'}
              </button>
            </div>
          </div>

          {/* RIGHT: Live Editable HTML & CSS Source */}
          <div className="lg:col-span-7 flex flex-col border border-[#111012]/15 bg-[#1B1C1F] text-[#E9EAEC]">
            <div className="px-4 py-2.5 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCodeTab('split')}
                  className={`px-3 py-1.5 font-['JB_Mono',monospace] text-[11px] font-bold uppercase border-0 cursor-pointer whitespace-nowrap shrink-0 ${
                    codeTab === 'split'
                      ? 'bg-[#E0313F] text-white'
                      : 'bg-white/8 text-[#CBD7D7] hover:text-white'
                  }`}
                >
                  Edit HTML + CSS
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('full')}
                  className={`px-3 py-1.5 font-['JB_Mono',monospace] text-[11px] font-bold uppercase border-0 cursor-pointer whitespace-nowrap shrink-0 ${
                    codeTab === 'full'
                      ? 'bg-[#E0313F] text-white'
                      : 'bg-white/8 text-[#CBD7D7] hover:text-white'
                  }`}
                >
                  Complete .html ({fullDocLines}L)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(editHtml, 'studio-html')}
                  className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'studio-html' ? 'Copied' : 'Copy HTML'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(editCss, 'studio-css')}
                  className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'studio-css' ? 'Copied' : 'Copy CSS'}
                </button>
              </div>
            </div>

            {codeTab === 'split' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 flex-1 divide-y md:divide-y-0 md:divide-x divide-white/10">
                <div className="flex flex-col">
                  <div className="px-4 py-1.5 bg-[#141518] border-b border-white/8 font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.1em] text-[#4ADE80]">
                    HTML Markup ({editHtmlLines} lines)
                  </div>
                  <textarea
                    value={editHtml}
                    onChange={(e) => {
                      stopTypePlayback();
                      setEditHtml(e.target.value);
                    }}
                    spellCheck={false}
                    aria-label="HTML code editor"
                    className="flex-1 min-h-[270px] w-full p-4 bg-[#141518] text-[#E9EAEC] font-['JB_Mono',monospace] text-xs leading-relaxed border-0 resize-none focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="px-4 py-1.5 bg-[#141518] border-b border-white/8 font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.1em] text-[#E0313F]">
                    Pro CSS Rules ({editCssLines} lines)
                  </div>
                  <textarea
                    value={editCss}
                    onChange={(e) => {
                      stopTypePlayback();
                      setEditCss(e.target.value);
                    }}
                    spellCheck={false}
                    aria-label="CSS code editor"
                    className="flex-1 min-h-[270px] w-full p-4 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-xs leading-relaxed border-0 resize-none focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <pre className="flex-1 min-h-[300px] max-h-[360px] overflow-auto p-4 m-0 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-xs leading-relaxed">
                {fullDoc}
              </pre>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2: CONTROLS HEADER & DISTINCT ARCHITECTURE BANDS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="animations"
        className={`border-t pt-20 pb-8 ${
          isSiteDark ? 'border-white/12 text-[#F3F4F6]' : 'border-[#111012]/12 text-[#111012]'
        }`}
      >
        <div className="px-6 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b ${
              isSiteDark ? 'border-white/12' : 'border-[#111012]/12'
            }`}
          >
            <div>
              <div
                className={`font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase mb-3 ${
                  isSiteDark ? 'text-[#9CA3AF]' : 'text-[#4D4A4E]'
                }`}
              >
                02. Separated HTML + CSS Studios (001 – {HTML_ANIMATIONS.length})
              </div>
              <h2
                className="font-['Sora',sans-serif] font-semibold tracking-[-0.025em] leading-[1.08] m-0"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)', textWrap: 'balance' }}
              >
                Distinct sizes, structures & visual studios.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <div className="inline-flex border border-[#111012]/20 bg-[#F0F2F4]">
                {(
                  [
                    { id: 'bento', label: 'Varied Bento' },
                    { id: 'compact', label: 'Compact Grid' },
                    { id: 'showcase', label: 'Wide Showcase' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDensity(d.id)}
                    className={`px-3 py-2 font-['JB_Mono',monospace] text-[10px] font-bold uppercase border-0 cursor-pointer whitespace-nowrap transition-colors ${
                      density === d.id
                        ? 'bg-[#1B1C1F] text-white'
                        : 'bg-transparent text-[#4D4A4E] hover:text-[#111012]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search #001-900, wide, tall, cube..."
                aria-label="Search animations"
                className="w-full sm:w-64 px-3.5 py-2 bg-[#F0F2F4] border border-[#111012]/20 text-sm text-[#111012] placeholder:text-[#4D4A4E]/70 font-['JB_Mono',monospace] focus:outline-none focus:border-[#E0313F]"
              />
              <button
                type="button"
                onClick={() => {
                  const allOpen = CHAPTERS.every(
                    (c) => chapterLimits[c.id] >= HTML_ANIMATIONS.filter((a) => a.category === c.id).length
                  );
                  if (allOpen) {
                    setChapterLimits(INITIAL_LIMITS);
                  } else {
                    setChapterLimits({
                      buttons: 300,
                      hover: 135,
                      active: 100,
                      cursors: 65,
                      motion: 300,
                    });
                  }
                }}
                className="px-3.5 py-2 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                Expand All {HTML_ANIMATIONS.length}
              </button>
            </div>
          </div>

          {/* 3 Distinct Macro Studios Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {[
              {
                mode: 'buttons' as FilterMode,
                tag: '01 // LIGHT TACTILE STUDIO',
                title: '300 Unique Buttons',
                desc: 'Badges, circular beacons, dual-pane consoles, 3D cubes & polygons (#001–300)',
                accent: '#E0313F',
              },
              {
                mode: 'animations' as FilterMode,
                tag: '02 // OBSIDIAN CYBER MATRIX',
                title: '300 UI Animations',
                desc: '135 Hover + 100 Active Consoles + 65 SVG Cursors (#301–600)',
                accent: '#38BDF8',
              },
              {
                mode: 'motion' as FilterMode,
                tag: '03 // DEEP 3D REACTOR VAULT',
                title: '300 Motion & 3D',
                desc: 'Wide spectrum waves, gyroscopes, helices & 3D prisms (#601–900)',
                accent: '#A855F7',
              },
            ].map((b) => {
              const active = filter === b.mode;
              return (
                <button
                  key={b.mode}
                  type="button"
                  onClick={() => {
                    setFilter(b.mode);
                    setRange('all');
                  }}
                  className={`text-left p-4 border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1B1C1F] text-white border-[#1B1C1F]'
                      : 'bg-[#F0F2F4] text-[#111012] border-[#111012]/14 hover:border-[#111012]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.08em]">
                    <span style={{ color: active ? '#FF8A93' : b.accent }}>{b.tag}</span>
                  </div>
                  <div className="font-['Sora',sans-serif] text-base font-semibold mt-1">{b.title}</div>
                  <div
                    className={`font-['Sora',sans-serif] text-xs mt-1 ${
                      active ? 'text-[#CBD7D7]' : 'text-[#4D4A4E]'
                    }`}
                  >
                    {b.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Category Tabs + Range Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-5">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFilter(cat.id)}
                    className={`px-3.5 py-2 font-['JB_Mono',monospace] text-[11px] font-bold uppercase tracking-[0.06em] border cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#1B1C1F] text-white border-[#1B1C1F]'
                        : 'bg-[#F0F2F4] text-[#4D4A4E] border-[#111012]/15 hover:border-[#111012] hover:text-[#111012]'
                    }`}
                  >
                    {cat.label} · {cat.count}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All (001-900)' },
                  { id: '1-300', label: 'Buttons (001-300)' },
                  { id: '301-600', label: 'Animations (301-600)' },
                  { id: '601-900', label: 'Motion (601-900)' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRange(r.id)}
                  className={`px-3 py-1.5 font-['JB_Mono',monospace] text-[11px] font-bold uppercase border cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    range === r.id
                      ? 'bg-[#E0313F] text-white border-[#E0313F]'
                      : 'bg-transparent text-[#4D4A4E] border-[#111012]/15 hover:border-[#111012]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {filter === 'all' && !search && (
            <div className="mt-5 py-3 px-4 bg-[#F0F2F4] border border-[#111012]/10 flex flex-wrap items-center gap-3 text-xs font-['JB_Mono',monospace]">
              <span className="text-[#4D4A4E] uppercase tracking-[0.08em]">Jump to section:</span>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch.id)}
                  className="bg-transparent border-0 p-0 text-[#111012] hover:text-[#E0313F] font-bold uppercase cursor-pointer underline underline-offset-4 decoration-[#111012]/25 hover:decoration-[#E0313F] whitespace-nowrap"
                >
                  {ch.num}. {ch.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Separated Visual Studio Bands */}
        {chapterGroups.length === 0 ? (
          <div className="py-16 text-center font-['JB_Mono',monospace] text-sm text-[#4D4A4E]">
            No animations matched "{search}". Try clearing your search filter.
          </div>
        ) : (
          <div className="mt-10">
            {chapterGroups.map(({ chapter, items, shown, hasSearch }) => {
              const remaining = items.length - shown.length;
              const isFullyShown = remaining === 0;
              const isDarkBand = isSiteDark || chapter.band !== 'light';

              const bandClasses = isDarkBand
                ? chapter.band === 'reactor'
                  ? 'bg-[#0B0C10] text-white border-t border-[#A855F7]/25'
                  : 'bg-[#141518] text-[#E9EAEC] border-t border-white/10'
                : 'bg-[#E6E8EA] text-[#111012] border-t-2 border-[#111012]/15';

              return (
                <div
                  key={chapter.id}
                  id={`sec-${chapter.id}`}
                  className={`${bandClasses} py-16 px-6 md:px-12 lg:px-16 scroll-mt-12`}
                >
                  <div className="max-w-[1440px] mx-auto">
                    {/* Distinct Separated Chapter Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-2.5 font-['JB_Mono',monospace] text-xs font-bold uppercase tracking-[0.12em]">
                          <span style={{ color: chapter.accent }}>Section {chapter.num}</span>
                          <span className={isDarkBand ? 'text-white/40' : 'text-[#4D4A4E]'} aria-hidden="true">
                            ·
                          </span>
                          <span className={isDarkBand ? 'text-[#CBD7D7]' : 'text-[#4D4A4E]'}>
                            Showing {shown.length} of {items.length} Distinct Designs
                          </span>
                        </div>
                        <h3
                          className={`font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold tracking-[-0.02em] mt-2 mb-1.5 ${
                            isDarkBand ? 'text-white' : 'text-[#111012]'
                          }`}
                        >
                          {chapter.heading}
                        </h3>
                        <p
                          className={`font-['Sora',sans-serif] text-sm m-0 ${
                            isDarkBand ? 'text-[#CBD7D7]/80' : 'text-[#4D4A4E]'
                          }`}
                        >
                          {chapter.summary}
                        </p>
                      </div>

                      {!hasSearch && items.length > 12 && (
                        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                          {!isFullyShown && (
                            <button
                              type="button"
                              onClick={() => adjustChapterLimit(chapter.id, shown.length + 36)}
                              className="px-3.5 py-2 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[11px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap shrink-0"
                            >
                              Load +{Math.min(36, remaining)} More
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              adjustChapterLimit(chapter.id, isFullyShown ? 12 : items.length)
                            }
                            className={`px-4 py-2 border font-['JB_Mono',monospace] text-[11px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                              isDarkBand
                                ? 'bg-white/10 hover:bg-[#E0313F] text-white border-white/20'
                                : 'bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0'
                            }`}
                          >
                            {isFullyShown
                              ? `Collapse ${chapter.label}`
                              : `Show All ${items.length} ${chapter.label}`}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Varied-Size Bento Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 grid-flow-dense">
                      {shown.map((item) => renderCard(item, isDarkBand))}
                    </div>

                    {!hasSearch && !isFullyShown && (
                      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => adjustChapterLimit(chapter.id, shown.length + 36)}
                          className="px-5 py-2.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-xs font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap"
                        >
                          Load +{Math.min(36, remaining)} More ({remaining} left) ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustChapterLimit(chapter.id, items.length)}
                          className={`px-5 py-2.5 bg-transparent border font-['JB_Mono',monospace] text-xs font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap ${
                            isDarkBand
                              ? 'border-white/25 text-white hover:bg-white hover:text-[#111012]'
                              : 'border-[#111012]/25 text-[#111012] hover:bg-[#1B1C1F] hover:text-white'
                          }`}
                        >
                          Show All {items.length} {chapter.label}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
