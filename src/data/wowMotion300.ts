import type { AnimLayout, RawAnimSpec } from './animTypes';

const PALETTES = [
  { a: '#E0313F', b: '#1B1C1F', c: '#FDA4AF' },
  { a: '#2563EB', b: '#0F172A', c: '#93C5FD' },
  { a: '#10B981', b: '#111827', c: '#6EE7B7' },
  { a: '#F59E0B', b: '#18181B', c: '#FDE68A' },
  { a: '#7C3AED', b: '#14111D', c: '#DDD6FE' },
  { a: '#EC4899', b: '#1C1018', c: '#FBCFE8' },
  { a: '#06B6D4', b: '#0B1720', c: '#A5F3FC' },
  { a: '#84CC16', b: '#12180C', c: '#D9F99D' },
  { a: '#F97316', b: '#1A130E', c: '#FED7AA' },
  { a: '#E11D48', b: '#141518', c: '#FDA4AF' },
];

const MOTION_NAMES = [
  '3D Gyroscope Rings', 'Rotating 3D Cube', 'Newton Pendulum', 'Liquid Wave Orb', 'Spectrum Audio Wave',
  'Radar Conic Scanner', 'Polygon Core Morph', 'Cyber Progress Rail', 'Hexagon Pulse Reactor', 'Stepped Glitch Banner',
  'Dual Orbiting Satellites', 'Stair Bounce Equalizer', 'EKG Heartbeat Node', 'Velocity Slash Crest', 'Double Helix Wave',
  'Domino 3D Flip Cascade', 'Organic Lava Blob', 'Sonar Shockwave Ping', 'Metallic Shimmer Type', 'CSS Typewriter Stream',
  'Conic Aperture Shutter', '3D Spiral Vortex', 'Grid Cell Wave Matrix', 'Dual Gear Telemetry', 'Origami Prism Spin',
];

const LAYOUTS: AnimLayout[] = ['featured', 'tall', 'wide', 'compact', 'standard'];

/**
 * Generates 300 distinct Continuous 3D, Loader & Motion Animations with Varied Scales & Structures (IDs 601..900)
 */
function buildMotionSpec(i: number): RawAnimSpec {
  const globalNum = 601 + i;
  const cls = `a${globalNum}`;
  const mech = i % 25;
  const sub = Math.floor(i / 25); // 0..11
  const pal = PALETTES[(i + sub * 3) % PALETTES.length];
  const speed = 0.8 + (sub % 5) * 0.25;
  const title = `${MOTION_NAMES[mech]} #${globalNum}`;
  const sizeMod = sub % 3; // 0: compact/small, 1: medium, 2: large hero

  switch (mech) {
    case 0: {
      const dim = 42 + sizeMod * 20; // 42px, 62px, 82px
      return {
        title, category: 'motion', trigger: '3d loop', darkStage: true, layout: sizeMod === 2 ? 'featured' : 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:${dim}px;height:${dim}px;perspective:420px;}
.${c} span{position:absolute;inset:0;border-radius:50%;border:2.5px solid transparent;border-top-color:${pal.a};}
.${c} span:nth-child(1){animation:${k}a ${speed}s linear infinite;}
.${c} span:nth-child(2){border-top-color:${pal.c};animation:${k}b ${speed * 1.25}s linear infinite;}
.${c} span:nth-child(3){border-top-color:#fff;animation:${k}c ${speed * 1.5}s linear infinite;}
@keyframes ${k}a{from{transform:rotateX(${30 + sub * 2}deg) rotateY(-45deg) rotateZ(0)}to{transform:rotateX(${30 + sub * 2}deg) rotateY(-45deg) rotateZ(360deg)}}
@keyframes ${k}b{from{transform:rotateX(50deg) rotateY(${10 + sub * 4}deg) rotateZ(0)}to{transform:rotateX(50deg) rotateY(${10 + sub * 4}deg) rotateZ(360deg)}}
@keyframes ${k}c{from{transform:rotateX(35deg) rotateY(55deg) rotateZ(0)}to{transform:rotateX(35deg) rotateY(55deg) rotateZ(360deg)}}`,
      };
    }

    case 1: {
      const dim = 28 + sizeMod * 12; // 28, 40, 52px
      const half = Math.round(dim / 2);
      return {
        title, category: 'motion', trigger: '3d cube', darkStage: true, layout: sizeMod === 2 ? 'featured' : 'standard',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:${dim}px;height:${dim}px;transform-style:preserve-3d;animation:${k} ${2.4 + sub * 0.22}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};}
.${c} span{position:absolute;inset:0;border:2px solid ${pal.a};background:${pal.a}2a;}
.${c} span:nth-child(1){transform:translateZ(${half}px);}.${c} span:nth-child(2){transform:rotateY(90deg) translateZ(${half}px);}
.${c} span:nth-child(3){transform:rotateY(180deg) translateZ(${half}px);}.${c} span:nth-child(4){transform:rotateY(-90deg) translateZ(${half}px);}
@keyframes ${k}{from{transform:rotateX(${sub % 2 === 0 ? '-22deg' : '22deg'}) rotateY(0)}to{transform:rotateX(${sub % 2 === 0 ? '-22deg' : '22deg'}) rotateY(360deg)}}`,
      };
    }

    case 2:
      return {
        title, category: 'motion', trigger: 'pendulum loop', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, children: Array.from({ length: 4 + (sub % 4) }, () => ({ tag: 'i' as const })) },
        css: (c, k) => `.${c}{display:inline-flex;gap:5px;padding-top:26px;}
.${c} i{width:13px;height:13px;border-radius:50%;background:#CBD7D7;transform-origin:50% -26px;}
.${c} i:first-child{background:${pal.a};animation:${k}l ${0.9 + sub * 0.08}s ease-in-out infinite;}
.${c} i:last-child{background:${pal.a};animation:${k}r ${0.9 + sub * 0.08}s ease-in-out infinite;}
@keyframes ${k}l{0%,50%,100%{transform:rotate(0)}25%{transform:rotate(${28 + sub}deg)}}
@keyframes ${k}r{0%,50%,100%{transform:rotate(0)}75%{transform:rotate(-${28 + sub}deg)}}`,
      };

    case 3: {
      const dim = 48 + sizeMod * 16;
      return {
        title, category: 'motion', trigger: 'liquid orb', layout: sizeMod === 2 ? 'featured' : 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:${dim}px;height:${dim}px;border-radius:${sub % 2 === 0 ? '50%' : '14px'};border:2px solid ${pal.b};overflow:hidden;background:#fff;}
.${c} span{position:absolute;left:-35%;top:${48 - sub}%;width:170%;height:170%;background:${pal.a};border-radius:38%;animation:${k} ${2 + sub * 0.2}s linear infinite;}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };
    }

    case 4: {
      const cnt = 6 + (sub % 6);
      return {
        title, category: 'motion', trigger: 'spectrum loop', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: Array.from({ length: cnt }, () => ({ tag: 'i' as const })) },
        css: (c, k) => `.${c}{display:inline-flex;align-items:${sub % 2 === 0 ? 'center' : 'flex-end'};gap:5px;height:56px;}
.${c} i{width:6px;height:12px;border-radius:3px;background:${pal.a};animation:${k} ${speed}s ease-in-out infinite;}
.${c} i:nth-child(even){background:${pal.c};animation-delay:.12s;}
.${c} i:nth-child(3n){animation-delay:.24s;}.${c} i:nth-child(4n){animation-delay:.36s;}
@keyframes ${k}{0%,100%{height:10px}50%{height:52px}}`,
      };
    }

    case 5: {
      const dim = 52 + sizeMod * 16;
      return {
        title, category: 'motion', trigger: 'radar sweep', darkStage: true, layout: sizeMod === 2 ? 'featured' : 'compact',
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{position:relative;width:${dim}px;height:${dim}px;border-radius:50%;border:2px solid ${pal.a};background:conic-gradient(from 0deg,transparent 70%,${pal.a});animation:${k} ${1 + sub * 0.14}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};}
.${c}::after{content:"";position:absolute;inset:18px;border-radius:50%;border:1px solid ${pal.c}66;}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };
    }

    case 6:
      return {
        title, category: 'motion', trigger: 'morph loop', darkStage: true, layout: LAYOUTS[(sub + mech) % LAYOUTS.length],
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{width:${42 + sizeMod * 14}px;height:${42 + sizeMod * 14}px;background:${pal.a};animation:${k} ${2.2 + sub * 0.2}s ease-in-out infinite;}
@keyframes ${k}{0%,100%{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:rotate(0)}50%{clip-path:polygon(20% 0,80% 0,100% 100%,0 100%);transform:rotate(180deg) scale(.85);background:${pal.c};}}`,
      };

    case 7:
      return {
        title, category: 'motion', trigger: 'rail loop', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }] },
        css: (c, k) => `.${c}{width:${175 + sizeMod * 25}px;height:${6 + (sub % 5) * 2}px;background:rgba(255,255,255,.16);border-radius:999px;overflow:hidden;}
.${c} span{display:block;width:40%;height:100%;background:${pal.a};border-radius:inherit;animation:${k} ${0.9 + sub * 0.12}s cubic-bezier(.4,0,.2,1) infinite;}
@keyframes ${k}{0%{transform:translateX(-110%)}100%{transform:translateX(270%)}}`,
      };

    case 8:
      return {
        title, category: 'motion', trigger: 'hex reactor', darkStage: true, layout: sizeMod === 2 ? 'tall' : 'compact',
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{width:${46 + sizeMod * 14}px;height:${46 + sizeMod * 14}px;background:${pal.c};clip-path:polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0 50%);animation:${k} ${1.3 + sub * 0.15}s ease-in-out infinite;}
@keyframes ${k}{0%,100%{transform:scale(.82) rotate(0);background:${pal.c}}50%{transform:scale(1.18) rotate(60deg);background:${pal.a}}}`,
      };

    case 9:
      return {
        title, category: 'motion', trigger: 'glitch loop', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `SYS_404 // NODE_${sub + 1}` },
        css: (c, k) => `.${c}{font:900 ${16 + sizeMod * 2}px/1 monospace;color:#fff;animation:${k} ${1.5 + sub * 0.15}s steps(2) infinite;}
@keyframes ${k}{0%,76%,100%{text-shadow:none;transform:none}82%{text-shadow:-4px 0 ${pal.a},4px 0 #38BDF8;transform:skewX(9deg)}90%{text-shadow:4px 0 ${pal.a},-4px 0 ${pal.c};transform:translateX(-3px)}}`,
      };

    case 10:
      return {
        title, category: 'motion', trigger: 'orbiters', darkStage: true, layout: sizeMod === 2 ? 'featured' : 'compact',
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{position:relative;width:${44 + sizeMod * 16}px;height:${44 + sizeMod * 16}px;border:1px solid rgba(255,255,255,.22);border-radius:50%;animation:${k} ${speed}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};}
.${c}::before,.${c}::after{content:"";position:absolute;width:11px;height:11px;border-radius:50%;}
.${c}::before{top:-5px;left:50%;transform:translateX(-50%);background:${pal.a};}
.${c}::after{bottom:-5px;left:50%;transform:translateX(-50%);background:${pal.c};}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };

    case 11:
      return {
        title, category: 'motion', trigger: 'bounce loop', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
        css: (c, k) => `.${c}{display:inline-flex;align-items:flex-end;gap:7px;height:58px;}
.${c} i{width:9px;height:16px;background:${pal.c};border-radius:${sub % 2 === 0 ? '0' : '999px'};animation:${k} ${0.75 + sub * 0.08}s ease-in-out infinite alternate;}
.${c} i:nth-child(2){animation-delay:.12s;background:${pal.a};}.${c} i:nth-child(3){animation-delay:.24s;}.${c} i:nth-child(4){animation-delay:.36s;background:${pal.a};}.${c} i:nth-child(5){animation-delay:.48s;}
@keyframes ${k}{from{transform:translateY(0)}to{transform:translateY(-28px)}}`,
      };

    case 12:
      return {
        title, category: 'motion', trigger: 'heartbeat', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `BPM // ${70 + sub * 8}` },
        css: (c, k) => `.${c}{padding:14px 28px;background:#141518;color:${pal.a};border:1.5px solid ${pal.a};border-radius:${sub % 2 === 0 ? '6px' : '999px'};font:900 14px/1 monospace;animation:${k} ${1 + sub * 0.1}s ease-in-out infinite;}
@keyframes ${k}{0%,100%{transform:scale(1)}14%{transform:scale(1.18)}28%{transform:scale(1)}42%{transform:scale(1.1)}}`,
      };

    case 13:
      return {
        title, category: 'motion', trigger: 'crest loop', darkStage: true, layout: 'standard',
        node: { tag: 'div', className: cls, children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
        css: (c, k) => `.${c}{display:inline-flex;align-items:center;gap:8px;padding:16px 26px;background:#0F1115;border:1px solid ${pal.a}55;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);}
.${c} i{width:8px;height:22px;background:${pal.a};transform:skewX(-22deg);animation:${k} ${speed}s ease-in-out infinite;}
.${c} i:nth-child(2){animation-delay:.14s;background:#fff;}.${c} i:nth-child(3){animation-delay:.28s;}
@keyframes ${k}{0%,100%{transform:skewX(-22deg) scaleY(.65)}50%{transform:skewX(-22deg) scaleY(1.35)}}`,
      };

    case 14:
      return {
        title, category: 'motion', trigger: 'helix loop', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: Array.from({ length: 8 }, () => ({ tag: 'i' as const })) },
        css: (c, k) => `.${c}{display:inline-flex;align-items:center;gap:8px;height:52px;}
.${c} i{width:9px;height:9px;border-radius:50%;background:${pal.c};animation:${k} ${speed}s ease-in-out infinite;}
.${c} i:nth-child(even){background:${pal.a};}
.${c} i:nth-child(2){animation-delay:.08s}.${c} i:nth-child(3){animation-delay:.16s}.${c} i:nth-child(4){animation-delay:.24s}.${c} i:nth-child(5){animation-delay:.32s}.${c} i:nth-child(6){animation-delay:.4s}.${c} i:nth-child(7){animation-delay:.48s}.${c} i:nth-child(8){animation-delay:.56s}
@keyframes ${k}{0%,100%{transform:translateY(-14px) scale(.8)}50%{transform:translateY(14px) scale(1.25)}}`,
      };

    case 15:
      return {
        title, category: 'motion', trigger: 'domino 3d', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
        css: (c, k) => `.${c}{display:inline-flex;gap:8px;perspective:340px;}
.${c} i{width:14px;height:38px;background:${pal.c};animation:${k} ${1.2 + sub * 0.12}s ease-in-out infinite;}
.${c} i:nth-child(2){animation-delay:.12s;background:${pal.a};}.${c} i:nth-child(3){animation-delay:.24s;}.${c} i:nth-child(4){animation-delay:.36s;background:${pal.a};}.${c} i:nth-child(5){animation-delay:.48s;}
@keyframes ${k}{0%,100%{transform:rotate${sub % 2 === 0 ? 'Y' : 'X'}(0)}50%{transform:rotate${sub % 2 === 0 ? 'Y' : 'X'}(180deg)}}`,
      };

    case 16:
      return {
        title, category: 'motion', trigger: 'fluid blob', darkStage: true, layout: 'featured',
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{width:${50 + sizeMod * 14}px;height:${50 + sizeMod * 14}px;background:linear-gradient(135deg,${pal.a},${pal.c});animation:${k} ${3.2 + sub * 0.3}s ease-in-out infinite;}
@keyframes ${k}{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:rotate(90deg) scale(1.08)}}`,
      };

    case 17:
      return {
        title, category: 'motion', trigger: 'sonar ping', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:18px;height:18px;border-radius:50%;background:${pal.a};}
.${c} span{position:absolute;inset:0;border-radius:50%;border:2px solid ${pal.a};animation:${k} ${1.3 + sub * 0.12}s cubic-bezier(.16,1,.3,1) infinite;}
@keyframes ${k}{0%{transform:scale(1);opacity:1}100%{transform:scale(3.8);opacity:0}}`,
      };

    case 18:
      return {
        title, category: 'motion', trigger: 'shimmer text', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `AKOW SYSTEM WAVE ${sub + 1}` },
        css: (c, k) => `.${c}{font:900 18px/1 "Sora",sans-serif;letter-spacing:.08em;background:linear-gradient(90deg,#4D4A4E,#fff,${pal.a},#4D4A4E);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:${k} ${1.8 + sub * 0.2}s linear infinite;}
@keyframes ${k}{to{background-position:-250% 0;}}`,
      };

    case 19:
      return {
        title, category: 'motion', trigger: 'type stream', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `execNode(${sub + 1});` },
        css: (c, k) => `.${c}{width:0;overflow:hidden;white-space:nowrap;border-right:2px solid ${pal.a};color:${pal.c};font:700 14px/1.2 monospace;animation:${k} ${2.2 + sub * 0.2}s steps(13) infinite;}
@keyframes ${k}{0%,15%{width:0}65%,90%{width:13ch}100%{width:0}}`,
      };

    case 20:
      return {
        title, category: 'motion', trigger: 'conic spin', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:${48 + sizeMod * 12}px;height:${48 + sizeMod * 12}px;border-radius:50%;background:conic-gradient(from 0deg,${pal.a},#0F1115,${pal.c},${pal.a});animation:${k} ${1.1 + sub * 0.15}s linear infinite;}
.${c} span{position:absolute;inset:8px;border-radius:50%;background:#141518;}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };

    case 21:
      return {
        title, category: 'motion', trigger: '3d dual rings', darkStage: true, layout: 'featured',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }] },
        css: (c, k) => `.${c}{position:relative;width:${52 + sizeMod * 14}px;height:${52 + sizeMod * 14}px;border:3px solid transparent;border-top-color:${pal.c};border-right-color:${pal.c};border-radius:50%;animation:${k} ${speed}s linear infinite;}
.${c} span{position:absolute;inset:8px;border:3px solid transparent;border-bottom-color:${pal.a};border-left-color:${pal.a};border-radius:50%;animation:${k} ${speed * 0.7}s linear infinite reverse;}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };

    case 22:
      return {
        title, category: 'motion', trigger: 'matrix grid', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, children: Array.from({ length: 9 }, () => ({ tag: 'i' as const })) },
        css: (c, k) => `.${c}{display:inline-grid;grid-template-columns:repeat(3,16px);gap:4px;}
.${c} i{height:16px;background:${pal.c};animation:${k} ${1.1 + sub * 0.1}s ease-in-out infinite;}
.${c} i:nth-child(even){animation-delay:.18s;background:${pal.a};}
@keyframes ${k}{0%,100%{transform:scale(1)}50%{transform:scale(.35) rotate(90deg)}}`,
      };

    case 23:
      return {
        title, category: 'motion', trigger: 'gear telemetry', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
        css: (c, k) => `.${c}{display:inline-flex;align-items:center;gap:6px;}
.${c} i{width:28px;height:28px;border:3px dashed ${pal.c};border-radius:50%;animation:${k} ${1.5 + sub * 0.2}s linear infinite;}
.${c} i:nth-child(2){width:38px;height:38px;border-color:${pal.a};animation-direction:reverse;}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };

    default:
      return {
        title, category: 'motion', trigger: 'origami spin', darkStage: true, layout: 'featured',
        node: { tag: 'div', className: cls },
        css: (c, k) => `.${c}{width:${38 + sizeMod * 12}px;height:${38 + sizeMod * 12}px;background:linear-gradient(135deg,${pal.a},${pal.c});animation:${k} ${1.8 + sub * 0.16}s ease-in-out infinite;}
@keyframes ${k}{0%{transform:perspective(220px) rotateX(0) rotateY(0)}50%{transform:perspective(220px) rotateX(180deg) rotateY(0)}100%{transform:perspective(220px) rotateX(180deg) rotateY(180deg)}}`,
      };
  }
}

export const WOW_MOTION_300: RawAnimSpec[] = Array.from({ length: 300 }, (_, i) => buildMotionSpec(i));
