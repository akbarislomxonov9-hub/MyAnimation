import type { AnimLayout, RawAnimSpec } from './animTypes';

const PALETTES = [
  { a: '#E0313F', b: '#1B1C1F', c: '#FDA4AF' },
  { a: '#2563EB', b: '#0F172A', c: '#93C5FD' },
  { a: '#10B981', b: '#111827', c: '#6EE7B7' },
  { a: '#F59E0B', b: '#18181B', c: '#FDE68A' },
  { a: '#7C3AED', b: '#14111D', c: '#DDD6FE' },
  { a: '#EC4899', b: '#1C1018', c: '#FBCFE8' },
  { a: '#06B6D4', b: '#0B1720', c: '#A5F3FC' },
  { a: '#F97316', b: '#1A130E', c: '#FED7AA' },
  { a: '#84CC16', b: '#12180C', c: '#D9F99D' },
];

const HOVER_MODES = [
  '3D Yaw Pitch', 'Deck Fan Out', 'Chroma RGB Split', 'Laser Scanner', 'Gradient Text Wipe',
  'Audio Equalizer', 'Orbital Tracer', 'Pill Drawer', '3D Hinge Door', 'Optical Focus',
  'Levitate Glass', 'Pendulum Tag', 'Shutter Blinds', 'Reticle Zoom', 'Wireframe Flip',
];

const HOVER_LAYOUTS: AnimLayout[] = ['featured', 'tall', 'wide', 'standard', 'compact'];

/**
 * 135 Distinct Pro Hover Effects with Varied Sizes & Structures (IDs 301..435)
 */
function buildHoverSpec(i: number): RawAnimSpec {
  const globalNum = 301 + i;
  const cls = `a${globalNum}`;
  const mech = i % 15;
  const sub = Math.floor(i / 15); // 0..8
  const pal = PALETTES[(i + sub * 2) % PALETTES.length];
  const rad = ['0px', '6px', '14px', '999px', '18px 0 18px 0', '4px', '12px', '2px', '999px'][sub];
  const title = `${HOVER_MODES[mech]} #${globalNum}`;
  const label = `${HOVER_MODES[mech].split(' ')[0].toUpperCase()} ${sub + 1}`;
  const layout = HOVER_LAYOUTS[(mech + sub) % HOVER_LAYOUTS.length];

  switch (mech) {
    case 0: {
      const tilts = [
        'rotateX(16deg) rotateY(-16deg)', 'rotateX(-16deg) rotateY(16deg)', 'rotateX(18deg) rotateZ(-5deg)',
        'rotateY(-18deg) rotateZ(5deg)', 'rotateX(-14deg) rotateY(-16deg)', 'rotateX(12deg) rotateY(18deg)',
        'rotateX(22deg)', 'rotateY(22deg)', 'rotateX(-16deg) rotateZ(6deg)',
      ];
      const w = sub % 3 === 0 ? '210px' : sub % 3 === 1 ? '115px' : '155px';
      const h = sub % 3 === 1 ? '88px' : '64px';
      return {
        title, category: 'hover', trigger: 'hover tilt', darkStage: true, layout: sub % 3 === 0 ? 'wide' : 'tall',
        node: {
          tag: 'div',
          className: cls,
          children: [
            { tag: 'span', className: 'm', text: `0${sub + 1}` },
            { tag: 'span', className: 't', text: label },
          ],
        },
        css: (c) => `.${c}{display:flex;flex-direction:column;justify-content:space-between;width:${w};height:${h};padding:12px 16px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a}88;border-radius:${rad};font:700 12px/1 monospace;cursor:pointer;transition:transform .34s cubic-bezier(.16,1,.3,1),box-shadow .34s ease,border-color .2s ease;}
.${c} .m{font-size:10px;color:${pal.c};}
.${c}:hover{transform:perspective(520px) ${tilts[sub]} scale(1.08);border-color:${pal.a};box-shadow:12px 16px 28px ${pal.a}55;}`,
      };
    }

    case 1: {
      const fans = [
        ['translate(-16px,-6px) rotate(-12deg)', 'translate(0,-10px)', 'translate(16px,-4px) rotate(10deg)'],
        ['translate(-20px,5px) rotate(-16deg)', 'translate(0,-14px)', 'translate(20px,5px) rotate(16deg)'],
        ['translate(-12px,-12px) rotate(-8deg)', 'translate(12px,-12px) rotate(8deg)', 'translate(0,6px)'],
        ['translate(-18px,-8px) skewX(-8deg)', 'translate(0,-6px)', 'translate(18px,8px) skewX(8deg)'],
        ['rotate(-20deg)', 'rotate(0) translateY(-12px)', 'rotate(20deg)'],
        ['translateX(-18px)', 'translateY(-12px)', 'translateX(18px)'],
        ['translate(-14px,-14px) rotate(-14deg)', 'translate(0,-6px)', 'translate(14px,14px) rotate(14deg)'],
        ['scale(.88) translateY(-16px)', 'scale(.95) translateY(-8px)', 'scale(1.05) translateY(5px)'],
        ['rotate(-22deg) translateY(-6px)', 'translateY(-14px)', 'rotate(22deg) translateY(-6px)'],
      ][sub];
      const cardW = 86 + (sub % 3) * 24;
      const cardH = 48 + (sub % 2) * 24;
      return {
        title, category: 'hover', trigger: 'hover deck', layout: 'tall',
        node: { tag: 'div', className: cls, children: [{ tag: 'div', className: 'l1' }, { tag: 'div', className: 'l2' }, { tag: 'div', className: 'l3', text: label }] },
        css: (c) => `.${c}{position:relative;width:${cardW}px;height:${cardH}px;cursor:pointer;}
.${c} div{position:absolute;inset:0;border:1px solid #111012;border-radius:${rad};display:flex;align-items:center;justify-content:center;font:700 11px/1 monospace;transition:transform .34s cubic-bezier(.16,1,.3,1);}
.${c} .l1{background:${pal.a};}.${c} .l2{background:${pal.c};}.${c} .l3{background:${pal.b};color:#fff;}
.${c}:hover .l1{transform:${fans[0]};}.${c}:hover .l2{transform:${fans[1]};}.${c}:hover .l3{transform:${fans[2]};}`,
      };
    }

    case 2: {
      const sh = [
        `-4px 0 ${pal.a},4px 0 #38BDF8`, `0 -4px ${pal.a},0 4px #FDE047`, `-5px -3px ${pal.a},5px 3px #10B981`,
        `-6px 0 ${pal.a},6px 0 #A855F7`, `4px -4px #38BDF8,-4px 4px ${pal.a}`, `-3px 3px ${pal.c},3px -3px ${pal.a}`,
        `0 0 18px ${pal.a},-5px 0 #fff`, `-6px -2px #EC4899,6px 2px #06B6D4`, `5px 0 ${pal.a},-5px 0 ${pal.c}`,
      ][sub];
      return {
        title, category: 'hover', trigger: 'rgb split', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: label },
        css: (c) => `.${c}{padding:${12 + sub}px ${20 + sub * 2}px;font:900 ${16 + (sub % 4) * 2}px/1 monospace;color:#fff;border:1px dashed ${pal.a}55;border-radius:${rad};cursor:pointer;transition:text-shadow .22s ease,transform .22s ease,letter-spacing .22s ease;}
.${c}:hover{transform:scale(1.08);letter-spacing:${0.08 + sub * 0.015}em;text-shadow:${sh};border-color:${pal.a};}`,
      };
    }

    case 3: {
      const vert = sub % 2 === 0;
      return {
        title, category: 'hover', trigger: 'laser scan', darkStage: true, layout: vert ? 'tall' : 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', text: label }, { tag: 'small', text: 'SCAN ZONE' }] },
        css: (c, k) => `.${c}{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:${vert ? '116px' : '216px'};height:${vert ? '84px' : '56px'};border-radius:${rad};border:1px solid rgba(255,255,255,.24);color:#fff;font:700 12px/1 monospace;cursor:pointer;}
.${c} small{font-size:9px;color:${pal.c};opacity:.7;}
.${c}::after{content:"";position:absolute;${vert ? 'left:0;right:0;top:-8px;height:3px;' : 'top:0;bottom:0;left:-8px;width:3px;'}background:${pal.a};box-shadow:0 0 12px ${pal.a};opacity:0;}
.${c}:hover{border-color:${pal.a};box-shadow:inset 0 0 18px ${pal.a}44;}
.${c}:hover::after{opacity:1;animation:${k} ${0.65 + sub * 0.08}s linear infinite;}
@keyframes ${k}{${vert ? 'from{top:0}to{top:100%}' : 'from{left:0}to{left:100%}'}}`,
      };
    }

    case 4: {
      const deg = ['90deg', '-90deg', '180deg', '45deg', '135deg', '-45deg', '0deg', '225deg', '315deg'][sub];
      const start = sub % 2 === 1 ? '-100% 0' : '100% 0';
      return {
        title, category: 'hover', trigger: 'text wipe', layout: 'wide', darkStage: true,
        node: { tag: 'div', className: cls, text: label },
        css: (c) => `.${c}{padding:12px 18px;font:900 ${20 + (sub % 3) * 3}px/1 "Sora",sans-serif;background:linear-gradient(${deg},${pal.a} 50%,#CBD7D7 50%);background-size:200% 200%;background-position:${start};-webkit-background-clip:text;background-clip:text;color:transparent;cursor:pointer;transition:background-position .36s cubic-bezier(.16,1,.3,1),transform .25s ease;}
.${c}:hover{background-position:0 0;transform:scale(1.07);}`,
      };
    }

    case 5: {
      const bars = 4 + (sub % 5);
      return {
        title, category: 'hover', trigger: 'eq wave', darkStage: true, layout: bars >= 7 ? 'wide' : 'standard',
        node: { tag: 'div', className: cls, children: Array.from({ length: bars }, () => ({ tag: 'i' as const })) },
        css: (c) => `.${c}{display:inline-flex;align-items:${sub % 2 === 0 ? 'flex-end' : 'center'};gap:${4 + (sub % 3) * 2}px;height:${44 + (sub % 3) * 14}px;padding:8px 18px;background:#1B1C1F;border:1.5px solid ${pal.a}66;border-radius:${rad};cursor:pointer;}
.${c} i{width:${5 + (sub % 3) * 2}px;height:12px;background:#CBD7D7;border-radius:${sub >= 3 ? '999px' : '0'};transition:height .28s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c} i:nth-child(2){transition-delay:40ms}.${c} i:nth-child(3){transition-delay:80ms}.${c} i:nth-child(4){transition-delay:120ms}.${c} i:nth-child(5){transition-delay:160ms}.${c} i:nth-child(6){transition-delay:200ms}.${c} i:nth-child(7){transition-delay:240ms}.${c} i:nth-child(8){transition-delay:280ms}
.${c}:hover i{background:${pal.a};}
.${c}:hover i:nth-child(odd){height:${26 + (sub % 3) * 8}px;}
.${c}:hover i:nth-child(even){height:${16 + (sub % 2) * 16}px;}`,
      };
    }

    case 6:
      return {
        title, category: 'hover', trigger: 'orbit box', darkStage: true, layout: sub % 2 === 0 ? 'compact' : 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', className: 'sat' }, { tag: 'span', text: sub % 2 === 0 ? 'ORB' : label }] },
        css: (c, k) => `.${c}{position:relative;${sub % 2 === 0 ? 'width:76px;height:76px;display:flex;align-items:center;justify-content:center;border-radius:50%;' : `padding:18px 34px;border-radius:${rad};`}border:1px ${sub % 2 === 0 ? 'dashed' : 'solid'} ${pal.c}66;color:#fff;font:700 11px/1 monospace;cursor:pointer;}
.${c} .sat{position:absolute;top:-5px;left:-5px;width:10px;height:10px;border-radius:${sub % 2 === 0 ? '50%' : '0'};background:${pal.a};box-shadow:0 0 10px ${pal.a};}
.${c}:hover .sat{animation:${k} ${0.8 + sub * 0.12}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};}
@keyframes ${k}{0%{top:-5px;left:-5px}25%{top:-5px;left:calc(100% - 5px)}50%{top:calc(100% - 5px);left:calc(100% - 5px)}75%{top:calc(100% - 5px);left:-5px}100%{top:-5px;left:-5px}}`,
      };

    case 7: {
      const ic = ['+', '>', '*', '#', '~', '/', '^', '!', '='][sub];
      return {
        title, category: 'hover', trigger: 'drawer pill', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', className: 'ic', text: ic }, { tag: 'span', className: 'tx', text: label }] },
        css: (c) => `.${c}{display:inline-flex;align-items:center;width:44px;height:44px;padding:0 15px;border-radius:${sub % 2 === 0 ? '999px' : '6px'};background:${pal.b};border:1px solid ${pal.a}77;color:#fff;overflow:hidden;white-space:nowrap;font:700 11px/1 monospace;cursor:pointer;transition:width .34s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c} .ic{font-size:17px;color:${pal.a};margin-right:14px;flex-shrink:0;transition:transform .3s ease;}
.${c} .tx{opacity:0;transition:opacity .2s ease;}
.${c}:hover{width:${156 + sub * 6}px;background:${pal.a};}
.${c}:hover .ic{color:#fff;transform:rotate(90deg);}.${c}:hover .tx{opacity:1;}`,
      };
    }

    case 8: {
      const origins = ['left center', 'top center', 'right center', 'bottom center', 'left center', 'top center', 'right center', 'bottom center', 'left center'][sub];
      const rots = ['rotateY(-125deg)', 'rotateX(115deg)', 'rotateY(125deg)', 'rotateX(-115deg)', 'rotateY(-145deg)', 'rotateX(135deg)', 'rotateY(145deg)', 'rotateX(-135deg)', 'rotateY(-110deg)'][sub];
      return {
        title, category: 'hover', trigger: '3d hinge', layout: sub % 2 === 0 ? 'tall' : 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'div', className: 'in', text: 'OPENED' }, { tag: 'div', className: 'cov', text: label }] },
        css: (c) => `.${c}{position:relative;width:${sub % 2 === 0 ? '118px' : '188px'};height:${sub % 2 === 0 ? '74px' : '50px'};perspective:460px;cursor:pointer;}
.${c} .in,.${c} .cov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 11px/1 monospace;border-radius:${rad};}
.${c} .in{background:${pal.a};color:#fff;}
.${c} .cov{background:${pal.b};border:1px solid ${pal.a}66;color:#fff;transform-origin:${origins};transition:transform .38s cubic-bezier(.16,1,.3,1);}
.${c}:hover .cov{transform:${rots};}`,
      };
    }

    case 9:
      return {
        title, category: 'hover', trigger: 'blur focus', darkStage: true, layout: layout,
        node: { tag: 'div', className: cls, text: label },
        css: (c) => `.${c}{padding:${14 + (sub % 3) * 4}px ${22 + (sub % 3) * 8}px;background:${pal.b};color:#fff;border:1px solid ${pal.c}44;border-radius:${rad};font:700 13px/1 monospace;letter-spacing:.18em;filter:blur(${2 + sub * 0.35}px);opacity:.76;cursor:pointer;transition:filter .26s ease,opacity .26s ease,letter-spacing .26s ease,background .2s ease,transform .22s ease;}
.${c}:hover{filter:blur(0);opacity:1;letter-spacing:.06em;background:${pal.a};transform:scale(1.06);}`,
      };

    case 10:
      return {
        title, category: 'hover', trigger: 'levitate glass', darkStage: true, layout: 'featured',
        node: {
          tag: 'div',
          className: cls,
          children: [
            { tag: 'span', className: 'a', text: label },
            { tag: 'span', className: 'b', text: 'ELEVATION DEPTH' },
          ],
        },
        css: (c) => `.${c}{display:flex;flex-direction:column;gap:6px;padding:18px 26px;min-width:190px;background:rgba(255,255,255,.07);color:#fff;border:1px solid ${pal.a}77;border-radius:${rad};font:700 12px/1 monospace;cursor:pointer;transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s ease,background .25s ease;}
.${c} .b{font-size:9px;color:${pal.c};opacity:.75;}
.${c}:hover{transform:translateY(-10px) scale(1.04);background:${pal.a};box-shadow:0 22px 34px ${pal.a}55;}`,
      };

    case 11:
      return {
        title, category: 'hover', trigger: 'pendulum', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, text: label },
        css: (c, k) => `.${c}{padding:24px 18px;background:${pal.a};color:#fff;border-radius:${rad};font:800 12px/1 monospace;transform-origin:${sub % 2 === 0 ? 'top center' : 'bottom center'};cursor:pointer;}
.${c}:hover{animation:${k} .75s ease-in-out;}
@keyframes ${k}{0%,100%{transform:rotate(0)}25%{transform:rotate(14deg)}50%{transform:rotate(-10deg)}75%{transform:rotate(6deg)}}`,
      };

    case 12:
      return {
        title, category: 'hover', trigger: 'blinds wipe', layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', text: label }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;padding:18px 34px;min-width:190px;text-align:center;background:#fff;color:#111012;border:1.5px solid #111012;border-radius:${rad};font:700 12px/1 monospace;cursor:pointer;}
.${c}::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(${sub * 45}deg,${pal.a} 0 6px,transparent 6px 12px);transform:translateY(-100%);transition:transform .3s ease;}
.${c} span{position:relative;z-index:1;transition:background .2s ease,color .2s ease;padding:3px 8px;}
.${c}:hover::before{transform:translateY(0);}
.${c}:hover span{background:#111012;color:#fff;}`,
      };

    case 13:
      return {
        title, category: 'hover', trigger: 'reticle zoom', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', className: 'r1' }, { tag: 'span', className: 'dot' }] },
        css: (c) => `.${c}{position:relative;width:${54 + sub * 4}px;height:${54 + sub * 4}px;display:flex;align-items:center;justify-content:center;cursor:crosshair;}
.${c} .r1{position:absolute;inset:0;border:2px solid #CBD7D7;border-radius:${sub % 2 === 0 ? '50%' : '10px'};transition:transform .28s cubic-bezier(.16,1,.3,1),border-color .2s ease;}
.${c} .dot{width:11px;height:11px;border-radius:50%;background:${pal.a};transition:transform .28s ease;}
.${c}:hover .r1{transform:scale(.58) rotate(${sub * 20}deg);border-color:${pal.a};}
.${c}:hover .dot{transform:scale(1.65);}`,
      };

    default:
      return {
        title, category: 'hover', trigger: '3d flip', darkStage: true, layout: 'featured',
        node: { tag: 'div', className: cls, text: label },
        css: (c) => `.${c}{padding:20px 30px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:700 13px/1 monospace;cursor:pointer;transition:transform .44s cubic-bezier(.16,1,.3,1),background .25s ease;}
.${c}:hover{transform:perspective(500px) rotate${sub % 2 === 0 ? 'Y' : 'X'}(180deg);background:${pal.a};}`,
      };
  }
}

const ACTIVE_MODES = [
  'Detent Switch', 'Segmented Console', 'Tactile Plunge', 'Hold Progress', 'Tap Shockwave',
  'Vector Checkmark', 'Recoil Jitter', 'Elastic Bounce', 'Focus Beam Input', 'Accordion Stack',
];

/**
 * 100 Distinct Pro Active, Click, Toggle & Focus Controls with Varied Layouts (IDs 436..535)
 */
function buildActiveSpec(i: number): RawAnimSpec {
  const globalNum = 436 + i;
  const cls = `a${globalNum}`;
  const mech = i % 10;
  const sub = Math.floor(i / 10); // 0..9
  const pal = PALETTES[(i + sub) % PALETTES.length];
  const rad = ['0px', '6px', '12px', '999px', '8px', '4px', '14px', '2px', '999px', '10px'][sub];
  const title = `${ACTIVE_MODES[mech]} #${globalNum}`;
  const label = `${ACTIVE_MODES[mech].split(' ')[0].toUpperCase()} ${sub + 1}`;

  switch (mech) {
    case 0:
      return {
        title, category: 'active', trigger: 'click toggle', darkStage: true, layout: 'compact',
        node: { tag: 'label', className: cls, children: [{ tag: 'input', type: 'checkbox', defaultChecked: i % 2 === 0 }, { tag: 'span', className: 'tr', children: [{ tag: 'span', className: 'th' }] }] },
        css: (c) => `.${c}{display:inline-flex;cursor:pointer;}
.${c} input{position:absolute;opacity:0;pointer-events:none;}
.${c} .tr{width:${62 + (sub % 4) * 6}px;height:34px;padding:3px;background:#262932;border:1px solid ${pal.a}66;border-radius:${sub % 2 === 0 ? '999px' : '6px'};transition:background .24s ease;}
.${c} .th{display:block;width:26px;height:26px;background:#fff;border-radius:${sub % 2 === 0 ? '50%' : '4px'};transition:transform .24s cubic-bezier(.34,1.56,.64,1);}
.${c} input:checked + .tr{background:${pal.a};}
.${c} input:checked + .tr .th{transform:translateX(${28 + (sub % 4) * 6}px) rotate(${sub * 45}deg);}
.${c}:active .th{width:34px;}`,
      };

    case 1: {
      const sets = [
        ['01', '02', '03', '04'], ['A', 'B', 'C'], ['LO', 'MD', 'HI', 'MAX'], ['2D', '3D', 'GL'], ['X', 'Y', 'Z', 'W'],
        ['1X', '2X', '4X'], ['IN', 'ON', 'UP', 'GO'], ['S', 'M', 'L', 'XL'], ['R', 'G', 'B'], ['I', 'II', 'III', 'IV'],
      ][sub];
      return {
        title, category: 'active', trigger: 'click select', darkStage: true, layout: 'wide',
        node: {
          tag: 'div', className: cls,
          children: sets.map((txt, idx) => ({ tag: 'label', children: [{ tag: 'input', type: 'radio', name: `r${globalNum}`, defaultChecked: idx === 0 }, { tag: 'span', text: txt }] })),
        },
        css: (c) => `.${c}{display:inline-flex;background:#0F1115;border:1px solid rgba(255,255,255,.16);color:#fff;padding:4px;border-radius:${sub % 2 === 0 ? '8px' : '999px'};gap:4px;}
.${c} label{cursor:pointer;}.${c} input{position:absolute;opacity:0;pointer-events:none;}
.${c} span{display:block;padding:9px 14px;border-radius:${sub % 2 === 0 ? '6px' : '999px'};font:700 11px/1 monospace;transition:all .22s cubic-bezier(.16,1,.3,1);}
.${c} input:checked + span{background:${pal.a};color:#fff;transform:scale(1.06);}`,
      };
    }

    case 2:
      return {
        title, category: 'active', trigger: 'active plunge', layout: 'tall',
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{padding:${18 + (sub % 3) * 4}px 22px;background:#fff;color:#111012;border:2px solid #111012;border-bottom-width:${7 + (sub % 5)}px;border-radius:${rad};font:800 12px/1 monospace;cursor:pointer;transition:transform .08s ease,border-bottom-width .08s ease;}
.${c}:active{transform:translateY(${5 + (sub % 5)}px);border-bottom-width:2px;background:${pal.a};color:#fff;border-color:${pal.a};}`,
      };

    case 3:
      return {
        title, category: 'active', trigger: 'hold charge', darkStage: true, layout: 'wide',
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: `HOLD: ${label}` }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;min-width:205px;padding:15px 26px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:700 12px/1 monospace;cursor:pointer;}
.${c}::before{content:"";position:absolute;inset:0;background:${pal.a};transform:${sub % 2 === 0 ? 'scaleX(0)' : 'scaleY(0)'};transform-origin:${['left', 'bottom', 'center', 'top', 'right'][sub % 5]};transition:transform .85s linear;}
.${c} span{position:relative;z-index:1;}
.${c}:active::before{transform:scale(1);}`,
      };

    case 4:
      return {
        title, category: 'active', trigger: 'tap burst', darkStage: true, layout: 'compact',
        node: { tag: 'button', className: cls, text: 'TAP' },
        css: (c) => `.${c}{position:relative;overflow:hidden;width:72px;height:72px;border-radius:50%;background:${pal.b};color:#fff;border:2px solid ${pal.a};font:800 12px/1 monospace;cursor:pointer;}
.${c}::after{content:"";position:absolute;left:50%;top:50%;width:18px;height:18px;border-radius:50%;background:${pal.a};transform:translate(-50%,-50%) scale(0);opacity:1;transition:transform .42s ease,opacity .42s ease;}
.${c}:active::after{transform:translate(-50%,-50%) scale(9);opacity:0;transition:0s;}`,
      };

    case 5:
      return {
        title, category: 'active', trigger: 'click check', darkStage: true, layout: 'standard',
        node: { tag: 'label', className: cls, children: [{ tag: 'input', type: 'checkbox', defaultChecked: true }, { tag: 'span', className: 'bx' }, { tag: 'span', text: label }] },
        css: (c) => `.${c}{display:inline-flex;align-items:center;gap:12px;padding:12px 18px;border:1px solid rgba(255,255,255,.16);border-radius:${rad};color:#fff;font:700 12px/1 monospace;cursor:pointer;}
.${c} input{position:absolute;opacity:0;pointer-events:none;}
.${c} .bx{position:relative;width:24px;height:24px;border-radius:${sub % 2 === 0 ? '4px' : '50%'};border:2px solid ${pal.c};transition:all .2s ease;}
.${c} .bx::after{content:"";position:absolute;left:7px;top:2px;width:6px;height:12px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg) scale(0);transition:transform .22s cubic-bezier(.34,1.56,.64,1);}
.${c} input:checked + .bx{background:${pal.a};border-color:${pal.a};}
.${c} input:checked + .bx::after{transform:rotate(45deg) scale(1);}`,
      };

    case 6:
      return {
        title, category: 'active', trigger: 'recoil jitter', darkStage: true, layout: 'featured',
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{padding:16px 30px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:800 13px/1 monospace;cursor:pointer;}
.${c}:active{background:${pal.a};animation:${k} .22s linear infinite;}
@keyframes ${k}{0%,100%{transform:translate(0)}25%{transform:translate(${sub % 2 === 0 ? '-5px,0' : '0,-5px'})}75%{transform:translate(${sub % 2 === 0 ? '5px,0' : '0,5px'})}}`,
      };

    case 7:
      return {
        title, category: 'active', trigger: 'elastic squash', darkStage: true, layout: 'standard',
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{padding:14px 28px;background:${pal.a};color:#fff;border:0;border-radius:${rad};font:800 12px/1 monospace;cursor:pointer;transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .2s ease;}
.${c}:hover{transform:scale(1.07);}
.${c}:active{transform:scale(.82) rotate(${sub % 2 === 0 ? '-5deg' : '5deg'});box-shadow:0 0 0 12px ${pal.a}33;}`,
      };

    case 8:
      return {
        title, category: 'active', trigger: 'focus beam', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'input', type: 'text', placeholder: `Command ${label}...` }, { tag: 'span', className: 'bm' }] },
        css: (c) => `.${c}{position:relative;width:${196 + sub * 6}px;}
.${c} input{width:100%;padding:12px 14px;border:1px solid rgba(255,255,255,.22);border-radius:${rad};background:#0F1115;color:#fff;font:600 12px/1 monospace;outline:none;}
.${c} .bm{position:absolute;left:50%;bottom:0;width:0;height:2.5px;background:${pal.a};transform:translateX(-50%);transition:width .28s cubic-bezier(.16,1,.3,1);}
.${c} input:focus + .bm{width:100%;}`,
      };

    default:
      return {
        title, category: 'active', trigger: 'click disclose', darkStage: true, layout: 'tall',
        node: { tag: 'details', className: cls, children: [{ tag: 'summary', text: `OPEN ${label}` }, { tag: 'p', text: `Interactive CSS state #${globalNum}` }] },
        css: (c, k) => `.${c}{width:205px;border:1px solid ${pal.a};background:#0F1115;color:#E9EAEC;font:600 11px/1.4 monospace;}
.${c} summary{padding:10px 12px;background:${pal.b};color:#fff;cursor:pointer;list-style:none;}
.${c}[open] summary{background:${pal.a};}
.${c} p{margin:0;padding:10px 12px;animation:${k} .24s ease;}
@keyframes ${k}{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}`,
      };
  }
}

const CURSOR_SPECS_MODES = [
  'SVG Reticle Scope', 'Neon Diamond Nib', 'Grab Lift Zone', 'Loupe Magnifier',
  'Cell Tile Matrix', 'Emerald Ring Pointer', 'EW Split Track', 'NS Vertical Rail',
  'Copy Ghost Stack', 'Compass Move Zone', 'Plus Vector Nib', 'Context Menu Stack', 'Help Beacon',
];

/**
 * 65 Distinct Custom SVG & Pointer Cursor Zones with Varied Geometries (IDs 536..600)
 */
function buildCursorSpec(i: number): RawAnimSpec {
  const globalNum = 536 + i;
  const cls = `a${globalNum}`;
  const mech = i % 13;
  const sub = Math.floor(i / 13); // 0..4
  const pal = PALETTES[(i + sub) % PALETTES.length];
  const hexEsc = pal.a.replace('#', '%23');
  const title = `${CURSOR_SPECS_MODES[mech]} #${globalNum}`;
  const rad = ['0px', '8px', '999px', '14px 0 14px 0', '4px'][sub];

  switch (mech) {
    case 0:
      return {
        title, category: 'cursors', trigger: 'svg scope', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, text: `AIM ${sub + 1}` },
        css: (c) => `.${c}{width:${84 + sub * 6}px;height:${84 + sub * 6}px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#141518;color:#fff;border:1.5px dashed ${pal.a};font:700 11px/1 monospace;transition:transform .2s ease;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Ccircle cx='13' cy='13' r='9' fill='none' stroke='${hexEsc}' stroke-width='2'/%3E%3Cline x1='13' y1='1' x2='13' y2='25' stroke='%23fff' stroke-width='1.5'/%3E%3Cline x1='1' y1='13' x2='25' y2='13' stroke='%23fff' stroke-width='1.5'/%3E%3C/svg%3E") 13 13,crosshair;}
.${c}:hover{border-style:solid;transform:scale(1.08);box-shadow:0 0 20px ${pal.a}66;}`,
      };
    case 1:
      return {
        title, category: 'cursors', trigger: 'svg diamond', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `DIAMOND PAD // 0${sub + 1}` },
        css: (c) => `.${c}{padding:20px 32px;background:${pal.b};color:${pal.c};border:1px solid ${pal.a};border-radius:${rad};font:700 11px/1 monospace;transition:box-shadow .2s ease;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpolygon points='12,2 22,12 12,22 2,12' fill='${hexEsc}' stroke='%23fff' stroke-width='1.5'/%3E%3C/svg%3E") 12 12,pointer;}
.${c}:hover{box-shadow:0 0 24px ${pal.a}88;}`,
      };
    case 2:
      return {
        title, category: 'cursors', trigger: 'grab / grabbing', darkStage: true, layout: 'standard',
        node: { tag: 'div', className: cls, text: `GRAB PLATE ${sub + 1}` },
        css: (c) => `.${c}{padding:20px 26px;background:#1F2128;color:#fff;border:1.5px solid ${pal.c}55;border-radius:${rad};font:700 11px/1 monospace;cursor:grab;transition:transform .2s ease,box-shadow .2s ease;}
.${c}:hover{transform:translateY(-4px);box-shadow:0 12px 24px ${pal.a}44;}
.${c}:active{cursor:grabbing;transform:scale(1.06) rotate(-2deg);background:${pal.a};border-color:${pal.a};}`,
      };
    case 3:
      return {
        title, category: 'cursors', trigger: 'zoom-in / out', darkStage: true, layout: 'featured',
        node: { tag: 'div', className: cls, text: `ZOOM LENS ${sub + 1}` },
        css: (c) => `.${c}{padding:22px 30px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:700 12px/1 monospace;cursor:zoom-in;transition:transform .28s cubic-bezier(.16,1,.3,1);}
.${c}:hover{transform:scale(1.24);background:${pal.a};}
.${c}:active{cursor:zoom-out;transform:scale(.94);}`,
      };
    case 4:
      return {
        title, category: 'cursors', trigger: 'cursor: cell', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, children: Array.from({ length: 6 }, () => ({ tag: 'span' as const })) },
        css: (c) => `.${c}{display:inline-grid;grid-template-columns:repeat(3,28px);gap:6px;cursor:cell;}
.${c} span{height:28px;background:${pal.b};border:1px solid ${pal.a}66;border-radius:${rad};transition:transform .16s ease,background .16s ease;}
.${c} span:hover{background:${pal.a};transform:scale(1.25) rotate(10deg);}`,
      };
    case 5:
      return {
        title, category: 'cursors', trigger: 'svg ring', darkStage: true, layout: 'standard',
        node: { tag: 'div', className: cls, text: `RING POINTER ${sub + 1}` },
        css: (c) => `.${c}{padding:18px 24px;background:#0F1115;border:1.5px solid ${pal.a};color:#fff;border-radius:${rad};font:700 11px/1 monospace;transition:background .2s ease,color .2s ease;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8' fill='none' stroke='${hexEsc}' stroke-width='2.5'/%3E%3Ccircle cx='12' cy='12' r='2' fill='${hexEsc}'/%3E%3C/svg%3E") 12 12,pointer;}
.${c}:hover{background:${pal.a};}`,
      };
    case 6:
      return {
        title, category: 'cursors', trigger: 'ew-resize', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }, { tag: 'span' }] },
        css: (c) => `.${c}{display:inline-flex;align-items:center;justify-content:center;gap:6px;width:140px;height:52px;background:${pal.b};border:1px solid ${pal.a}77;border-radius:${rad};cursor:ew-resize;transition:gap .22s ease;}
.${c} span{width:4px;height:26px;background:#fff;transition:background .2s ease,height .2s ease;}
.${c}:hover{gap:24px;}.${c}:hover span{background:${pal.a};height:34px;}`,
      };
    case 7:
      return {
        title, category: 'cursors', trigger: 'ns-resize', darkStage: true, layout: 'tall',
        node: { tag: 'div', className: cls, children: [{ tag: 'span', className: 'bd' }] },
        css: (c) => `.${c}{width:36px;height:78px;padding:5px;border:1.5px solid ${pal.c};border-radius:999px;display:flex;justify-content:center;cursor:ns-resize;}
.${c} .bd{width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .28s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c}:hover .bd{transform:translateY(48px);background:${pal.a};}`,
      };
    case 8:
      return {
        title, category: 'cursors', trigger: 'cursor: copy', darkStage: true, layout: 'standard',
        node: { tag: 'div', className: cls, text: `CLONE STACK ${sub + 1}` },
        css: (c) => `.${c}{padding:16px 24px;background:#1B1C1F;color:#fff;border:1px solid ${pal.c};border-radius:${rad};font:700 11px/1 monospace;cursor:copy;transition:transform .24s ease,box-shadow .24s ease;}
.${c}:hover{transform:translate(-5px,-5px);box-shadow:6px 6px 0 ${pal.c},12px 12px 0 ${pal.a};}`,
      };
    case 9:
      return {
        title, category: 'cursors', trigger: 'cursor: move', darkStage: true, layout: 'wide',
        node: { tag: 'div', className: cls, text: `+ DRAG CANVAS ${sub + 1} +` },
        css: (c) => `.${c}{padding:20px 32px;background:${pal.b};color:#fff;border:1.5px dashed rgba(255,255,255,.45);border-radius:${rad};font:700 11px/1 monospace;cursor:move;transition:border-color .2s ease,transform .2s ease;}
.${c}:hover{border-style:solid;border-color:${pal.a};transform:scale(1.06);}`,
      };
    case 10:
      return {
        title, category: 'cursors', trigger: 'svg plus nib', darkStage: true, layout: 'standard',
        node: { tag: 'div', className: cls, text: `DRAW NIB ${sub + 1}` },
        css: (c) => `.${c}{padding:18px 26px;background:#141518;color:#fff;border:1px solid ${pal.a};border-radius:${rad};font:700 11px/1 monospace;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cpath d='M11 2V20M2 11H20' stroke='${hexEsc}' stroke-width='2.5'/%3E%3C/svg%3E") 11 11,crosshair;transition:background .2s ease;}
.${c}:hover{background:${pal.a};}`,
      };
    case 11:
      return {
        title, category: 'cursors', trigger: 'context-menu', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
        css: (c) => `.${c}{display:inline-flex;flex-direction:column;gap:6px;padding:16px 20px;background:#1B1C1F;border:1.5px solid ${pal.c}66;border-radius:${rad};cursor:context-menu;}
.${c} span{width:34px;height:3px;background:#fff;transition:width .22s ease,background .2s ease;}
.${c}:hover span{background:${pal.a};}.${c}:hover span:nth-child(2){width:22px;}.${c}:hover span:nth-child(3){width:12px;}`,
      };
    default:
      return {
        title, category: 'cursors', trigger: 'cursor: help', darkStage: true, layout: 'compact',
        node: { tag: 'div', className: cls, text: '?' },
        css: (c) => `.${c}{width:54px;height:54px;display:flex;align-items:center;justify-content:center;border-radius:${sub % 2 === 0 ? '50%' : '10px'};background:${pal.b};color:#fff;border:2px solid ${pal.a};font:900 18px/1 monospace;cursor:help;transition:transform .24s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c}:hover{transform:scale(1.2) rotate(16deg);background:${pal.a};}`,
      };
  }
}

export const WOW_ANIMATIONS_300: RawAnimSpec[] = [
  ...Array.from({ length: 135 }, (_, i) => buildHoverSpec(i)),
  ...Array.from({ length: 100 }, (_, i) => buildActiveSpec(i)),
  ...Array.from({ length: 65 }, (_, i) => buildCursorSpec(i)),
];
