import type { RawUiverseSpec } from './uiverseTypes';

export const UIVERSE_PART_1: RawUiverseSpec[] = [
  /* ══════════════════════════════════════════════════
     01. BUTTONS (12 Unique Uiverse-style Buttons)
     ══════════════════════════════════════════════════ */
  {
    title: 'Cyberpunk Glitch Slice Button',
    category: 'buttons',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', text: 'CYBER_RUN', children: [{ tag: 'span', text: 'CYBER_RUN' }] },
    css: (c, k) => `
.${c}{position:relative;padding:14px 30px;font:700 13px/1 "JB Mono",monospace;letter-spacing:.14em;color:#fff;background:linear-gradient(45deg,transparent 6%,#FF013C 6%);border:0;box-shadow:5px 0 0 #00E6F6;cursor:pointer;overflow:hidden}
.${c} span{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(45deg,transparent 6%,#FF013C 6%);text-shadow:-2px -2px 0 #F8F005,2px 2px 0 #00E6F6;clip-path:inset(50% 0 50% 0);opacity:0;pointer-events:none}
.${c}:hover span{opacity:1;animation:${k} 0.45s steps(2) infinite}
@keyframes ${k}{0%{clip-path:inset(15% 0 65% 0);transform:translate(-4px,1px)}50%{clip-path:inset(55% 0 18% 0);transform:translate(4px,-2px)}100%{clip-path:inset(32% 0 42% 0);transform:translate(-2px,2px)}}`,
  },
  {
    title: '3D Tactile Arcade Push',
    category: 'buttons',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover & Press',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'PRESS START' }] },
    css: (c) => `
.${c}{background:#991B1B;border:0;border-radius:12px;padding:0;cursor:pointer;outline-offset:4px}
.${c} span{display:block;padding:13px 28px;border-radius:12px;font:700 13px/1 "Sora",sans-serif;letter-spacing:.08em;background:#EF4444;color:#fff;transform:translateY(-6px);transition:transform 250ms cubic-bezier(.3,.7,.4,1)}
.${c}:hover span{transform:translateY(-8px)}
.${c}:active span{transform:translateY(-2px);transition:transform 40ms}`,
  },
  {
    title: 'Rotating Conic Neon Beam',
    category: 'buttons',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Continuous + Hover',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'SYNTH CORE' }] },
    css: (c, k) => `
.${c}{position:relative;padding:2px;border-radius:10px;border:0;background:transparent;overflow:hidden;cursor:pointer}
.${c}::before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,transparent 0 250deg,#38BDF8 300deg,#E0313F 360deg);animation:${k} 2.6s linear infinite}
.${c} span{position:relative;display:block;padding:12px 26px;border-radius:8px;background:#111319;color:#F8FAFC;font:700 12px/1 "JB Mono",monospace;letter-spacing:.12em;transition:background .2s}
.${c}:hover span{background:#181D29}
@keyframes ${k}{to{transform:rotate(360deg)}}`,
  },
  {
    title: 'Brutalist Offset Block',
    category: 'buttons',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover & Active',
    node: { tag: 'button', type: 'button', text: 'DEPLOY NOW' },
    css: (c) => `
.${c}{padding:12px 24px;font:700 13px/1 "JB Mono",monospace;color:#111;background:#FDE047;border:2.5px solid #111;border-radius:6px;box-shadow:5px 5px 0 #111;cursor:pointer;transition:transform .14s,box-shadow .14s}
.${c}:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 #111}
.${c}:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}`,
  },
  {
    title: 'Liquid Bubble Fill',
    category: 'buttons',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'LIQUID WAVE' }] },
    css: (c) => `
.${c}{position:relative;padding:13px 28px;border:2px solid #22D3EE;border-radius:999px;background:transparent;color:#22D3EE;font:700 12px/1 "JB Mono",monospace;letter-spacing:.1em;overflow:hidden;cursor:pointer;transition:color .35s}
.${c}::before{content:"";position:absolute;left:50%;bottom:-140%;width:160%;aspect-ratio:1;border-radius:42%;background:#22D3EE;transform:translateX(-50%) rotate(0deg);transition:bottom .55s ease,transform .6s ease}
.${c} span{position:relative;z-index:1}
.${c}:hover{color:#0B1120}
.${c}:hover::before{bottom:-35%;transform:translateX(-50%) rotate(140deg)}`,
  },
  {
    title: 'Corner Bracket Laser',
    category: 'buttons',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'TARGET LOCK' }] },
    css: (c) => `
.${c}{position:relative;padding:14px 30px;background:rgba(224,49,63,.08);color:#F8FAFC;border:0;font:700 12px/1 "JB Mono",monospace;letter-spacing:.14em;cursor:pointer}
.${c}::before,.${c}::after{content:"";position:absolute;width:12px;height:12px;border:2px solid #E0313F;transition:all .26s cubic-bezier(.2,.8,.2,1)}
.${c}::before{top:0;left:0;border-right:0;border-bottom:0}
.${c}::after{bottom:0;right:0;border-left:0;border-top:0}
.${c}:hover::before,.${c}:hover::after{width:100%;height:100%}`,
  },
  {
    title: 'Neumorphic Soft Press',
    category: 'buttons',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover & Press',
    node: { tag: 'button', type: 'button', text: 'SOFT TOUCH' },
    css: (c) => `
.${c}{padding:14px 28px;border:0;border-radius:14px;background:#E6E8EA;color:#1F2937;font:700 12px/1 "Sora",sans-serif;letter-spacing:.08em;box-shadow:6px 6px 12px #c2c5c8,-6px -6px 12px #ffffff;cursor:pointer;transition:all .2s}
.${c}:hover{color:#E0313F}
.${c}:active{box-shadow:inset 4px 4px 9px #c2c5c8,inset -4px -4px 9px #ffffff}`,
  },
  {
    title: 'Holographic Foil Sweep',
    category: 'buttons',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', text: 'PRISM SHINE' },
    css: (c) => `
.${c}{position:relative;padding:13px 28px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:linear-gradient(120deg,#1E1B4B,#312E81,#4C1D95);color:#fff;font:700 12px/1 "Sora",sans-serif;letter-spacing:.1em;overflow:hidden;cursor:pointer;transition:transform .2s}
.${c}::after{content:"";position:absolute;top:-50%;left:-60%;width:45%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(25deg);transition:left .55s ease}
.${c}:hover{transform:translateY(-2px)}
.${c}:hover::after{left:130%}`,
  },
  {
    title: 'Magnetic Split Text',
    category: 'buttons',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'EXPLORE' }, { tag: 'i', text: 'GO →' }] },
    css: (c) => `
.${c}{position:relative;width:152px;height:44px;border:2px solid #111012;background:#111012;color:#fff;overflow:hidden;cursor:pointer;font:700 12px/40px "JB Mono",monospace;letter-spacing:.12em}
.${c} span,.${c} i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.${c} i{background:#E0313F;transform:translateY(100%)}
.${c}:hover span{transform:translateY(-100%)}
.${c}:hover i{transform:translateY(0)}`,
  },
  {
    title: 'Pulse Radar Beacon',
    category: 'buttons',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Auto Pulse',
    node: { tag: 'button', type: 'button', text: 'LIVE SIGNAL' },
    css: (c, k) => `
.${c}{position:relative;padding:13px 26px;border-radius:999px;border:0;background:#10B981;color:#052E16;font:700 12px/1 "JB Mono",monospace;letter-spacing:.1em;cursor:pointer}
.${c}::after{content:"";position:absolute;inset:0;border-radius:999px;border:2px solid #10B981;animation:${k} 1.8s ease-out infinite}
@keyframes ${k}{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.42,1.75);opacity:0}}`,
  },
  {
    title: 'Dual Skew Shutter',
    category: 'buttons',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: 'SHUTTER FX' }] },
    css: (c) => `
.${c}{position:relative;padding:13px 28px;border:1.5px solid #111012;background:transparent;color:#111012;font:700 12px/1 "JB Mono",monospace;letter-spacing:.1em;overflow:hidden;cursor:pointer;transition:color .3s}
.${c}::before,.${c}::after{content:"";position:absolute;top:0;width:55%;height:100%;background:#111012;transform:skewX(-22deg);transition:transform .32s ease;z-index:0}
.${c}::before{left:-68%}
.${c}::after{right:-68%}
.${c} span{position:relative;z-index:1}
.${c}:hover{color:#fff}
.${c}:hover::before{transform:skewX(-22deg) translateX(128%)}
.${c}:hover::after{transform:skewX(-22deg) translateX(-128%)}`,
  },
  {
    title: 'Elastic Jelly Pill',
    category: 'buttons',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover',
    node: { tag: 'button', type: 'button', text: 'BOUNCE IT' },
    css: (c, k) => `
.${c}{padding:13px 28px;border-radius:999px;border:0;background:linear-gradient(135deg,#F43F5E,#FB923C);color:#fff;font:700 13px/1 "Sora",sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(244,63,94,.38)}
.${c}:hover{animation:${k} .55s ease}
@keyframes ${k}{0%{transform:scale(1,1)}30%{transform:scale(1.18,.84)}55%{transform:scale(.9,1.12)}75%{transform:scale(1.06,.95)}100%{transform:scale(1,1)}}`,
  },

  /* ══════════════════════════════════════════════════
     02. CHECKBOXES (12 Unique Interactive Checkboxes)
     ══════════════════════════════════════════════════ */
  {
    title: 'Elastic Pop Checkmark',
    category: 'checkboxes',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Check',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }, { tag: 'small', text: 'Verified' }] },
    css: (c, k) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:600 13px/1 "Sora",sans-serif;color:#111}
.${c} input{display:none}
.${c} span{position:relative;width:26px;height:26px;border-radius:7px;border:2px solid #94A3B8;background:#fff;transition:all .2s}
.${c} span::after{content:"";position:absolute;left:8px;top:3px;width:6px;height:13px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg) scale(0);transition:transform .2s cubic-bezier(.2,1.4,.4,1)}
.${c} input:checked + span{background:#10B981;border-color:#10B981;animation:${k} .38s ease}
.${c} input:checked + span::after{transform:rotate(45deg) scale(1)}
@keyframes ${k}{0%{transform:scale(1)}40%{transform:scale(1.22,.82)}100%{transform:scale(1)}}`,
  },
  {
    title: 'Neon Cyber Lock Box',
    category: 'checkboxes',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Click Check',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }, { tag: 'small', text: 'FIREWALL' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:700 12px/1 "JB Mono",monospace;color:#E2E8F0}
.${c} input{display:none}
.${c} span{position:relative;width:28px;height:28px;border:2px solid #475569;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px);transition:all .25s}
.${c} span::after{content:"✓";position:absolute;inset:0;display:grid;place-items:center;color:#0F172A;font-weight:900;opacity:0;transform:scale(.4);transition:all .2s}
.${c} input:checked + span{background:#38BDF8;border-color:#38BDF8;box-shadow:0 0 16px rgba(56,189,248,.6)}
.${c} input:checked + span::after{opacity:1;transform:scale(1)}`,
  },
  {
    title: 'Heart Like Burst Checkbox',
    category: 'checkboxes',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Click Heart',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span', text: '♥' }, { tag: 'small', text: 'Favorite' }] },
    css: (c, k) => `
.${c}{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:600 13px/1 "Sora",sans-serif;color:#111}
.${c} input{display:none}
.${c} span{font-size:26px;line-height:1;color:#CBD5E1;transition:color .2s;display:inline-block}
.${c} input:checked + span{color:#E0313F;animation:${k} .45s cubic-bezier(.2,1.5,.4,1)}
@keyframes ${k}{0%{transform:scale(1)}45%{transform:scale(1.45)}100%{transform:scale(1)}}`,
  },
  {
    title: 'Star Rating Check',
    category: 'checkboxes',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Click Star',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', text: '★' }, { tag: 'small', text: 'Starred' }] },
    css: (c, k) => `
.${c}{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:600 13px/1 "Sora",sans-serif;color:#F8FAFC}
.${c} input{display:none}
.${c} span{font-size:28px;color:#475569;transition:color .2s,text-shadow .2s;display:inline-block}
.${c} input:checked + span{color:#FBBF24;text-shadow:0 0 14px rgba(251,191,36,.75);animation:${k} .45s ease}
@keyframes ${k}{0%{transform:rotate(0) scale(1)}50%{transform:rotate(32deg) scale(1.35)}100%{transform:rotate(0) scale(1)}}`,
  },
  {
    title: 'Sliding Task Strike Check',
    category: 'checkboxes',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Click Task',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }, { tag: 'small', text: 'Ship Release' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:600 13px/1 "Sora",sans-serif}
.${c} input{display:none}
.${c} span{width:20px;height:20px;border-radius:50%;border:2px solid #111;display:grid;place-items:center;transition:all .2s}
.${c} span::after{content:"";width:8px;height:8px;border-radius:50%;background:#E0313F;transform:scale(0);transition:transform .2s}
.${c} small{position:relative;color:#111;transition:color .25s}
.${c} small::after{content:"";position:absolute;left:0;top:52%;width:0;height:2px;background:#E0313F;transition:width .25s}
.${c} input:checked + span{border-color:#E0313F}
.${c} input:checked + span::after{transform:scale(1)}
.${c} input:checked ~ small{color:#64748B}
.${c} input:checked ~ small::after{width:100%}`,
  },
  {
    title: 'Flip 3D Tile Checkbox',
    category: 'checkboxes',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Click Flip',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;perspective:200px;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:40px;height:40px;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.${c} span::before,.${c} span::after{position:absolute;inset:0;border-radius:8px;display:grid;place-items:center;font:700 16px/1 "JB Mono",monospace;backface-visibility:hidden}
.${c} span::before{content:"OFF";font-size:11px;background:#1E293B;color:#94A3B8;border:1px solid #334155}
.${c} span::after{content:"✓";background:#22C55E;color:#052E16;transform:rotateY(180deg)}
.${c} input:checked + span{transform:rotateY(180deg)}`,
  },
  {
    title: 'Corner Pin Checkbox',
    category: 'checkboxes',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Click Check',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }, { tag: 'small', text: 'Pin Tab' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:700 12px/1 "JB Mono",monospace;color:#111}
.${c} input{display:none}
.${c} span{width:24px;height:24px;border:2px solid #111;box-shadow:3px 3px 0 #111;background:#fff;position:relative;transition:all .15s}
.${c} input:checked + span{background:#FACC15;transform:translate(2px,2px);box-shadow:1px 1px 0 #111}
.${c} input:checked + span::after{content:"×";position:absolute;inset:0;display:grid;place-items:center;font-size:18px;color:#111}`,
  },
  {
    title: 'Radial Ripple Checkbox',
    category: 'checkboxes',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Click Check',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }, { tag: 'small', text: 'SYNC' }] },
    css: (c, k) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:700 12px/1 "JB Mono",monospace;color:#F8FAFC}
.${c} input{display:none}
.${c} span{position:relative;width:24px;height:24px;border-radius:6px;border:2px solid #A855F7;transition:background .2s}
.${c} span::before{content:"";position:absolute;inset:-6px;border-radius:10px;border:2px solid #A855F7;opacity:0}
.${c} input:checked + span{background:#A855F7}
.${c} input:checked + span::before{animation:${k} .5s ease-out}
.${c} input:checked + span::after{content:"✓";position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:14px}
@keyframes ${k}{0%{transform:scale(.7);opacity:.9}100%{transform:scale(1.5);opacity:0}}`,
  },
  {
    title: 'Toggle Pill Checkbox',
    category: 'checkboxes',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Pill',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', text: 'AUTO SAVE' }] },
    css: (c) => `
.${c}{cursor:pointer;display:inline-block}
.${c} input{display:none}
.${c} span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;border:1.5px solid #94A3B8;background:#fff;color:#475569;font:700 11px/1 "JB Mono",monospace;transition:all .2s}
.${c} span::before{content:"○";font-size:12px}
.${c} input:checked + span{background:#111012;border-color:#111012;color:#fff}
.${c} input:checked + span::before{content:"●";color:#22C55E}`,
  },
  {
    title: 'Neon Ring Cross Tick',
    category: 'checkboxes',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Click Ring',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }] },
    css: (c) => `
.${c}{cursor:pointer;display:inline-block}
.${c} input{display:none}
.${c} span{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;border:2px solid #EC4899;color:transparent;transition:all .28s}
.${c} span::after{content:"✓";font:900 16px/1 "JB Mono",monospace;transform:rotate(-45deg) scale(.3);transition:all .28s}
.${c} input:checked + span{background:#EC4899;color:#fff;box-shadow:0 0 18px rgba(236,72,153,.7)}
.${c} input:checked + span::after{transform:rotate(0) scale(1)}`,
  },
  {
    title: 'Dual Bracket Mark',
    category: 'checkboxes',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Click Mark',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span', text: 'STRICT MODE' }] },
    css: (c) => `
.${c}{cursor:pointer;display:inline-block}
.${c} input{display:none}
.${c} span{display:inline-block;padding:8px 14px;border-radius:6px;background:#E2E8F0;color:#475569;font:700 11px/1 "JB Mono",monospace;transition:all .2s}
.${c} span::before{content:"[ ] "}
.${c} input:checked + span{background:#2563EB;color:#fff}
.${c} input:checked + span::before{content:"[✓] "}`,
  },
  {
    title: 'Liquid Dot Checkbox',
    category: 'checkboxes',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Click Dot',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }, { tag: 'small', text: 'ACTIVE' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:700 11px/1 "JB Mono",monospace;color:#CBD5E1}
.${c} input{display:none}
.${c} span{width:28px;height:28px;border-radius:9px;background:#1E293B;border:1.5px solid #334155;display:grid;place-items:center;transition:all .25s}
.${c} span::after{content:"";width:12px;height:12px;border-radius:4px;background:#F97316;transform:scale(0) rotate(45deg);transition:transform .28s cubic-bezier(.2,1.5,.4,1)}
.${c} input:checked + span{border-color:#F97316}
.${c} input:checked + span::after{transform:scale(1) rotate(0)}`,
  },

  /* ══════════════════════════════════════════════════
     03. TOGGLE SWITCHES (12 Unique Uiverse Switches)
     ══════════════════════════════════════════════════ */
  {
    title: 'Day / Night Celestial Switch',
    category: 'switches',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Switch',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'i' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:74px;height:36px;border-radius:999px;background:linear-gradient(135deg,#38BDF8,#60A5FA);overflow:hidden;box-shadow:inset 0 2px 6px rgba(0,0,0,.22);transition:background .4s}
.${c} span::before{content:"☁";position:absolute;right:10px;top:7px;font-size:16px;color:rgba(255,255,255,.9);transition:transform .35s,opacity .35s}
.${c} i{position:absolute;left:4px;top:4px;width:28px;height:28px;border-radius:50%;background:#FDE047;box-shadow:0 0 10px rgba(253,224,71,.9);transition:transform .38s cubic-bezier(.2,.9,.3,1.15),background .35s}
.${c} input:checked + span{background:linear-gradient(135deg,#0F172A,#1E1B4B)}
.${c} input:checked + span::before{content:"✦";color:#F8FAFC;right:auto;left:12px;top:8px}
.${c} input:checked + span i{transform:translateX(38px);background:#E2E8F0;box-shadow:inset -6px -2px 0 #94A3B8}`,
  },
  {
    title: 'iOS Spring Tactile Switch',
    category: 'switches',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Click Toggle',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:60px;height:32px;border-radius:999px;background:#CBD5E1;transition:background .28s}
.${c} span::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .28s cubic-bezier(.2,1.35,.4,1),width .16s}
.${c}:active span::after{width:33px}
.${c} input:checked + span{background:#22C55E}
.${c} input:checked + span::after{transform:translateX(28px)}
.${c}:active input:checked + span::after{transform:translateX(21px)}`,
  },
  {
    title: 'Cyberpunk Neon Slider',
    category: 'switches',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Click Toggle',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span', children: [{ tag: 'i', text: 'ON' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:72px;height:32px;background:#0F172A;border:1.5px solid #334155;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);transition:border-color .25s}
.${c} i{position:absolute;left:4px;top:4px;width:30px;height:21px;background:#475569;color:#fff;display:grid;place-items:center;font:700 9px/1 "JB Mono",monospace;font-style:normal;transition:transform .28s,background .25s}
.${c} input:checked + span{border-color:#00F5D4;box-shadow:0 0 14px rgba(0,245,212,.35)}
.${c} input:checked + span i{transform:translateX(32px);background:#00F5D4;color:#052E2B}`,
  },
  {
    title: '3D Mechanical Rocker',
    category: 'switches',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Click Rocker',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'small', text: 'I' }, { tag: 'i', text: 'O' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{display:flex;align-items:center;width:68px;height:36px;padding:4px;border-radius:6px;background:#090A0F;border:2px solid #2D323E}
.${c} small,.${c} i{flex:1;height:100%;display:grid;place-items:center;font:700 11px/1 "JB Mono",monospace;font-style:normal;transition:all .2s}
.${c} small{color:#64748B}
.${c} i{background:#334155;color:#fff;border-radius:3px}
.${c} input:checked + span small{background:#E0313F;color:#fff;border-radius:3px;box-shadow:0 0 12px rgba(224,49,63,.6)}
.${c} input:checked + span i{background:transparent;color:#64748B}`,
  },
  {
    title: 'Sun & Horizon Theme Toggle',
    category: 'switches',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Click Theme',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'small', text: '☀' }, { tag: 'i', text: '☾' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:flex;align-items:center;justify-content:space-between;padding:0 10px;width:76px;height:36px;border-radius:999px;background:#FEF3C7;border:1.5px solid #F59E0B;font-size:15px;transition:all .3s}
.${c} span::after{content:"";position:absolute;left:4px;top:3px;width:27px;height:27px;border-radius:50%;background:#F59E0B;transition:transform .3s ease,background .3s}
.${c} small,.${c} i{position:relative;z-index:1;font-style:normal}
.${c} input:checked + span{background:#1E293B;border-color:#64748B;color:#F8FAFC}
.${c} input:checked + span::after{transform:translateX(39px);background:#6366F1}`,
  },
  {
    title: 'Elastic Liquid Capsule',
    category: 'switches',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Click Capsule',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:66px;height:30px;border-radius:999px;background:#1E1B4B;border:2px solid #4338CA;transition:all .3s}
.${c} span::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:999px;background:#818CF8;transition:all .32s cubic-bezier(.2,1.5,.4,1)}
.${c} input:checked + span{background:#312E81;border-color:#F472B6}
.${c} input:checked + span::after{transform:translateX(36px);background:#F472B6;box-shadow:0 0 12px #F472B6}`,
  },
  {
    title: 'Power LED Status Toggle',
    category: 'switches',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Click Power',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'i' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:flex;align-items:center;width:64px;height:32px;border-radius:8px;background:#161821;border:1px solid #334155}
.${c} i{position:absolute;left:4px;width:24px;height:22px;border-radius:5px;background:#475569;transition:transform .25s,background .25s}
.${c} span::after{content:"";position:absolute;right:10px;width:8px;height:8px;border-radius:50%;background:#EF4444;box-shadow:0 0 8px #EF4444;transition:background .25s,box-shadow .25s}
.${c} input:checked + span i{transform:translateX(30px);background:#E2E8F0}
.${c} input:checked + span::after{right:auto;left:10px;background:#22C55E;box-shadow:0 0 10px #22C55E}`,
  },
  {
    title: 'Minimal Flat Track Switch',
    category: 'switches',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Click Switch',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:54px;height:14px;border-radius:999px;background:#CBD5E1;transition:background .25s}
.${c} span::after{content:"";position:absolute;left:-2px;top:-6px;width:26px;height:26px;border-radius:50%;background:#111012;box-shadow:0 3px 8px rgba(0,0,0,.25);transition:transform .28s cubic-bezier(.2,1.3,.4,1),background .25s}
.${c} input:checked + span{background:#FCA5A5}
.${c} input:checked + span::after{transform:translateX(32px);background:#E0313F}`,
  },
  {
    title: 'Eye Blink Privacy Switch',
    category: 'switches',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Click Eye',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'i' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:grid;place-items:center;width:62px;height:34px;border-radius:999px;background:#E2E8F0;border:2px solid #0F172A;transition:background .25s}
.${c} i{width:24px;height:14px;border-radius:50%;border:2px solid #0F172A;position:relative;transition:height .2s}
.${c} i::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:#0F172A;transform:translate(-50%,-50%)}
.${c} input:checked + span{background:#0F172A}
.${c} input:checked + span i{height:2px;border-color:#22D3EE}
.${c} input:checked + span i::after{opacity:0}`,
  },
  {
    title: 'Brutalist Hard Switch',
    category: 'switches',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Toggle',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:64px;height:32px;border:2.5px solid #111;border-radius:6px;background:#fff;box-shadow:3px 3px 0 #111;transition:background .2s}
.${c} span::after{content:"";position:absolute;left:3px;top:3px;width:21px;height:21px;border:2px solid #111;border-radius:3px;background:#FDE047;transition:transform .22s}
.${c} input:checked + span{background:#34D399}
.${c} input:checked + span::after{transform:translateX(32px);background:#fff}`,
  },
  {
    title: 'Dual Text Mode Pill',
    category: 'switches',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Click Mode',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox' }, { tag: 'span', children: [{ tag: 'small', text: 'PRO' }, { tag: 'i', text: 'LITE' }] }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:flex;width:96px;height:34px;border-radius:999px;background:#1E293B;padding:3px;font:700 10px/1 "JB Mono",monospace}
.${c} span::before{content:"";position:absolute;left:3px;top:3px;width:45px;height:28px;border-radius:999px;background:#E0313F;transition:transform .26s ease}
.${c} small,.${c} i{position:relative;z-index:1;flex:1;display:grid;place-items:center;color:#fff;font-style:normal}
.${c} input:checked + span::before{transform:translateX(45px);background:#38BDF8}`,
  },
  {
    title: 'Magnetic Square Flip Switch',
    category: 'switches',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Click Flip',
    node: { tag: 'label', children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span' }] },
    css: (c) => `
.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:62px;height:30px;background:#0F172A;border:1.5px solid #6366F1;border-radius:4px}
.${c} span::after{content:"";position:absolute;left:3px;top:3px;width:21px;height:21px;background:#6366F1;border-radius:2px;transition:transform .28s cubic-bezier(.2,1.4,.4,1),border-radius .28s}
.${c} input:checked + span::after{transform:translateX(32px);border-radius:50%;background:#EC4899}`,
  },

  /* ══════════════════════════════════════════════════
     04. CARDS (12 Unique Uiverse Animated Cards)
     ══════════════════════════════════════════════════ */
  {
    title: 'Rotating Conic Neon Card',
    category: 'cards',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Auto + Hover',
    node: { tag: 'div', children: [{ tag: 'div', children: [{ tag: 'small', text: 'UI // 04' }, { tag: 'p', text: 'Aura Frame' }] }] },
    css: (c, k) => `
.${c}{position:relative;width:154px;height:112px;border-radius:14px;padding:2px;overflow:hidden;display:grid;place-items:center}
.${c}::before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,#00F5D4,#3B82F6,#E0313F,#00F5D4);animation:${k} 3.2s linear infinite}
.${c} > div{position:relative;z-index:1;width:100%;height:100%;border-radius:12px;background:#0D1017;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;transition:transform .25s}
.${c}:hover > div{background:#131823}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:#38BDF8}
.${c} p{margin:0;font:700 14px/1 "Sora",sans-serif;color:#fff}
@keyframes ${k}{to{transform:rotate(360deg)}}`,
  },
  {
    title: '3D Flip Reveal Card',
    category: 'cards',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover Flip',
    node: { tag: 'div', children: [{ tag: 'div', children: [{ tag: 'span', text: 'HOVER ME' }, { tag: 'i', text: 'UNLOCKED' }] }] },
    css: (c) => `
.${c}{width:154px;height:108px;perspective:650px;cursor:pointer}
.${c} > div{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.${c}:hover > div{transform:rotateY(180deg)}
.${c} span,.${c} i{position:absolute;inset:0;border-radius:12px;display:grid;place-items:center;font:700 12px/1 "JB Mono",monospace;font-style:normal;backface-visibility:hidden}
.${c} span{background:#1E293B;color:#F8FAFC;border:1px solid #334155}
.${c} i{background:linear-gradient(135deg,#E0313F,#F97316);color:#fff;transform:rotateY(180deg)}`,
  },
  {
    title: 'Glassmorphism Shine Card',
    category: 'cards',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover Tilt',
    node: { tag: 'div', children: [{ tag: 'small', text: 'GLASS 2.0' }, { tag: 'p', text: 'Frosted Blur' }] },
    css: (c) => `
.${c}{position:relative;width:156px;height:108px;border-radius:14px;padding:14px;background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(10px);display:flex;flex-direction:column;justify-content:space-between;transition:transform .3s ease,border-color .3s;cursor:pointer}
.${c}:hover{transform:translateY(-6px) rotateX(8deg);border-color:#38BDF8}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:#7DD3FC}
.${c} p{margin:0;font:700 15px/1.2 "Sora",sans-serif;color:#fff}`,
  },
  {
    title: 'Brutalist Comic Info Card',
    category: 'cards',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover Snap',
    node: { tag: 'div', children: [{ tag: 'small', text: 'NEW' }, { tag: 'p', text: 'Comic Deck' }] },
    css: (c) => `
.${c}{width:154px;height:106px;padding:14px;background:#fff;border:2.5px solid #111;border-radius:8px;box-shadow:5px 5px 0 #111;display:flex;flex-direction:column;justify-content:space-between;transition:all .18s;cursor:pointer}
.${c}:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 #E0313F;border-color:#111}
.${c} small{display:inline-block;width:fit-content;padding:3px 6px;background:#FDE047;border:1.5px solid #111;font:700 9px/1 "JB Mono",monospace;color:#111}
.${c} p{margin:0;font:700 15px/1 "Sora",sans-serif;color:#111}`,
  },
  {
    title: 'Hover Expand Drawer Card',
    category: 'cards',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover Reveal',
    node: { tag: 'div', children: [{ tag: 'span', text: 'UI KIT' }, { tag: 'p', text: 'Specs Ready →' }] },
    css: (c) => `
.${c}{position:relative;width:154px;height:106px;border-radius:12px;background:#111012;color:#fff;overflow:hidden;display:grid;place-items:center;cursor:pointer}
.${c} span{font:700 13px/1 "JB Mono",monospace;transition:transform .28s}
.${c} p{position:absolute;bottom:0;left:0;right:0;margin:0;padding:10px;background:#E0313F;font:700 11px/1 "JB Mono",monospace;text-align:center;transform:translateY(100%);transition:transform .28s ease}
.${c}:hover span{transform:translateY(-14px)}
.${c}:hover p{transform:translateY(0)}`,
  },
  {
    title: 'Orbital Glow Blob Card',
    category: 'cards',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Auto Orbit',
    node: { tag: 'div', children: [{ tag: 'i' }, { tag: 'span', text: 'ORBITAL' }] },
    css: (c, k) => `
.${c}{position:relative;width:154px;height:106px;border-radius:14px;background:#141720;overflow:hidden;display:grid;place-items:center;border:1px solid rgba(255,255,255,.12)}
.${c} i{position:absolute;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle,#EC4899,#8B5CF6);filter:blur(16px);animation:${k} 4s linear infinite}
.${c} span{position:relative;z-index:1;font:700 12px/1 "JB Mono",monospace;letter-spacing:.14em;color:#fff}
@keyframes ${k}{0%{transform:translate(-38px,-24px)}25%{transform:translate(38px,-24px)}50%{transform:translate(38px,24px)}75%{transform:translate(-38px,24px)}100%{transform:translate(-38px,-24px)}}`,
  },
  {
    title: 'Layered Stack Deck Card',
    category: 'cards',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover Fan',
    node: { tag: 'div', children: [{ tag: 'span', text: 'STACK 03' }] },
    css: (c) => `
.${c}{position:relative;width:146px;height:100px;cursor:pointer}
.${c}::before,.${c}::after,.${c} span{position:absolute;inset:0;border-radius:10px;transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.${c}::before{content:"";background:#CBD5E1;transform:rotate(-5deg)}
.${c}::after{content:"";background:#94A3B8;transform:rotate(4deg)}
.${c} span{background:#1E293B;color:#fff;display:grid;place-items:center;font:700 12px/1 "JB Mono",monospace;z-index:1}
.${c}:hover::before{transform:rotate(-11deg) translate(-8px,-4px)}
.${c}:hover::after{transform:rotate(9deg) translate(8px,-2px)}
.${c}:hover span{transform:translateY(-4px);background:#E0313F}`,
  },
  {
    title: 'Terminal Metric Card',
    category: 'cards',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover Scan',
    node: { tag: 'div', children: [{ tag: 'small', text: 'CPU // 98%' }, { tag: 'p', text: 'NOMINAL' }] },
    css: (c) => `
.${c}{position:relative;width:154px;height:106px;padding:14px;background:#090C10;border:1px solid #1E293B;border-top:3px solid #22C55E;display:flex;flex-direction:column;justify-content:space-between;transition:border-top-color .2s,box-shadow .2s;cursor:pointer}
.${c}:hover{border-top-color:#38BDF8;box-shadow:0 8px 24px rgba(56,189,248,.16)}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:#22C55E}
.${c} p{margin:0;font:700 15px/1 "JB Mono",monospace;color:#F8FAFC}`,
  },
  {
    title: 'Corner Cut Blueprint Card',
    category: 'cards',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Hover Scale',
    node: { tag: 'div', children: [{ tag: 'small', text: 'SPEC 09' }, { tag: 'p', text: 'Chamfer UI' }] },
    css: (c) => `
.${c}{width:154px;height:106px;padding:14px;background:#1B1C1F;color:#fff;clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);display:flex;flex-direction:column;justify-content:space-between;transition:background .22s,transform .22s;cursor:pointer}
.${c}:hover{background:#E0313F;transform:translateY(-3px)}
.${c} small{font:700 10px/1 "JB Mono",monospace;opacity:.75}
.${c} p{margin:0;font:700 14px/1 "Sora",sans-serif}`,
  },
  {
    title: 'Spotlight Cursor Reveal Card',
    category: 'cards',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Hover Glow',
    node: { tag: 'div', children: [{ tag: 'span', text: 'AURA CARD' }] },
    css: (c) => `
.${c}{position:relative;width:154px;height:106px;border-radius:12px;background:#13161E;border:1px solid rgba(255,255,255,.14);overflow:hidden;display:grid;place-items:center;cursor:pointer}
.${c}::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,rgba(250,204,21,.42),transparent 70%);opacity:0;transition:opacity .3s}
.${c} span{position:relative;z-index:1;font:700 12px/1 "JB Mono",monospace;color:#F8FAFC}
.${c}:hover::after{opacity:1}`,
  },
  {
    title: 'Split Ribbon Profile Card',
    category: 'cards',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover',
    node: { tag: 'div', children: [{ tag: 'i' }, { tag: 'p', text: '@Akbarbek' }] },
    css: (c) => `
.${c}{width:154px;height:108px;border-radius:12px;background:#fff;border:1px solid rgba(0,0,0,.1);overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:box-shadow .25s}
.${c} i{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#F59E0B,#E0313F);transition:transform .28s}
.${c} p{margin:0;font:700 12px/1 "JB Mono",monospace;color:#111}
.${c}:hover{box-shadow:0 12px 24px rgba(0,0,0,.12)}
.${c}:hover i{transform:scale(1.18)}`,
  },
  {
    title: 'Hologram Foil Tilt Card',
    category: 'cards',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover Shift',
    node: { tag: 'div', children: [{ tag: 'span', text: 'HOLO // 01' }] },
    css: (c) => `
.${c}{width:154px;height:106px;border-radius:12px;background:linear-gradient(135deg,#0EA5E9,#8B5CF6,#EC4899);background-size:200% 200%;display:grid;place-items:center;transition:background-position .45s,transform .3s;cursor:pointer}
.${c} span{padding:7px 12px;background:rgba(0,0,0,.55);border-radius:6px;font:700 11px/1 "JB Mono",monospace;color:#fff}
.${c}:hover{background-position:100% 100%;transform:scale(1.04) rotate(-2deg)}`,
  },

  /* ══════════════════════════════════════════════════
     05. LOADERS (12 Unique Uiverse Spinners & Loaders)
     ══════════════════════════════════════════════════ */
  {
    title: '3D Orbital Atom Rings',
    category: 'loaders',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `
.${c}{position:relative;width:54px;height:54px}
.${c} span{position:absolute;inset:0;border-radius:50%;border-bottom:3px solid #38BDF8}
.${c} span:nth-child(1){animation:${k}a 1s linear infinite}
.${c} span:nth-child(2){border-bottom-color:#E0313F;animation:${k}b 1s linear infinite}
.${c} span:nth-child(3){border-bottom-color:#22C55E;animation:${k}c 1s linear infinite}
@keyframes ${k}a{0%{transform:rotateX(35deg) rotateY(-45deg) rotateZ(0)}100%{transform:rotateX(35deg) rotateY(-45deg) rotateZ(360deg)}}
@keyframes ${k}b{0%{transform:rotateX(50deg) rotateY(10deg) rotateZ(0)}100%{transform:rotateX(50deg) rotateY(10deg) rotateZ(360deg)}}
@keyframes ${k}c{0%{transform:rotateX(35deg) rotateY(55deg) rotateZ(0)}100%{transform:rotateX(35deg) rotateY(55deg) rotateZ(360deg)}}`,
  },
  {
    title: 'Newton Cradle Balls',
    category: 'loaders',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `
.${c}{display:flex;align-items:center;justify-content:center;width:72px;height:44px}
.${c} span{position:relative;width:12px;height:100%;transform-origin:center top}
.${c} span::after{content:"";position:absolute;bottom:0;left:0;width:12px;height:12px;border-radius:50%;background:#111012}
.${c} span:first-child{animation:${k}l 1.2s linear infinite}
.${c} span:last-child{animation:${k}r 1.2s linear infinite}
@keyframes ${k}l{0%,50%,100%{transform:rotate(0)}25%{transform:rotate(52deg)}}
@keyframes ${k}r{0%,50%,100%{transform:rotate(0)}75%{transform:rotate(-52deg)}}`,
  },
  {
    title: 'Bouncing Shadow Square',
    category: 'loaders',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'i' }] },
    css: (c, k) => `
.${c}{position:relative;width:48px;height:56px}
.${c} span{position:absolute;left:7px;top:0;width:34px;height:34px;border-radius:6px;background:#E0313F;animation:${k}sq .55s linear infinite}
.${c} i{position:absolute;left:5px;bottom:0;width:38px;height:6px;border-radius:50%;background:rgba(0,0,0,.25);animation:${k}sh .55s linear infinite}
@keyframes ${k}sq{17%{border-bottom-right-radius:3px}25%{transform:translateY(10px) rotate(22.5deg)}50%{transform:translateY(20px) scale(1,.88) rotate(45deg);border-bottom-right-radius:20px}75%{transform:translateY(10px) rotate(67.5deg)}100%{transform:translateY(0) rotate(90deg)}}
@keyframes ${k}sh{50%{transform:scale(1.22,1)}}`,
  },
  {
    title: 'Wave Equalizer Bars',
    category: 'loaders',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `
.${c}{display:flex;align-items:center;gap:5px;height:40px}
.${c} span{width:6px;height:14px;border-radius:99px;background:#22D3EE;animation:${k} .9s ease-in-out infinite}
.${c} span:nth-child(2){animation-delay:.12s}
.${c} span:nth-child(3){animation-delay:.24s}
.${c} span:nth-child(4){animation-delay:.36s}
.${c} span:nth-child(5){animation-delay:.48s}
@keyframes ${k}{0%,100%{height:12px;opacity:.45}50%{height:38px;opacity:1}}`,
  },
  {
    title: 'Radar Sweep Scanner',
    category: 'loaders',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }] },
    css: (c, k) => `
.${c}{position:relative;width:58px;height:58px;border-radius:50%;border:2px solid #10B981;background:rgba(16,185,129,.08);overflow:hidden}
.${c} span{position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(16,185,129,.7) 0 55deg,transparent 70deg);animation:${k} 1.4s linear infinite}
.${c}::after{content:"";position:absolute;inset:16px;border-radius:50%;border:1px dashed rgba(16,185,129,.5)}
@keyframes ${k}{to{transform:rotate(360deg)}}`,
  },
  {
    title: 'Dual Domino Flip',
    category: 'loaders',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }] },
    css: (c, k) => `
.${c}{width:48px;height:48px;perspective:180px}
.${c} span{display:block;width:100%;height:100%;border-radius:8px;background:#111012;animation:${k} 1.2s ease-in-out infinite}
@keyframes ${k}{0%{transform:rotateX(0) rotateY(0)}50%{transform:rotateX(-180deg) rotateY(0);background:#E0313F}100%{transform:rotateX(-180deg) rotateY(-180deg)}}`,
  },
  {
    title: 'Liquid Morphing Blob',
    category: 'loaders',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:50px;height:50px;background:linear-gradient(135deg,#F43F5E,#A855F7);animation:${k} 2.2s ease-in-out infinite}
@keyframes ${k}{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:rotate(0)}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:rotate(180deg) scale(1.08)}}`,
  },
  {
    title: 'Typing Wave Dots',
    category: 'loaders',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `
.${c}{display:flex;align-items:center;gap:8px;height:36px}
.${c} span{width:12px;height:12px;border-radius:50%;background:#111012;animation:${k} .85s ease-in-out infinite}
.${c} span:nth-child(2){background:#E0313F;animation-delay:.15s}
.${c} span:nth-child(3){animation-delay:.3s}
@keyframes ${k}{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}`,
  },
  {
    title: 'Concentric Ring Spinner',
    category: 'loaders',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }] },
    css: (c, k) => `
.${c}{position:relative;width:54px;height:54px;border-radius:50%;border:3px solid transparent;border-top-color:#F59E0B;animation:${k} 1s linear infinite}
.${c} span{position:absolute;inset:8px;border-radius:50%;border:3px solid transparent;border-bottom-color:#38BDF8;animation:${k} .7s linear reverse infinite}
@keyframes ${k}{to{transform:rotate(360deg)}}`,
  },
  {
    title: 'Scanner Laser Bar',
    category: 'loaders',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }] },
    css: (c, k) => `
.${c}{position:relative;width:120px;height:10px;border-radius:99px;background:#1E293B;overflow:hidden}
.${c} span{position:absolute;top:0;left:-40%;width:45%;height:100%;border-radius:99px;background:linear-gradient(90deg,transparent,#E0313F,#FBBF24);animation:${k} 1.15s ease-in-out infinite}
@keyframes ${k}{0%{left:-45%}50%{left:100%}100%{left:-45%}}`,
  },
  {
    title: '4-Dot Pinwheel Orbit',
    category: 'loaders',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `
.${c}{position:relative;width:44px;height:44px;animation:${k} 1.2s cubic-bezier(.5,0,.5,1) infinite}
.${c} span{position:absolute;width:14px;height:14px;border-radius:50%;background:#111}
.${c} span:nth-child(1){top:0;left:0;background:#E0313F}
.${c} span:nth-child(2){top:0;right:0}
.${c} span:nth-child(3){bottom:0;left:0}
.${c} span:nth-child(4){bottom:0;right:0;background:#3B82F6}
@keyframes ${k}{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.18)}100%{transform:rotate(360deg) scale(1)}}`,
  },
  {
    title: 'Terminal Glitch Bar',
    category: 'loaders',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Loop',
    node: { tag: 'div', children: [{ tag: 'span', text: 'LOADING' }] },
    css: (c, k) => `
.${c}{padding:8px 16px;border:1px solid #22C55E;background:#07130D;color:#22C55E;font:700 12px/1 "JB Mono",monospace;letter-spacing:.2em}
.${c} span{display:inline-block;animation:${k} .9s steps(4) infinite}
@keyframes ${k}{0%,100%{opacity:1;transform:translateX(0)}40%{opacity:.35;transform:translateX(2px)}70%{opacity:.95;transform:translateX(-2px)}}`,
  },
];
