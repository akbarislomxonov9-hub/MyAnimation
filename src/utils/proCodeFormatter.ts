import { getInteractiveEventProfile, STANDALONE_EVENT_RUNTIME_JS } from './interactiveEvents';

export interface ProCodeInput {
  id: string;
  cls: string;
  title: string;
  category: string;
  rawHtml: string;
  rawCss: string;
  darkStage: boolean;
}

export interface ProCodePackage {
  proHtml: string;
  proCss: string;
  fullStandaloneHtml: string;
  cssLines: number;
  totalLines: number;
}

/**
 * Formats compact CSS into readable multi-line production CSS (1 declaration per line)
 * while preserving nested @keyframes blocks cleanly.
 */
function expandCompactCss(rawCss: string): string {
  const cleaned = rawCss.trim();
  const out: string[] = [];
  let i = 0;
  let indent = 0;
  let inParen = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (ch === '(') inParen++;
    if (ch === ')' && inParen > 0) inParen--;

    if (ch === '{') {
      const before = out.join('').trimEnd();
      out.length = 0;
      out.push(before, ' {\n');
      indent++;
      out.push('  '.repeat(indent));
      i++;
      while (i < cleaned.length && (cleaned[i] === ' ' || cleaned[i] === '\n' || cleaned[i] === '\r')) i++;
      continue;
    }

    if (ch === '}') {
      const curr = out.join('').trimEnd();
      out.length = 0;
      indent = Math.max(0, indent - 1);
      out.push(curr, '\n', '  '.repeat(indent), '}\n');
      if (indent === 0) out.push('\n');
      i++;
      while (i < cleaned.length && (cleaned[i] === ' ' || cleaned[i] === '\n' || cleaned[i] === '\r')) i++;
      if (i < cleaned.length && indent > 0) {
        out.push('  '.repeat(indent));
      }
      continue;
    }

    if (ch === ';' && inParen === 0) {
      out.push(';\n');
      i++;
      while (i < cleaned.length && (cleaned[i] === ' ' || cleaned[i] === '\n' || cleaned[i] === '\r')) i++;
      if (i < cleaned.length && cleaned[i] !== '}') {
        out.push('  '.repeat(indent));
      }
      continue;
    }

    if (ch === '\n' || ch === '\r') {
      i++;
      continue;
    }

    out.push(ch);
    i++;
  }

  return out
    .join('')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractColorTokens(css: string, darkStage: boolean) {
  const hexMatches = css.match(/#[0-9a-fA-F]{3,8}/g) ?? [];
  const primary = hexMatches[0] ?? '#E0313F';
  const secondary = hexMatches[1] ?? '#38BDF8';
  const surface = darkStage ? '#111319' : '#ECEEF1';
  const ink = darkStage ? '#F8FAFC' : '#111012';
  return { primary, secondary, surface, ink };
}

/**
 * Produces a complete, clean, runnable ~150+ line Pro CSS + HTML architecture
 * tailored to the component's exact selector, color tokens, category, and stage theme.
 */
export function buildProCodePackage(input: ProCodeInput): ProCodePackage {
  const { id, cls, title, category, rawHtml, rawCss, darkStage } = input;
  const tokens = extractColorTokens(rawCss, darkStage);
  const formattedBaseCss = expandCompactCss(rawCss);
  const stageClass = `${cls}-stage`;
  const frameClass = `${cls}-frame`;
  const auraClass = `${cls}-aura`;
  const metaClass = `${cls}-meta`;

  const numericSeed = Number(id.replace(/\D+/g, '')) || 1;
  const evProfile = getInteractiveEventProfile(numericSeed, cls);

  const proHtml = `<section
  class="${stageClass}"
  data-component-id="${id}"
  data-category="${category}"
  data-event-mode="${evProfile.id}"
  aria-label="${title}"
>
  <div class="${auraClass}" aria-hidden="true"></div>

  <div class="${frameClass}">
    <header class="${metaClass}">
      <span class="${metaClass}__id">${id} · ${evProfile.label}</span>
      <span class="${metaClass}__cat">${category.toUpperCase()}</span>
    </header>

    <div class="${cls}-mount">
${rawHtml
  .split('\n')
  .map((line) => `      ${line}`)
  .join('\n')}
    </div>
  </div>
</section>`;

  const proCss = `/* ==========================================================================
   ${id} · ${title} (${category.toUpperCase()})
   Pro Architecture · Scoped Tokens · Multi-State Motion · Accessible
   ========================================================================== */

.${stageClass} {
  --ui-primary: ${tokens.primary};
  --ui-secondary: ${tokens.secondary};
  --ui-surface: ${tokens.surface};
  --ui-ink: ${tokens.ink};
  --ui-border: ${darkStage ? 'rgba(255, 255, 255, 0.14)' : 'rgba(17, 16, 18, 0.14)'};
  --ui-glow: color-mix(in srgb, var(--ui-primary) 42%, transparent);
  --ui-ease-spring: cubic-bezier(0.22, 1.35, 0.36, 1);
  --ui-ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
  --ui-duration: 320ms;

  position: relative;
  display: grid;
  place-items: center;
  min-height: 220px;
  padding: 28px 24px;
  background-color: var(--ui-surface);
  color: var(--ui-ink);
  border: 1px solid var(--ui-border);
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  transition:
    border-color var(--ui-duration) var(--ui-ease-smooth),
    box-shadow var(--ui-duration) var(--ui-ease-smooth),
    background-color var(--ui-duration) var(--ui-ease-smooth);
}

.${stageClass}:focus-within {
  border-color: var(--ui-primary);
  box-shadow: 0 12px 32px -12px var(--ui-glow);
}

[data-theme="dark"] .${stageClass} {
  --ui-surface: #111319;
  --ui-ink: #F8FAFC;
  --ui-border: rgba(255, 255, 255, 0.16);
}

[data-theme="light"] .${stageClass} {
  --ui-surface: #ECEEF1;
  --ui-ink: #111012;
  --ui-border: rgba(17, 16, 18, 0.14);
}

.${auraClass} {
  position: absolute;
  inset: -40%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 22% 24%, color-mix(in srgb, var(--ui-primary) 18%, transparent), transparent 46%),
    radial-gradient(circle at 78% 76%, color-mix(in srgb, var(--ui-secondary) 16%, transparent), transparent 48%);
  opacity: 0.72;
  animation: ${cls}-auraDrift 9s ease-in-out infinite alternate;
  transition: opacity var(--ui-duration) var(--ui-ease-smooth), transform 480ms var(--ui-ease-smooth);
}

.${stageClass}:hover .${auraClass} {
  opacity: 1;
  transform: scale(1.06) rotate(4deg);
}

@keyframes ${cls}-auraDrift {
  0% {
    transform: translate3d(-2%, -2%, 0) scale(1);
  }
  50% {
    transform: translate3d(2%, 1%, 0) scale(1.04);
  }
  100% {
    transform: translate3d(-1%, 2%, 0) scale(1.02);
  }
}

.${frameClass} {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  width: 100%;
  max-width: 340px;
}

.${metaClass} {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--ui-border);
  font-family: "JB Mono", ui-monospace, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.78;
}

.${metaClass}__id {
  color: var(--ui-primary);
}

.${metaClass}__cat {
  color: var(--ui-ink);
}

.${cls}-mount {
  position: relative;
  display: grid;
  place-items: center;
  padding: 12px;
  transform-style: preserve-3d;
  perspective: 900px;
  transition: transform var(--ui-duration) var(--ui-ease-spring);
}

.${cls}-mount::after {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 16px;
  pointer-events: none;
  border: 1px solid transparent;
  transition: border-color var(--ui-duration) var(--ui-ease-smooth);
}

.${stageClass}:hover .${cls}-mount {
  transform: translateY(-2px);
}

.${stageClass}:hover .${cls}-mount::after {
  border-color: color-mix(in srgb, var(--ui-primary) 26%, transparent);
}

/* ── Core Component & Keyframe Architecture ── */
${formattedBaseCss}

/* ── Enhanced Keyboard Focus, Touch & Motion States ── */
.${cls}:focus-visible,
.${cls} input:focus-visible,
.${cls} button:focus-visible,
.${cls} summary:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 4px;
  box-shadow: 0 0 0 6px var(--ui-glow);
}

.${cls} {
  will-change: transform, box-shadow, filter;
  -webkit-tap-highlight-color: transparent;
}

.${cls}:active {
  transition-duration: 90ms;
}

/* ── Click & Press-and-Hold Event Physics (${evProfile.label}) ── */
.${stageClass}[data-event-state="holding"] .${cls}-mount {
  animation: ${cls}-holdMotion ${evProfile.freqMs}ms cubic-bezier(0.22, 1.2, 0.36, 1) infinite alternate;
  filter: drop-shadow(0 0 18px ${evProfile.accent}) hue-rotate(calc(${evProfile.hueDeg}deg * var(--hold-pct, 0)));
}

.${stageClass}[data-event-state="clicked"] .${cls}-mount {
  animation: ${cls}-clickPop 440ms var(--ui-ease-spring);
}

.${stageClass}[data-event-state="overdrive"] .${cls}-mount {
  animation: ${cls}-overdriveBlast 580ms var(--ui-ease-spring);
}

@keyframes ${cls}-holdMotion {
  0% {
    transform: perspective(540px) scale(${evProfile.holdScale}) rotateX(${evProfile.tiltXDeg}deg) rotateY(${evProfile.tiltYDeg}deg) skewX(${evProfile.skewDeg}deg);
  }
  100% {
    transform: perspective(540px) scale(${(evProfile.holdScale + 0.14).toFixed(3)}) translate(${evProfile.shiftX}px, ${evProfile.shiftY}px) rotate(${evProfile.rotDeg}deg);
  }
}

@keyframes ${cls}-clickPop {
  0% {
    transform: scale(${evProfile.holdScale}) rotate(${Math.round(evProfile.rotDeg * -0.45)}deg);
  }
  45% {
    transform: translate(${evProfile.shiftX}px, ${evProfile.shiftY}px) scale(1.11) rotateY(${evProfile.tiltYDeg}deg);
  }
  100% {
    transform: translate(0, 0) scale(1) rotate(0deg);
  }
}

@keyframes ${cls}-overdriveBlast {
  0% {
    transform: scale(0.84) rotate(${evProfile.rotDeg}deg);
    filter: brightness(1.6) saturate(1.5);
  }
  50% {
    transform: scale(1.16) skewX(${evProfile.skewDeg}deg) rotate(${-evProfile.rotDeg}deg);
    filter: drop-shadow(0 0 24px ${evProfile.secondary}) hue-rotate(${evProfile.hueDeg}deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
    filter: none;
  }
}

@media (hover: hover) and (pointer: fine) {
  .${cls}:hover {
    filter: saturate(1.08);
  }
}

@media (max-width: 900px) {
  .${stageClass} {
    min-height: 200px;
    padding: 24px 18px;
  }

  .${frameClass} {
    gap: 14px;
  }
}

@media (max-width: 640px) {
  .${stageClass} {
    min-height: 184px;
    padding: 20px 14px;
    border-radius: 10px;
  }

  .${cls}-mount {
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .${stageClass} *,
  .${stageClass} *::before,
  .${stageClass} *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`;

  const fullStandaloneHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${id} — ${title}</title>
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      min-height: 100dvh;
      width: 100%;
      display: grid;
      place-items: center;
      padding: 20px;
      background-color: ${darkStage ? '#090B10' : '#E6E8EA'};
      color: ${tokens.ink};
      font-family: "Sora", system-ui, -apple-system, sans-serif;
    }

${proCss
  .split('\n')
  .map((line) => `    ${line}`)
  .join('\n')}
  </style>
</head>
<body>
${proHtml
  .split('\n')
  .map((line) => `  ${line}`)
  .join('\n')}
${STANDALONE_EVENT_RUNTIME_JS}
</body>
</html>`;

  const cssLines = proCss.split('\n').length;
  const totalLines = proHtml.split('\n').length + cssLines;

  return {
    proHtml,
    proCss,
    fullStandaloneHtml,
    cssLines,
    totalLines,
  };
}
