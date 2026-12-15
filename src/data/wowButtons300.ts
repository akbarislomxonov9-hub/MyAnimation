import type { AnimLayout, RawAnimSpec } from './animTypes';

const PALETTES = [
  { a: '#E0313F', b: '#1B1C1F', c: '#FF8A93', glow: 'rgba(224,49,63,0.55)' },
  { a: '#2563EB', b: '#0F172A', c: '#93C5FD', glow: 'rgba(37,99,235,0.55)' },
  { a: '#10B981', b: '#111827', c: '#6EE7B7', glow: 'rgba(16,185,129,0.55)' },
  { a: '#F59E0B', b: '#18181B', c: '#FDE68A', glow: 'rgba(245,158,11,0.55)' },
  { a: '#7C3AED', b: '#14111D', c: '#DDD6FE', glow: 'rgba(124,58,237,0.55)' },
  { a: '#EC4899', b: '#1C1018', c: '#FBCFE8', glow: 'rgba(236,72,153,0.55)' },
  { a: '#06B6D4', b: '#0B1720', c: '#A5F3FC', glow: 'rgba(6,182,212,0.55)' },
  { a: '#F97316', b: '#1A130E', c: '#FED7AA', glow: 'rgba(249,115,22,0.55)' },
  { a: '#84CC16', b: '#12180C', c: '#D9F99D', glow: 'rgba(132,204,22,0.52)' },
  { a: '#E11D48', b: '#141518', c: '#FDA4AF', glow: 'rgba(225,29,72,0.55)' },
];

const ADJ = [
  'Crimson', 'Cobalt', 'Emerald', 'Amber', 'Violet', 'Neon', 'Cyan', 'Solar', 'Lime', 'Ruby',
  'Titanium', 'Obsidian', 'Stealth', 'Quantum', 'Hyper', 'Kinetic', 'Vortex', 'Phantom', 'Apex', 'Turbo',
  'Prism', 'Laser', 'Matrix', 'Aether', 'Flux', 'Pulse', 'Nova', 'Zero', 'Chrome', 'Binary',
];

const NOUN = [
  'Curtain', 'Shutter', 'Laser', 'Keycap', 'Cube', 'Portal', 'Stack', 'Prism', 'Jelly', 'Reticle',
  'Armor', 'Nova', 'Sonar', 'Rail', 'Glitch', 'Thrust', 'Beacon', 'Morph', 'Scan', 'Tracer',
  'Velocity', 'Mesh', 'Core', 'Peel', 'Slab', 'Beam', 'Dash', 'Cascade', 'Orbital', 'Stencil',
];

const CTA_LABELS = [
  'Launch', 'Execute', 'Deploy', 'Ignite', 'Trigger', 'Unlock', 'Bypass', 'Compile', 'Engage', 'Boost',
  'Portal', 'Switch', 'Sync', 'Vector', 'Matrix', 'Orbit', 'Pulse', 'Armor', 'Snap', 'Glide',
  'Flash', 'Shift', 'Drive', 'Core', 'Warp', 'Link', 'Scan', 'Lock', 'Beam', 'Flow',
];

// Dramatic scale presets: compact micro-badges, standard plates, wide console bars, tall stacked tokens, oversized hero buttons
const SIZE_PROFILES = [
  { pad: '7px 13px', fs: '9.5px', w: 'auto', h: 'auto', layout: 'compact' as AnimLayout },
  { pad: '12px 24px', fs: '12px', w: 'auto', h: 'auto', layout: 'standard' as AnimLayout },
  { pad: '15px 34px', fs: '13.5px', w: '220px', h: 'auto', layout: 'wide' as AnimLayout },
  { pad: '18px 20px', fs: '11.5px', w: '130px', h: '76px', layout: 'tall' as AnimLayout },
  { pad: '16px 32px', fs: '14px', w: 'auto', h: 'auto', layout: 'featured' as AnimLayout },
  { pad: '6px 12px', fs: '9px', w: 'auto', h: 'auto', layout: 'compact' as AnimLayout },
  { pad: '14px 28px', fs: '12.5px', w: '205px', h: 'auto', layout: 'wide' as AnimLayout },
  { pad: '20px 18px', fs: '11px', w: '142px', h: '82px', layout: 'tall' as AnimLayout },
  { pad: '11px 22px', fs: '11.5px', w: 'auto', h: 'auto', layout: 'standard' as AnimLayout },
  { pad: '17px 36px', fs: '14.5px', w: '235px', h: 'auto', layout: 'featured' as AnimLayout },
];

/**
 * 300 distinct, varied-size & varied-structure button animations (IDs 001..300)
 * 30 distinct mechanics x 10 geometry, scale, structure & typography variants
 */
function buildButtonSpec(index: number): RawAnimSpec {
  const num = index + 1;
  const cls = `a${String(num).padStart(3, '0')}`;
  const mech = index % 30;
  const sub = Math.floor(index / 30); // 0..9
  const pal = PALETTES[(index + sub * 3) % PALETTES.length];
  const sz = SIZE_PROFILES[(sub + mech) % SIZE_PROFILES.length];

  const title = `${ADJ[(index + sub * 5) % ADJ.length]} ${NOUN[mech]} #${String(num).padStart(3, '0')}`;
  const label = `${CTA_LABELS[(mech + sub * 7) % CTA_LABELS.length]} ${sub + 1}`;
  const rad = ['0px', '4px', '10px', '18px', '999px', '16px 0 16px 0', '2px', '12px', '999px', '0 18px 0 18px'][sub];
  const dirs = [
    'translateX(-102%)', 'translateX(102%)', 'translateY(102%)', 'translateY(-102%)',
    'translate(-102%,-102%)', 'translate(102%,102%)', 'scaleX(0)', 'scaleY(0)',
    'skewX(35deg) translateX(-120%)', 'rotate(-20deg) translateY(120%)',
  ];

  switch (mech) {
    case 0: // Directional Liquid Wipe + Variable Scale & Counter Pill
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: sub >= 5, layout: sz.layout,
        node: sub % 2 === 0
          ? { tag: 'button', className: cls, children: [{ tag: 'span', className: 'lbl', text: label }, { tag: 'span', className: 'tag', text: `0${sub + 1}` }] }
          : { tag: 'button', className: cls, children: [{ tag: 'span', className: 'lbl', text: label }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:transform .16s ease,box-shadow .24s ease;}
.${c}::before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,${pal.a},${pal.c});transform:${dirs[sub]};transition:transform .34s cubic-bezier(.16,1,.3,1);}
.${c} span{position:relative;z-index:1;transition:color .2s ease;}
.${c} .tag{padding:2px 6px;background:${pal.a}33;border:1px solid ${pal.a};font-size:9px;border-radius:3px;}
.${c}:hover{box-shadow:0 8px 22px ${pal.glow};}
.${c}:hover::before{transform:translate(0) scale(1) skewX(0) rotate(0);}
.${c}:hover span{color:#111012;}
.${c}:active{transform:scale(.93);}`,
      };

    case 1: // Twin Diagonal Doors (Wide / Compact / Tall mixes)
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: sub % 2 === 1, layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};background:#fff;color:#111012;border:2px solid #111012;border-radius:${rad};font:800 ${sz.fs}/1 "Sora",sans-serif;text-transform:uppercase;cursor:pointer;transition:color .25s ease,transform .14s ease;}
.${c}::before,.${c}::after{content:"";position:absolute;inset:0;background:${pal.a};transition:transform .34s cubic-bezier(.16,1,.3,1);}
.${c}::before{clip-path:polygon(0 0,100% 0,0 100%);transform:translate(${sub % 2 === 0 ? '-100%,-100%' : '100%,-100%'});}
.${c}::after{clip-path:polygon(100% 0,100% 100%,0 100%);transform:translate(${sub % 2 === 0 ? '100%,100%' : '-100%,100%'});}
.${c} span{position:relative;z-index:1;}
.${c}:hover{color:#fff;border-color:${pal.a};}
.${c}:hover::before,.${c}:hover::after{transform:translate(0,0);}
.${c}:active{transform:scale(.94);}`,
      };

    case 2: // Orbiting Conic Laser (Circles, Pills, Octagons & Rects)
      return {
        title, category: 'buttons', trigger: 'loop + hover', darkStage: true, layout: sub % 3 === 0 ? 'tall' : sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: sub % 3 === 0 ? `GO` : label }] },
        css: (c, k) => `.${c}{position:relative;padding:2.5px;border:0;background:transparent;overflow:hidden;border-radius:${sub % 3 === 0 ? '50%' : rad};${sub % 3 === 0 ? `width:${68 + sub * 4}px;height:${68 + sub * 4}px;` : ''}cursor:pointer;transition:transform .16s ease;}
.${c}::before{content:"";position:absolute;inset:-90%;background:conic-gradient(from ${sub * 36}deg,transparent 48%,${pal.a} 78%,#fff 100%);animation:${k} ${1.1 + sub * 0.2}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};}
.${c} span{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:${sub % 3 === 0 ? '0' : sz.pad};background:${pal.b};color:#fff;border-radius:inherit;font:700 ${sz.fs}/1 monospace;text-transform:uppercase;transition:background .2s ease;}
.${c}:hover span{background:#23262F;color:${pal.c};}
.${c}:active{transform:scale(.93);}
@keyframes ${k}{to{transform:rotate(360deg);}}`,
      };

    case 3: // Mechanical 3D Extruded Bevel Keycap (Micro key to chunky Spacebar)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sub >= 6 ? 'wide' : sz.layout,
        node: {
          tag: 'button',
          className: cls,
          children: sub >= 5
            ? [{ tag: 'span', className: 'k', text: label }, { tag: 'span', className: 'sub', text: 'ENTER' }]
            : [{ tag: 'span', text: label }],
        },
        css: (c) => `.${c}{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;padding:${sz.pad};min-width:${sub >= 6 ? '220px' : 'auto'};background:${pal.a};color:#fff;border:0;border-radius:${rad};font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;box-shadow:${sub % 2 === 0 ? `0 ${5 + (sub % 4)}px 0 ${pal.b},0 12px 20px ${pal.glow}` : `-6px 6px 0 ${pal.b}`};transition:transform .1s ease,box-shadow .1s ease;}
.${c} .sub{font-size:9px;padding:3px 6px;background:rgba(0,0,0,.28);border-radius:3px;}
.${c}:hover{transform:translateY(-2px);filter:brightness(1.1);}
.${c}:active{transform:${sub % 2 === 0 ? 'translateY(5px)' : 'translate(-4px,5px)'};box-shadow:0 1px 0 ${pal.b};}`,
      };

    case 4: // 3D Axial Flip Cube (Variable aspect ratios)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', className: 'f', text: label }, { tag: 'span', className: 'b', text: `OK // ${sub + 1}` }] },
        css: (c) => {
          const w = 124 + (sub % 4) * 28;
          const h = 34 + (sub % 3) * 12;
          const z = Math.round(h / 2);
          return `.${c}{position:relative;width:${w}px;height:${h}px;border:0;background:transparent;perspective:600px;cursor:pointer;}
.${c} span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;backface-visibility:hidden;transition:transform .42s cubic-bezier(.16,1,.3,1);}
.${c} .f{background:${pal.b};color:#fff;transform:${sub % 2 === 0 ? 'rotateX(0)' : 'rotateY(0)'} translateZ(${z}px);}
.${c} .b{background:${pal.a};color:#fff;transform:${sub % 2 === 0 ? 'rotateX(-90deg)' : 'rotateY(90deg)'} translateZ(${z}px);}
.${c}:hover .f{transform:${sub % 2 === 0 ? 'rotateX(90deg)' : 'rotateY(-90deg)'} translateZ(${z}px);}
.${c}:hover .b{transform:rotateX(0) rotateY(0) translateZ(${z}px);}`;
        },
      };

    case 5: // Dual-Pane Split Action Button (Icon Column + Sliding Portal)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: 'wide',
        node: {
          tag: 'button',
          className: cls,
          children: [
            { tag: 'span', className: 'ico', text: ['+', '>', '*', '#', '!', '=', '/', '~', '^', '%'][sub] },
            { tag: 'span', className: 'mid', text: label },
            { tag: 'span', className: 'b', text: 'CONFIRM ->' },
          ],
        },
        css: (c) => `.${c}{position:relative;overflow:hidden;display:inline-flex;align-items:stretch;min-width:${170 + sub * 6}px;background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;padding:0;}
.${c} .ico{padding:12px 14px;background:${pal.a};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;}
.${c} .mid{flex:1;padding:12px 16px;display:flex;align-items:center;justify-content:center;transition:transform .32s cubic-bezier(.16,1,.3,1);}
.${c} .b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:${pal.a};transform:${dirs[sub % 4]};transition:transform .32s cubic-bezier(.16,1,.3,1);}
.${c}:hover .mid{transform:translateY(-150%);}
.${c}:hover .b{transform:translate(0);}
.${c}:active{transform:scale(.95);}`,
      };

    case 6: // Isometric Layered Stamp Stack (Vertical & Horizontal slabs)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: {
          tag: 'button',
          className: cls,
          children: [
            { tag: 'span', className: 'main', text: label },
            { tag: 'span', className: 'cap', text: `L${sub + 1}` },
          ],
        },
        css: (c) => `.${c}{display:inline-flex;flex-direction:${sub % 2 === 0 ? 'row' : 'column'};align-items:center;gap:6px;padding:${sz.pad};background:#fff;color:#111012;border:2px solid #111012;border-radius:${rad};font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;box-shadow:${sub % 2 === 0 ? `4px 4px 0 ${pal.c},8px 8px 0 ${pal.a}` : `-5px 5px 0 ${pal.c},-10px 10px 0 ${pal.a}`};transition:transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease;}
.${c} .cap{font-size:9px;opacity:.65;}
.${c}:hover{transform:translate(${sub % 2 === 0 ? '-3px,-3px' : '3px,-3px'});box-shadow:${sub % 2 === 0 ? `6px 6px 0 #111012,12px 12px 0 ${pal.a}` : `-6px 6px 0 #111012,-12px 12px 0 ${pal.a}`};}
.${c}:active{transform:translate(3px,3px);box-shadow:none;background:${pal.a};color:#fff;}`,
      };

    case 7: // Holographic Glass Prism Sheen (Wide & Featured cards)
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: true, layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{position:relative;overflow:hidden;padding:${sz.pad};min-width:${sz.w};background:rgba(255,255,255,.08);color:#fff;backdrop-filter:blur(8px);border:1px solid ${pal.c};border-radius:${rad};font:700 ${sz.fs}/1 "Sora",sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:transform .2s ease,box-shadow .24s ease;}
.${c}::after{content:"";position:absolute;top:-60%;left:-80%;width:50%;height:220%;background:linear-gradient(90deg,transparent,${pal.glow},#fff,transparent);transform:rotate(${18 + sub * 4}deg);transition:left .55s cubic-bezier(.16,1,.3,1);}
.${c}:hover{border-color:${pal.a};box-shadow:0 8px 26px ${pal.glow};transform:translateY(-2px);}
.${c}:hover::after{left:140%;}
.${c}:active{transform:scale(.94);}`,
      };

    case 8: // Elastic Jelly Squash (Pills, Circles & Tall Blobs)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sub % 2 === 0 ? 'compact' : 'featured',
        node: { tag: 'button', className: cls, text: sub % 2 === 0 ? 'POP' : label },
        css: (c, k) => `.${c}{padding:${sz.pad};${sub % 2 === 0 ? 'width:58px;height:58px;padding:0;border-radius:50%;' : 'border-radius:999px;'}background:${pal.a};color:#fff;border:0;font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 16px ${pal.glow};}
.${c}:hover{animation:${k} .6s cubic-bezier(.36,1.5,.64,1);}
.${c}:active{transform:scale(${sub % 2 === 0 ? '.85,1.15' : '1.15,.85'});}
@keyframes ${k}{0%,100%{transform:scale(1,1)}30%{transform:scale(1.2,.8)}58%{transform:scale(.9,1.14)}80%{transform:scale(1.06,.94)}}`,
      };

    case 9: // Four-Corner Sniper Reticle (Square crosshair targets to wide bars)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }, { tag: 'i', className: 'r' }] },
        css: (c) => `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};background:transparent;color:#111012;border:1px solid rgba(17,16,18,.18);font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:crosshair;transition:color .2s ease;}
.${c}::before,.${c}::after,.${c} .r::before,.${c} .r::after{content:"";position:absolute;width:${8 + (sub % 5)}px;height:${8 + (sub % 5)}px;border:2px solid ${pal.a};transition:all .24s cubic-bezier(.16,1,.3,1);}
.${c}::before{top:-4px;left:-4px;border-right:0;border-bottom:0;}
.${c}::after{top:-4px;right:-4px;border-left:0;border-bottom:0;}
.${c} .r::before{bottom:-4px;left:-4px;border-right:0;border-top:0;}
.${c} .r::after{bottom:-4px;right:-4px;border-left:0;border-top:0;}
.${c}:hover{color:${pal.a};background:${pal.a}12;}
.${c}:hover::before{top:2px;left:2px;}
.${c}:hover::after{top:2px;right:2px;}
.${c}:hover .r::before{bottom:2px;left:2px;}
.${c}:hover .r::after{bottom:2px;right:2px;}
.${c}:active{transform:scale(.94);}`,
      };

    case 10: // Cyber Armor / Hex / Shield Polygon Clip Buttons
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sub % 2 === 0 ? 'featured' : 'compact',
        node: { tag: 'button', className: cls, text: label },
        css: (c) => {
          const shapes = [
            'polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)',
            'polygon(10% 0,90% 0,100% 50%,90% 100%,10% 100%,0 50%)',
            'polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%,14px 50%)',
            'polygon(18px 0,100% 0,calc(100% - 18px) 100%,0 100%)',
            'polygon(0 10px,10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px))',
          ];
          const clipA = shapes[sub % shapes.length];
          const clipB = shapes[(sub + 2) % shapes.length];
          return `.${c}{padding:${sz.pad};min-width:${128 + sub * 9}px;background:${pal.b};color:#fff;border:0;clip-path:${clipA};font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:clip-path .28s cubic-bezier(.16,1,.3,1),background .22s ease,transform .14s ease;}
.${c}:hover{background:${pal.a};clip-path:${clipB};transform:scale(1.06);}
.${c}:active{transform:scale(.93);}`;
        },
      };

    case 11: // Radial Core Explosion (Stacked icon + subtitle or single label)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};background:#fff;color:#111012;border:1.5px solid #111012;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:color .26s ease,border-color .26s ease;}
.${c}::before{content:"";position:absolute;left:${sub % 3 === 0 ? '50%' : sub % 3 === 1 ? '12%' : '88%'};top:50%;width:14px;height:14px;border-radius:50%;background:${pal.a};transform:translate(-50%,-50%) scale(0);transition:transform .38s cubic-bezier(.16,1,.3,1);}
.${c} span{position:relative;z-index:1;}
.${c}:hover{color:#fff;border-color:${pal.a};}
.${c}:hover::before{transform:translate(-50%,-50%) scale(26);}
.${c}:active{transform:scale(.94);}`,
      };

    case 12: // Multi-Ring Sonar Shockwave (Round beacons + wide sirens)
      return {
        title, category: 'buttons', trigger: 'loop + hover', darkStage: sub % 2 === 1, layout: sub % 2 === 0 ? 'compact' : 'wide',
        node: { tag: 'button', className: cls, text: sub % 2 === 0 ? 'SOS' : label },
        css: (c, k) => `.${c}{position:relative;${sub % 2 === 0 ? 'width:56px;height:56px;padding:0;border-radius:50%;' : `padding:${sz.pad};border-radius:${rad};min-width:170px;`}background:${pal.a};color:#fff;border:0;font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:background .2s ease;}
.${c}::before,.${c}::after{content:"";position:absolute;inset:0;border:2px solid ${pal.a};border-radius:inherit;animation:${k} ${1.4 + sub * 0.15}s ease-out infinite;}
.${c}::after{animation-delay:.7s;}
.${c}:hover{background:${pal.b};}
@keyframes ${k}{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.42,1.65);opacity:0}}`,
      };

    case 13: // Barber-Pole Kinetic Stripes (Tall Ticket Stubs & Caution Bars)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};color:#fff;border:2px solid #111012;border-radius:${rad};font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;background:repeating-linear-gradient(${45 + sub * 15}deg,#1B1C1F 0 9px,#2B2F3A 9px 18px);background-size:26px 26px;}
.${c}:hover{border-color:${pal.a};background-image:repeating-linear-gradient(${45 + sub * 15}deg,${pal.a} 0 9px,#111012 9px 18px);animation:${k} .6s linear infinite;}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{to{background-position:26px 0;}}`,
      };

    case 14: // Glitch RGB Chromatic Slice (Display Bold vs Mono Tiny)
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: true, layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:${pal.b};color:#fff;border:1.5px solid ${pal.a};border-radius:${rad};font:900 ${sz.fs}/1 monospace;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;}
.${c}:hover{background:${pal.a};animation:${k} .22s steps(3) infinite;box-shadow:-5px 0 ${pal.c},5px 0 #38BDF8;}
.${c}:active{transform:scale(.92);}
@keyframes ${k}{0%{transform:translate(0)}33%{transform:translate(-2px,1px)}66%{transform:translate(2px,-1px)}}`,
      };

    case 15: // Arrow Magnetic Thrust Capsule (Wide & Tall variants)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }, { tag: 'span', className: 'ar', text: ['->', '>>', '=>', '+>'][sub % 4] }] },
        css: (c) => `.${c}{display:inline-flex;align-items:center;justify-content:space-between;gap:12px;padding:${sz.pad};min-width:${sub % 2 === 0 ? '196px' : '120px'};background:${pal.b};color:#fff;border:0;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:gap .24s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c} .ar{color:${pal.a};transition:transform .24s ease;}
.${c}:hover{gap:22px;background:${pal.a};}
.${c}:hover .ar{color:#fff;transform:translateX(6px) scale(1.25);}
.${c}:active{transform:scale(.94);}`,
      };

    case 16: // Stacked Dual-Line Telemetry Button (Title + Sub-status LED)
      return {
        title, category: 'buttons', trigger: 'loop + hover', darkStage: true, layout: 'tall',
        node: {
          tag: 'button',
          className: cls,
          children: [
            { tag: 'span', className: 'top', children: [{ tag: 'span', className: 'led' }, { tag: 'span', text: `NODE 0${sub + 1}` }] },
            { tag: 'span', className: 'ttl', text: label },
          ],
        },
        css: (c, k) => `.${c}{display:inline-flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px 20px;min-width:${144 + sub * 6}px;background:#1B1C1F;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:${rad};cursor:pointer;transition:border-color .2s ease,transform .18s ease;}
.${c} .top{display:flex;align-items:center;gap:7px;font:700 9.5px/1 monospace;color:${pal.c};letter-spacing:.12em;}
.${c} .led{width:7px;height:7px;border-radius:50%;background:${pal.a};animation:${k} ${1 + sub * 0.1}s ease-in-out infinite;}
.${c} .ttl{font:700 14px/1 "Sora",sans-serif;text-transform:uppercase;}
.${c}:hover{border-color:${pal.a};transform:translateY(-3px);box-shadow:0 8px 22px ${pal.glow};}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{0%,100%{transform:scale(.75);opacity:.55}50%{transform:scale(1.45);opacity:1}}`,
      };

    case 17: // Square-to-Pill Radius Morph
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:transparent;color:#111012;border:2px solid #111012;border-radius:0px;font:800 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);}
.${c}:hover{background:${pal.a};color:#fff;border-color:${pal.a};border-radius:999px;letter-spacing:.18em;box-shadow:0 8px 18px ${pal.glow};}
.${c}:active{transform:scale(.92);}`,
      };

    case 18: // Active CRT Laser Scanline (Tall & Wide Terminal Triggers)
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: true, layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{position:relative;overflow:hidden;padding:${sz.pad};min-width:${sz.w};min-height:${sz.h};background:#141518;color:#fff;border:1px solid ${pal.a};border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;}
.${c}::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:${pal.c};box-shadow:0 0 12px ${pal.a};opacity:0;}
.${c}:hover{box-shadow:inset 0 0 18px ${pal.glow};}
.${c}:hover::after{opacity:1;animation:${k} .75s linear infinite;}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{0%{top:0}100%{top:100%}}`,
      };

    case 19: // Dual Edge Horizontal Tracer
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{position:relative;padding:${sz.pad};min-width:${sz.w};background:#fff;color:#111012;border:0;font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:color .2s ease;}
.${c}::before,.${c}::after{content:"";position:absolute;width:0;height:2.5px;background:${pal.a};transition:width .28s cubic-bezier(.16,1,.3,1);}
.${c}::before{top:0;left:${sub % 2 === 0 ? '0' : '50%'};${sub % 2 === 1 ? 'transform:translateX(-50%);' : ''}}
.${c}::after{bottom:0;right:${sub % 2 === 0 ? '0' : '50%'};${sub % 2 === 1 ? 'transform:translateX(50%);' : ''}}
.${c}:hover{color:${pal.a};}
.${c}:hover::before,.${c}:hover::after{width:100%;}
.${c}:active{background:${pal.a};color:#fff;}`,
      };

    case 20: // Kinetic Velocity Skew Slash
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }] },
        css: (c) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:${pal.b};color:#fff;border:0;border-radius:${rad};font:800 ${sz.fs}/1 "Sora",sans-serif;text-transform:uppercase;cursor:pointer;transition:transform .22s cubic-bezier(.16,1,.3,1),background .2s ease;}
.${c} span{display:inline-block;transition:transform .22s ease;}
.${c}:hover{background:${pal.a};transform:skewX(${sub % 2 === 0 ? '-16deg' : '16deg'}) scale(1.05);}
.${c}:hover span{transform:skewX(${sub % 2 === 0 ? '16deg' : '-16deg'});}
.${c}:active{transform:scale(.92);}`,
      };

    case 21: // Spectrum Flow Mesh Pill (Wide Gradient Console)
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: true, layout: 'wide',
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{padding:${sz.pad};min-width:${165 + sub * 6}px;color:#fff;border:0;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;background:linear-gradient(90deg,${pal.a},${pal.b},${pal.c},${pal.a});background-size:250% 100%;transition:transform .2s ease;}
.${c}:hover{animation:${k} 1.3s linear infinite;transform:translateY(-2px);box-shadow:0 8px 22px ${pal.glow};}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{to{background-position:-250% 0;}}`,
      };

    case 22: // Expanding Core Dot Capsule
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', className: 'd' }, { tag: 'span', className: 't', text: label }] },
        css: (c) => `.${c}{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:10px;padding:${sz.pad};background:#fff;color:#111012;border:1.5px solid #111012;border-radius:999px;font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:color .25s ease,border-color .25s ease;}
.${c} .d{width:${7 + (sub % 4)}px;height:${7 + (sub % 4)}px;border-radius:50%;background:${pal.a};transition:transform .38s cubic-bezier(.16,1,.3,1);}
.${c} .t{position:relative;z-index:1;}
.${c}:hover{color:#fff;border-color:${pal.a};}
.${c}:hover .d{transform:scale(30);}
.${c}:active{transform:scale(.94);}`,
      };

    case 23: // Origami Corner Peel Badge (Tall & Compact Ticket Stubs)
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sub % 2 === 0 ? 'tall' : 'compact',
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{position:relative;padding:${sz.pad};min-height:${sub % 2 === 0 ? '64px' : 'auto'};background:${pal.b};color:#fff;border:0;font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;}
.${c}::after{content:"";position:absolute;right:0;bottom:0;width:0;height:0;border-style:solid;border-width:0;border-color:${pal.a} #E6E8EA transparent transparent;transition:border-width .22s cubic-bezier(.16,1,.3,1);}
.${c}:hover::after{border-width:${14 + (sub % 6)}px ${14 + (sub % 6)}px 0 0;}
.${c}:active{transform:scale(.94);background:${pal.a};}`,
      };

    case 24: // Perspective Floating Slab
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:${pal.b};color:#fff;border:0;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:transform .26s cubic-bezier(.16,1,.3,1),box-shadow .26s ease,background .2s ease;}
.${c}:hover{background:${pal.a};transform:perspective(420px) rotateX(${sub % 2 === 0 ? '16deg' : '-16deg'}) translateY(-5px);box-shadow:0 14px 26px ${pal.glow};}
.${c}:active{transform:translateY(2px) scale(.96);}`,
      };

    case 25: // Radial Spotlight Aura Button
      return {
        title, category: 'buttons', trigger: 'hover + active', darkStage: true, layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:#111318;color:${pal.c};border:1px solid ${pal.a}66;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;transition:all .26s ease;}
.${c}:hover{color:#fff;border-color:${pal.a};background:radial-gradient(circle at 50% 50%,${pal.a},#111318 88%);box-shadow:0 0 24px ${pal.glow};transform:scale(1.05);}
.${c}:active{transform:scale(.94);}`,
      };

    case 26: // Dashed Border Marching Chase
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, text: label },
        css: (c, k) => `.${c}{padding:${sz.pad};min-width:${sz.w};background:#fff;color:#111012;border:0;font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;background-image:linear-gradient(90deg,${pal.a} 50%,transparent 50%),linear-gradient(90deg,${pal.a} 50%,transparent 50%),linear-gradient(0deg,${pal.a} 50%,transparent 50%),linear-gradient(0deg,${pal.a} 50%,transparent 50%);background-repeat:repeat-x,repeat-x,repeat-y,repeat-y;background-size:12px 2px,12px 2px,2px 12px,2px 12px;background-position:0 0,100% 100%,0 100%,100% 0;}
.${c}:hover{animation:${k} .45s linear infinite;color:${pal.a};}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{to{background-position:12px 0,calc(100% - 12px) 100%,0 calc(100% - 12px),100% 12px;}}`,
      };

    case 27: // Cascade 3-Dot Wave CTA
      return {
        title, category: 'buttons', trigger: 'hover + active', layout: sz.layout,
        node: { tag: 'button', className: cls, children: [{ tag: 'span', text: label }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
        css: (c, k) => `.${c}{display:inline-flex;align-items:center;gap:6px;padding:${sz.pad};background:${pal.b};color:#fff;border:0;border-radius:${rad};font:700 ${sz.fs}/1 monospace;text-transform:uppercase;cursor:pointer;}
.${c} i{width:5px;height:5px;border-radius:50%;background:${pal.a};}
.${c}:hover i{animation:${k} .55s ease-in-out infinite alternate;}
.${c}:hover i:nth-child(3){animation-delay:.12s;} .${c}:hover i:nth-child(4){animation-delay:.24s;}
.${c}:active{transform:scale(.94);}
@keyframes ${k}{to{transform:translateY(-5px) scale(1.3);background:${pal.c};}}`,
      };

    case 28: // Interactive Dark / Light Mode Sun-Moon Toggle Buttons
      return {
        title: `Day/Night Theme Button #${String(num).padStart(3, '0')}`,
        category: 'buttons',
        trigger: 'click dark/light',
        darkStage: sub % 2 === 1,
        layout: sub % 2 === 0 ? 'wide' : 'compact',
        node: {
          tag: 'label',
          className: cls,
          children: [
            { tag: 'input', type: 'checkbox', defaultChecked: sub % 2 === 1 },
            {
              tag: 'span',
              className: 'pill',
              children: [
                { tag: 'span', className: 'orb', text: sub % 2 === 0 ? '☀' : '☾' },
                { tag: 'span', className: 'mode', text: sub % 2 === 0 ? 'LIGHT / DARK' : 'NIGHT' },
              ],
            },
          ],
        },
        css: (c) => `.${c}{display:inline-flex;cursor:pointer;}
.${c} input{position:absolute;opacity:0;pointer-events:none;}
.${c} .pill{display:inline-flex;align-items:center;gap:10px;padding:${sub % 2 === 0 ? '9px 18px' : '10px 14px'};border-radius:999px;background:#F4F5F7;color:#111012;border:2px solid #111012;font:800 11px/1 monospace;transition:all .3s cubic-bezier(.16,1,.3,1);}
.${c} .orb{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#F59E0B;color:#111012;font-size:13px;transition:transform .35s cubic-bezier(.34,1.56,.64,1),background .25s ease,color .25s ease;}
.${c} input:checked + .pill{background:#111318;color:#fff;border-color:${pal.a};box-shadow:0 0 20px ${pal.glow};}
.${c} input:checked + .pill .orb{background:${pal.a};color:#fff;transform:rotate(180deg) scale(1.12);}
.${c}:active .pill{transform:scale(.94);}`,
      };

    default: // Dual Dark / Light Split Theme Switch Button
      return {
        title: `Dark/Light Split Switch #${String(num).padStart(3, '0')}`,
        category: 'buttons',
        trigger: 'click dark/light',
        layout: sz.layout,
        node: {
          tag: 'label',
          className: cls,
          children: [
            { tag: 'input', type: 'checkbox', defaultChecked: sub >= 5 },
            {
              tag: 'span',
              className: 'sw',
              children: [
                { tag: 'span', className: 'd', text: 'LIGHT' },
                { tag: 'span', className: 'n', text: 'DARK' },
              ],
            },
          ],
        },
        css: (c) => `.${c}{display:inline-flex;cursor:pointer;}
.${c} input{position:absolute;opacity:0;pointer-events:none;}
.${c} .sw{position:relative;display:inline-flex;align-items:center;padding:4px;gap:4px;background:#E6E8EA;border:2px solid #111012;border-radius:${rad};font:800 10.5px/1 monospace;transition:all .26s ease;}
.${c} .d,.${c} .n{padding:8px 13px;border-radius:${rad};transition:all .24s ease;}
.${c} .d{background:#111012;color:#fff;}
.${c} .n{color:#4D4A4E;}
.${c} input:checked + .sw{background:#141518;border-color:${pal.a};box-shadow:0 6px 18px ${pal.glow};}
.${c} input:checked + .sw .d{background:transparent;color:#9CA3AF;}
.${c} input:checked + .sw .n{background:${pal.a};color:#fff;}
.${c}:active .sw{transform:scale(.94);}`,
      };
  }
}

export const WOW_BUTTONS_300: RawAnimSpec[] = Array.from({ length: 300 }, (_, i) => buildButtonSpec(i));
