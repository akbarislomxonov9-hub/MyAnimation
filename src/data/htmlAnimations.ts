import type { AnimCategory, AnimLayout, AnimNode, HtmlAnimationItem, RawAnimSpec } from './animTypes';
import { WOW_BUTTONS_300 } from './wowButtons300';
import { WOW_ANIMATIONS_300 } from './wowAnimations300';
import { WOW_MOTION_300 } from './wowMotion300';
import { STANDALONE_EVENT_RUNTIME_JS } from '../utils/interactiveEvents';

export type { AnimCategory, AnimLayout, AnimNode, HtmlAnimationItem, RawAnimSpec };

export function nodesToHtml(node: AnimNode, indent = 0): string {
  const pad = '  '.repeat(indent);
  const attrs: string[] = [];
  if (node.className) attrs.push(`class="${node.className}"`);
  if (node.type) attrs.push(`type="${node.type}"`);
  if (node.name) attrs.push(`name="${node.name}"`);
  if (node.placeholder) attrs.push(`placeholder="${node.placeholder}"`);
  if (node.defaultChecked) attrs.push('checked');
  if (node.defaultValue) attrs.push(`value="${node.defaultValue}"`);
  const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';

  if (node.tag === 'input') {
    return `${pad}<input${attrStr} />`;
  }

  if (!node.children || node.children.length === 0) {
    return `${pad}<${node.tag}${attrStr}>${node.text ?? ''}</${node.tag}>`;
  }

  const inner = node.children.map((c) => nodesToHtml(c, indent + 1)).join('\n');
  const textPart = node.text ? `\n${'  '.repeat(indent + 1)}${node.text}` : '';
  return `${pad}<${node.tag}${attrStr}>${textPart}\n${inner}\n${pad}</${node.tag}>`;
}

export function buildStandaloneHtmlDoc(html: string, css: string, darkStage: boolean): string {
  const bg = darkStage ? '#0D0F14' : '#E6E8EA';
  const color = darkStage ? '#E9EAEC' : '#111012';
  const theme = darkStage ? 'dark' : 'light';
  return `<!doctype html>
<html lang="en" data-theme="${theme}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    width: 100%;
    min-height: 100%;
    padding: 12px;
    background: ${bg};
    color: ${color};
    font-family: "Sora", "Inter", system-ui, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: auto;
  }
${css}
</style>
</head>
<body>
${html}
${STANDALONE_EVENT_RUNTIME_JS}
</body>
</html>`;
}

const COMBINED_SPECS: RawAnimSpec[] = [
  ...WOW_BUTTONS_300,     // 001..300 (300 Buttons)
  ...WOW_ANIMATIONS_300,  // 301..600 (135 Hover + 100 Active + 65 Cursors = 300 Animations)
  ...WOW_MOTION_300,      // 601..900 (300 Motion & 3D)
];

export const HTML_ANIMATIONS: HtmlAnimationItem[] = COMBINED_SPECS.map((spec, idx) => {
  const num = idx + 1;
  const id = String(num).padStart(3, '0');
  const cls = `a${id}`;
  const key = `kf${id}`;
  const syncedNode: AnimNode = { ...spec.node, className: cls };
  return {
    id,
    num,
    title: spec.title,
    category: spec.category,
    trigger: spec.trigger,
    darkStage: spec.darkStage,
    layout: spec.layout ?? 'standard',
    node: syncedNode,
    html: nodesToHtml(syncedNode),
    css: spec.css(cls, key),
  };
});

export const ALL_ANIMATIONS_CSS = HTML_ANIMATIONS.map((a) => a.css).join('\n');
