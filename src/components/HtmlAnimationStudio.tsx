import { useMemo, useRef, useState } from 'react';
import {
  ALL_ANIMATIONS_CSS,
  buildStandaloneHtmlDoc,
  HTML_ANIMATIONS,
  type AnimCategory,
  type AnimNode,
  type HtmlAnimationItem,
} from '../data/htmlAnimations';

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

const CATEGORIES: { id: 'all' | AnimCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Animations', count: HTML_ANIMATIONS.length },
  {
    id: 'buttons',
    label: 'Buttons',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'buttons').length,
  },
  {
    id: 'hover',
    label: 'Hover Effects',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'hover').length,
  },
  {
    id: 'active',
    label: 'Active & Click',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'active').length,
  },
  {
    id: 'cursors',
    label: 'Cursors & Pointer',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'cursors').length,
  },
  {
    id: 'motion',
    label: 'Motion & Loaders',
    count: HTML_ANIMATIONS.filter((a) => a.category === 'motion').length,
  },
];

type RangeFilter = 'all' | '1-100' | '101-200' | '201-300';

export default function HtmlAnimationStudio() {
  const studioRef = useRef<HTMLElement>(null);

  const [selectedItem, setSelectedItem] = useState<HtmlAnimationItem>(HTML_ANIMATIONS[0]);
  const [editHtml, setEditHtml] = useState(HTML_ANIMATIONS[0].html);
  const [editCss, setEditCss] = useState(HTML_ANIMATIONS[0].css);
  const [previewDark, setPreviewDark] = useState<boolean>(Boolean(HTML_ANIMATIONS[0].darkStage));
  const [codeTab, setCodeTab] = useState<'split' | 'full'>('split');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [filter, setFilter] = useState<'all' | AnimCategory>('all');
  const [range, setRange] = useState<RangeFilter>('all');
  const [search, setSearch] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(60);
  const [inlineCodeId, setInlineCodeId] = useState<string | null>(null);

  const fullDoc = useMemo(
    () => buildStandaloneHtmlDoc(editHtml, editCss, previewDark),
    [editHtml, editCss, previewDark]
  );

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HTML_ANIMATIONS.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (range === '1-100' && (item.num < 1 || item.num > 100)) return false;
      if (range === '101-200' && (item.num < 101 || item.num > 200)) return false;
      if (range === '201-300' && (item.num < 201 || item.num > 300)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.includes(q) ||
        item.trigger.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [filter, range, search]);

  const displayedList = useMemo(
    () => filteredList.slice(0, visibleLimit),
    [filteredList, visibleLimit]
  );

  const loadIntoWorkbench = (item: HtmlAnimationItem, scrollToStudio = true) => {
    setSelectedItem(item);
    setEditHtml(item.html);
    setEditCss(item.css);
    setPreviewDark(Boolean(item.darkStage));
    if (scrollToStudio) {
      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

  return (
    <>
      {/* Exact single CSS stylesheet powering all 100 interactive animations */}
      <style>{ALL_ANIMATIONS_CSS}</style>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 1: LIVE HTML + CSS PREVIEW WORKBENCH (#studio)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="studio"
        ref={studioRef}
        className="px-6 md:px-12 lg:px-16 py-20 lg:py-24 max-w-[1440px] mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111012]/12">
          <div className="max-w-2xl">
            <div className="font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase text-[#4D4A4E] mb-3">
              01. Live HTML & CSS Workbench
            </div>
            <h2
              className="font-['Sora',sans-serif] font-semibold text-[#111012] tracking-[-0.025em] leading-[1.08] m-0"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)', textWrap: 'balance' }}
            >
              Edit HTML & CSS and see the exact result live.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => stepWorkbench(-1)}
              className="px-3.5 py-2 bg-[#F0F2F4] hover:bg-[#1B1C1F] hover:text-white border border-[#111012]/15 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Prev
            </button>
            <div className="px-4 py-2 bg-[#1B1C1F] text-white font-['JB_Mono',monospace] text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
              #{selectedItem.id} / {HTML_ANIMATIONS.length} · {selectedItem.title}
            </div>
            <button
              type="button"
              onClick={() => stepWorkbench(1)}
              className="px-3.5 py-2 bg-[#F0F2F4] hover:bg-[#1B1C1F] hover:text-white border border-[#111012]/15 font-['JB_Mono',monospace] text-xs font-bold uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Next
            </button>
          </div>
        </div>

        {/* Split Live Preview + Code Editor */}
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
                  onClick={() => setPreviewDark((d) => !d)}
                  className="px-2.5 py-1 bg-[#1B1C1F] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  {previewDark ? 'Light BG' : 'Dark BG'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditHtml(selectedItem.html);
                    setEditCss(selectedItem.css);
                  }}
                  className="px-2.5 py-1 bg-transparent border border-[#111012]/25 hover:border-[#E0313F] hover:text-[#E0313F] font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[290px]">
              <iframe
                title={`Live HTML preview for ${selectedItem.title}`}
                sandbox=""
                srcDoc={fullDoc}
                className="w-full h-full min-h-[290px] border-0 block"
              />
            </div>

            <div className="px-4 py-2.5 border-t border-[#111012]/10 flex items-center justify-between gap-3 bg-[#E6E8EA]/70">
              <span className="font-['JB_Mono',monospace] text-[11px] text-[#4D4A4E]">
                Hover, click, or interact directly inside preview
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
                  Complete .html Output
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
                  <div className="px-4 py-1.5 bg-[#141518] border-b border-white/8 font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.1em] text-[#CBD7D7]/70">
                    HTML Markup
                  </div>
                  <textarea
                    value={editHtml}
                    onChange={(e) => setEditHtml(e.target.value)}
                    spellCheck={false}
                    aria-label="HTML code editor"
                    className="flex-1 min-h-[240px] w-full p-4 bg-[#141518] text-[#E9EAEC] font-['JB_Mono',monospace] text-xs leading-relaxed border-0 resize-none focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="px-4 py-1.5 bg-[#141518] border-b border-white/8 font-['JB_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.1em] text-[#E0313F]">
                    CSS Animation Rules
                  </div>
                  <textarea
                    value={editCss}
                    onChange={(e) => setEditCss(e.target.value)}
                    spellCheck={false}
                    aria-label="CSS code editor"
                    className="flex-1 min-h-[240px] w-full p-4 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-xs leading-relaxed border-0 resize-none focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <pre className="flex-1 min-h-[275px] max-h-[340px] overflow-auto p-4 m-0 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-xs leading-relaxed">
                {fullDoc}
              </pre>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2: 100 INTERACTIVE HTML + CSS ANIMATIONS (#animations)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="animations"
        className="border-t border-[#111012]/12 px-6 md:px-12 lg:px-16 py-20 lg:py-24 max-w-[1440px] mx-auto"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#111012]/12">
          <div>
            <div className="font-['JB_Mono',monospace] text-xs font-medium tracking-[0.14em] uppercase text-[#4D4A4E] mb-3">
              02. Complete Animation Library (001 – {HTML_ANIMATIONS.length})
            </div>
            <h2
              className="font-['Sora',sans-serif] font-semibold text-[#111012] tracking-[-0.025em] leading-[1.08] m-0"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)', textWrap: 'balance' }}
            >
              {HTML_ANIMATIONS.length} live buttons, cursors, hover, active & motion demos.
            </h2>
          </div>

          <div className="w-full lg:w-72">
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleLimit(60);
              }}
              placeholder="Search #001-300, cursor, hover..."
              aria-label="Search animations"
              className="w-full px-3.5 py-2.5 bg-[#F0F2F4] border border-[#111012]/20 text-sm text-[#111012] placeholder:text-[#4D4A4E]/70 font-['JB_Mono',monospace] focus:outline-none focus:border-[#E0313F]"
            />
          </div>
        </div>

        {/* Category & Batch Range Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilter(cat.id);
                    setVisibleLimit(60);
                  }}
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
                { id: 'all', label: 'All (001-300)' },
                { id: '1-100', label: '001-100' },
                { id: '101-200', label: '101-200' },
                { id: '201-300', label: '201-300' },
              ] as const
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRange(r.id);
                  setVisibleLimit(100);
                }}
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

        {/* 300-Card Interactive Grid */}
        {displayedList.length === 0 ? (
          <div className="py-16 text-center font-['JB_Mono',monospace] text-sm text-[#4D4A4E]">
            No animations matched "{search}". Try clearing your search filter.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
              {displayedList.map((item) => {
              const isSelected = selectedItem.id === item.id;
              const showingCode = inlineCodeId === item.id;

              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between border transition-colors ${
                    isSelected
                      ? 'border-[#E0313F] bg-[#F5F6F8]'
                      : 'border-[#111012]/12 bg-[#F0F2F4]'
                  }`}
                >
                  {/* Card Header */}
                  <div className="px-4 py-2.5 border-b border-[#111012]/10 flex items-center justify-between gap-2">
                    <span className="font-['JB_Mono',monospace] text-[11px] font-bold tabular-nums text-[#E0313F]">
                      {item.id}
                    </span>
                    <span className="font-['JB_Mono',monospace] text-[10px] uppercase tracking-[0.06em] text-[#4D4A4E] truncate">
                      {item.trigger}
                    </span>
                  </div>

                  {/* Interactive Live Preview Stage OR Inline Code View */}
                  {showingCode ? (
                    <div className="h-[150px] overflow-auto p-3 bg-[#141518] text-[#CBD7D7] font-['JB_Mono',monospace] text-[10px] leading-relaxed">
                      <div className="text-[#E0313F] font-bold mb-1">HTML:</div>
                      <pre className="m-0 mb-2 whitespace-pre-wrap break-all">{item.html}</pre>
                      <div className="text-[#E0313F] font-bold mb-1">CSS:</div>
                      <pre className="m-0 whitespace-pre-wrap break-all">{item.css}</pre>
                    </div>
                  ) : (
                    <div
                      className={`h-[150px] px-4 flex items-center justify-center overflow-hidden ${
                        item.darkStage ? 'bg-[#141518] text-white' : 'bg-[#E6E8EA] text-[#111012]'
                      }`}
                    >
                      <SafeAnimTree node={item.node} />
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="px-4 py-3 border-t border-[#111012]/10 flex flex-col gap-2.5">
                    <div className="font-['Sora',sans-serif] text-sm font-semibold text-[#111012] truncate">
                      {item.title}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => loadIntoWorkbench(item, true)}
                        className="flex-1 py-1.5 px-2 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-[10px] font-bold uppercase cursor-pointer transition-colors whitespace-nowrap"
                      >
                        Live Editor
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setInlineCodeId((prev) => (prev === item.id ? null : item.id))
                        }
                        className="py-1.5 px-2.5 bg-transparent border border-[#111012]/20 hover:border-[#111012] font-['JB_Mono',monospace] text-[10px] font-bold uppercase text-[#111012] cursor-pointer whitespace-nowrap"
                      >
                        {showingCode ? 'Preview' : 'HTML'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            buildStandaloneHtmlDoc(item.html, item.css, Boolean(item.darkStage)),
                            item.id
                          )
                        }
                        className="py-1.5 px-2.5 bg-transparent border border-[#111012]/20 hover:border-[#E0313F] hover:text-[#E0313F] font-['JB_Mono',monospace] text-[10px] font-bold uppercase text-[#111012] cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === item.id ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {displayedList.length < filteredList.length && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + 60)}
                className="px-6 py-3 bg-[#1B1C1F] hover:bg-[#E0313F] text-white border-0 font-['JB_Mono',monospace] text-xs font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors"
              >
                Load +60 More ({displayedList.length} / {filteredList.length})
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filteredList.length)}
                className="px-6 py-3 bg-transparent hover:bg-[#111012] hover:text-white text-[#111012] border border-[#111012]/30 font-['JB_Mono',monospace] text-xs font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors"
              >
                Show All {filteredList.length}
              </button>
            </div>
          )}
          </>
        )}
      </section>
    </>
  );
}
