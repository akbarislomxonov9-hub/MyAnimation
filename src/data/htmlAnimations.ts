import { EXTRA_SPECS_200 } from './extraAnimations';

export type AnimCategory = 'buttons' | 'hover' | 'active' | 'cursors' | 'motion';

export interface AnimNode {
  tag: 'button' | 'div' | 'span' | 'i' | 'label' | 'input' | 'details' | 'summary' | 'p';
  className?: string;
  type?: string;
  name?: string;
  placeholder?: string;
  defaultChecked?: boolean;
  defaultValue?: string;
  text?: string;
  children?: AnimNode[];
}

export interface HtmlAnimationItem {
  id: string;
  num: number;
  title: string;
  category: AnimCategory;
  trigger: string;
  darkStage?: boolean;
  node: AnimNode;
  html: string;
  css: string;
}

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
  const bg = darkStage ? '#141518' : '#E6E8EA';
  const color = darkStage ? '#E9EAEC' : '#111012';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    width: 100%;
    height: 100%;
    background: ${bg};
    color: ${color};
    font-family: "Sora", "Inter", system-ui, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
${css}
</style>
</head>
<body>
${html}
</body>
</html>`;
}

interface RawSpec {
  title: string;
  category: AnimCategory;
  trigger: string;
  darkStage?: boolean;
  node: AnimNode;
  css: (c: string, k: string) => string;
}

const RAW_SPECS: RawSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════
  // 001 – 025: BUTTONS
  // ═══════════════════════════════════════════════════════════════════════
  {
    title: 'Cherry Wipe Fill',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a001', children: [{ tag: 'span', text: 'Explore System' }] },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 1px solid #1B1C1F;
  font: 700 12px/1 monospace;
  letter-spacing: .1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform .15s ease;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #E0313F;
  transform: translateX(-101%);
  transition: transform .32s cubic-bezier(.16,1,.3,1);
}
.${c} span { position: relative; z-index: 1; }
.${c}:hover::before { transform: translateX(0); }
.${c}:active { transform: scale(.95); }`,
  },
  {
    title: 'Split Curtain Reveal',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a002', children: [{ tag: 'span', text: 'Open Layer' }] },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  background: #fff;
  color: #111012;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: color .25s ease, transform .12s ease;
}
.${c}::before, .${c}::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 51%;
  background: #111012;
  transform: scaleX(0);
  transition: transform .3s cubic-bezier(.16,1,.3,1);
}
.${c}::before { left: 0; transform-origin: left; }
.${c}::after { right: 0; transform-origin: right; }
.${c} span { position: relative; z-index: 1; }
.${c}:hover { color: #fff; }
.${c}:hover::before, .${c}:hover::after { transform: scaleX(1); }
.${c}:active { transform: translateY(2px); }`,
  },
  {
    title: '3D Keycap Push',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a003', text: 'Press Key' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #E0313F;
  color: #fff;
  border: 0;
  border-radius: 6px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  box-shadow: 0 6px 0 #8F1722, 0 10px 18px rgba(0,0,0,.22);
  cursor: pointer;
  transition: transform .1s ease, box-shadow .1s ease;
}
.${c}:hover { transform: translateY(-2px); box-shadow: 0 8px 0 #8F1722, 0 14px 22px rgba(0,0,0,.26); }
.${c}:active { transform: translateY(5px); box-shadow: 0 1px 0 #8F1722; }`,
  },
  {
    title: 'Neon Rim Bloom',
    category: 'buttons',
    trigger: 'hover + active',
    darkStage: true,
    node: { tag: 'button', className: 'a004', text: 'Ignite Core' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #141518;
  color: #E0313F;
  border: 1.5px solid #E0313F;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: all .25s ease;
}
.${c}:hover {
  background: #E0313F;
  color: #fff;
  box-shadow: 0 0 18px rgba(224,49,63,.7), 0 0 36px rgba(224,49,63,.35);
}
.${c}:active { transform: scale(.94); }`,
  },
  {
    title: 'Orbiting Border Flow',
    category: 'buttons',
    trigger: 'loop + hover',
    darkStage: true,
    node: { tag: 'button', className: 'a005', children: [{ tag: 'span', text: 'Live Kernel' }] },
    css: (c, k) => `.${c} {
  position: relative;
  padding: 2px;
  border: 0;
  background: transparent;
  overflow: hidden;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: -60%;
  background: conic-gradient(from 0deg, transparent 60%, #E0313F 90%, #fff 100%);
  animation: ${k} 2.2s linear infinite;
}
.${c} span {
  position: relative;
  display: block;
  padding: 11px 22px;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
}
.${c}:hover span { background: #26282D; }
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Skew Kinetic Dash',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a006', children: [{ tag: 'span', text: 'Velocity' }] },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #111012;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform .22s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${c} span { display: inline-block; transition: transform .22s ease; }
.${c}:hover { background: #E0313F; transform: skewX(-12deg); }
.${c}:hover span { transform: skewX(12deg) scale(1.06); }
.${c}:active { transform: skewX(-12deg) scale(.94); }`,
  },
  {
    title: 'Shutter Text Swap',
    category: 'buttons',
    trigger: 'hover + active',
    node: {
      tag: 'button',
      className: 'a007',
      children: [
        { tag: 'span', className: 't1', text: 'Hover Me' },
        { tag: 'span', className: 't2', text: 'Confirmed' },
      ],
    },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 26px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c} span { display: block; transition: transform .28s cubic-bezier(.16,1,.3,1); }
.${c} .t2 {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #E0313F;
  transform: translateY(100%);
}
.${c}:hover .t1 { transform: translateY(-140%); }
.${c}:hover .t2 { transform: translateY(0); }
.${c}:active { transform: scale(.96); }`,
  },
  {
    title: 'Corner Reticle Lock',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a008', text: 'Target Lock' },
    css: (c) => `.${c} {
  position: relative;
  padding: 12px 24px;
  background: transparent;
  color: #111012;
  border: 1px solid rgba(17,16,18,.2);
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: crosshair;
  transition: color .2s ease;
}
.${c}::before, .${c}::after {
  content: "";
  position: absolute;
  width: 10px;
  height: 10px;
  border: 2px solid #E0313F;
  transition: all .24s cubic-bezier(.16,1,.3,1);
}
.${c}::before { top: -4px; left: -4px; border-right: 0; border-bottom: 0; }
.${c}::after { bottom: -4px; right: -4px; border-left: 0; border-top: 0; }
.${c}:hover::before { top: 2px; left: 2px; }
.${c}:hover::after { bottom: 2px; right: 2px; }
.${c}:hover { color: #E0313F; }
.${c}:active { transform: scale(.95); }`,
  },
  {
    title: 'Elastic Jelly Bounce',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a009', text: 'Bounce' },
    css: (c, k) => `.${c} {
  padding: 12px 26px;
  background: #E0313F;
  color: #fff;
  border: 0;
  border-radius: 999px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}:hover { animation: ${k} .55s ease; }
.${c}:active { transform: scale(.88, 1.08); }
@keyframes ${k} {
  0%,100% { transform: scale(1,1); }
  30% { transform: scale(1.16, .86); }
  55% { transform: scale(.92, 1.1); }
  75% { transform: scale(1.04, .96); }
}`,
  },
  {
    title: 'Specular Sheen Sweep',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a010', text: 'Gloss Pass' },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 26px;
  background: linear-gradient(135deg, #272930, #111012);
  color: #fff;
  border: 1px solid rgba(255,255,255,.22);
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -60%;
  width: 45%;
  height: 200%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
  transform: rotate(24deg);
  transition: left .55s cubic-bezier(.16,1,.3,1);
}
.${c}:hover::after { left: 130%; }
.${c}:active { transform: scale(.96); }`,
  },
  {
    title: 'Chamfered Cyber Tag',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a011', text: 'TRK // 08' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  clip-path: polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);
  cursor: pointer;
  transition: background .2s ease, clip-path .24s ease, transform .14s ease;
}
.${c}:hover {
  background: #E0313F;
  clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
}
.${c}:active { transform: scale(.94); }`,
  },
  {
    title: 'Dot Core Expansion',
    category: 'buttons',
    trigger: 'hover + active',
    node: {
      tag: 'button',
      className: 'a012',
      children: [
        { tag: 'span', className: 'dot' },
        { tag: 'span', className: 'lbl', text: 'Expand' },
      ],
    },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  background: #fff;
  color: #111012;
  border: 1px solid #111012;
  border-radius: 999px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: color .25s ease;
}
.${c} .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #E0313F;
  transition: transform .38s cubic-bezier(.16,1,.3,1);
}
.${c} .lbl { position: relative; z-index: 1; }
.${c}:hover { color: #fff; border-color: #E0313F; }
.${c}:hover .dot { transform: scale(26); }
.${c}:active { transform: scale(.95); }`,
  },
  {
    title: 'Brutalist Snap Offset',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a013', text: 'Deploy' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #fff;
  color: #111012;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  box-shadow: 5px 5px 0 #E0313F;
  cursor: pointer;
  transition: transform .16s ease, box-shadow .16s ease;
}
.${c}:hover { transform: translate(-2px, -2px); box-shadow: 7px 7px 0 #111012; }
.${c}:active { transform: translate(4px, 4px); box-shadow: 0 0 0 #111012; }`,
  },
  {
    title: 'Pulse Shockwave CTA',
    category: 'buttons',
    trigger: 'loop + hover',
    node: { tag: 'button', className: 'a014', text: 'Transmit' },
    css: (c, k) => `.${c} {
  position: relative;
  padding: 12px 24px;
  background: #E0313F;
  color: #fff;
  border: 0;
  border-radius: 4px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #E0313F;
  border-radius: 4px;
  animation: ${k} 1.8s ease-out infinite;
}
.${c}:hover { background: #111012; }
@keyframes ${k} {
  0% { transform: scale(1); opacity: .9; }
  100% { transform: scale(1.38, 1.55); opacity: 0; }
}`,
  },
  {
    title: 'Arrow Thrust Slide',
    category: 'buttons',
    trigger: 'hover + active',
    node: {
      tag: 'button',
      className: 'a015',
      children: [
        { tag: 'span', text: 'Next' },
        { tag: 'span', className: 'arr', text: '->' },
      ],
    },
    css: (c) => `.${c} {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c} .arr { color: #E0313F; transition: transform .22s cubic-bezier(.16,1,.3,1); }
.${c}:hover .arr { transform: translateX(7px); }
.${c}:active { transform: scale(.96); }`,
  },
  {
    title: 'Center Underline Grow',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a016', text: 'Inspect Code' },
    css: (c) => `.${c} {
  position: relative;
  padding: 10px 18px;
  background: transparent;
  color: #111012;
  border: 0;
  font: 700 13px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 0;
  height: 2px;
  background: #E0313F;
  transform: translateX(-50%);
  transition: width .25s cubic-bezier(.16,1,.3,1);
}
.${c}:hover { color: #E0313F; }
.${c}:hover::after { width: 100%; }
.${c}:active { transform: translateY(1px); }`,
  },
  {
    title: 'Glitch Slice Button',
    category: 'buttons',
    trigger: 'hover + active',
    darkStage: true,
    node: { tag: 'button', className: 'a017', text: 'OVERRIDE' },
    css: (c, k) => `.${c} {
  position: relative;
  padding: 12px 24px;
  background: #E0313F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  letter-spacing: .12em;
  cursor: pointer;
}
.${c}:hover { animation: ${k} .28s steps(3) infinite; box-shadow: -3px 0 #0ff, 3px 0 #111; }
.${c}:active { transform: scale(.93); }
@keyframes ${k} {
  0% { transform: translate(0); }
  33% { transform: translate(-2px, 1px); }
  66% { transform: translate(2px, -1px); }
  100% { transform: translate(0); }
}`,
  },
  {
    title: 'Dual Racing Borders',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a018', text: 'Frame In' },
    css: (c) => `.${c} {
  position: relative;
  padding: 12px 24px;
  background: #F4F5F7;
  color: #111012;
  border: 0;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}::before, .${c}::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  background: #E0313F;
  transition: width .28s cubic-bezier(.16,1,.3,1);
}
.${c}::before { top: 0; left: 0; }
.${c}::after { bottom: 0; right: 0; }
.${c}:hover::before, .${c}:hover::after { width: 100%; }
.${c}:active { background: #111012; color: #fff; }`,
  },
  {
    title: 'Sharp-to-Pill Morph',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a019', text: 'Morph Shape' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  border-radius: 0px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-radius .3s cubic-bezier(.16,1,.3,1), background .25s ease, transform .15s ease;
}
.${c}:hover { border-radius: 999px; background: #E0313F; padding: 12px 30px; }
.${c}:active { transform: scale(.92); }`,
  },
  {
    title: 'Tracking Flare Stretch',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a020', text: 'System' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #fff;
  color: #111012;
  border: 1px solid #111012;
  font: 700 12px/1 monospace;
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: letter-spacing .28s cubic-bezier(.16,1,.3,1), background .2s ease, color .2s ease;
}
.${c}:hover { letter-spacing: .28em; background: #111012; color: #fff; }
.${c}:active { transform: scale(.96); }`,
  },
  {
    title: '3D Flip Cube Button',
    category: 'buttons',
    trigger: 'hover + active',
    node: {
      tag: 'button',
      className: 'a021',
      children: [
        { tag: 'span', className: 'front', text: 'Front Face' },
        { tag: 'span', className: 'back', text: 'Back Face' },
      ],
    },
    css: (c) => `.${c} {
  position: relative;
  width: 150px;
  height: 40px;
  border: 0;
  background: transparent;
  perspective: 500px;
  cursor: pointer;
}
.${c} span {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  backface-visibility: hidden;
  transition: transform .38s cubic-bezier(.16,1,.3,1);
}
.${c} .front { background: #1B1C1F; color: #fff; transform: rotateX(0deg) translateZ(20px); }
.${c} .back { background: #E0313F; color: #fff; transform: rotateX(-90deg) translateZ(20px); }
.${c}:hover .front { transform: rotateX(90deg) translateZ(20px); }
.${c}:hover .back { transform: rotateX(0deg) translateZ(20px); }`,
  },
  {
    title: 'Diagonal Hazard Scroll',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a022', text: 'Caution Tape' },
    css: (c, k) => `.${c} {
  padding: 12px 24px;
  color: #fff;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  background: repeating-linear-gradient(-45deg, #1B1C1F 0 10px, #2A2C32 10px 20px);
  background-size: 28px 28px;
  cursor: pointer;
  transition: border-color .2s ease;
}
.${c}:hover {
  border-color: #E0313F;
  background-image: repeating-linear-gradient(-45deg, #E0313F 0 10px, #111012 10px 20px);
  animation: ${k} .8s linear infinite;
}
.${c}:active { transform: scale(.95); }
@keyframes ${k} { to { background-position: 28px 0; } }`,
  },
  {
    title: 'Radial Core Igniter',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a023', children: [{ tag: 'span', text: 'Center Blast' }] },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #E0313F;
  transform: translate(-50%,-50%) scale(0);
  transition: transform .35s cubic-bezier(.16,1,.3,1);
}
.${c} span { position: relative; z-index: 1; }
.${c}:hover::before { transform: translate(-50%,-50%) scale(18); }
.${c}:active { transform: scale(.94); }`,
  },
  {
    title: 'Razor Contrast Invert',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a024', text: 'Invert Fill' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: transparent;
  color: #111012;
  border: 1.5px solid #111012;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: background .18s ease, color .18s ease, transform .14s ease;
}
.${c}:hover { background: #111012; color: #fff; }
.${c}:active { background: #E0313F; border-color: #E0313F; transform: scale(.95); }`,
  },
  {
    title: 'Floating Text Depth',
    category: 'buttons',
    trigger: 'hover + active',
    node: { tag: 'button', className: 'a025', children: [{ tag: 'span', text: 'Elevate' }] },
    css: (c) => `.${c} {
  padding: 12px 26px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  border-radius: 6px;
  font: 700 12px/1 monospace;
  text-transform: uppercase;
  cursor: pointer;
  transition: box-shadow .22s ease, transform .22s ease;
}
.${c} span { display: inline-block; transition: transform .22s ease; }
.${c}:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(224,49,63,.35); }
.${c}:hover span { transform: translateY(-2px); color: #E0313F; }
.${c}:active { transform: translateY(1px); box-shadow: 0 3px 8px rgba(0,0,0,.2); }`,
  },

  // ═══════════════════════════════════════════════════════════════════════
  // 026 – 050: HOVER EFFECTS
  // ═══════════════════════════════════════════════════════════════════════
  {
    title: '3D Perspective Tilt',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a026', text: '3D TILT PLATE' },
    css: (c) => `.${c} {
  padding: 20px 24px;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  transform: perspective(500px) rotateX(0) rotateY(0);
  transition: transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease;
  cursor: pointer;
}
.${c}:hover {
  transform: perspective(500px) rotateX(12deg) rotateY(-12deg) scale(1.04);
  box-shadow: 12px 14px 28px rgba(224,49,63,.32);
}`,
  },
  {
    title: 'Spotlight Rim Halo',
    category: 'hover',
    trigger: 'hover',
    darkStage: true,
    node: { tag: 'div', className: 'a027', text: 'RIM HALO' },
    css: (c) => `.${c} {
  padding: 20px 26px;
  background: #181A1F;
  color: #CBD7D7;
  border: 1px solid rgba(255,255,255,.14);
  font: 700 12px/1 monospace;
  transition: border-color .25s ease, box-shadow .25s ease, color .25s ease;
  cursor: pointer;
}
.${c}:hover {
  color: #fff;
  border-color: #E0313F;
  box-shadow: inset 0 0 24px rgba(224,49,63,.35), 0 0 24px rgba(224,49,63,.25);
}`,
  },
  {
    title: 'Duotone Core Reveal',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a028', children: [{ tag: 'span', text: 'CHROMA' }] },
    css: (c) => `.${c} {
  padding: 18px 26px;
  background: #2C2E33;
  color: #fff;
  font: 700 13px/1 monospace;
  filter: grayscale(1);
  transition: filter .32s ease, background .32s ease, transform .25s ease;
  cursor: pointer;
}
.${c}:hover {
  filter: grayscale(0);
  background: linear-gradient(135deg, #E0313F, #111012);
  transform: scale(1.05);
}`,
  },
  {
    title: 'Crosshair Corner Spin',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a029',
      children: [
        { tag: 'span', className: 'x', text: '+' },
        { tag: 'span', text: 'AIM LOCK' },
      ],
    },
    css: (c) => `.${c} {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border: 1px solid #111012;
  font: 700 12px/1 monospace;
  cursor: crosshair;
}
.${c} .x {
  display: inline-block;
  font-size: 18px;
  color: #E0313F;
  transition: transform .35s cubic-bezier(.16,1,.3,1);
}
.${c}:hover .x { transform: rotate(135deg) scale(1.3); }`,
  },
  {
    title: 'Inner Grid Scale Zoom',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a030', children: [{ tag: 'div', className: 'inner', text: 'ZOOM FIELD' }] },
    css: (c) => `.${c} {
  overflow: hidden;
  border: 1px solid #111012;
  cursor: zoom-in;
}
.${c} .inner {
  padding: 18px 24px;
  background: radial-gradient(circle at 30% 30%, #E0313F 0, #1B1C1F 70%);
  color: #fff;
  font: 700 12px/1 monospace;
  transition: transform .42s cubic-bezier(.16,1,.3,1);
}
.${c}:hover .inner { transform: scale(1.18) rotate(2deg); }`,
  },
  {
    title: 'Triple Wave Underline',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a031',
      children: [
        { tag: 'span', text: 'WAVE LINK' },
        { tag: 'div', className: 'bars', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
      ],
    },
    css: (c) => `.${c} { display: inline-block; font: 700 13px/1 monospace; cursor: pointer; padding: 8px; }
.${c} .bars { display: flex; gap: 4px; margin-top: 6px; }
.${c} i { display: block; height: 3px; flex: 1; background: #111012; transform: scaleX(.35); transition: transform .25s ease, background .2s ease; }
.${c} i:nth-child(2) { transition-delay: 50ms; }
.${c} i:nth-child(3) { transition-delay: 100ms; }
.${c}:hover i { transform: scaleX(1); background: #E0313F; }`,
  },
  {
    title: 'Badge Elevation Pop',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a032', text: 'LEVITATE' },
    css: (c) => `.${c} {
  padding: 14px 24px;
  background: #fff;
  border: 1px solid rgba(17,16,18,.18);
  font: 700 12px/1 monospace;
  box-shadow: 0 2px 4px rgba(0,0,0,.06);
  transition: transform .25s cubic-bezier(.16,1,.3,1), box-shadow .25s ease, border-color .25s ease;
  cursor: pointer;
}
.${c}:hover {
  transform: translateY(-10px);
  border-color: #E0313F;
  box-shadow: 0 18px 28px rgba(17,16,18,.2);
}`,
  },
  {
    title: 'Split Gradient Text Sweep',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a033', text: 'CHROMATIC' },
    css: (c) => `.${c} {
  padding: 10px 14px;
  font: 900 22px/1 sans-serif;
  background: linear-gradient(90deg, #E0313F 50%, #111012 50%);
  background-size: 200% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  cursor: pointer;
  transition: background-position .38s cubic-bezier(.16,1,.3,1);
}
.${c}:hover { background-position: 0 0; }`,
  },
  {
    title: 'Blur-to-Crisp Focus',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a034', text: 'CALIBRATE' },
    css: (c) => `.${c} {
  padding: 14px 24px;
  background: #1B1C1F;
  color: #fff;
  font: 700 14px/1 monospace;
  letter-spacing: .16em;
  filter: blur(2.5px);
  opacity: .75;
  cursor: pointer;
  transition: filter .26s ease, opacity .26s ease, letter-spacing .26s ease;
}
.${c}:hover { filter: blur(0); opacity: 1; letter-spacing: .08em; color: #E0313F; }`,
  },
  {
    title: 'Orbiting Satellite',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a035', children: [{ tag: 'span', className: 'sat' }, { tag: 'span', text: 'ORBIT' }] },
    css: (c, k) => `.${c} {
  position: relative;
  padding: 16px 26px;
  border: 1px dashed rgba(17,16,18,.35);
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c} .sat {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #E0313F;
  transition: transform .4s ease;
}
.${c}:hover .sat { animation: ${k} 1.2s linear infinite; }
@keyframes ${k} {
  0% { top: -4px; left: -4px; }
  25% { top: -4px; left: calc(100% - 4px); }
  50% { top: calc(100% - 4px); left: calc(100% - 4px); }
  75% { top: calc(100% - 4px); left: -4px; }
  100% { top: -4px; left: -4px; }
}`,
  },
  {
    title: 'Horizontal Accordion Bar',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a036', text: 'STRETCH' },
    css: (c) => `.${c} {
  width: 110px;
  text-align: center;
  padding: 13px 0;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: width .32s cubic-bezier(.16,1,.3,1), background .22s ease;
}
.${c}:hover { width: 185px; background: #E0313F; }`,
  },
  {
    title: '3D Book Hinge Door',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a037',
      children: [
        { tag: 'div', className: 'cover', text: 'OPEN' },
        { tag: 'div', className: 'inside', text: 'CORE' },
      ],
    },
    css: (c) => `.${c} {
  position: relative;
  width: 120px;
  height: 46px;
  perspective: 420px;
  cursor: pointer;
}
.${c} .inside, .${c} .cover {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 12px/1 monospace;
}
.${c} .inside { background: #E0313F; color: #fff; }
.${c} .cover {
  background: #1B1C1F;
  color: #fff;
  transform-origin: left center;
  transition: transform .36s cubic-bezier(.16,1,.3,1);
}
.${c}:hover .cover { transform: rotateY(-125deg); }`,
  },
  {
    title: 'Prism RGB Split',
    category: 'hover',
    trigger: 'hover',
    darkStage: true,
    node: { tag: 'div', className: 'a038', text: 'PRISM' },
    css: (c) => `.${c} {
  padding: 12px 20px;
  font: 900 22px/1 monospace;
  color: #fff;
  cursor: pointer;
  transition: text-shadow .22s ease, transform .22s ease;
}
.${c}:hover {
  transform: scale(1.06);
  text-shadow: -4px 0 #E0313F, 4px 0 #38BDF8;
}`,
  },
  {
    title: 'Laser Scan Pass',
    category: 'hover',
    trigger: 'hover',
    darkStage: true,
    node: { tag: 'div', className: 'a039', text: 'SCANNING' },
    css: (c, k) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 18px 26px;
  border: 1px solid rgba(255,255,255,.22);
  color: #fff;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -10px;
  height: 3px;
  background: #E0313F;
  box-shadow: 0 0 12px #E0313F;
  opacity: 0;
}
.${c}:hover::after { opacity: 1; animation: ${k} .9s linear infinite; }
@keyframes ${k} { 0% { top: 0; } 100% { top: 100%; } }`,
  },
  {
    title: 'Diagonal Corner Peel',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a040', text: 'PEEL' },
    css: (c) => `.${c} {
  position: relative;
  padding: 18px 28px;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 0 0 0;
  border-color: transparent #E6E8EA #E0313F transparent;
  transition: border-width .24s cubic-bezier(.16,1,.3,1);
}
.${c}:hover::after { border-width: 18px 18px 0 0; border-color: #E0313F #E6E8EA transparent transparent; }`,
  },
  {
    title: 'Pendulum Tag Swing',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a041', text: 'SWING TAG' },
    css: (c, k) => `.${c} {
  padding: 12px 22px;
  background: #E0313F;
  color: #fff;
  font: 700 12px/1 monospace;
  transform-origin: top center;
  cursor: pointer;
}
.${c}:hover { animation: ${k} .75s ease-in-out; }
@keyframes ${k} {
  0%,100% { transform: rotate(0); }
  25% { transform: rotate(10deg); }
  50% { transform: rotate(-8deg); }
  75% { transform: rotate(4deg); }
}`,
  },
  {
    title: 'Shutter Stripes Wipe',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a042', children: [{ tag: 'span', text: 'BLIND WIPE' }] },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 16px 26px;
  background: #fff;
  color: #111012;
  border: 1px solid #111012;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, #111012 0 6px, transparent 6px 12px);
  transform: translateY(-100%);
  transition: transform .3s ease;
}
.${c} span { position: relative; z-index: 1; transition: color .2s ease; }
.${c}:hover::before { transform: translateY(0); }
.${c}:hover span { color: #E0313F; background: #111012; padding: 2px 6px; }`,
  },
  {
    title: 'Soft Levitation Card',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a043', text: 'FLOAT UP' },
    css: (c) => `.${c} {
  padding: 18px 26px;
  background: #fff;
  border-radius: 12px;
  font: 700 12px/1 monospace;
  box-shadow: 0 4px 10px rgba(0,0,0,.08);
  transition: transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease;
  cursor: pointer;
}
.${c}:hover { transform: translateY(-8px) scale(1.03); box-shadow: 0 20px 34px rgba(0,0,0,.18); }`,
  },
  {
    title: 'Target Concentric Contract',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a044', children: [{ tag: 'span', className: 'r1' }, { tag: 'span', className: 'dot' }] },
    css: (c) => `.${c} {
  position: relative;
  width: 58px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
}
.${c} .r1 {
  position: absolute;
  inset: 0;
  border: 2px solid #111012;
  border-radius: 50%;
  transition: transform .28s cubic-bezier(.16,1,.3,1), border-color .2s ease;
}
.${c} .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #E0313F;
  transition: transform .28s ease;
}
.${c}:hover .r1 { transform: scale(.6); border-color: #E0313F; }
.${c}:hover .dot { transform: scale(1.5); }`,
  },
  {
    title: 'Frosted Index Clear',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a045',
      children: [
        { tag: 'span', className: 'num', text: '08' },
        { tag: 'span', className: 'veil', text: 'HOVER' },
      ],
    },
    css: (c) => `.${c} {
  position: relative;
  width: 110px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #E0313F;
  color: #fff;
  font: 900 22px/1 monospace;
  overflow: hidden;
  cursor: pointer;
}
.${c} .veil {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(27,28,31,.92);
  font-size: 11px;
  letter-spacing: .12em;
  transition: opacity .28s ease, transform .28s ease;
}
.${c}:hover .veil { opacity: 0; transform: translateY(-100%); }`,
  },
  {
    title: 'Skewed Level Snap',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a046', text: 'SNAP LEVEL' },
    css: (c) => `.${c} {
  padding: 12px 22px;
  background: #111012;
  color: #fff;
  font: 700 12px/1 monospace;
  transform: rotate(-6deg) skewX(-6deg);
  transition: transform .24s cubic-bezier(.16,1,.3,1), background .2s ease;
  cursor: pointer;
}
.${c}:hover { transform: rotate(0) skewX(0) scale(1.08); background: #E0313F; }`,
  },
  {
    title: 'Stacked Deck Fan Out',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a047',
      children: [
        { tag: 'div', className: 'c1' },
        { tag: 'div', className: 'c2' },
        { tag: 'div', className: 'c3', text: 'DECK' },
      ],
    },
    css: (c) => `.${c} { position: relative; width: 90px; height: 54px; cursor: pointer; }
.${c} div {
  position: absolute;
  inset: 0;
  border: 1px solid #111012;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 11px/1 monospace;
  transition: transform .3s cubic-bezier(.16,1,.3,1);
}
.${c} .c1 { background: #E0313F; }
.${c} .c2 { background: #CBD7D7; }
.${c} .c3 { background: #1B1C1F; color: #fff; }
.${c}:hover .c1 { transform: translate(-12px, -6px) rotate(-10deg); }
.${c}:hover .c2 { transform: translate(0, -10px); }
.${c}:hover .c3 { transform: translate(12px, -4px) rotate(8deg); }`,
  },
  {
    title: 'Staggered Hover Bars',
    category: 'hover',
    trigger: 'hover',
    node: {
      tag: 'div',
      className: 'a048',
      children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
    },
    css: (c) => `.${c} { display: inline-flex; align-items: flex-end; gap: 5px; height: 40px; padding: 6px 14px; border: 1px solid #111012; cursor: pointer; }
.${c} span { width: 6px; height: 10px; background: #111012; transition: height .28s cubic-bezier(.16,1,.3,1), background .2s ease; }
.${c} span:nth-child(2) { transition-delay: 40ms; }
.${c} span:nth-child(3) { transition-delay: 80ms; }
.${c} span:nth-child(4) { transition-delay: 120ms; }
.${c}:hover span { background: #E0313F; }
.${c}:hover span:nth-child(1) { height: 26px; }
.${c}:hover span:nth-child(2) { height: 14px; }
.${c}:hover span:nth-child(3) { height: 28px; }
.${c}:hover span:nth-child(4) { height: 20px; }`,
  },
  {
    title: 'Marching Dashed Frame',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a049', text: 'DASH BORDER' },
    css: (c, k) => `.${c} {
  padding: 14px 22px;
  font: 700 12px/1 monospace;
  background-image: linear-gradient(90deg, #111012 50%, transparent 50%), linear-gradient(90deg, #111012 50%, transparent 50%), linear-gradient(0deg, #111012 50%, transparent 50%), linear-gradient(0deg, #111012 50%, transparent 50%);
  background-repeat: repeat-x, repeat-x, repeat-y, repeat-y;
  background-size: 12px 2px, 12px 2px, 2px 12px, 2px 12px;
  background-position: 0 0, 100% 100%, 0 100%, 100% 0;
  cursor: pointer;
}
.${c}:hover { animation: ${k} .45s linear infinite; color: #E0313F; }
@keyframes ${k} { to { background-position: 12px 0, calc(100% - 12px) 100%, 0 calc(100% - 12px), 100% 12px; } }`,
  },
  {
    title: 'Capsule Pill Unfold',
    category: 'hover',
    trigger: 'hover',
    node: { tag: 'div', className: 'a050', children: [{ tag: 'span', className: 'ic', text: '+' }, { tag: 'span', className: 'tx', text: 'UNFOLD' }] },
    css: (c) => `.${c} {
  display: inline-flex;
  align-items: center;
  width: 42px;
  height: 42px;
  padding: 0 14px;
  border-radius: 999px;
  background: #1B1C1F;
  color: #fff;
  overflow: hidden;
  white-space: nowrap;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: width .32s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${c} .ic { font-size: 16px; color: #E0313F; margin-right: 12px; flex-shrink: 0; }
.${c} .tx { opacity: 0; transition: opacity .2s ease; }
.${c}:hover { width: 128px; background: #E0313F; }
.${c}:hover .ic { color: #fff; }
.${c}:hover .tx { opacity: 1; }`,
  },

  // ═══════════════════════════════════════════════════════════════════════
  // 051 – 070: ACTIVE, CLICK & FOCUS INTERACTIONS
  // ═══════════════════════════════════════════════════════════════════════
  {
    title: 'Squish Compression',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a051', text: 'Hold Click' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  border-radius: 8px;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: transform .18s cubic-bezier(.16,1,.3,1), background .15s ease;
}
.${c}:hover { background: #2B2D33; }
.${c}:active { transform: scale(.92, .84); background: #E0313F; }`,
  },
  {
    title: 'Click Ripple Burst',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a052', text: 'Click Burst' },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  background: #111012;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 24px;
  height: 24px;
  background: rgba(224,49,63,.75);
  border-radius: 50%;
  transform: translate(-50%,-50%) scale(0);
  opacity: 1;
  transition: transform .45s ease, opacity .45s ease;
}
.${c}:active::after { transform: translate(-50%,-50%) scale(8); opacity: 0; transition: 0s; }`,
  },
  {
    title: 'Mechanical Switch Press',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a053', text: 'CAP LOCK' },
    css: (c) => `.${c} {
  padding: 12px 22px;
  background: #F4F5F7;
  color: #111012;
  border: 2px solid #111012;
  border-bottom-width: 7px;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: transform .08s ease, border-bottom-width .08s ease;
}
.${c}:active { transform: translateY(5px); border-bottom-width: 2px; background: #E0313F; color: #fff; }`,
  },
  {
    title: 'Strobe Click Invert',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a054', text: 'Tap Flash' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #fff;
  color: #111012;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: all .16s ease;
}
.${c}:hover { border-color: #E0313F; }
.${c}:active { background: #E0313F; color: #fff; box-shadow: 0 0 0 6px rgba(224,49,63,.25); }`,
  },
  {
    title: 'Interactive Toggle Pill',
    category: 'active',
    trigger: 'click toggle',
    node: {
      tag: 'label',
      className: 'a055',
      children: [
        { tag: 'input', type: 'checkbox', defaultChecked: true },
        { tag: 'span', className: 'track', children: [{ tag: 'span', className: 'thumb' }] },
      ],
    },
    css: (c) => `.${c} { display: inline-flex; cursor: pointer; }
.${c} input { position: absolute; opacity: 0; pointer-events: none; }
.${c} .track {
  width: 60px;
  height: 30px;
  padding: 3px;
  background: #1B1C1F;
  border-radius: 999px;
  transition: background .24s ease;
}
.${c} .thumb {
  display: block;
  width: 24px;
  height: 24px;
  background: #fff;
  border-radius: 50%;
  transition: transform .24s cubic-bezier(.16,1,.3,1);
}
.${c} input:checked + .track { background: #E0313F; }
.${c} input:checked + .track .thumb { transform: translateX(30px); }
.${c}:active .thumb { width: 28px; }`,
  },
  {
    title: 'Animated Checkmark Box',
    category: 'active',
    trigger: 'click toggle',
    node: {
      tag: 'label',
      className: 'a056',
      children: [
        { tag: 'input', type: 'checkbox', defaultChecked: true },
        { tag: 'span', className: 'box' },
        { tag: 'span', className: 'txt', text: 'VERIFIED' },
      ],
    },
    css: (c) => `.${c} { display: inline-flex; align-items: center; gap: 10px; font: 700 12px/1 monospace; cursor: pointer; }
.${c} input { position: absolute; opacity: 0; pointer-events: none; }
.${c} .box {
  position: relative;
  width: 24px;
  height: 24px;
  border: 2px solid #111012;
  transition: background .2s ease, border-color .2s ease, transform .15s ease;
}
.${c} .box::after {
  content: "";
  position: absolute;
  left: 7px;
  top: 2px;
  width: 6px;
  height: 12px;
  border: solid #fff;
  border-width: 0 2.5px 2.5px 0;
  transform: rotate(45deg) scale(0);
  transition: transform .2s cubic-bezier(.16,1,.3,1);
}
.${c} input:checked + .box { background: #E0313F; border-color: #E0313F; }
.${c} input:checked + .box::after { transform: rotate(45deg) scale(1); }
.${c}:active .box { transform: scale(.86); }`,
  },
  {
    title: 'Native Accordion Slide',
    category: 'active',
    trigger: 'click toggle',
    node: {
      tag: 'details',
      className: 'a057',
      children: [
        { tag: 'summary', text: 'Click to Expand' },
        { tag: 'p', text: 'Zero-JS CSS disclosure animation.' },
      ],
    },
    css: (c, k) => `.${c} { width: 200px; border: 1px solid #111012; background: #fff; font: 600 11px/1.4 monospace; }
.${c} summary { padding: 10px 12px; background: #1B1C1F; color: #fff; cursor: pointer; list-style: none; }
.${c}[open] summary { background: #E0313F; }
.${c} p { margin: 0; padding: 10px 12px; animation: ${k} .24s ease; }
@keyframes ${k} { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }`,
  },
  {
    title: 'Active Recoil Jitter',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a058', text: 'Trigger Shake' },
    css: (c, k) => `.${c} {
  padding: 12px 22px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}:active { background: #E0313F; animation: ${k} .24s linear infinite; }
@keyframes ${k} { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }`,
  },
  {
    title: 'Seal Stamp Slam',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a059', text: 'STAMP' },
    css: (c) => `.${c} {
  padding: 12px 26px;
  border: 2.5px solid #E0313F;
  color: #E0313F;
  background: transparent;
  font: 900 14px/1 monospace;
  letter-spacing: .14em;
  cursor: pointer;
  transition: transform .22s cubic-bezier(.16,1,.3,1), background .15s ease;
}
.${c}:hover { transform: scale(1.1); }
.${c}:active { transform: scale(.86) rotate(-4deg); background: #E0313F; color: #fff; }`,
  },
  {
    title: 'Notch Squeeze Press',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a060', text: 'CLAMP' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  clip-path: polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: transform .15s ease, box-shadow .15s ease;
}
.${c}:active { transform: scale(.9); box-shadow: inset 0 0 0 3px #E0313F; background: #E0313F; }`,
  },
  {
    title: 'Dual Ring Detonate',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a061', text: 'PULSE' },
    css: (c) => `.${c} {
  position: relative;
  padding: 12px 24px;
  background: #E0313F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #E0313F;
  opacity: 0;
  transition: transform .4s ease, opacity .4s ease;
}
.${c}:active::before { transform: scale(1.6, 1.8); opacity: 1; transition: 0s; }`,
  },
  {
    title: 'Focus Beam Input',
    category: 'active',
    trigger: 'click / focus',
    node: {
      tag: 'div',
      className: 'a062',
      children: [
        { tag: 'input', type: 'text', placeholder: 'Click & type...' },
        { tag: 'span', className: 'beam' },
      ],
    },
    css: (c) => `.${c} { position: relative; width: 180px; }
.${c} input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(17,16,18,.22);
  background: #fff;
  font: 600 12px/1 monospace;
  outline: none;
}
.${c} .beam {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0;
  height: 2.5px;
  background: #E0313F;
  transform: translateX(-50%);
  transition: width .28s cubic-bezier(.16,1,.3,1);
}
.${c} input:focus + .beam { width: 100%; }`,
  },
  {
    title: 'Radio Pulse Selector',
    category: 'active',
    trigger: 'click select',
    node: {
      tag: 'div',
      className: 'a063',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'r063', defaultChecked: true }, { tag: 'span', text: 'A' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'r063' }, { tag: 'span', text: 'B' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'r063' }, { tag: 'span', text: 'C' }] },
      ],
    },
    css: (c) => `.${c} { display: inline-flex; gap: 8px; }
.${c} label { cursor: pointer; }
.${c} input { position: absolute; opacity: 0; pointer-events: none; }
.${c} span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1.5px solid #111012;
  font: 700 12px/1 monospace;
  transition: all .22s cubic-bezier(.16,1,.3,1);
}
.${c} input:checked + span { background: #E0313F; color: #fff; border-color: #E0313F; transform: scale(1.1); }`,
  },
  {
    title: 'Hold-to-Charge Bar',
    category: 'active',
    trigger: 'hold click',
    node: { tag: 'button', className: 'a064', children: [{ tag: 'span', text: 'Hold Click' }] },
    css: (c) => `.${c} {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  cursor: pointer;
}
.${c}::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #E0313F;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.1s linear;
}
.${c} span { position: relative; z-index: 1; }
.${c}:active::before { transform: scaleX(1); }`,
  },
  {
    title: '3D Press Tilt Back',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a065', text: 'TILT PRESS' },
    css: (c) => `.${c} {
  padding: 14px 24px;
  background: #111012;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  transform: perspective(400px) rotateX(0);
  transform-origin: bottom;
  cursor: pointer;
  transition: transform .16s ease, background .16s ease;
}
.${c}:active { transform: perspective(400px) rotateX(-18deg); background: #E0313F; }`,
  },
  {
    title: 'Pinch Bracket Snap',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a066', text: 'PINCH' },
    css: (c) => `.${c} {
  padding: 12px 26px;
  background: #fff;
  color: #111012;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  letter-spacing: .16em;
  cursor: pointer;
  transition: all .14s ease;
}
.${c}:active { letter-spacing: 0; background: #111012; color: #E0313F; transform: scaleX(.88); }`,
  },
  {
    title: 'Ink Core Blast',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a067', text: 'DETONATE' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #E0313F;
  color: #fff;
  border: 0;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: box-shadow .16s ease, transform .12s ease;
}
.${c}:active { transform: scale(.94); box-shadow: 0 0 0 8px rgba(17,16,18,.22); }`,
  },
  {
    title: 'Elastic Pill Rebound',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a068', text: 'SPRING' },
    css: (c) => `.${c} {
  padding: 12px 28px;
  background: #1B1C1F;
  color: #fff;
  border: 0;
  border-radius: 999px;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: transform .35s cubic-bezier(.34,1.56,.64,1), background .2s ease;
}
.${c}:hover { transform: scale(1.08); }
.${c}:active { transform: scale(.82); background: #E0313F; }`,
  },
  {
    title: 'Shutter Snap Press',
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: 'a069', text: 'SHUTTER' },
    css: (c) => `.${c} {
  padding: 12px 24px;
  background: #fff;
  color: #111012;
  border: 2px solid #111012;
  font: 700 12px/1 monospace;
  cursor: pointer;
  transition: box-shadow .12s ease;
}
.${c}:active { box-shadow: inset 0 18px 0 #E0313F, inset 0 -18px 0 #E0313F; color: #fff; }`,
  },
  {
    title: 'Segmented Tab Switch',
    category: 'active',
    trigger: 'click tabs',
    node: {
      tag: 'div',
      className: 'a070',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 't070', defaultChecked: true }, { tag: 'span', text: '2D' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 't070' }, { tag: 'span', text: '3D' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 't070' }, { tag: 'span', text: 'GL' }] },
      ],
    },
    css: (c) => `.${c} { display: inline-flex; background: #D8DCE0; padding: 3px; border-radius: 6px; }
.${c} label { cursor: pointer; }
.${c} input { position: absolute; opacity: 0; pointer-events: none; }
.${c} span { display: block; padding: 8px 14px; font: 700 11px/1 monospace; border-radius: 4px; transition: all .2s ease; }
.${c} input:checked + span { background: #1B1C1F; color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); }`,
  },

  // ═══════════════════════════════════════════════════════════════════════
  // 071 – 085: CURSORS & POINTER STATES
  // ═══════════════════════════════════════════════════════════════════════
  {
    title: 'Crosshair Radar Zone',
    category: 'cursors',
    trigger: 'cursor: crosshair',
    darkStage: true,
    node: { tag: 'div', className: 'a071', text: 'CROSSHAIR AIM' },
    css: (c, k) => `.${c} {
  position: relative;
  padding: 20px 26px;
  border: 1px solid rgba(255,255,255,.25);
  color: #fff;
  font: 700 11px/1 monospace;
  cursor: crosshair;
  overflow: hidden;
}
.${c}:hover { border-color: #E0313F; color: #E0313F; }
.${c}:hover::after {
  content: "";
  position: absolute;
  inset: -40%;
  background: conic-gradient(from 0deg, transparent 70%, rgba(224,49,63,.25));
  animation: ${k} 1.4s linear infinite;
}
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Grab & Drag Grip',
    category: 'cursors',
    trigger: 'cursor: grab / grabbing',
    node: { tag: 'div', className: 'a072', text: ':: DRAG HANDLE ::' },
    css: (c) => `.${c} {
  padding: 14px 22px;
  background: #fff;
  border: 1px solid #111012;
  font: 700 11px/1 monospace;
  cursor: grab;
  transition: transform .16s ease, box-shadow .16s ease;
}
.${c}:hover { box-shadow: 0 8px 16px rgba(0,0,0,.14); transform: translateY(-2px); }
.${c}:active { cursor: grabbing; transform: scale(1.04) rotate(1.5deg); background: #E0313F; color: #fff; }`,
  },
  {
    title: 'Custom SVG Red Reticle',
    category: 'cursors',
    trigger: 'custom svg cursor',
    node: { tag: 'div', className: 'a073', text: 'CUSTOM CURSOR' },
    css: (c) => `.${c} {
  padding: 18px 24px;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8' fill='none' stroke='%23E0313F' stroke-width='2'/%3E%3Ccircle cx='12' cy='12' r='2' fill='%23E0313F'/%3E%3C/svg%3E") 12 12, crosshair;
  transition: background .2s ease;
}
.${c}:hover { background: #E0313F; }`,
  },
  {
    title: 'Zoom-In Specimen Lens',
    category: 'cursors',
    trigger: 'cursor: zoom-in',
    node: { tag: 'div', className: 'a074', text: 'MAGNIFY 1.25x' },
    css: (c) => `.${c} {
  padding: 16px 24px;
  background: #fff;
  border: 1px solid #111012;
  font: 700 12px/1 monospace;
  cursor: zoom-in;
  transition: transform .3s cubic-bezier(.16,1,.3,1);
}
.${c}:hover { transform: scale(1.2); border-color: #E0313F; color: #E0313F; }
.${c}:active { cursor: zoom-out; transform: scale(.96); }`,
  },
  {
    title: 'Cell Matrix Highlight',
    category: 'cursors',
    trigger: 'cursor: cell',
    node: {
      tag: 'div',
      className: 'a075',
      children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
    },
    css: (c) => `.${c} { display: inline-grid; grid-template-columns: repeat(4, 24px); gap: 4px; cursor: cell; }
.${c} span { height: 24px; background: #1B1C1F; transition: background .15s ease, transform .15s ease; }
.${c} span:hover { background: #E0313F; transform: scale(1.22); }`,
  },
  {
    title: 'Progress Orbital Zone',
    category: 'cursors',
    trigger: 'cursor: progress',
    node: { tag: 'div', className: 'a076', children: [{ tag: 'span', className: 'sp' }, { tag: 'span', text: 'PROCESSING' }] },
    css: (c, k) => `.${c} {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border: 1px solid #111012;
  font: 700 11px/1 monospace;
  cursor: progress;
}
.${c} .sp { width: 14px; height: 14px; border: 2px solid #D8DCE0; border-top-color: #E0313F; border-radius: 50%; }
.${c}:hover .sp { animation: ${k} .65s linear infinite; }
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Text Beam Insertion',
    category: 'cursors',
    trigger: 'cursor: text',
    node: { tag: 'div', className: 'a077', children: [{ tag: 'span', text: 'const ready = true' }, { tag: 'span', className: 'bar' }] },
    css: (c, k) => `.${c} {
  display: inline-flex;
  align-items: center;
  padding: 12px 18px;
  background: #1B1C1F;
  color: #fff;
  font: 600 12px/1 monospace;
  cursor: text;
}
.${c} .bar { width: 2px; height: 15px; background: #E0313F; margin-left: 4px; opacity: 0; }
.${c}:hover .bar { animation: ${k} .8s steps(2) infinite; }
@keyframes ${k} { 0%,100% { opacity: 1; } 50% { opacity: 0; } }`,
  },
  {
    title: '4-Way Move Anchor',
    category: 'cursors',
    trigger: 'cursor: move',
    node: { tag: 'div', className: 'a078', text: '< MOVE NODE >' },
    css: (c) => `.${c} {
  padding: 14px 20px;
  background: #fff;
  border: 1.5px dashed #111012;
  font: 700 11px/1 monospace;
  cursor: move;
  transition: transform .2s ease, border-color .2s ease;
}
.${c}:hover { border-style: solid; border-color: #E0313F; transform: scale(1.06); }`,
  },
  {
    title: 'Locked Restricted Guard',
    category: 'cursors',
    trigger: 'cursor: not-allowed',
    node: { tag: 'div', className: 'a079', text: 'LOCKED ZONE' },
    css: (c, k) => `.${c} {
  padding: 14px 22px;
  background: #D8DCE0;
  color: #4D4A4E;
  border: 1px solid rgba(17,16,18,.2);
  font: 700 12px/1 monospace;
  cursor: not-allowed;
}
.${c}:hover { color: #E0313F; border-color: #E0313F; animation: ${k} .32s ease; }
@keyframes ${k} { 0%,100% { transform: translateX(0); } 30% { transform: translateX(-5px); } 65% { transform: translateX(5px); } }`,
  },
  {
    title: 'Split EW-Resize Rail',
    category: 'cursors',
    trigger: 'cursor: ew-resize',
    node: { tag: 'div', className: 'a080', children: [{ tag: 'span' }, { tag: 'span' }] },
    css: (c) => `.${c} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 72px;
  height: 44px;
  background: #1B1C1F;
  cursor: ew-resize;
  transition: gap .22s ease;
}
.${c} span { width: 3px; height: 22px; background: #fff; transition: background .2s ease, height .2s ease; }
.${c}:hover { gap: 12px; }
.${c}:hover span { background: #E0313F; height: 28px; }`,
  },
  {
    title: 'Copy Duplicate Layer',
    category: 'cursors',
    trigger: 'cursor: copy',
    node: { tag: 'div', className: 'a081', text: 'DUPLICATE' },
    css: (c) => `.${c} {
  padding: 14px 22px;
  background: #fff;
  border: 1px solid #111012;
  font: 700 12px/1 monospace;
  cursor: copy;
  transition: box-shadow .24s ease, transform .24s ease;
}
.${c}:hover { transform: translate(-4px, -4px); box-shadow: 6px 6px 0 #CBD7D7, 12px 12px 0 #E0313F; }`,
  },
  {
    title: 'Context Menu Trigger',
    category: 'cursors',
    trigger: 'cursor: context-menu',
    node: { tag: 'div', className: 'a082', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c) => `.${c} {
  display: inline-flex;
  flex-direction: column;
  gap: 5px;
  padding: 12px 16px;
  border: 1px solid #111012;
  cursor: context-menu;
}
.${c} span { width: 26px; height: 2.5px; background: #111012; transition: width .22s ease, background .2s ease; }
.${c}:hover span { background: #E0313F; }
.${c}:hover span:nth-child(2) { width: 18px; }
.${c}:hover span:nth-child(3) { width: 12px; }`,
  },
  {
    title: 'Alias Jump Link',
    category: 'cursors',
    trigger: 'cursor: alias',
    node: { tag: 'div', className: 'a083', text: 'SHORTCUT /->' },
    css: (c) => `.${c} {
  padding: 12px 20px;
  background: #1B1C1F;
  color: #fff;
  font: 700 12px/1 monospace;
  cursor: alias;
  transition: transform .2s ease, background .2s ease;
}
.${c}:hover { transform: translate(4px, -4px); background: #E0313F; }`,
  },
  {
    title: 'Help Spec Beacon',
    category: 'cursors',
    trigger: 'cursor: help',
    node: { tag: 'div', className: 'a084', text: '?' },
    css: (c) => `.${c} {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #1B1C1F;
  color: #fff;
  font: 900 16px/1 monospace;
  cursor: help;
  transition: transform .24s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${c}:hover { transform: scale(1.18) rotate(12deg); background: #E0313F; }`,
  },
  {
    title: 'Vertical NS-Resize Track',
    category: 'cursors',
    trigger: 'cursor: ns-resize',
    node: { tag: 'div', className: 'a085', children: [{ tag: 'span', className: 'bead' }] },
    css: (c) => `.${c} {
  width: 26px;
  height: 54px;
  padding: 4px;
  border: 1.5px solid #111012;
  border-radius: 999px;
  display: flex;
  justify-content: center;
  cursor: ns-resize;
}
.${c} .bead {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #111012;
  transition: transform .28s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${c}:hover .bead { transform: translateY(30px); background: #E0313F; }`,
  },

  // ═══════════════════════════════════════════════════════════════════════
  // 086 – 100: LOADERS, TEXT & CONTINUOUS MOTION
  // ═══════════════════════════════════════════════════════════════════════
  {
    title: 'Counter-Orbit Dual Rings',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a086', children: [{ tag: 'span' }] },
    css: (c, k) => `.${c} {
  position: relative;
  width: 48px;
  height: 48px;
  border: 3px solid transparent;
  border-top-color: #111012;
  border-right-color: #111012;
  border-radius: 50%;
  animation: ${k} 1.1s linear infinite;
}
.${c} span {
  position: absolute;
  inset: 7px;
  border: 3px solid transparent;
  border-bottom-color: #E0313F;
  border-left-color: #E0313F;
  border-radius: 50%;
  animation: ${k} .75s linear infinite reverse;
}
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Harmonic Audio Bars',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a087', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; align-items: center; gap: 5px; height: 40px; }
.${c} i { width: 5px; height: 14px; background: #111012; animation: ${k} 1s ease-in-out infinite; }
.${c} i:nth-child(2) { animation-delay: .12s; background: #E0313F; }
.${c} i:nth-child(3) { animation-delay: .24s; }
.${c} i:nth-child(4) { animation-delay: .36s; background: #E0313F; }
.${c} i:nth-child(5) { animation-delay: .48s; }
@keyframes ${k} { 0%,100% { height: 10px; } 50% { height: 36px; } }`,
  },
  {
    title: 'Morphing Polygon Core',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a088' },
    css: (c, k) => `.${c} {
  width: 46px;
  height: 46px;
  background: #E0313F;
  animation: ${k} 3s ease-in-out infinite;
}
@keyframes ${k} {
  0%,100% { clip-path: polygon(50% 0,100% 50%,50% 100%,0 50%); transform: rotate(0deg); }
  50% { clip-path: polygon(20% 0,80% 0,100% 100%,0 100%); transform: rotate(180deg); background: #111012; }
}`,
  },
  {
    title: 'Telemetry Radar Ping',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a089', children: [{ tag: 'span' }] },
    css: (c, k) => `.${c} {
  position: relative;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #E0313F;
}
.${c} span {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid #E0313F;
  animation: ${k} 1.6s cubic-bezier(.16,1,.3,1) infinite;
}
@keyframes ${k} { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(3.2); opacity: 0; } }`,
  },
  {
    title: 'Kinetic Sphere Trio',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a090', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; gap: 8px; }
.${c} i { width: 11px; height: 11px; border-radius: 50%; background: #111012; animation: ${k} .9s ease-in-out infinite; }
.${c} i:nth-child(2) { animation-delay: .15s; background: #E0313F; }
.${c} i:nth-child(3) { animation-delay: .3s; }
@keyframes ${k} { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }`,
  },
  {
    title: 'CSS Typewriter Reveal',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a091', text: 'MONS_KERNEL();' },
    css: (c, k) => `.${c} {
  width: 0;
  overflow: hidden;
  white-space: nowrap;
  border-right: 2px solid #E0313F;
  color: #fff;
  font: 700 13px/1.2 monospace;
  animation: ${k} 2.8s steps(14) infinite;
}
@keyframes ${k} { 0%,15% { width: 0; } 65%,90% { width: 14ch; } 100% { width: 0; } }`,
  },
  {
    title: 'Gradient Shimmer Text',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a092', text: 'FIELD SYSTEM' },
    css: (c, k) => `.${c} {
  font: 900 18px/1 sans-serif;
  letter-spacing: .08em;
  background: linear-gradient(90deg, #4D4A4E, #fff, #E0313F, #4D4A4E);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ${k} 2.4s linear infinite;
}
@keyframes ${k} { to { background-position: -250% 0; } }`,
  },
  {
    title: 'Isometric 3D Wire Cube',
    category: 'motion',
    trigger: 'loop',
    node: {
      tag: 'div',
      className: 'a093',
      children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
    },
    css: (c, k) => `.${c} {
  position: relative;
  width: 34px;
  height: 34px;
  transform-style: preserve-3d;
  animation: ${k} 4s linear infinite;
}
.${c} span {
  position: absolute;
  inset: 0;
  border: 2px solid #111012;
  background: rgba(224,49,63,.16);
}
.${c} span:nth-child(1) { transform: translateZ(17px); }
.${c} span:nth-child(2) { transform: rotateY(90deg) translateZ(17px); }
.${c} span:nth-child(3) { transform: rotateY(180deg) translateZ(17px); }
.${c} span:nth-child(4) { transform: rotateY(-90deg) translateZ(17px); }
@keyframes ${k} {
  0% { transform: rotateX(-20deg) rotateY(0); }
  100% { transform: rotateX(-20deg) rotateY(360deg); }
}`,
  },
  {
    title: 'Marquee Ticker Ribbon',
    category: 'motion',
    trigger: 'loop + hover pause',
    node: { tag: 'div', className: 'a094', children: [{ tag: 'span', text: 'HTML • CSS • ANIMATION • MONS • HTML • CSS •' }] },
    css: (c, k) => `.${c} {
  width: 190px;
  overflow: hidden;
  background: #1B1C1F;
  color: #fff;
  padding: 10px 0;
  font: 700 11px/1 monospace;
  white-space: nowrap;
}
.${c} span { display: inline-block; animation: ${k} 5s linear infinite; }
.${c}:hover span { animation-play-state: paused; color: #E0313F; }
@keyframes ${k} { from { transform: translateX(0); } to { transform: translateX(-50%); } }`,
  },
  {
    title: 'Organic Liquid Blob',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a095' },
    css: (c, k) => `.${c} {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #E0313F, #1B1C1F);
  animation: ${k} 4.2s ease-in-out infinite;
}
@keyframes ${k} {
  0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(90deg); }
}`,
  },
  {
    title: 'Domino Flip Cascade',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a096', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; gap: 6px; perspective: 300px; }
.${c} i { width: 12px; height: 30px; background: #1B1C1F; animation: ${k} 1.6s ease-in-out infinite; }
.${c} i:nth-child(2) { animation-delay: .15s; background: #E0313F; }
.${c} i:nth-child(3) { animation-delay: .3s; }
.${c} i:nth-child(4) { animation-delay: .45s; background: #E0313F; }
@keyframes ${k} { 0%,100% { transform: rotateY(0); } 50% { transform: rotateY(180deg); } }`,
  },
  {
    title: 'Cyber Glitch Heading',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a097', text: 'GLITCH' },
    css: (c, k) => `.${c} {
  position: relative;
  font: 900 22px/1 monospace;
  color: #fff;
  letter-spacing: .1em;
  animation: ${k} 2.2s steps(2) infinite;
}
@keyframes ${k} {
  0%,80%,100% { text-shadow: none; transform: none; }
  84% { text-shadow: -3px 0 #E0313F, 3px 0 #38BDF8; transform: skewX(6deg); }
  90% { text-shadow: 3px 0 #E0313F, -3px 0 #38BDF8; transform: translateX(-2px); }
}`,
  },
  {
    title: 'Barcode Laser Sweep',
    category: 'motion',
    trigger: 'loop',
    node: {
      tag: 'div',
      className: 'a098',
      children: [{ tag: 'div', className: 'bars', text: '|| ||| | |||| ||' }, { tag: 'span', className: 'beam' }],
    },
    css: (c, k) => `.${c} { position: relative; padding: 10px 16px; background: #fff; border: 1px solid #111012; overflow: hidden; }
.${c} .bars { font: 900 18px/1 monospace; letter-spacing: 1px; color: #111012; }
.${c} .beam {
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: #E0313F;
  box-shadow: 0 0 8px #E0313F;
  animation: ${k} 1.4s ease-in-out infinite alternate;
}
@keyframes ${k} { from { top: 2px; } to { top: calc(100% - 4px); } }`,
  },
  {
    title: 'Helix Wave Sequence',
    category: 'motion',
    trigger: 'loop',
    node: {
      tag: 'div',
      className: 'a099',
      children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }],
    },
    css: (c, k) => `.${c} { display: inline-flex; align-items: center; gap: 7px; height: 42px; }
.${c} i { width: 8px; height: 8px; border-radius: 50%; background: #111012; animation: ${k} 1.1s ease-in-out infinite; }
.${c} i:nth-child(even) { background: #E0313F; }
.${c} i:nth-child(2) { animation-delay: .1s; }
.${c} i:nth-child(3) { animation-delay: .2s; }
.${c} i:nth-child(4) { animation-delay: .3s; }
.${c} i:nth-child(5) { animation-delay: .4s; }
.${c} i:nth-child(6) { animation-delay: .5s; }
@keyframes ${k} { 0%,100% { transform: translateY(-10px) scale(.8); } 50% { transform: translateY(10px) scale(1.15); } }`,
  },
  {
    title: 'MONS Emblem Pulse',
    category: 'motion',
    trigger: 'loop + hover',
    node: {
      tag: 'div',
      className: 'a100',
      children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
    },
    css: (c, k) => `.${c} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 12px 20px;
  background: #1B1C1F;
  clip-path: polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);
  cursor: pointer;
}
.${c} span {
  width: 6px;
  height: 16px;
  background: #E0313F;
  transform: skewX(-20deg);
  animation: ${k} 1.2s ease-in-out infinite;
}
.${c} span:nth-child(2) { animation-delay: .16s; }
.${c} span:nth-child(3) { animation-delay: .32s; }
.${c}:hover span { background: #fff; }
@keyframes ${k} { 0%,100% { transform: skewX(-20deg) scaleY(.7); } 50% { transform: skewX(-20deg) scaleY(1.25); } }`,
  },
];

const COMBINED_SPECS = [...RAW_SPECS, ...EXTRA_SPECS_200];

export const HTML_ANIMATIONS: HtmlAnimationItem[] = COMBINED_SPECS.map((spec, idx) => {
  const num = idx + 1;
  const id = String(num).padStart(3, '0');
  const cls = `a${id}`;
  const kf = `kf${id}`;
  return {
    id,
    num,
    title: spec.title,
    category: spec.category,
    trigger: spec.trigger,
    darkStage: spec.darkStage,
    node: spec.node,
    html: nodesToHtml(spec.node),
    css: spec.css(cls, kf),
  };
});

export const ALL_ANIMATIONS_CSS = HTML_ANIMATIONS.map((a) => a.css).join('\n');
