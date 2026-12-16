import { useEffect, useMemo, useRef, useState } from 'react';
import { buildStandaloneHtmlDoc, type AnimLayout, type AnimNode } from '../data/htmlAnimations';
import {
  ALL_UIVERSE_CSS,
  UIVERSE_CATEGORIES,
  UIVERSE_ELEMENTS,
  type UiverseCategory,
  type UiverseElementItem,
} from '../data/uiverseElements';
import { buildProCodePackage } from '../utils/proCodeFormatter';
import { INTERACTIVE_EVENTS_CSS } from '../utils/interactiveEvents';
import InteractiveStageWrapper from './InteractiveStageWrapper';

function getUiverseProCode(item: UiverseElementItem, darkStage: boolean) {
  return buildProCodePackage({
    id: item.id,
    cls: `uv${String(item.num).padStart(3, '0')}`,
    title: item.title,
    category: item.category,
    rawHtml: item.html,
    rawCss: item.css,
    darkStage,
  });
}

function getUiverseSpanClass(layout: AnimLayout, bento: boolean): string {
  if (!bento) return '';
  if (layout === 'wide' || layout === 'featured') return 'sm:col-span-2';
  return '';
}

function getUiverseStageHeightClass(layout: AnimLayout, bento: boolean): string {
  if (!bento) return 'min-h-[172px]';
  switch (layout) {
    case 'compact':
      return 'min-h-[146px]';
    case 'tall':
      return 'min-h-[246px]';
    case 'featured':
      return 'min-h-[208px]';
    case 'wide':
      return 'min-h-[178px]';
    default:
      return 'min-h-[176px]';
  }
}

function SafeUiverseTree({ node }: { node: AnimNode }) {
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
        aria-label={node.placeholder || node.name || 'Interactive UI element input'}
      />
    );
  }
  if (Tag === 'textarea') {
    return (
      <textarea
        className={node.className}
        placeholder={node.placeholder}
        defaultValue={node.defaultValue}
        aria-label={node.placeholder || 'Interactive UI textarea'}
      />
    );
  }
  if (Tag === 'form') {
    return (
      <form className={node.className} onSubmit={(e) => e.preventDefault()}>
        {node.children?.map((child, idx) => (
          <SafeUiverseTree key={idx} node={child} />
        ))}
      </form>
    );
  }
  return (
    <Tag className={node.className}>
      {node.text ?? null}
      {node.children?.map((child, idx) => (
        <SafeUiverseTree key={idx} node={child} />
      ))}
    </Tag>
  );
}

type StageOverride = 'auto' | 'dark' | 'light';
type CodeTab = 'css' | 'html' | 'full';
type LayoutViewMode = 'bento' | 'uniform';

const INITIAL_BENCH_ITEM = UIVERSE_ELEMENTS[0];
const INITIAL_BENCH_PKG = getUiverseProCode(INITIAL_BENCH_ITEM, INITIAL_BENCH_ITEM.darkStage);

export default function UiverseGallerySection({
  siteTheme,
}: {
  siteTheme: 'light' | 'dark';
}) {
  const workbenchRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<'all' | UiverseCategory>('all');
  const [search, setSearch] = useState('');
  const [stageOverride, setStageOverride] = useState<StageOverride>('auto');
  const [layoutMode, setLayoutMode] = useState<LayoutViewMode>('bento');
  const [expandAllGroups, setExpandAllGroups] = useState(false);
  const [showInlineCodeAll, setShowInlineCodeAll] = useState(false);
  const [inlineCodeCards, setInlineCodeCards] = useState<Record<string, boolean>>({});
  const [cardThemeOverrides, setCardThemeOverrides] = useState<Record<string, boolean>>({});

  // Live Editable Uiverse Code Workbench state (Pro 150+ line architecture)
  const [benchItem, setBenchItem] = useState<UiverseElementItem>(INITIAL_BENCH_ITEM);
  const [benchHtml, setBenchHtml] = useState(INITIAL_BENCH_PKG.proHtml);
  const [benchCss, setBenchCss] = useState(INITIAL_BENCH_PKG.proCss);
  const [benchDark, setBenchDark] = useState(INITIAL_BENCH_ITEM.darkStage);
  const [benchCopied, setBenchCopied] = useState<string | null>(null);

  // Quick Code Inspector Modal state
  const [modalItem, setModalItem] = useState<UiverseElementItem | null>(null);
  const [modalDark, setModalDark] = useState(true);
  const [codeTab, setCodeTab] = useState<CodeTab>('css');
  const [copiedState, setCopiedState] = useState<string | null>(null);

  const isSiteDark = siteTheme === 'dark';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const map: Record<UiverseCategory, number> = {
      buttons: 0,
      checkboxes: 0,
      switches: 0,
      cards: 0,
      loaders: 0,
      inputs: 0,
      radios: 0,
      forms: 0,
      patterns: 0,
      tooltips: 0,
    };
    for (const el of UIVERSE_ELEMENTS) {
      map[el.category]++;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return UIVERSE_ELEMENTS.filter((el) => {
      if (activeCategory !== 'all' && el.category !== activeCategory) return false;
      if (!q) return true;
      return (
        el.title.toLowerCase().includes(q) ||
        el.id.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q) ||
        el.author.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, search]);

  const groupedSections = useMemo(() => {
    const catsToRender =
      activeCategory === 'all'
        ? UIVERSE_CATEGORIES
        : UIVERSE_CATEGORIES.filter((c) => c.id === activeCategory);

    return catsToRender
      .map((cat) => {
        const allForCat = filteredItems.filter((item) => item.category === cat.id);
        const shouldCap = activeCategory === 'all' && !expandAllGroups && !search.trim();
        return {
          meta: cat,
          totalCount: allForCat.length,
          items: shouldCap ? allForCat.slice(0, 6) : allForCat,
        };
      })
      .filter((group) => group.totalCount > 0);
  }, [activeCategory, filteredItems, expandAllGroups, search]);

  const resolveCardDark = (item: UiverseElementItem) => {
    if (cardThemeOverrides[item.id] !== undefined) return cardThemeOverrides[item.id];
    if (stageOverride === 'dark') return true;
    if (stageOverride === 'light') return false;
    return item.darkStage;
  };

  const loadIntoWorkbench = (item: UiverseElementItem) => {
    const dark = resolveCardDark(item);
    const pkg = getUiverseProCode(item, dark);
    setBenchItem(item);
    setBenchHtml(pkg.proHtml);
    setBenchCss(pkg.proCss);
    setBenchDark(dark);
    setBenchCopied(null);
    workbenchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const benchSrcDoc = useMemo(
    () => buildStandaloneHtmlDoc(benchHtml, benchCss, benchDark),
    [benchHtml, benchCss, benchDark]
  );

  const benchHtmlLines = useMemo(() => benchHtml.split('\n').length, [benchHtml]);
  const benchCssLines = useMemo(() => benchCss.split('\n').length, [benchCss]);
  const benchTotalLines = benchHtmlLines + benchCssLines;

  const openCodeModal = (item: UiverseElementItem) => {
    setModalItem(item);
    setModalDark(resolveCardDark(item));
    setCodeTab('css');
    setCopiedState(null);
  };

  const modalPkg = useMemo(
    () => (modalItem ? getUiverseProCode(modalItem, modalDark) : null),
    [modalItem, modalDark]
  );

  const modalActiveCode = useMemo(() => {
    if (!modalPkg) return '';
    if (codeTab === 'html') return modalPkg.proHtml;
    if (codeTab === 'css') return modalPkg.proCss;
    return modalPkg.fullStandaloneHtml;
  }, [modalPkg, codeTab]);

  const copyCode = async (text: string, label: string, setter: (v: string | null) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(label);
      setTimeout(() => setter(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const downloadHtml = (filename: string, doc: string) => {
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="uiverse"
      className={`border-t px-4 sm:px-6 md:px-12 lg:px-16 py-20 lg:py-24 transition-colors ${
        isSiteDark
          ? 'bg-[#0B0D12] text-[#F3F4F6] border-white/12'
          : 'bg-[#E2E5E8] text-[#111012] border-[#111012]/12'
      }`}
    >
      {/* Scoped CSS for all 400 Uiverse Elements + 24 Click/Hold Event Modes */}
      <style>{INTERACTIVE_EVENTS_CSS + '\n' + ALL_UIVERSE_CSS}</style>

      <div className="max-w-[1440px] mx-auto">
        {/* Uiverse Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b ${
            isSiteDark ? 'border-white/12' : 'border-[#111012]/12'
          }`}
        >
          <div className="max-w-2xl">
            <div className="font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase text-[#E0313F] mb-3">
              05. Complete Uiverse Elements Archive ({UIVERSE_ELEMENTS.length} Elements · 10 Categories)
            </div>
            <h2
              className="font-['Sora',sans-serif] font-semibold tracking-[-0.025em] leading-[1.08] m-0"
              style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
            >
              All Uiverse.io UI Animations with Live Editable HTML & CSS Code.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${UIVERSE_ELEMENTS.length} UI elements...`}
              aria-label="Search Uiverse UI elements"
              className={`w-full sm:w-52 px-3.5 py-2 border text-xs font-['JB_Mono',monospace] focus:outline-none focus:border-[#E0313F] ${
                isSiteDark
                  ? 'bg-[#161922] border-white/18 text-white placeholder:text-white/50'
                  : 'bg-[#F4F5F7] border-[#111012]/20 text-[#111012] placeholder:text-[#4D4A4E]/70'
              }`}
            />

            <button
              type="button"
              onClick={() => setExpandAllGroups((s) => !s)}
              className={`px-3 py-2 border font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors ${
                expandAllGroups
                  ? 'bg-[#E0313F] text-white border-[#E0313F]'
                  : isSiteDark
                    ? 'bg-[#161922] text-[#CBD7D7] border-white/15 hover:text-white'
                    : 'bg-[#F4F5F7] text-[#111012] border-[#111012]/20'
              }`}
            >
              {expandAllGroups ? 'Collapse Uiverse' : `Expand All ${UIVERSE_ELEMENTS.length}`}
            </button>

            <button
              type="button"
              onClick={() => setShowInlineCodeAll((s) => !s)}
              className={`px-3 py-2 border font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors ${
                showInlineCodeAll
                  ? 'bg-[#E0313F] text-white border-[#E0313F]'
                  : isSiteDark
                    ? 'bg-[#161922] text-[#CBD7D7] border-white/15 hover:text-white'
                    : 'bg-[#F4F5F7] text-[#111012] border-[#111012]/20'
              }`}
            >
              {showInlineCodeAll ? '</> Hide Card Code' : '</> Show Code on Cards'}
            </button>

            <div className="flex items-center border border-current/20 overflow-hidden font-['JB_Mono',monospace] text-[10.5px] font-bold">
              {(['bento', 'uniform'] as LayoutViewMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLayoutMode(mode)}
                  className={`px-3 py-2 border-0 uppercase cursor-pointer whitespace-nowrap transition-colors ${
                    layoutMode === mode
                      ? 'bg-[#E0313F] text-white'
                      : isSiteDark
                        ? 'bg-[#161922] text-[#CBD7D7] hover:text-white'
                        : 'bg-[#F4F5F7] text-[#4D4A4E] hover:text-[#111012]'
                  }`}
                >
                  {mode === 'bento' ? 'Bento Sizes' : 'Uniform'}
                </button>
              ))}
            </div>

            <div className="flex items-center border border-current/20 overflow-hidden font-['JB_Mono',monospace] text-[10.5px] font-bold">
              {(['auto', 'dark', 'light'] as StageOverride[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setStageOverride(mode);
                    setCardThemeOverrides({});
                  }}
                  className={`px-3 py-2 border-0 uppercase cursor-pointer whitespace-nowrap transition-colors ${
                    stageOverride === mode
                      ? 'bg-[#E0313F] text-white'
                      : isSiteDark
                        ? 'bg-[#161922] text-[#CBD7D7] hover:text-white'
                        : 'bg-[#F4F5F7] text-[#4D4A4E] hover:text-[#111012]'
                  }`}
                >
                  {mode === 'auto' ? 'Auto' : mode === 'dark' ? '☾ Dark' : '☀ Light'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Interactive Uiverse Code Workbench (Edit HTML + CSS -> Instant Preview) */}
        <div
          ref={workbenchRef}
          className="mt-8 border border-white/15 bg-[#111319] text-[#F3F4F6] overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-3 bg-[#151821]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#E0313F] text-white font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase">
                LIVE PRO CODE · {benchItem.id}
              </span>
              <span className="font-['Sora',sans-serif] text-sm font-semibold">
                {benchItem.title}
              </span>
              <span className="font-['JB_Mono',monospace] text-[10.5px] text-white/60 uppercase">
                ({benchItem.category} · {benchItem.layout})
              </span>
              <span className="px-2 py-0.5 bg-white/10 text-[#4ADE80] font-['JB_Mono',monospace] text-[10px] font-bold uppercase tabular-nums">
                {benchCssLines}L CSS · {benchTotalLines}L Total
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-['JB_Mono',monospace] text-[10.5px] font-bold">
              <button
                type="button"
                onClick={() => setBenchDark((d) => !d)}
                className="px-3 py-1.5 bg-[#202431] text-white border border-white/15 uppercase cursor-pointer whitespace-nowrap"
              >
                {benchDark ? '☀ Light Preview' : '☾ Dark Preview'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const dark = resolveCardDark(benchItem);
                  const pkg = getUiverseProCode(benchItem, dark);
                  setBenchHtml(pkg.proHtml);
                  setBenchCss(pkg.proCss);
                  setBenchDark(dark);
                }}
                className="px-3 py-1.5 bg-[#202431] text-white border border-white/15 uppercase cursor-pointer whitespace-nowrap"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => copyCode(benchSrcDoc, 'full', setBenchCopied)}
                className="px-3 py-1.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 uppercase cursor-pointer whitespace-nowrap"
              >
                {benchCopied === 'full' ? '✓ Copied Full HTML' : 'Copy Full HTML'}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadHtml(`${benchItem.id.toLowerCase()}-${benchItem.category}.html`, benchSrcDoc)
                }
                className="px-3 py-1.5 bg-[#202431] hover:bg-white hover:text-[#111] text-white border border-white/15 uppercase cursor-pointer whitespace-nowrap transition-colors"
              >
                Download .html
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Live Sandboxed Preview */}
            <div className="lg:col-span-5 min-h-[268px] border-b lg:border-b-0 lg:border-r border-white/12">
              <iframe
                title={`Live preview for ${benchItem.title}`}
                srcDoc={benchSrcDoc}
                sandbox="allow-scripts"
                className="w-full h-full min-h-[268px] border-0 block"
              />
            </div>

            {/* Live HTML & CSS Editors */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/12">
              <div className="flex flex-col">
                <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between bg-[#0B0D12]">
                  <span className="font-['JB_Mono',monospace] text-[10.5px] font-bold text-[#7DD3FC] uppercase">
                    HTML Markup ({benchHtmlLines} lines)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCode(benchHtml, 'html', setBenchCopied)}
                    className="px-2 py-0.5 bg-white/10 hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10px] uppercase cursor-pointer"
                  >
                    {benchCopied === 'html' ? '✓ Copied' : 'Copy HTML'}
                  </button>
                </div>
                <textarea
                  value={benchHtml}
                  onChange={(e) => setBenchHtml(e.target.value)}
                  spellCheck={false}
                  aria-label="Editable Uiverse HTML markup"
                  className="w-full h-[225px] p-3 bg-[#0E1016] text-[#E2E8F0] border-0 font-['JB_Mono',monospace] text-[11.5px] leading-relaxed resize-none focus:outline-none"
                />
              </div>

              <div className="flex flex-col">
                <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between bg-[#0B0D12]">
                  <span className="font-['JB_Mono',monospace] text-[10.5px] font-bold text-[#FDA4AF] uppercase">
                    Pro CSS ({benchCssLines} lines)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCode(benchCss, 'css', setBenchCopied)}
                    className="px-2 py-0.5 bg-white/10 hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10px] uppercase cursor-pointer"
                  >
                    {benchCopied === 'css' ? '✓ Copied' : 'Copy CSS'}
                  </button>
                </div>
                <textarea
                  value={benchCss}
                  onChange={(e) => setBenchCss(e.target.value)}
                  spellCheck={false}
                  aria-label="Editable Uiverse CSS animation"
                  className="w-full h-[225px] p-3 bg-[#0E1016] text-[#CBD5E1] border-0 font-['JB_Mono',monospace] text-[11.5px] leading-relaxed resize-none focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Uiverse Sidebar + Main Grouped Content */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar (Uiverse.io layout) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20">
            <div
              className={`border p-3 ${
                isSiteDark ? 'bg-[#13161E] border-white/12' : 'bg-[#ECEEF0] border-[#111012]/14'
              }`}
            >
              <div className="font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.12em] opacity-65 px-2 pb-2 mb-2 border-b border-current/10">
                Uiverse Categories ({UIVERSE_ELEMENTS.length})
              </div>

              <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`flex items-center justify-between gap-3 px-3 py-2 text-left font-['JB_Mono',monospace] text-xs font-bold uppercase border-0 cursor-pointer whitespace-nowrap transition-colors ${
                    activeCategory === 'all'
                      ? 'bg-[#E0313F] text-white'
                      : isSiteDark
                        ? 'bg-transparent text-[#CBD7D7] hover:bg-white/8'
                        : 'bg-transparent text-[#111012] hover:bg-black/6'
                  }`}
                >
                  <span>All Elements</span>
                  <span className="tabular-nums opacity-80">{UIVERSE_ELEMENTS.length}</span>
                </button>

                {UIVERSE_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex items-center justify-between gap-3 px-3 py-2 text-left font-['JB_Mono',monospace] text-xs font-medium border-0 cursor-pointer whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#E0313F] text-white font-bold'
                          : isSiteDark
                            ? 'bg-transparent text-[#CBD7D7] hover:bg-white/8'
                            : 'bg-transparent text-[#4D4A4E] hover:bg-black/6 hover:text-[#111012]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="tabular-nums opacity-75">{categoryCounts[cat.id]}</span>
                    </button>
                  );
                })}
              </div>

              {activeCategory === 'all' && !search.trim() && (
                <button
                  type="button"
                  onClick={() => setExpandAllGroups((e) => !e)}
                  className="mt-3 w-full px-3 py-2 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase cursor-pointer transition-colors"
                >
                  {expandAllGroups ? 'Collapse to 6 / Section' : `Expand All ${UIVERSE_ELEMENTS.length}`}
                </button>
              )}
            </div>
          </aside>

          {/* Right Grouped Uiverse Sections */}
          <div className="lg:col-span-9 space-y-12">
            {groupedSections.length === 0 ? (
              <div className="border border-current/15 p-10 text-center font-['JB_Mono',monospace] text-xs">
                No elements matched "{search}".{' '}
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveCategory('all');
                  }}
                  className="ml-2 px-3 py-1 bg-[#E0313F] text-white border-0 cursor-pointer uppercase font-bold"
                >
                  Reset
                </button>
              </div>
            ) : (
              groupedSections.map((group, gIdx) => (
                <div key={group.meta.id} id={`uiverse-${group.meta.id}`}>
                  <div className="flex flex-wrap items-end justify-between gap-4 pb-3 mb-5 border-b border-current/12">
                    <div>
                      <div className="font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E0313F]">
                        {String(gIdx + 1).padStart(2, '0')} · {group.meta.label}
                      </div>
                      <h3 className="font-['Sora',sans-serif] text-xl sm:text-2xl font-semibold m-0 mt-1">
                        {group.meta.title}
                      </h3>
                      <p className="font-['Sora',sans-serif] text-xs opacity-70 m-0 mt-1">
                        {group.meta.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-['JB_Mono',monospace] text-[11px] font-bold opacity-70 tabular-nums">
                        Showing {group.items.length} / {group.totalCount}
                      </span>
                      {group.items.length < group.totalCount && (
                        <button
                          type="button"
                          onClick={() => setActiveCategory(group.meta.id)}
                          className="px-3 py-1.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap"
                        >
                          View All {group.totalCount} →
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    className={
                      layoutMode === 'bento'
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 grid-flow-dense'
                        : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                    }
                  >
                    {group.items.map((item) => {
                      const cardDark = resolveCardDark(item);
                      const isInlineCode = showInlineCodeAll || Boolean(inlineCodeCards[item.id]);
                      const isInBench = benchItem.id === item.id;
                      const spanCls = getUiverseSpanClass(item.layout, layoutMode === 'bento');
                      const stageHeightCls = getUiverseStageHeightClass(item.layout, layoutMode === 'bento');
                      const cardPkg = isInlineCode ? getUiverseProCode(item, cardDark) : null;
                      return (
                        <article
                          key={item.id}
                          className={`border flex flex-col justify-between overflow-hidden transition-colors ${spanCls} ${
                            isInBench
                              ? 'border-[#E0313F]'
                              : isSiteDark
                                ? 'border-white/12 bg-[#141720]'
                                : 'border-[#111012]/14 bg-[#F5F6F8]'
                          }`}
                        >
                          {/* Interactive Click & Hold Stage */}
                          <InteractiveStageWrapper
                            index={item.num}
                            seed={item.id}
                            darkStage={cardDark}
                            className={`${stageHeightCls} px-5 pt-10 pb-10 flex items-center justify-center transition-colors ${
                              cardDark ? 'bg-[#171923] text-white' : 'bg-[#ECEEF1] text-[#111012]'
                            }`}
                            stageChrome={
                              <>
                                <span
                                  className={`absolute top-2.5 left-2.5 z-10 px-1.5 py-0.5 text-[9px] font-['JB_Mono',monospace] uppercase tracking-[0.08em] border pointer-events-none ${
                                    cardDark
                                      ? 'bg-white/6 text-white/70 border-white/12'
                                      : 'bg-black/5 text-[#4D4A4E] border-black/10'
                                  }`}
                                >
                                  {item.layout}
                                </span>

                                <button
                                  type="button"
                                  data-stage-util="true"
                                  aria-label={`Toggle ${item.title} preview background`}
                                  onClick={() =>
                                    setCardThemeOverrides((prev) => ({
                                      ...prev,
                                      [item.id]: !cardDark,
                                    }))
                                  }
                                  className={`absolute top-2.5 right-2.5 z-10 px-2 py-1 text-[10px] font-['JB_Mono',monospace] border cursor-pointer transition-colors ${
                                    cardDark
                                      ? 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                                      : 'bg-black/6 text-[#111012] border-black/15 hover:bg-black/12'
                                  }`}
                                >
                                  {cardDark ? '☀' : '☾'}
                                </button>
                              </>
                            }
                          >
                            <SafeUiverseTree node={item.node} />
                          </InteractiveStageWrapper>

                          {/* Card Footer Metadata + Code Actions */}
                          <div
                            className={`px-3.5 py-2.5 border-t flex items-center justify-between gap-2 ${
                              isSiteDark ? 'border-white/10 bg-[#141720]' : 'border-[#111012]/10 bg-[#F5F6F8]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-['Sora',sans-serif] text-xs font-semibold truncate">
                                {item.title}
                              </div>
                              <div className="font-['JB_Mono',monospace] text-[10px] opacity-65 truncate">
                                {item.id} · {item.layout} · @{item.author}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setInlineCodeCards((prev) => ({
                                    ...prev,
                                    [item.id]: !isInlineCode,
                                  }))
                                }
                                className={`px-2 py-1.5 border font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors ${
                                  isInlineCode
                                    ? 'bg-[#E0313F] text-white border-[#E0313F]'
                                    : 'bg-transparent border-current/25 text-current hover:border-[#E0313F]'
                                }`}
                              >
                                {isInlineCode ? 'Hide' : '150+L'}
                              </button>
                              <button
                                type="button"
                                onClick={() => loadIntoWorkbench(item)}
                                className="px-2.5 py-1.5 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => openCodeModal(item)}
                                className="px-2 py-1.5 bg-[#E0313F] hover:bg-[#c82633] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap"
                              >
                                &lt;/&gt;
                              </button>
                            </div>
                          </div>

                          {/* Optional Inline Expandable Pro HTML+CSS Code Snippet inside Card */}
                          {isInlineCode && cardPkg && (
                            <div className="border-t border-white/10 bg-[#0D0F14] text-[#CBD5E1] p-3 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 font-['JB_Mono',monospace] text-[10px]">
                                <span className="text-[#7DD3FC] font-bold">
                                  PRO HTML + CSS · {cardPkg.cssLines}L CSS / {cardPkg.totalLines}L TOTAL
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      copyCode(cardPkg.proCss, `${item.id}-css`, setCopiedState)
                                    }
                                    className="px-2 py-0.5 bg-white/10 hover:bg-white/20 text-white border-0 uppercase font-bold cursor-pointer"
                                  >
                                    {copiedState === `${item.id}-css` ? '✓ CSS' : 'Copy CSS'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      copyCode(
                                        cardPkg.fullStandaloneHtml,
                                        item.id,
                                        setCopiedState
                                      )
                                    }
                                    className="px-2 py-0.5 bg-[#E0313F] text-white border-0 uppercase font-bold cursor-pointer"
                                  >
                                    {copiedState === item.id ? '✓ Copied' : 'Copy Full'}
                                  </button>
                                </div>
                              </div>
                              <pre className="m-0 max-h-[190px] overflow-auto text-[10px] leading-relaxed font-['JB_Mono',monospace] select-text">
                                <code>{`${cardPkg.proHtml}\n\n${cardPkg.proCss}`}</code>
                              </pre>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Uiverse Code Inspector Modal */}
      {modalItem && modalPkg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalItem.title} source code`}
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-50 bg-black/72 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#111319] text-[#F3F4F6] border border-white/18 overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-['JB_Mono',monospace] text-[10.5px] font-bold text-[#FF8A93] uppercase">
                  {modalItem.id} · {modalItem.category} · {modalItem.layout} · {modalPkg.cssLines}L CSS ({modalPkg.totalLines}L)
                </div>
                <div className="font-['Sora',sans-serif] text-base font-semibold">
                  {modalItem.title}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-['JB_Mono',monospace] text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setModalDark((d) => !d)}
                  className="px-3 py-1.5 bg-[#1E222E] text-white border border-white/15 uppercase cursor-pointer"
                >
                  {modalDark ? '☀ Light Bg' : '☾ Dark Bg'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    loadIntoWorkbench(modalItem);
                    setModalItem(null);
                  }}
                  className="px-3 py-1.5 bg-[#1E222E] hover:bg-white hover:text-[#111] text-white border border-white/15 uppercase cursor-pointer transition-colors"
                >
                  Open in Live Editor
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadHtml(
                      `${modalItem.id.toLowerCase()}-${modalItem.category}.html`,
                      modalPkg.fullStandaloneHtml
                    )
                  }
                  className="px-3 py-1.5 bg-[#1E222E] hover:bg-white hover:text-[#111] text-white border border-white/15 uppercase cursor-pointer transition-colors"
                >
                  Download .html
                </button>
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  aria-label="Close code modal"
                  className="px-3 py-1.5 bg-[#E0313F] text-white border-0 uppercase cursor-pointer"
                >
                  Close ×
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <InteractiveStageWrapper
                index={modalItem.num}
                seed={modalItem.id}
                darkStage={modalDark}
                className={`md:col-span-5 min-h-[260px] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-white/12 ${
                  modalDark ? 'bg-[#171A24] text-white' : 'bg-[#ECEEF1] text-[#111012]'
                }`}
              >
                <SafeUiverseTree node={modalItem.node} />
              </InteractiveStageWrapper>

              <div className="md:col-span-7 flex flex-col">
                <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-[#0B0D12]">
                  <div className="flex items-center gap-1 font-['JB_Mono',monospace] text-[11px] font-bold">
                    {(
                      [
                        { id: 'css', label: `CSS (${modalPkg.cssLines}L)` },
                        { id: 'html', label: `HTML (${modalPkg.proHtml.split('\n').length}L)` },
                        { id: 'full', label: `Full .HTML (${modalPkg.fullStandaloneHtml.split('\n').length}L)` },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCodeTab(tab.id)}
                        className={`px-3 py-1 border-0 uppercase cursor-pointer whitespace-nowrap ${
                          codeTab === tab.id ? 'bg-[#E0313F] text-white' : 'bg-transparent text-white/65 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => copyCode(modalActiveCode, codeTab, setCopiedState)}
                    className="px-3 py-1 bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10.5px] font-bold uppercase cursor-pointer"
                  >
                    {copiedState === codeTab ? '✓ Copied!' : `Copy ${codeTab.toUpperCase()}`}
                  </button>
                </div>

                <pre className="m-0 p-4 overflow-auto max-h-[340px] text-xs leading-relaxed font-['JB_Mono',monospace] text-[#CBD5E1] select-text">
                  <code>{modalActiveCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
