import type { RawUiverseSpec } from './uiverseTypes';

export const UIVERSE_PART_2: RawUiverseSpec[] = [
  /* ══════════════════════════════════════════════════
     06. INPUTS (12 Unique Interactive Inputs)
     ══════════════════════════════════════════════════ */
  {
    title: 'Neon Focus Underline Input',
    category: 'inputs',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Focus & Type',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'Enter username...' }, { tag: 'span' }] },
    css: (c) => `
.${c}{position:relative;width:186px}
.${c} input{width:100%;padding:9px 4px;border:0;border-bottom:2px solid #334155;background:transparent;color:#F8FAFC;font:500 13px/1.2 "JB Mono",monospace;outline:none}
.${c} span{position:absolute;left:0;bottom:0;width:0;height:2px;background:linear-gradient(90deg,#38BDF8,#E0313F);transition:width .32s ease}
.${c} input:focus + span{width:100%}`,
  },
  {
    title: 'Cyberpunk Corner-Cut Input',
    category: 'inputs',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Focus & Type',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'CMD // SEARCH' }] },
    css: (c) => `
.${c}{width:188px;padding:2px;background:#334155;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);transition:background .25s}
.${c}:focus-within{background:#00F5D4}
.${c} input{width:100%;padding:9px 12px;border:0;background:#0F172A;color:#F8FAFC;font:600 12px/1 "JB Mono",monospace;outline:none;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px)}`,
  },
  {
    title: 'Expanding Pill Search Input',
    category: 'inputs',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Focus Expand',
    node: { tag: 'div', children: [{ tag: 'input', type: 'search', placeholder: 'Search...' }] },
    css: (c) => `
.${c} input{width:128px;padding:10px 16px;border-radius:999px;border:2px solid #CBD5E1;background:#fff;color:#111;font:600 12px/1 "Sora",sans-serif;outline:none;transition:width .32s cubic-bezier(.2,.8,.2,1),border-color .2s,box-shadow .2s}
.${c} input:focus{width:196px;border-color:#E0313F;box-shadow:0 6px 18px rgba(224,49,63,.16)}`,
  },
  {
    title: 'Brutalist Offset Text Field',
    category: 'inputs',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Focus Snap',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'Your @handle' }] },
    css: (c) => `
.${c} input{width:184px;padding:10px 12px;border:2.5px solid #111;border-radius:6px;background:#fff;color:#111;font:700 12px/1 "JB Mono",monospace;box-shadow:4px 4px 0 #111;outline:none;transition:all .16s}
.${c} input:focus{background:#FEF9C3;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #E0313F}`,
  },
  {
    title: 'Neumorphic Inset Input',
    category: 'inputs',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Focus Glow',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'Type email...' }] },
    css: (c) => `
.${c} input{width:184px;padding:11px 14px;border:0;border-radius:12px;background:#E6E8EA;color:#111;font:600 12px/1 "Sora",sans-serif;box-shadow:inset 4px 4px 8px #c3c6ca,inset -4px -4px 8px #ffffff;outline:none;transition:box-shadow .2s}
.${c} input:focus{box-shadow:inset 5px 5px 10px #b8bbc0,inset -5px -5px 10px #ffffff,0 0 0 2px #38BDF8}`,
  },
  {
    title: 'Terminal Prompt Prefix Field',
    category: 'inputs',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Type Command',
    node: { tag: 'label', children: [{ tag: 'span', text: '$>' }, { tag: 'input', type: 'text', placeholder: 'git push' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:center;gap:6px;width:190px;padding:9px 12px;background:#090D16;border:1px solid #1E293B;border-radius:6px;transition:border-color .2s}
.${c}:focus-within{border-color:#22C55E;box-shadow:0 0 12px rgba(34,197,94,.25)}
.${c} span{font:700 12px/1 "JB Mono",monospace;color:#22C55E}
.${c} input{width:100%;border:0;background:transparent;color:#F8FAFC;font:600 12px/1 "JB Mono",monospace;outline:none}`,
  },
  {
    title: 'Animated Tag Prefix Input',
    category: 'inputs',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Focus Slide',
    node: { tag: 'label', children: [{ tag: 'span', text: 'IG' }, { tag: 'input', type: 'text', placeholder: 'Akbarbek_busines' }] },
    css: (c) => `
.${c}{display:inline-flex;align-items:stretch;width:194px;border-radius:8px;overflow:hidden;border:1.5px solid #CBD5E1;background:#fff;transition:border-color .2s}
.${c}:focus-within{border-color:#E0313F}
.${c} span{display:grid;place-items:center;padding:0 10px;background:#111012;color:#fff;font:700 11px/1 "JB Mono",monospace;transition:background .2s}
.${c}:focus-within span{background:#E0313F}
.${c} input{width:100%;padding:9px 10px;border:0;background:transparent;color:#111;font:600 12px/1 "Sora",sans-serif;outline:none}`,
  },
  {
    title: 'Gradient Halo Input',
    category: 'inputs',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Focus Halo',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'API Key...' }] },
    css: (c) => `
.${c}{padding:2px;border-radius:10px;background:linear-gradient(90deg,#334155,#334155);width:186px;transition:background .3s}
.${c}:focus-within{background:linear-gradient(90deg,#38BDF8,#A855F7,#EC4899)}
.${c} input{width:100%;padding:9px 12px;border:0;border-radius:8px;background:#0F172A;color:#fff;font:600 12px/1 "JB Mono",monospace;outline:none}`,
  },
  {
    title: 'Glass Frosted Input',
    category: 'inputs',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Focus Blur',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'Passcode...' }] },
    css: (c) => `
.${c} input{width:184px;padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);backdrop-filter:blur(8px);color:#fff;font:500 12px/1 "Sora",sans-serif;outline:none;transition:all .22s}
.${c} input::placeholder{color:rgba(255,255,255,.5)}
.${c} input:focus{background:rgba(255,255,255,.15);border-color:#FACC15}`,
  },
  {
    title: 'Top Notch Label Input',
    category: 'inputs',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Focus Color',
    node: { tag: 'div', children: [{ tag: 'small', text: 'PROJECT' }, { tag: 'input', type: 'text', defaultValue: 'MONS UI' }] },
    css: (c) => `
.${c}{position:relative;width:184px;margin-top:6px}
.${c} small{position:absolute;left:10px;top:-6px;padding:0 5px;background:#F4F5F7;font:700 9px/1 "JB Mono",monospace;color:#64748B;transition:color .2s}
.${c} input{width:100%;padding:10px 12px;border-radius:7px;border:1.5px solid #94A3B8;background:transparent;color:#111;font:600 12px/1 "Sora",sans-serif;outline:none;transition:border-color .2s}
.${c}:focus-within small{color:#E0313F}
.${c}:focus-within input{border-color:#E0313F}`,
  },
  {
    title: 'Dual Shadow Pop Input',
    category: 'inputs',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Focus Shift',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: 'Filter animations' }] },
    css: (c) => `
.${c} input{width:186px;padding:10px 12px;border:1.5px solid #475569;border-radius:8px;background:#161B26;color:#F8FAFC;font:500 12px/1 "Sora",sans-serif;outline:none;transition:all .22s}
.${c} input:focus{border-color:#F43F5E;box-shadow:0 0 0 4px rgba(244,63,94,.22)}`,
  },
  {
    title: 'Minimal Verification Code Box',
    category: 'inputs',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Type Code',
    node: { tag: 'div', children: [{ tag: 'input', type: 'text', defaultValue: '404-OK' }] },
    css: (c) => `
.${c} input{width:168px;padding:10px;border:2px dashed #94A3B8;border-radius:8px;background:#fff;color:#111;text-align:center;font:700 14px/1 "JB Mono",monospace;letter-spacing:.2em;outline:none;transition:all .2s}
.${c} input:focus{border-style:solid;border-color:#10B981;color:#047857}`,
  },

  /* ══════════════════════════════════════════════════
     07. RADIO BUTTONS (12 Unique Interactive Radio Sets)
     ══════════════════════════════════════════════════ */
  {
    title: 'Segmented Pill Radio Bar',
    category: 'radios',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Select Tab',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr1', defaultChecked: true }, { tag: 'span', text: 'CSS' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr1' }, { tag: 'span', text: 'HTML' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr1' }, { tag: 'span', text: 'JS' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;padding:4px;border-radius:10px;background:#CBD5E1;gap:4px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;padding:8px 14px;border-radius:7px;font:700 11px/1 "JB Mono",monospace;color:#334155;transition:all .2s}
.${c} input:checked + span{background:#111012;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2)}`,
  },
  {
    title: 'Cyber Plan Tile Radios',
    category: 'radios',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Select Tile',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr2', defaultChecked: true }, { tag: 'span', text: 'FAST' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr2' }, { tag: 'span', text: 'PRO' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:8px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:grid;place-items:center;min-width:74px;padding:12px 14px;background:#0F172A;border:1.5px solid #334155;border-radius:8px;color:#94A3B8;font:700 11px/1 "JB Mono",monospace;transition:all .22s}
.${c} input:checked + span{border-color:#38BDF8;color:#38BDF8;background:rgba(56,189,248,.1);box-shadow:0 0 14px rgba(56,189,248,.28)}`,
  },
  {
    title: 'Elastic Pulse Dot Radios',
    category: 'radios',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Click Radio',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr3', defaultChecked: true }, { tag: 'span' }, { tag: 'small', text: 'One' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr3' }, { tag: 'span' }, { tag: 'small', text: 'Two' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:14px}
.${c} label{display:inline-flex;align-items:center;gap:7px;cursor:pointer;font:600 12px/1 "Sora",sans-serif;color:#111}
.${c} input{display:none}
.${c} span{width:20px;height:20px;border-radius:50%;border:2px solid #64748B;display:grid;place-items:center;transition:border-color .2s}
.${c} span::after{content:"";width:10px;height:10px;border-radius:50%;background:#E0313F;transform:scale(0);transition:transform .25s cubic-bezier(.2,1.5,.4,1)}
.${c} input:checked + span{border-color:#E0313F}
.${c} input:checked + span::after{transform:scale(1)}`,
  },
  {
    title: 'Brutalist Radio Buttons',
    category: 'radios',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Option',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr4', defaultChecked: true }, { tag: 'span', text: 'A' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr4' }, { tag: 'span', text: 'B' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr4' }, { tag: 'span', text: 'C' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:8px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:grid;place-items:center;width:36px;height:36px;border:2px solid #111;background:#fff;color:#111;font:700 12px/1 "JB Mono",monospace;box-shadow:3px 3px 0 #111;transition:all .14s}
.${c} input:checked + span{background:#FDE047;transform:translate(2px,2px);box-shadow:1px 1px 0 #111}`,
  },
  {
    title: 'Neon Ring Radio Selector',
    category: 'radios',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Select Glow',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr5', defaultChecked: true }, { tag: 'span' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr5' }, { tag: 'span' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr5' }, { tag: 'span' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:12px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;width:26px;height:26px;border-radius:50%;border:2px solid #475569;transition:all .24s}
.${c} input:checked + span{border:7px solid #22C55E;box-shadow:0 0 14px rgba(34,197,94,.75)}`,
  },
  {
    title: 'Star Rating Radio Bar',
    category: 'radios',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Rate 1-4',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr6' }, { tag: 'span', text: '★' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr6' }, { tag: 'span', text: '★' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr6', defaultChecked: true }, { tag: 'span', text: '★' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr6' }, { tag: 'span', text: '★' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:6px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{font-size:24px;color:#475569;transition:transform .2s,color .2s;display:inline-block}
.${c} label:hover span{transform:scale(1.2);color:#FDE047}
.${c} input:checked + span{color:#FBBF24;transform:scale(1.18)}`,
  },
  {
    title: 'Skewed Racing Mode Radios',
    category: 'radios',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Select Mode',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr7', defaultChecked: true }, { tag: 'span', text: 'ECO' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr7' }, { tag: 'span', text: 'SPORT' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:6px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;padding:9px 18px;background:#E2E8F0;color:#334155;transform:skewX(-16deg);font:700 11px/1 "JB Mono",monospace;transition:all .2s}
.${c} input:checked + span{background:#E0313F;color:#fff}`,
  },
  {
    title: 'Glass Capsule Radio Stack',
    category: 'radios',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Click Capsule',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr8', defaultChecked: true }, { tag: 'span', text: '60Hz' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr8' }, { tag: 'span', text: '120Hz' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:8px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#CBD5E1;font:700 11px/1 "JB Mono",monospace;transition:all .22s}
.${c} input:checked + span{background:#fff;color:#0F172A;border-color:#fff}`,
  },
  {
    title: 'Minimal Check Radio Pills',
    category: 'radios',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Click Tag',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr9', defaultChecked: true }, { tag: 'span', text: 'Dark' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr9' }, { tag: 'span', text: 'Light' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:8px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:8px;border:1.5px solid #CBD5E1;color:#475569;font:600 12px/1 "Sora",sans-serif;transition:all .2s}
.${c} input:checked + span{border-color:#2563EB;background:#EFF6FF;color:#1D4ED8}`,
  },
  {
    title: 'Square Matrix Radio Grid',
    category: 'radios',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Select Grid',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr10', defaultChecked: true }, { tag: 'span', text: '1X' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr10' }, { tag: 'span', text: '2X' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr10' }, { tag: 'span', text: '4X' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;border:1px solid #334155;border-radius:6px;overflow:hidden}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;padding:9px 13px;background:#0F172A;color:#94A3B8;font:700 11px/1 "JB Mono",monospace;transition:all .2s}
.${c} input:checked + span{background:#A855F7;color:#fff}`,
  },
  {
    title: 'Vertical Timeline Radio',
    category: 'radios',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Select Step',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr11', defaultChecked: true }, { tag: 'span', text: '01 · Build' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr11' }, { tag: 'span', text: '02 · Ship' }] },
      ],
    },
    css: (c) => `
.${c}{display:flex;flex-direction:column;gap:6px;width:142px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;padding:8px 12px;border-left:3px solid #CBD5E1;background:#fff;color:#475569;font:700 11px/1 "JB Mono",monospace;transition:all .2s}
.${c} input:checked + span{border-left-color:#E0313F;color:#111;background:#FEE2E2}`,
  },
  {
    title: 'Glowing Orb Dual Switch',
    category: 'radios',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Pick Orb',
    node: {
      tag: 'div',
      children: [
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr12', defaultChecked: true }, { tag: 'span' }] },
        { tag: 'label', children: [{ tag: 'input', type: 'radio', name: 'uvr12' }, { tag: 'span' }] },
      ],
    },
    css: (c) => `
.${c}{display:inline-flex;gap:14px}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:block;width:28px;height:28px;border-radius:50%;background:#1E293B;border:2px solid #475569;transition:all .25s}
.${c} input:checked + span{background:radial-gradient(circle,#fff,#F43F5E);border-color:#fff;box-shadow:0 0 18px #F43F5E}`,
  },

  /* ══════════════════════════════════════════════════
     08. FORMS (12 Interactive Complete Mini-Forms)
     ══════════════════════════════════════════════════ */
  {
    title: 'Glassmorphic Sign-In Card',
    category: 'forms',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Type & Submit',
    node: {
      tag: 'form',
      children: [
        { tag: 'p', text: 'LOGIN' },
        { tag: 'input', type: 'email', placeholder: 'Email' },
        { tag: 'input', type: 'password', placeholder: 'Password' },
        { tag: 'button', type: 'submit', text: 'Sign In →' },
      ],
    },
    css: (c) => `
.${c}{width:190px;padding:12px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);display:flex;flex-direction:column;gap:7px}
.${c} p{margin:0;font:700 11px/1 "JB Mono",monospace;color:#38BDF8;letter-spacing:.12em}
.${c} input{padding:7px 9px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.3);color:#fff;font:500 11px/1 "Sora",sans-serif;outline:none}
.${c} input:focus{border-color:#38BDF8}
.${c} button{padding:8px;border-radius:6px;border:0;background:#38BDF8;color:#0F172A;font:700 11px/1 "JB Mono",monospace;cursor:pointer;transition:transform .15s}
.${c} button:hover{transform:translateY(-1px)}`,
  },
  {
    title: 'Brutalist Newsletter Form',
    category: 'forms',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Submit Email',
    node: {
      tag: 'form',
      children: [
        { tag: 'p', text: 'SUBSCRIBE' },
        { tag: 'input', type: 'email', placeholder: 'you@mail.com' },
        { tag: 'button', type: 'submit', text: 'JOIN LIST' },
      ],
    },
    css: (c) => `
.${c}{width:190px;padding:12px;background:#fff;border:2px solid #111;border-radius:8px;box-shadow:4px 4px 0 #111;display:flex;flex-direction:column;gap:7px}
.${c} p{margin:0;font:700 11px/1 "JB Mono",monospace;color:#111}
.${c} input{padding:7px 8px;border:2px solid #111;font:600 11px/1 "Sora",sans-serif;outline:none}
.${c} button{padding:8px;border:2px solid #111;background:#FDE047;color:#111;font:700 11px/1 "JB Mono",monospace;cursor:pointer;transition:background .15s}
.${c} button:hover{background:#E0313F;color:#fff}`,
  },
  {
    title: 'Cyber Terminal Auth Form',
    category: 'forms',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Enter Token',
    node: {
      tag: 'form',
      children: [
        { tag: 'p', text: 'ACCESS_KEY' },
        { tag: 'input', type: 'text', placeholder: 'AKOW-2026' },
        { tag: 'button', type: 'submit', text: 'UNLOCK' },
      ],
    },
    css: (c) => `
.${c}{width:190px;padding:12px;background:#080B12;border:1px solid #22C55E;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);display:flex;flex-direction:column;gap:7px}
.${c} p{margin:0;font:700 10px/1 "JB Mono",monospace;color:#22C55E}
.${c} input{padding:7px 9px;border:1px solid #1E293B;background:#0F172A;color:#22C55E;font:700 11px/1 "JB Mono",monospace;outline:none}
.${c} button{padding:8px;border:0;background:#22C55E;color:#052E16;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Compact Inline Subscribe Bar',
    category: 'forms',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Click Go',
    node: {
      tag: 'form',
      children: [
        { tag: 'input', type: 'email', placeholder: 'Email address' },
        { tag: 'button', type: 'submit', text: '→' },
      ],
    },
    css: (c) => `
.${c}{display:flex;width:194px;padding:3px;border-radius:999px;background:#fff;border:1.5px solid #CBD5E1;box-shadow:0 4px 12px rgba(0,0,0,.06)}
.${c}:focus-within{border-color:#E0313F}
.${c} input{flex:1;min-width:0;padding:7px 10px;border:0;background:transparent;color:#111;font:500 11px/1 "Sora",sans-serif;outline:none}
.${c} button{width:32px;height:32px;border-radius:50%;border:0;background:#E0313F;color:#fff;font:700 13px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Neumorphic Login Mini-Form',
    category: 'forms',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Focus & Submit',
    node: {
      tag: 'form',
      children: [
        { tag: 'input', type: 'text', placeholder: 'Username' },
        { tag: 'button', type: 'submit', text: 'CONNECT' },
      ],
    },
    css: (c) => `
.${c}{width:186px;padding:12px;border-radius:14px;background:#E6E8EA;box-shadow:6px 6px 12px #c2c5c8,-6px -6px 12px #fff;display:flex;flex-direction:column;gap:9px}
.${c} input{padding:8px 10px;border:0;border-radius:8px;background:#E6E8EA;box-shadow:inset 3px 3px 6px #c2c5c8,inset -3px -3px 6px #fff;font:600 11px/1 "Sora",sans-serif;color:#111;outline:none}
.${c} button{padding:8px;border:0;border-radius:8px;background:#111012;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Gradient Border Promo Form',
    category: 'forms',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Apply Code',
    node: {
      tag: 'form',
      children: [
        { tag: 'p', text: 'PROMO CODE' },
        { tag: 'input', type: 'text', placeholder: 'MONS50' },
        { tag: 'button', type: 'submit', text: 'APPLY' },
      ],
    },
    css: (c) => `
.${c}{width:188px;padding:12px;border-radius:12px;background:linear-gradient(#131620,#131620) padding-box,linear-gradient(135deg,#F43F5E,#8B5CF6) border-box;border:2px solid transparent;display:flex;flex-direction:column;gap:7px}
.${c} p{margin:0;font:700 10px/1 "JB Mono",monospace;color:#F472B6}
.${c} input{padding:7px 9px;border-radius:6px;border:1px solid #334155;background:#0F172A;color:#fff;font:600 11px/1 "JB Mono",monospace;outline:none}
.${c} button{padding:8px;border-radius:6px;border:0;background:linear-gradient(90deg,#F43F5E,#8B5CF6);color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Quick Feedback Note Form',
    category: 'forms',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Type & Send',
    node: {
      tag: 'form',
      children: [
        { tag: 'textarea', placeholder: 'Leave feedback...' },
        { tag: 'button', type: 'submit', text: 'SEND NOTE' },
      ],
    },
    css: (c) => `
.${c}{width:188px;display:flex;flex-direction:column;gap:6px}
.${c} textarea{width:100%;height:54px;padding:8px;border-radius:8px;border:1.5px solid #CBD5E1;background:#fff;color:#111;font:500 11px/1.3 "Sora",sans-serif;resize:none;outline:none}
.${c} textarea:focus{border-color:#2563EB}
.${c} button{padding:8px;border-radius:8px;border:0;background:#2563EB;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Split Dark Contact Strip',
    category: 'forms',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Send Ping',
    node: {
      tag: 'form',
      children: [
        { tag: 'input', type: 'text', placeholder: '@username' },
        { tag: 'button', type: 'submit', text: 'PING' },
      ],
    },
    css: (c) => `
.${c}{display:flex;width:190px;border:1px solid #334155;border-radius:8px;overflow:hidden;background:#0F172A}
.${c} input{flex:1;min-width:0;padding:9px 10px;border:0;background:transparent;color:#fff;font:600 11px/1 "JB Mono",monospace;outline:none}
.${c} button{padding:0 12px;border:0;background:#E0313F;color:#fff;font:700 10px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'OTP 4-Digit Access Form',
    category: 'forms',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Verify Code',
    node: {
      tag: 'form',
      children: [
        { tag: 'p', text: '2FA VERIFY' },
        { tag: 'input', type: 'text', defaultValue: '8 4 0 2' },
        { tag: 'button', type: 'submit', text: 'CONFIRM' },
      ],
    },
    css: (c) => `
.${c}{width:186px;padding:12px;border-radius:10px;background:#161923;border:1px solid #2D3343;display:flex;flex-direction:column;gap:7px;text-align:center}
.${c} p{margin:0;font:700 10px/1 "JB Mono",monospace;color:#F59E0B}
.${c} input{padding:8px;border-radius:6px;border:1px solid #334155;background:#0B0D13;color:#fff;text-align:center;font:700 13px/1 "JB Mono",monospace;outline:none}
.${c} button{padding:8px;border-radius:6px;border:0;background:#F59E0B;color:#111;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Minimal Pill Search Form',
    category: 'forms',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Search Query',
    node: {
      tag: 'form',
      children: [
        { tag: 'input', type: 'search', placeholder: 'Find UI...' },
        { tag: 'button', type: 'submit', text: 'GO' },
      ],
    },
    css: (c) => `
.${c}{display:flex;gap:5px;width:190px}
.${c} input{flex:1;min-width:0;padding:8px 11px;border-radius:8px;border:1.5px solid #111;background:#fff;color:#111;font:600 11px/1 "Sora",sans-serif;outline:none}
.${c} button{padding:0 12px;border-radius:8px;border:1.5px solid #111;background:#111;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Accordion Mini Support Form',
    category: 'forms',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Toggle & Submit',
    node: {
      tag: 'details',
      children: [
        { tag: 'summary', text: '+ Quick Message' },
        { tag: 'form', children: [{ tag: 'input', type: 'text', placeholder: 'Message...' }, { tag: 'button', type: 'submit', text: 'Send' }] },
      ],
    },
    css: (c) => `
.${c}{width:186px;border:1.5px solid #CBD5E1;border-radius:8px;background:#fff;padding:8px 10px;font:600 11px/1.2 "Sora",sans-serif;color:#111}
.${c} summary{cursor:pointer;list-style:none}
.${c} form{display:flex;gap:4px;margin-top:8px}
.${c} input{flex:1;min-width:0;padding:6px;border:1px solid #CBD5E1;border-radius:5px;font-size:11px}
.${c} button{padding:6px 9px;border:0;border-radius:5px;background:#E0313F;color:#fff;font:700 10px/1 "JB Mono",monospace;cursor:pointer}`,
  },
  {
    title: 'Neon Glow Signup Box',
    category: 'forms',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Register',
    node: {
      tag: 'form',
      children: [
        { tag: 'input', type: 'text', placeholder: 'Team Name' },
        { tag: 'button', type: 'submit', text: 'CREATE SPACE' },
      ],
    },
    css: (c) => `
.${c}{width:188px;padding:12px;border-radius:10px;background:#0F172A;border:1px solid #6366F1;box-shadow:0 0 18px rgba(99,102,241,.28);display:flex;flex-direction:column;gap:8px}
.${c} input{padding:8px 10px;border-radius:6px;border:1px solid #312E81;background:#090D16;color:#fff;font:600 11px/1 "Sora",sans-serif;outline:none}
.${c} button{padding:8px;border-radius:6px;border:0;background:#6366F1;color:#fff;font:700 10px/1 "JB Mono",monospace;cursor:pointer}`,
  },

  /* ══════════════════════════════════════════════════
     09. PATTERNS (12 Pure CSS Animated Patterns)
     ══════════════════════════════════════════════════ */
  {
    title: 'Isometric 3D Cubes Pattern',
    category: 'patterns',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;--s:34px;--c1:#1d1d1d;--c2:#4e4f51;--c3:#3c3c3c;background:repeating-conic-gradient(from 30deg,#0000 0 120deg,var(--c3) 0 50%) calc(var(--s)/2) calc(var(--s)*0.866),repeating-conic-gradient(from 30deg,var(--c1) 0 60deg,var(--c2) 0 120deg,var(--c3) 0 180deg);background-size:var(--s) calc(var(--s)*1.732)}`,
  },
  {
    title: 'Animated Blueprint Matrix',
    category: 'patterns',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Scroll Loop',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;background-color:#0B132B;background-image:linear-gradient(rgba(56,189,248,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.22) 1px,transparent 1px);background-size:20px 20px;animation:${k} 3s linear infinite}
@keyframes ${k}{to{background-position:20px 20px,20px 20px}}`,
  },
  {
    title: 'Retro Diagonal Caution Stripe',
    category: 'patterns',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Scroll Loop',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;border:2px solid #111;background:repeating-linear-gradient(-45deg,#FDE047 0 12px,#111 12px 24px);background-size:34px 34px;animation:${k} 1.4s linear infinite}
@keyframes ${k}{to{background-position:34px 0}}`,
  },
  {
    title: 'Hexagon Honeycomb Mesh',
    category: 'patterns',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;background:radial-gradient(circle farthest-side at 0% 50%,#18181b 23.5%,rgba(240,166,17,0) 0) 21px 30px,radial-gradient(circle farthest-side at 0% 50%,#E0313F 24%,rgba(240,166,17,0) 0) 19px 30px,linear-gradient(#18181b 14%,rgba(240,166,17,0) 0,rgba(240,166,17,0) 85%,#18181b 0) 0 0,linear-gradient(150deg,#18181b 24%,#E0313F 0,#E0313F 26%,rgba(240,166,17,0) 0,rgba(240,166,17,0) 74%,#E0313F 0,#E0313F 76%,#18181b 0) 0 0,linear-gradient(30deg,#18181b 24%,#E0313F 0,#E0313F 26%,rgba(240,166,17,0) 0,rgba(240,166,17,0) 74%,#E0313F 0,#E0313F 76%,#18181b 0) 0 0,linear-gradient(90deg,#E0313F 2%,#18181b 0,#18181b 98%,#E0313F 0) 0 0 #18181b;background-size:40px 60px}`,
  },
  {
    title: 'Polka Dot Matrix Grid',
    category: 'patterns',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;background-color:#F8FAFC;background-image:radial-gradient(#E0313F 2px,transparent 2px),radial-gradient(#0F172A 2px,transparent 2px);background-size:24px 24px;background-position:0 0,12px 12px;animation:${k} 3s linear infinite}
@keyframes ${k}{to{background-position:24px 24px,36px 36px}}`,
  },
  {
    title: 'Carbon Fiber Dark Weave',
    category: 'patterns',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;background:radial-gradient(#000 15%,transparent 16%) 0 0,radial-gradient(#000 15%,transparent 16%) 8px 8px,radial-gradient(rgba(255,255,255,.1) 15%,transparent 20%) 0 1px,radial-gradient(rgba(255,255,255,.1) 15%,transparent 20%) 8px 9px;background-color:#23252A;background-size:16px 16px}`,
  },
  {
    title: 'Concentric Target Ripples',
    category: 'patterns',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Pulse Pattern',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;background:repeating-radial-gradient(circle at 50% 50%,#111827 0 8px,#6366F1 8px 10px);animation:${k} 2.5s ease-in-out infinite alternate}
@keyframes ${k}{from{background-size:100% 100%}to{background-size:145% 145%}}`,
  },
  {
    title: 'Emerald Checker Mosaic',
    category: 'patterns',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;background-color:#ECFDF5;background-image:conic-gradient(#10B981 90deg,#ECFDF5 90deg 180deg,#047857 180deg 270deg,#ECFDF5 270deg);background-size:28px 28px}`,
  },
  {
    title: 'Neon Synthwave Horizon',
    category: 'patterns',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Scroll Loop',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;background:linear-gradient(180deg,#1E1B4B 0%,#4C1D95 45%,#EC4899 100%);position:relative;overflow:hidden}
.${c}::after{content:"";position:absolute;inset:42% -30% -20%;background:linear-gradient(rgba(34,211,238,.65) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(34,211,238,.65) 1.5px,transparent 1.5px);background-size:18px 14px;transform:perspective(120px) rotateX(55deg);animation:${k} 1.4s linear infinite}
@keyframes ${k}{to{background-position:0 14px,0 0}}`,
  },
  {
    title: 'Zigzag Chevron Fabric',
    category: 'patterns',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;background:linear-gradient(135deg,#F97316 25%,transparent 25%) -16px 0,linear-gradient(225deg,#F97316 25%,transparent 25%) -16px 0,linear-gradient(315deg,#F97316 25%,transparent 25%),linear-gradient(45deg,#F97316 25%,#FFF7ED 25%);background-size:32px 32px}`,
  },
  {
    title: 'Crosshatch Architectural Ink',
    category: 'patterns',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'CSS Pattern',
    node: { tag: 'div' },
    css: (c) => `
.${c}{width:168px;height:106px;border-radius:10px;background-color:#F1F5F9;background-image:repeating-linear-gradient(45deg,rgba(15,23,42,.12) 0 1px,transparent 1px 10px),repeating-linear-gradient(-45deg,rgba(224,49,63,.16) 0 1px,transparent 1px 10px)}`,
  },
  {
    title: 'Plasma Aurora Mesh Pattern',
    category: 'patterns',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Shift Loop',
    node: { tag: 'div' },
    css: (c, k) => `
.${c}{width:168px;height:106px;border-radius:10px;background:radial-gradient(circle at 20% 25%,#38BDF8,transparent 52%),radial-gradient(circle at 80% 75%,#E0313F,transparent 52%),#0F172A;background-size:150% 150%;animation:${k} 3.2s ease-in-out infinite alternate}
@keyframes ${k}{0%{background-position:0% 0%}100%{background-position:100% 100%}}`,
  },

  /* ══════════════════════════════════════════════════
     10. TOOLTIPS (12 Interactive Hover Tooltips)
     ══════════════════════════════════════════════════ */
  {
    title: 'Spring Pop Dark Tooltip',
    category: 'tooltips',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover Badge',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'Hover Tooltip' }, { tag: 'span', text: 'Copied to Clipboard!' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border-radius:8px;border:0;background:#111012;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px) scale(.92);padding:7px 11px;border-radius:6px;background:#E0313F;color:#fff;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .22s cubic-bezier(.2,1.5,.4,1)}
.${c} span::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#E0313F}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}`,
  },
  {
    title: 'Neon Cyber Speech Bubble',
    category: 'tooltips',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover Trigger',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'STATUS [?]' }, { tag: 'span', text: '99.9% UPTIME' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border:1.5px solid #22D3EE;background:#0F172A;color:#22D3EE;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px);padding:7px 12px;background:#22D3EE;color:#052E16;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;box-shadow:0 0 16px rgba(34,211,238,.6);transition:all .2s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Glassmorphic Info Popover',
    category: 'tooltips',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover Icon',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'i' }, { tag: 'span', text: 'Encrypted Node' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font:700 14px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) scale(.88);padding:8px 12px;border-radius:8px;background:rgba(255,255,255,.16);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);color:#fff;font:600 11px/1 "Sora",sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:all .24s}
.${c}:hover span{opacity:1;transform:translateX(-50%) scale(1)}`,
  },
  {
    title: 'Brutalist Comic Callout Tip',
    category: 'tooltips',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover Pop',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'INFO!' }, { tag: 'span', text: 'Ready to copy!' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:9px 16px;border:2px solid #111;background:#FDE047;color:#111;font:700 11px/1 "JB Mono",monospace;box-shadow:3px 3px 0 #111;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px);padding:7px 11px;border:2px solid #111;background:#fff;color:#111;box-shadow:3px 3px 0 #111;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .18s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Instagram Profile Tooltip',
    category: 'tooltips',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover IG',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: '@Akbarbek' }, { tag: 'span', text: 'IG · @Akbarbek_busines' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border-radius:10px;border:0;background:linear-gradient(135deg,#F59E0B,#EC4899,#8B5CF6);color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(8px);padding:7px 12px;border-radius:8px;background:#18181B;color:#FBBF24;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .24s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Side Slide Badge Tooltip',
    category: 'tooltips',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover Slide',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'BETA' }, { tag: 'span', text: 'v4.0 Live' }] },
    css: (c) => `
.${c}{position:relative;display:inline-flex;align-items:center}
.${c} button{padding:9px 14px;border-radius:6px;border:1px solid #475569;background:#1E293B;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:calc(100% + 8px);padding:7px 10px;border-radius:6px;background:#10B981;color:#052E16;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;transform:translateX(-8px);pointer-events:none;transition:all .22s}
.${c}:hover span{opacity:1;transform:translateX(0)}`,
  },
  {
    title: 'Bottom Drop Action Tooltip',
    category: 'tooltips',
    author: 'UiverseKit',
    darkStage: false,
    trigger: 'Hover Drop',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'EXPORT' }, { tag: 'span', text: 'Download .HTML' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border-radius:8px;border:1.5px solid #111;background:#fff;color:#111;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;top:calc(100% + 9px);transform:translateX(-50%) translateY(-6px);padding:7px 11px;border-radius:6px;background:#111;color:#fff;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .2s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Warning Alert Tooltip',
    category: 'tooltips',
    author: 'AkowLab',
    darkStage: true,
    trigger: 'Hover Alert',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: '! 404' }, { tag: 'span', text: 'Offline Cache Active' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:9px 14px;border-radius:6px;border:0;background:#E0313F;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) scale(.85);padding:7px 11px;border-radius:6px;background:#F59E0B;color:#111;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .2s}
.${c}:hover span{opacity:1;transform:translateX(-50%) scale(1)}`,
  },
  {
    title: 'Keyboard Shortcut Hint Tip',
    category: 'tooltips',
    author: 'MonsStudio',
    darkStage: false,
    trigger: 'Hover Key',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'RUN DINO' }, { tag: 'span', text: 'Shortcut: SPACE' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border-radius:8px;border:0;background:#2563EB;color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(5px);padding:6px 10px;border-radius:5px;background:#0F172A;color:#E2E8F0;border:1px solid #475569;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .2s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Pulse Glow Star Tooltip',
    category: 'tooltips',
    author: 'UiverseKit',
    darkStage: true,
    trigger: 'Hover Star',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: '★ 5.0' }, { tag: 'span', text: 'Top Rated UI' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:9px 15px;border-radius:999px;border:1px solid #FBBF24;background:rgba(251,191,36,.12);color:#FBBF24;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px);padding:7px 11px;border-radius:6px;background:#FBBF24;color:#111;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .2s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Soft Shadow Cloud Tip',
    category: 'tooltips',
    author: 'AkowLab',
    darkStage: false,
    trigger: 'Hover Cloud',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'UPLOAD' }, { tag: 'span', text: 'Max 25 MB' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:10px 16px;border-radius:12px;border:0;background:#E6E8EA;color:#111;box-shadow:4px 4px 8px #c3c6ca,-4px -4px 8px #fff;font:700 11px/1 "Sora",sans-serif;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px);padding:7px 12px;border-radius:999px;background:#fff;color:#111;box-shadow:0 8px 20px rgba(0,0,0,.12);font:600 10px/1 "Sora",sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:all .22s}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
  },
  {
    title: 'Flip-In Hologram Tooltip',
    category: 'tooltips',
    author: 'MonsStudio',
    darkStage: true,
    trigger: 'Hover Flip',
    node: { tag: 'div', children: [{ tag: 'button', type: 'button', text: 'PRO TIP' }, { tag: 'span', text: 'Pure CSS Zero JS' }] },
    css: (c) => `
.${c}{position:relative;display:inline-block;perspective:300px}
.${c} button{padding:10px 16px;border-radius:8px;border:0;background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#fff;font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) rotateX(-70deg);transform-origin:bottom center;padding:7px 12px;border-radius:6px;background:#1E293B;color:#F8FAFC;border:1px solid #A855F7;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .28s cubic-bezier(.2,.8,.2,1)}
.${c}:hover span{opacity:1;transform:translateX(-50%) rotateX(0deg)}`,
  },
];
