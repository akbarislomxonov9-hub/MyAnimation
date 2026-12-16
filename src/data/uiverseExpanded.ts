import type { AnimLayout } from './animTypes';
import type { RawUiverseSpec, UiverseCategory } from './uiverseTypes';

interface PalettePair {
  a: string;
  b: string;
  bg: string;
  ink: string;
  dark: boolean;
  styleTag: string;
}

const PALETTES: PalettePair[] = [
  { a: '#E0313F', b: '#FB923C', bg: '#111319', ink: '#F8FAFC', dark: true, styleTag: 'Crimson' },
  { a: '#38BDF8', b: '#818CF8', bg: '#0B1120', ink: '#F8FAFC', dark: true, styleTag: 'Cyan' },
  { a: '#10B981', b: '#22D3EE', bg: '#07130E', ink: '#ECFDF5', dark: true, styleTag: 'Emerald' },
  { a: '#F59E0B', b: '#EF4444', bg: '#18130B', ink: '#FEF3C7', dark: true, styleTag: 'Amber' },
  { a: '#EC4899', b: '#A855F7', bg: '#140E1D', ink: '#FDF2F8', dark: true, styleTag: 'Magenta' },
  { a: '#2563EB', b: '#38BDF8', bg: '#FFFFFF', ink: '#0F172A', dark: false, styleTag: 'Cobalt' },
  { a: '#E0313F', b: '#111012', bg: '#FDE047', ink: '#111012', dark: false, styleTag: 'Brutal' },
  { a: '#059669', b: '#34D399', bg: '#ECFDF5', ink: '#064E3B', dark: false, styleTag: 'Mint' },
  { a: '#7C3AED', b: '#F472B6', bg: '#F5F3FF', ink: '#2E1065', dark: false, styleTag: 'Violet' },
  { a: '#F97316', b: '#FACC15', bg: '#1B1C1F', ink: '#FFFFFF', dark: true, styleTag: 'Solar' },
  { a: '#06B6D4', b: '#10B981', bg: '#F0F9FF', ink: '#0C4A6E', dark: false, styleTag: 'Glacier' },
  { a: '#E11D48', b: '#FB7185', bg: '#FFF1F2', ink: '#881337', dark: false, styleTag: 'Rose' },
  { a: '#84CC16', b: '#22C55E', bg: '#0C1208', ink: '#ECFCCB', dark: true, styleTag: 'Lime' },
  { a: '#6366F1', b: '#EC4899', bg: '#0F172A', ink: '#EEF2FF', dark: true, styleTag: 'Indigo' },
];

const AUTHORS = [
  'UiverseCore',
  'AkowStudio',
  'MonsCraft',
  'AkbarbekUI',
  'PixelForge',
  'CssVortex',
  'CyberGrid',
];

const PHYSICAL_SIZES: { pad: string; fs: string; w: string; h: string; layout: AnimLayout }[] = [
  { pad: '7px 14px', fs: '10px', w: 'auto', h: 'auto', layout: 'compact' },
  { pad: '12px 24px', fs: '12px', w: 'auto', h: 'auto', layout: 'standard' },
  { pad: '14px 32px', fs: '12.5px', w: '215px', h: 'auto', layout: 'wide' },
  { pad: '18px 16px', fs: '11px', w: '120px', h: '92px', layout: 'tall' },
  { pad: '15px 30px', fs: '13.5px', w: '230px', h: '54px', layout: 'featured' },
  { pad: '0px', fs: '10.5px', w: '74px', h: '74px', layout: 'compact' },
  { pad: '13px 26px', fs: '11.5px', w: '192px', h: '48px', layout: 'wide' },
];

function buildExtraForCategory(cat: UiverseCategory): RawUiverseSpec[] {
  const items: RawUiverseSpec[] = [];

  for (let i = 0; i < 28; i++) {
    const p = PALETTES[i % PALETTES.length];
    const author = AUTHORS[(i + cat.length) % AUTHORS.length];
    const mode = i % 14; // 14 distinct mechanics per category!
    const sz = PHYSICAL_SIZES[i % PHYSICAL_SIZES.length];
    const round = ['999px', '14px', '4px', '0px', '18px 0 18px 0', '50%', '10px'][i % 7];
    const numTag = String(i + 13).padStart(2, '0');

    switch (cat) {
      case 'buttons': {
        const names = [
          'Conic Laser', 'Twin Shutter', '3D Isometric Push', 'Liquid Rise', 'Brutal Stamp',
          'Radar Shockwave', 'Octagon Chamfer', 'Orbital Badge', 'Split Curtain', 'Glitch Slice',
          'Neon Corner Draw', 'Holo Foil Sweep', 'Elastic Jelly', 'Tall Monolith',
        ];
        const labels = ['WARP', 'IGNITE', 'PUSH', 'WAVE', 'SNAP', 'PING', 'HEX', 'ORBIT', 'OPEN', 'HACK', 'LOCK', 'PRISM', 'POP', 'CORE'];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'buttons',
          author,
          darkStage: p.dark,
          layout: sz.layout,
          trigger: 'Hover & Active',
          node: { tag: 'button', type: 'button', children: [{ tag: 'span', text: `${labels[mode]} ${numTag}` }] },
          css: (c, k) => {
            if (mode === 0) {
              return `.${c}{position:relative;padding:2px;border-radius:${round === '50%' ? '999px' : round};border:0;background:transparent;overflow:hidden;cursor:pointer}
.${c}::before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,transparent 0 230deg,${p.a} 290deg,${p.b} 360deg);animation:${k} 2s linear infinite}
.${c} span{position:relative;display:grid;place-items:center;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border-radius:${round === '50%' ? '999px' : round};background:${p.bg};color:${p.ink};font:700 ${sz.fs}/1 "JB Mono",monospace;letter-spacing:.12em}
.${c}:hover span{background:${p.a};color:#fff}
@keyframes ${k}{to{transform:rotate(360deg)}}`;
            }
            if (mode === 1) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:2px solid ${p.a};border-radius:${round === '50%' ? '999px' : round};background:transparent;color:${p.dark ? '#fff' : '#111'};font:700 ${sz.fs}/1 "JB Mono",monospace;overflow:hidden;cursor:pointer;transition:color .28s}
.${c}::before,.${c}::after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,${p.a},${p.b});transition:transform .34s cubic-bezier(.16,1,.3,1)}
.${c}::before{clip-path:polygon(0 0,100% 0,0 100%);transform:translate(-100%,-100%)}
.${c}::after{clip-path:polygon(100% 0,100% 100%,0 100%);transform:translate(100%,100%)}
.${c} span{position:relative;z-index:1}
.${c}:hover{color:#fff}
.${c}:hover::before,.${c}:hover::after{transform:translate(0,0)}`;
            }
            if (mode === 2) {
              return `.${c}{padding:0;border:0;border-radius:10px;background:${p.b};cursor:pointer;transform:rotateX(12deg)}
.${c} span{display:grid;place-items:center;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border-radius:10px;background:${p.a};color:#fff;font:700 ${sz.fs}/1 "JB Mono",monospace;transform:translateY(-6px);transition:transform .16s}
.${c}:hover span{transform:translateY(-9px)}
.${c}:active span{transform:translateY(-1px)}`;
            }
            if (mode === 3) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:2px solid ${p.a};border-radius:999px;background:${p.bg};color:${p.ink};font:700 ${sz.fs}/1 "JB Mono",monospace;overflow:hidden;cursor:pointer;transition:color .3s}
.${c}::before{content:"";position:absolute;left:50%;bottom:-135%;width:155%;aspect-ratio:1;border-radius:40%;background:${p.a};transform:translateX(-50%);transition:bottom .48s ease,transform .52s ease}
.${c} span{position:relative;z-index:1}
.${c}:hover{color:#fff}
.${c}:hover::before{bottom:-28%;transform:translateX(-50%) rotate(135deg)}`;
            }
            if (mode === 4) {
              return `.${c}{padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:2.5px solid #111;background:${p.a};color:#fff;font:700 ${sz.fs}/1 "JB Mono",monospace;box-shadow:5px 5px 0 #111;cursor:pointer;transition:all .14s}
.${c}:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 ${p.b}}
.${c}:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}`;
            }
            if (mode === 5 || mode === 7) {
              return `.${c}{position:relative;display:grid;place-items:center;width:78px;height:78px;border-radius:50%;border:2px solid ${p.a};background:${p.bg};color:${p.ink};font:700 10px/1.1 "JB Mono",monospace;cursor:pointer;text-align:center}
.${c}::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid ${p.b};animation:${k} 1.6s ease-out infinite}
.${c}:hover{background:${p.a};color:#fff}
@keyframes ${k}{0%{transform:scale(.95);opacity:.9}100%{transform:scale(1.38);opacity:0}}`;
            }
            if (mode === 6) {
              return `.${c}{padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:0;background:linear-gradient(135deg,${p.a},${p.b});color:#fff;font:700 ${sz.fs}/1 "JB Mono",monospace;clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 14px),calc(100% - 14px) 100%,14px 100%,0 calc(100% - 14px),0 14px);cursor:pointer;transition:transform .22s,filter .22s}
.${c}:hover{transform:scale(1.06);filter:brightness(1.15)}`;
            }
            if (mode === 8) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:1.5px solid ${p.a};background:transparent;color:${p.dark ? '#fff' : '#111'};font:700 ${sz.fs}/1 "JB Mono",monospace;overflow:hidden;cursor:pointer;transition:color .28s}
.${c}::before,.${c}::after{content:"";position:absolute;top:0;width:52%;height:100%;background:${p.a};transition:transform .28s ease}
.${c}::before{left:0;transform:translateX(-102%)}
.${c}::after{right:0;transform:translateX(102%)}
.${c} span{position:relative;z-index:1}
.${c}:hover{color:#fff}
.${c}:hover::before,.${c}:hover::after{transform:translateX(0)}`;
            }
            if (mode === 9) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border:0;background:linear-gradient(45deg,transparent 6%,${p.a} 6%);color:#fff;box-shadow:5px 0 0 ${p.b};font:700 ${sz.fs}/1 "JB Mono",monospace;cursor:pointer}
.${c}:hover{animation:${k} .32s steps(2) infinite}
@keyframes ${k}{0%{transform:translate(-2px,1px)}50%{transform:translate(2px,-1px)}100%{transform:translate(0,0)}}`;
            }
            if (mode === 10) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};background:${p.bg};color:${p.ink};border:0;font:700 ${sz.fs}/1 "JB Mono",monospace;cursor:pointer}
.${c}::before,.${c}::after{content:"";position:absolute;width:12px;height:12px;border:2px solid ${p.a};transition:all .26s cubic-bezier(.2,.8,.2,1)}
.${c}::before{top:0;left:0;border-right:0;border-bottom:0}
.${c}::after{bottom:0;right:0;border-left:0;border-top:0}
.${c}:hover::before,.${c}:hover::after{width:100%;height:100%}`;
            }
            if (mode === 11) {
              return `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border-radius:10px;border:1px solid ${p.a};background:linear-gradient(125deg,${p.bg},${p.a}33);color:${p.ink};font:700 ${sz.fs}/1 "Sora",sans-serif;overflow:hidden;cursor:pointer}
.${c}::after{content:"";position:absolute;top:-40%;left:-60%;width:40%;height:180%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(24deg);transition:left .5s ease}
.${c}:hover::after{left:130%}`;
            }
            if (mode === 12) {
              return `.${c}{padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};border-radius:999px;border:0;background:linear-gradient(135deg,${p.a},${p.b});color:#fff;font:700 ${sz.fs}/1 "Sora",sans-serif;cursor:pointer}
.${c}:hover{animation:${k} .5s ease}
@keyframes ${k}{0%{transform:scale(1,1)}35%{transform:scale(1.18,.84)}70%{transform:scale(.92,1.1)}100%{transform:scale(1,1)}}`;
            }
            return `.${c}{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:124px;height:94px;border:2px solid ${p.a};background:${p.bg};color:${p.ink};font:700 11px/1 "JB Mono",monospace;cursor:pointer;transition:all .24s}
.${c}:hover{background:${p.a};color:#fff;transform:translateY(-4px);box-shadow:0 12px 24px ${p.a}44}`;
          },
        });
        break;
      }

      case 'checkboxes': {
        const names = [
          'Pop Box', 'Hex Shield', 'Strike Tag', '3D Flip Tile', 'Radar Ring', 'Corner Pin', 'Skew Mark',
          'Neon Lock', 'Orb Pulse', 'Twin Bar', 'Prism Check', 'Terminal Flag', 'Bubble Check', 'Cross Tick',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'checkboxes',
          author,
          darkStage: p.dark,
          layout: mode % 5 === 0 ? 'wide' : mode % 4 === 0 ? 'tall' : 'standard',
          trigger: 'Click Check',
          node: {
            tag: 'label',
            children: [
              { tag: 'input', type: 'checkbox', defaultChecked: i % 2 === 0 },
              { tag: 'span' },
              { tag: 'small', text: `${names[mode].toUpperCase()}` },
            ],
          },
          css: (c, k) => {
            if (mode % 3 === 0) {
              return `.${c}{display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border-radius:${round === '50%' ? '12px' : round};border:1.5px solid ${p.a}55;background:${p.bg};cursor:pointer;font:700 11px/1 "JB Mono",monospace;color:${p.ink};transition:all .22s}
.${c} input{display:none}
.${c} span{width:24px;height:24px;border-radius:6px;border:2px solid ${p.a};position:relative;transition:all .2s}
.${c} span::after{content:"✓";position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:14px;transform:scale(0);transition:transform .2s cubic-bezier(.2,1.5,.4,1)}
.${c} input:checked + span{background:${p.a};animation:${k} .38s ease}
.${c} input:checked + span::after{transform:scale(1)}
@keyframes ${k}{45%{transform:scale(1.24,.82)}}`;
            }
            if (mode % 3 === 1) {
              return `.${c}{display:inline-flex;flex-direction:${mode % 4 === 0 ? 'column' : 'row'};align-items:center;gap:9px;cursor:pointer;font:700 11px/1 "JB Mono",monospace;color:${p.dark ? '#F8FAFC' : '#111'}}
.${c} input{display:none}
.${c} span{width:30px;height:30px;border:2px solid #64748B;clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);position:relative;transition:all .24s}
.${c} span::after{content:"✦";position:absolute;inset:0;display:grid;place-items:center;color:#fff;opacity:0;transform:rotate(-45deg);transition:all .22s}
.${c} input:checked + span{background:linear-gradient(135deg,${p.a},${p.b});border-color:${p.a};box-shadow:0 0 14px ${p.a}66}
.${c} input:checked + span::after{opacity:1;transform:rotate(0)}`;
            }
            return `.${c}{display:inline-flex;align-items:center;gap:10px;padding:9px 15px;border-radius:999px;border:1.5px solid #64748B;cursor:pointer;font:700 11px/1 "JB Mono",monospace;color:${p.dark ? '#E2E8F0' : '#111'};transition:all .2s}
.${c} input{display:none}
.${c} span{width:18px;height:18px;border-radius:50%;border:2px solid ${p.a};display:grid;place-items:center}
.${c} span::after{content:"";width:9px;height:9px;border-radius:50%;background:${p.b};transform:scale(0);transition:transform .22s}
.${c} input:checked + span::after{transform:scale(1)}
.${c} input:checked ~ small{color:${p.a}}`;
          },
        });
        break;
      }

      case 'switches': {
        const names = [
          'Solar Day/Night', 'Cyber Rail', 'Elastic Pill', 'Rocker I/O', 'Dual Capsule', 'LED Matrix', 'Orb Glow',
          'Skew Turbo', 'Neumorph Track', 'Brutal Snap', 'Hex Core', 'Liquid Slide', 'Minimal Dot', 'Prism Toggle',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'switches',
          author,
          darkStage: p.dark,
          layout: mode % 5 === 0 ? 'wide' : mode % 3 === 0 ? 'compact' : 'standard',
          trigger: 'Click Toggle',
          node: {
            tag: 'label',
            children: [
              { tag: 'input', type: 'checkbox', defaultChecked: i % 2 === 1 },
              { tag: 'span', children: [{ tag: 'i' }] },
            ],
          },
          css: (c) => {
            const w = mode % 5 === 0 ? 84 : 64;
            const tx = w - 34;
            if (mode % 2 === 0) {
              return `.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:${w}px;height:34px;border-radius:999px;background:linear-gradient(135deg,${p.a},${p.b});overflow:hidden;box-shadow:inset 0 2px 6px rgba(0,0,0,.25);transition:all .3s}
.${c} i{position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#FEF08A;box-shadow:0 0 8px rgba(254,240,138,.85);transition:transform .34s cubic-bezier(.2,1.3,.4,1),background .3s}
.${c} input:checked + span{background:#0F172A;box-shadow:inset 0 0 0 2px ${p.a}}
.${c} input:checked + span i{transform:translateX(${tx}px);background:#E2E8F0;box-shadow:inset -5px -2px 0 #94A3B8}`;
            }
            return `.${c}{display:inline-block;cursor:pointer}
.${c} input{display:none}
.${c} span{position:relative;display:block;width:${w}px;height:32px;background:${p.bg};border:2px solid ${p.a};clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);transition:all .24s}
.${c} i{position:absolute;left:4px;top:4px;width:24px;height:20px;background:${p.a};transition:transform .28s cubic-bezier(.2,1.35,.4,1),background .24s}
.${c} input:checked + span{box-shadow:0 0 14px ${p.a}66}
.${c} input:checked + span i{transform:translateX(${tx}px);background:${p.b}}`;
          },
        });
        break;
      }

      case 'cards': {
        const names = [
          'Conic Neon Frame', '3D Lift Tilt', 'Glass Aurora', 'Curtain Reveal', 'Chamfer Spec',
          'Brutal Offset', 'Orbital Core', 'Hologram Foil', 'Wide Telemetry', 'Tall Monolith',
          'Split Ribbon', 'Layered Stack', 'Terminal Pulse', 'Prism Edge',
        ];
        const cardLayout: AnimLayout =
          mode === 8 ? 'wide' : mode === 9 ? 'tall' : mode === 0 || mode === 7 ? 'featured' : mode % 4 === 0 ? 'compact' : 'standard';
        const cw = cardLayout === 'wide' || cardLayout === 'featured' ? 220 : cardLayout === 'tall' ? 128 : 158;
        const ch = cardLayout === 'tall' ? 148 : cardLayout === 'featured' ? 122 : 104;
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'cards',
          author,
          darkStage: p.dark,
          layout: cardLayout,
          trigger: 'Hover Card',
          node: {
            tag: 'div',
            children: [
              { tag: 'small', text: `UI-${numTag}` },
              { tag: 'p', text: names[mode] },
            ],
          },
          css: (c, k) => {
            if (mode === 0 || mode === 7) {
              return `.${c}{position:relative;width:${cw}px;height:${ch}px;border-radius:14px;background:${p.bg};border:2px solid transparent;background-clip:padding-box;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;overflow:hidden;cursor:pointer}
.${c}::before{content:"";position:absolute;inset:-4px;z-index:-1;background:conic-gradient(from 0deg,${p.a},${p.b},${p.a});animation:${k} 3s linear infinite}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:${p.a}}
.${c} p{margin:0;font:700 13px/1.2 "Sora",sans-serif;color:${p.ink};text-align:center}
@keyframes ${k}{to{transform:rotate(360deg)}}`;
            }
            if (mode === 4 || mode === 9) {
              return `.${c}{width:${cw}px;height:${ch}px;padding:14px;background:${p.bg};border:1.5px solid ${p.a};clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:transform .25s,background .25s}
.${c}:hover{transform:translateY(-5px);background:${p.a}}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:${p.b}}
.${c} p{margin:0;font:700 13px/1.2 "Sora",sans-serif;color:${p.ink}}
.${c}:hover small,.${c}:hover p{color:#fff}`;
            }
            return `.${c}{position:relative;width:${cw}px;height:${ch}px;padding:14px;border-radius:12px;background:linear-gradient(135deg,${p.a}22,${p.b}14);border:1.5px solid ${p.a}66;display:flex;flex-direction:column;justify-content:space-between;transition:transform .26s cubic-bezier(.2,.8,.2,1),box-shadow .26s;cursor:pointer}
.${c}:hover{transform:translateY(-6px) rotate(-1.5deg);box-shadow:0 12px 26px ${p.a}44;border-color:${p.a}}
.${c} small{font:700 10px/1 "JB Mono",monospace;color:${p.a}}
.${c} p{margin:0;font:700 13px/1.2 "Sora",sans-serif;color:${p.dark ? '#fff' : '#111'}}`;
          },
        });
        break;
      }

      case 'loaders': {
        const names = [
          'Gyroscope Rings', 'Equalizer Wave', 'Bouncing Dots', '3D Cube Flip', 'Morph Blob',
          'Radar Sweep', 'Laser Bar', 'Spiral Orbit', 'DNA Strand', 'Infinity Track',
          'Domino Step', 'Pulse Cross', 'Helix Spin', 'Beacon Ring',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'loaders',
          author,
          darkStage: p.dark,
          layout: mode === 6 || mode === 9 ? 'wide' : mode % 4 === 0 ? 'compact' : 'standard',
          trigger: 'Continuous Loop',
          node: {
            tag: 'div',
            children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
          },
          css: (c, k) => {
            if (mode === 0 || mode === 7) {
              return `.${c}{position:relative;width:54px;height:54px}
.${c} span{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:${p.a};animation:${k} 1s linear infinite}
.${c} span:nth-child(2){inset:7px;border-top-color:transparent;border-bottom-color:${p.b};animation-duration:.7s;animation-direction:reverse}
.${c} span:nth-child(3){inset:15px;border-top-color:${p.a};animation-duration:.55s}
.${c} span:nth-child(4){display:none}
@keyframes ${k}{to{transform:rotate(360deg)}}`;
            }
            if (mode === 1 || mode === 8) {
              return `.${c}{display:flex;align-items:center;gap:6px;height:42px}
.${c} span{width:7px;height:14px;border-radius:99px;background:linear-gradient(180deg,${p.a},${p.b});animation:${k} .85s ease-in-out infinite}
.${c} span:nth-child(2){animation-delay:.12s}
.${c} span:nth-child(3){animation-delay:.24s}
.${c} span:nth-child(4){animation-delay:.36s}
@keyframes ${k}{0%,100%{height:12px;opacity:.4}50%{height:40px;opacity:1}}`;
            }
            if (mode === 6 || mode === 9) {
              return `.${c}{position:relative;width:160px;height:10px;border-radius:99px;background:${p.dark ? '#1E293B' : '#CBD5E1'};overflow:hidden}
.${c} span:first-child{position:absolute;left:-45%;top:0;width:45%;height:100%;border-radius:99px;background:linear-gradient(90deg,${p.a},${p.b});animation:${k} 1.15s ease-in-out infinite}
.${c} span:not(:first-child){display:none}
@keyframes ${k}{0%{left:-45%}50%{left:100%}100%{left:-45%}}`;
            }
            if (mode === 4) {
              return `.${c} span:first-child{display:block;width:48px;height:48px;background:linear-gradient(135deg,${p.a},${p.b});animation:${k} 2s ease-in-out infinite}
.${c} span:not(:first-child){display:none}
@keyframes ${k}{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:rotate(0)}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:rotate(180deg)}}`;
            }
            return `.${c}{display:flex;align-items:center;gap:8px;height:36px}
.${c} span{width:11px;height:11px;border-radius:${mode === 10 ? '2px' : '50%'};background:${p.a};animation:${k} .8s ease-in-out infinite}
.${c} span:nth-child(2){background:${p.b};animation-delay:.14s}
.${c} span:nth-child(3){animation-delay:.28s}
.${c} span:nth-child(4){background:${p.b};animation-delay:.42s}
@keyframes ${k}{0%,100%{transform:translateY(0) scale(.85)}50%{transform:translateY(-13px) scale(1.15)}}`;
          },
        });
        break;
      }

      case 'inputs': {
        const names = [
          'Laser Line', 'Cyber Cut', 'Pill Stretch', 'Brutal Field', 'Conic Halo', 'Terminal Prompt', 'Dashed OTP',
          'Glass Pass', 'Notch Tag', 'Neon Ring', 'Underline Glow', 'Matrix Box', 'Soft Well', 'Wide Command',
        ];
        const iw = mode === 13 || mode === 2 ? 210 : 178;
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'inputs',
          author,
          darkStage: p.dark,
          layout: mode === 13 || mode === 2 ? 'wide' : 'standard',
          trigger: 'Focus & Type',
          node: { tag: 'div', children: [{ tag: 'input', type: 'text', placeholder: `${names[mode]}...` }, { tag: 'span' }] },
          css: (c) => {
            if (mode % 3 === 0) {
              return `.${c}{position:relative;width:${iw}px}
.${c} input{width:100%;padding:9px 4px;border:0;border-bottom:2px solid #475569;background:transparent;color:${p.dark ? '#fff' : '#111'};font:600 12px/1 "JB Mono",monospace;outline:none}
.${c} span{position:absolute;left:0;bottom:0;width:0;height:2.5px;background:linear-gradient(90deg,${p.a},${p.b});transition:width .28s ease}
.${c} input:focus + span{width:100%}`;
            }
            if (mode % 3 === 1) {
              return `.${c} input{width:${iw}px;padding:10px 14px;border-radius:999px;border:2px solid ${p.a}88;background:${p.bg};color:${p.ink};font:600 12px/1 "Sora",sans-serif;outline:none;transition:all .24s}
.${c} input:focus{border-color:${p.a};box-shadow:0 0 0 4px ${p.a}33}`;
            }
            return `.${c} input{width:${iw}px;padding:10px 12px;border-radius:${round === '50%' ? '6px' : round};border:2px solid ${p.a};background:${p.bg};color:${p.ink};font:600 12px/1 "JB Mono",monospace;box-shadow:4px 4px 0 ${p.a};outline:none;transition:all .16s}
.${c} input:focus{transform:translate(-2px,-2px);box-shadow:6px 6px 0 ${p.b}}`;
          },
        });
        break;
      }

      case 'radios': {
        const name = `uvx_r_${i}`;
        const names = [
          'Segmented Pill', 'Cyber Tiles', 'Pulse Dots', 'Brutal Stamps', 'Skew Tabs', 'Glass Pills', 'Step Matrix',
          'Glow Rings', 'Star Rank', 'Tall Stack', 'Orb Selector', 'Minimal Checks', 'Hex Select', 'Dual Mode',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'radios',
          author,
          darkStage: p.dark,
          layout: mode === 9 ? 'tall' : mode % 4 === 0 ? 'wide' : 'standard',
          trigger: 'Select Option',
          node: {
            tag: 'div',
            children: [
              { tag: 'label', children: [{ tag: 'input', type: 'radio', name, defaultChecked: true }, { tag: 'span', text: '01' }] },
              { tag: 'label', children: [{ tag: 'input', type: 'radio', name }, { tag: 'span', text: '02' }] },
              { tag: 'label', children: [{ tag: 'input', type: 'radio', name }, { tag: 'span', text: '03' }] },
            ],
          },
          css: (c) => `
.${c}{display:inline-flex;flex-direction:${mode === 9 ? 'column' : 'row'};gap:6px;padding:4px;border-radius:${round === '50%' ? '12px' : round};background:${p.dark ? '#161A25' : '#E2E8F0'}}
.${c} label{cursor:pointer}
.${c} input{display:none}
.${c} span{display:grid;place-items:center;min-width:40px;padding:8px 11px;border-radius:${round === '50%' ? '8px' : round};font:700 11px/1 "JB Mono",monospace;color:${p.dark ? '#CBD5E1' : '#334155'};transition:all .2s}
.${c} input:checked + span{background:linear-gradient(135deg,${p.a},${p.b});color:#fff;box-shadow:0 3px 10px ${p.a}55}`,
        });
        break;
      }

      case 'forms': {
        const names = [
          'Glass Auth', 'Cyber Key', 'Brutal Join', 'Holo Promo', 'Inline Bar', '2FA Verify', 'Dark Ping',
          'Token Vault', 'Team Invite', 'Feedback Box', 'Quick Search', 'Neumorph Box', 'OTP Card', 'Command Form',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'forms',
          author,
          darkStage: p.dark,
          layout: mode % 3 === 0 ? 'featured' : mode % 2 === 0 ? 'tall' : 'standard',
          trigger: 'Type & Submit',
          node: {
            tag: 'form',
            children: [
              { tag: 'p', text: `${names[mode].toUpperCase()} // ${numTag}` },
              { tag: 'input', type: 'text', placeholder: 'Enter value...' },
              { tag: 'button', type: 'submit', text: 'EXECUTE →' },
            ],
          },
          css: (c) => `
.${c}{width:${mode % 3 === 0 ? '210px' : '184px'};padding:12px;border-radius:${round === '999px' || round === '50%' ? '12px' : round};background:${p.bg};border:1.5px solid ${p.a};box-shadow:0 8px 20px ${p.a}22;display:flex;flex-direction:column;gap:7px}
.${c} p{margin:0;font:700 10px/1 "JB Mono",monospace;color:${p.a}}
.${c} input{padding:7px 9px;border-radius:6px;border:1px solid ${p.a}55;background:${p.dark ? '#0B0E14' : '#fff'};color:${p.dark ? '#fff' : '#111'};font:600 11px/1 "Sora",sans-serif;outline:none}
.${c} button{padding:8px;border-radius:6px;border:0;background:linear-gradient(90deg,${p.a},${p.b});color:#fff;font:700 10px/1 "JB Mono",monospace;cursor:pointer}`,
        });
        break;
      }

      case 'patterns': {
        const names = [
          'Blueprint Scroll', 'Hazard Diagonal', 'Conic Checkers', 'Radial Ripples', 'Crosshatch Ink',
          'Polka Matrix', 'Aurora Plasma', 'Laser Weave', 'Hex Tiles', 'Retro Horizon',
          'Wide Strip', 'Tall Swatch', 'Prism Checker', 'Cyber Grid',
        ];
        const patLayout: AnimLayout = mode === 10 ? 'wide' : mode === 11 ? 'tall' : mode === 6 ? 'featured' : 'standard';
        const pw = patLayout === 'wide' || patLayout === 'featured' ? 225 : patLayout === 'tall' ? 132 : 172;
        const ph = patLayout === 'tall' ? 148 : patLayout === 'featured' ? 124 : 106;
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'patterns',
          author,
          darkStage: p.dark,
          layout: patLayout,
          trigger: 'CSS Pattern',
          node: { tag: 'div' },
          css: (c, k) => {
            if (mode % 7 === 0) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background-color:${p.bg};background-image:linear-gradient(${p.a}44 1px,transparent 1px),linear-gradient(90deg,${p.a}44 1px,transparent 1px);background-size:18px 18px;animation:${k} 2.6s linear infinite}
@keyframes ${k}{to{background-position:18px 18px}}`;
            }
            if (mode % 7 === 1) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background:repeating-linear-gradient(-45deg,${p.a} 0 10px,${p.bg} 10px 22px);background-size:32px 32px;animation:${k} 1.4s linear infinite}
@keyframes ${k}{to{background-position:32px 0}}`;
            }
            if (mode % 7 === 2) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background-color:${p.bg};background-image:conic-gradient(${p.a} 90deg,${p.bg} 90deg 180deg,${p.b} 180deg 270deg,${p.bg} 270deg);background-size:26px 26px}`;
            }
            if (mode % 7 === 3) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background:repeating-radial-gradient(circle at 50% 50%,${p.bg} 0 8px,${p.a} 8px 10px);animation:${k} 2.4s ease-in-out infinite alternate}
@keyframes ${k}{from{background-size:100% 100%}to{background-size:145% 145%}}`;
            }
            if (mode % 7 === 4) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background-color:${p.bg};background-image:repeating-linear-gradient(45deg,${p.a}33 0 2px,transparent 2px 10px),repeating-linear-gradient(-45deg,${p.b}33 0 2px,transparent 2px 10px)}`;
            }
            if (mode % 7 === 5) {
              return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background-color:${p.bg};background-image:radial-gradient(${p.a} 2px,transparent 2px),radial-gradient(${p.b} 2px,transparent 2px);background-size:22px 22px;background-position:0 0,11px 11px}`;
            }
            return `.${c}{width:${pw}px;height:${ph}px;border-radius:10px;background:radial-gradient(circle at 20% 25%,${p.a},transparent 54%),radial-gradient(circle at 80% 75%,${p.b},transparent 54%),${p.bg};background-size:150% 150%;animation:${k} 3s ease-in-out infinite alternate}
@keyframes ${k}{to{background-position:100% 100%}}`;
          },
        });
        break;
      }

      case 'tooltips': {
        const names = [
          'Spring Pop', 'Neon Bubble', 'Glass Info', 'Comic Callout', 'Side Slide', 'Bottom Drop', '3D Flip Tip',
          'Badge Reveal', 'Key Shortcut', 'Radar Hint', 'Alert Flag', 'Cloud Tip', 'Hex Hint', 'Pill Popover',
        ];
        items.push({
          title: `${p.styleTag} ${names[mode]} ${numTag}`,
          category: 'tooltips',
          author,
          darkStage: p.dark,
          layout: mode % 5 === 0 ? 'wide' : mode % 3 === 0 ? 'compact' : 'standard',
          trigger: 'Hover Tip',
          node: {
            tag: 'div',
            children: [
              { tag: 'button', type: 'button', text: `TIP ${numTag}` },
              { tag: 'span', text: `${names[mode]} Ready` },
            ],
          },
          css: (c) => `
.${c}{position:relative;display:inline-block}
.${c} button{padding:${sz.pad === '0px' ? '10px 16px' : sz.pad};border-radius:${round === '50%' ? '999px' : round};border:1.5px solid ${p.a};background:${p.bg};color:${p.ink};font:700 11px/1 "JB Mono",monospace;cursor:pointer}
.${c} span{position:absolute;left:50%;${mode === 5 ? 'top:calc(100% + 9px);transform:translateX(-50%) translateY(-6px)' : 'bottom:calc(100% + 10px);transform:translateX(-50%) translateY(6px)'};padding:7px 11px;border-radius:6px;background:linear-gradient(135deg,${p.a},${p.b});color:#fff;font:700 10px/1 "JB Mono",monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:all .22s cubic-bezier(.2,1.5,.4,1)}
.${c}:hover span{opacity:1;transform:translateX(-50%) translateY(0)}`,
        });
        break;
      }
    }
  }

  return items;
}

export const UIVERSE_EXPANDED_280: RawUiverseSpec[] = [
  ...buildExtraForCategory('buttons'),
  ...buildExtraForCategory('checkboxes'),
  ...buildExtraForCategory('switches'),
  ...buildExtraForCategory('cards'),
  ...buildExtraForCategory('loaders'),
  ...buildExtraForCategory('inputs'),
  ...buildExtraForCategory('radios'),
  ...buildExtraForCategory('forms'),
  ...buildExtraForCategory('patterns'),
  ...buildExtraForCategory('tooltips'),
];
