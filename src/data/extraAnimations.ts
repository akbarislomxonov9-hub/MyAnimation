import type { AnimCategory, AnimNode } from './htmlAnimations';

export interface RawAnimSpec {
  title: string;
  category: AnimCategory;
  trigger: string;
  darkStage?: boolean;
  node: AnimNode;
  css: (c: string, k: string) => string;
}

/**
 * 100 Pro Interactive Buttons (101 - 200)
 * Organized across 25 distinct architectural mechanics x 4 distinct direction/geometry/palette variations
 * so every single button looks, sits, and animates differently.
 */
function buildProButton(idx: number, title: string, label: string): RawAnimSpec {
  const c = `a${idx}`;
  const mech = (idx - 101) % 25;
  const sub = Math.floor((idx - 101) / 25); // 0..3 distinct sub-variants per mechanic

  const palettes = [
    { a: '#E0313F', b: '#1B1C1F', glow: 'rgba(224,49,63,0.55)', dark: false },
    { a: '#2563EB', b: '#0F172A', glow: 'rgba(37,99,235,0.55)', dark: true },
    { a: '#10B981', b: '#111827', glow: 'rgba(16,185,129,0.55)', dark: true },
    { a: '#F59E0B', b: '#18181B', glow: 'rgba(245,158,11,0.55)', dark: false },
  ];
  const pal = palettes[(idx + sub) % palettes.length];
  const dirs = ['translateX(-102%)', 'translateX(102%)', 'translateY(102%)', 'translateY(-102%)'];
  const dir = dirs[sub];

  switch (mech) {
    case 0: // Directional Liquid Curtain Wipe
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: sub >= 2,
        node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px;
  background: ${pal.b}; color: #fff; border: 1.5px solid ${pal.a};
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  border-radius: ${sub % 2 === 0 ? '2px' : '999px'};
  transition: transform .15s ease;
}
.${cls}::before {
  content: ""; position: absolute; inset: 0; background: ${pal.a};
  transform: ${dir}; transition: transform .32s cubic-bezier(.16,1,.3,1);
}
.${cls} span { position: relative; z-index: 1; }
.${cls}:hover::before { transform: translate(0); }
.${cls}:active { transform: scale(.93); }`,
      };

    case 1: // Dual Split Diagonal Doors
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: sub % 2 === 1,
        node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px;
  background: #fff; color: #111012; border: 2px solid #111012;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: color .25s ease, transform .14s ease;
}
.${cls}::before, .${cls}::after {
  content: ""; position: absolute; inset: 0; background: ${pal.a};
  transition: transform .34s cubic-bezier(.16,1,.3,1);
}
.${cls}::before { clip-path: polygon(0 0, 100% 0, 0 100%); transform: translate(-100%, -100%); }
.${cls}::after { clip-path: polygon(100% 0, 100% 100%, 0 100%); transform: translate(100%, 100%); }
.${cls} span { position: relative; z-index: 1; }
.${cls}:hover { color: #fff; border-color: ${pal.a}; }
.${cls}:hover::before, .${cls}:hover::after { transform: translate(0, 0); }
.${cls}:active { transform: scale(.94); }`,
      };

    case 2: // Orbiting Conic Laser Frame
      return {
        title,
        category: 'buttons',
        trigger: 'loop + hover',
        darkStage: true,
        node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
        css: (cls, k) => `.${cls} {
  position: relative; padding: 2px; border: 0; background: transparent;
  overflow: hidden; border-radius: ${sub === 1 ? '999px' : sub === 2 ? '10px' : '0px'};
  cursor: pointer; transition: transform .15s ease;
}
.${cls}::before {
  content: ""; position: absolute; inset: -90%;
  background: conic-gradient(from ${sub * 90}deg, transparent 50%, ${pal.a} 80%, #fff 100%);
  animation: ${k} ${1.6 + sub * 0.35}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'};
}
.${cls} span {
  position: relative; display: block; padding: 11px 22px;
  background: ${pal.b}; color: #fff; border-radius: inherit;
  font: 700 12px/1 monospace; text-transform: uppercase;
}
.${cls}:hover span { background: #262932; color: ${pal.a}; }
.${cls}:active { transform: scale(.94); }
@keyframes ${k} { to { transform: rotate(360deg); } }`,
      };

    case 3: // Mechanical 3D Extruded Bevel Key
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 24px; background: ${pal.a}; color: #fff; border: 0;
  border-radius: ${sub === 0 ? '4px' : sub === 1 ? '10px' : sub === 2 ? '999px' : '0'};
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  box-shadow: ${sub === 3 ? '-5px 5px 0 #111012' : '0 6px 0 #111012, 0 10px 18px rgba(0,0,0,.2)'};
  transition: transform .1s ease, box-shadow .1s ease;
}
.${cls}:hover { transform: translateY(-2px); filter: brightness(1.08); }
.${cls}:active { transform: ${sub === 3 ? 'translate(-4px, 4px)' : 'translateY(5px)'}; box-shadow: 0 1px 0 #111012; }`,
      };

    case 4: // 3D Axial Cube Flipper (Alternates X and Y axis)
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: {
          tag: 'button',
          className: c,
          children: [
            { tag: 'span', className: 'f', text: label },
            { tag: 'span', className: 'b', text: sub % 2 === 0 ? 'CONFIRMED' : 'ACTIVE ->' },
          ],
        },
        css: (cls) => `.${cls} {
  position: relative; width: 154px; height: 40px; border: 0;
  background: transparent; perspective: 600px; cursor: pointer;
}
.${cls} span {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font: 700 12px/1 monospace; text-transform: uppercase; backface-visibility: hidden;
  transition: transform .4s cubic-bezier(.16,1,.3,1);
}
.${cls} .f { background: ${pal.b}; color: #fff; transform: ${sub % 2 === 0 ? 'rotateX(0)' : 'rotateY(0)'} translateZ(20px); }
.${cls} .b { background: ${pal.a}; color: #fff; transform: ${sub % 2 === 0 ? 'rotateX(-90deg)' : 'rotateY(90deg)'} translateZ(20px); }
.${cls}:hover .f { transform: ${sub % 2 === 0 ? 'rotateX(90deg)' : 'rotateY(-90deg)'} translateZ(20px); }
.${cls}:hover .b { transform: rotateX(0) rotateY(0) translateZ(20px); }`,
      };

    case 5: // Dual Sliding Label Curtain
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: {
          tag: 'button',
          className: c,
          children: [
            { tag: 'span', className: 't1', text: label },
            { tag: 'span', className: 't2', text: 'LAUNCH >>' },
          ],
        },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px;
  background: ${pal.b}; color: #fff; border: 1px solid rgba(255,255,255,.15);
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
}
.${cls} span { display: block; transition: transform .3s cubic-bezier(.16,1,.3,1); }
.${cls} .t2 {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  background: ${pal.a}; transform: ${sub % 2 === 0 ? 'translateY(105%)' : 'translateX(-105%)'};
}
.${cls}:hover .t1 { transform: ${sub % 2 === 0 ? 'translateY(-145%)' : 'translateX(145%)'}; }
.${cls}:hover .t2 { transform: translate(0); }
.${cls}:active { transform: scale(.94); }`,
      };

    case 6: // Isometric Layered Stack Shift
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 24px; background: #fff; color: #111012;
  border: 2px solid #111012; font: 700 12px/1 monospace;
  text-transform: uppercase; cursor: pointer;
  box-shadow: ${sub % 2 === 0 ? `4px 4px 0 #CBD7D7, 8px 8px 0 ${pal.a}` : `-4px 4px 0 #111012, -8px 8px 0 ${pal.a}`};
  transition: transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s ease;
}
.${cls}:hover {
  transform: ${sub % 2 === 0 ? 'translate(-3px, -3px)' : 'translate(3px, -3px)'};
  box-shadow: ${sub % 2 === 0 ? `6px 6px 0 #111012, 12px 12px 0 ${pal.a}` : `-6px 6px 0 #CBD7D7, -12px 12px 0 ${pal.a}`};
}
.${cls}:active { transform: translate(4px, 4px); box-shadow: none; background: ${pal.a}; color: #fff; }`,
      };

    case 7: // Holographic Glass Prism Sweep
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: true,
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 26px;
  background: rgba(255,255,255,.08); color: #fff;
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.28); border-radius: ${sub * 4}px;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: border-color .2s ease, transform .18s ease, box-shadow .24s ease;
}
.${cls}::after {
  content: ""; position: absolute; top: -60%; left: -70%; width: 55%; height: 220%;
  background: linear-gradient(90deg, transparent, ${pal.glow}, rgba(255,255,255,.65), transparent);
  transform: rotate(${20 + sub * 8}deg); transition: left .55s cubic-bezier(.16,1,.3,1);
}
.${cls}:hover { border-color: ${pal.a}; box-shadow: 0 8px 24px ${pal.glow}; transform: translateY(-2px); }
.${cls}:hover::after { left: 140%; }
.${cls}:active { transform: scale(.94); }`,
      };

    case 8: // Elastic Jelly Pill Morph
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  padding: 12px 26px; background: ${pal.a}; color: #fff; border: 0;
  border-radius: 999px; font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
}
.${cls}:hover { animation: ${k} .6s cubic-bezier(.36,1.5,.64,1); }
.${cls}:active { transform: scale(${sub % 2 === 0 ? '.86, 1.14' : '1.12, .85'}); }
@keyframes ${k} {
  0%,100% { transform: scale(1, 1); }
  30% { transform: scale(1.18, .82); }
  58% { transform: scale(.90, 1.12); }
  80% { transform: scale(1.05, .95); }
}`,
      };

    case 9: // Four-Corner Sniper Reticles
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: {
          tag: 'button',
          className: c,
          children: [{ tag: 'span', text: label }, { tag: 'i', className: 'c2' }],
        },
        css: (cls) => `.${cls} {
  position: relative; padding: 12px 24px; background: transparent;
  color: #111012; border: 1px solid rgba(17,16,18,.15);
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: crosshair;
  transition: color .2s ease;
}
.${cls}::before, .${cls}::after, .${cls} .c2::before, .${cls} .c2::after {
  content: ""; position: absolute; width: 9px; height: 9px; border: 2px solid ${pal.a};
  transition: all .24s cubic-bezier(.16,1,.3,1);
}
.${cls}::before { top: -4px; left: -4px; border-right: 0; border-bottom: 0; }
.${cls}::after { top: -4px; right: -4px; border-left: 0; border-bottom: 0; }
.${cls} .c2::before { bottom: -4px; left: -4px; border-right: 0; border-top: 0; }
.${cls} .c2::after { bottom: -4px; right: -4px; border-left: 0; border-top: 0; }
.${cls}:hover { color: ${pal.a}; }
.${cls}:hover::before { top: 2px; left: 2px; }
.${cls}:hover::after { top: 2px; right: 2px; }
.${cls}:hover .c2::before { bottom: 2px; left: 2px; }
.${cls}:hover .c2::after { bottom: 2px; right: 2px; }
.${cls}:active { transform: scale(.94); }`,
      };

    case 10: // Cyber Chamfer Clip Morph
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 24px; background: ${pal.b}; color: #fff; border: 0;
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: clip-path .28s cubic-bezier(.16,1,.3,1), background .22s ease, transform .14s ease;
}
.${cls}:hover {
  background: ${pal.a};
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
}
.${cls}:active { transform: scale(.93); }`,
      };

    case 11: // Radial Core Explosion Pill
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px;
  background: #fff; color: #111012; border: 1.5px solid #111012;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: color .26s ease, border-color .26s ease;
}
.${cls}::before {
  content: ""; position: absolute; left: ${sub === 0 ? '50%' : sub === 1 ? '10%' : sub === 2 ? '90%' : '50%'};
  top: 50%; width: 14px; height: 14px; border-radius: 50%; background: ${pal.a};
  transform: translate(-50%,-50%) scale(0); transition: transform .38s cubic-bezier(.16,1,.3,1);
}
.${cls} span { position: relative; z-index: 1; }
.${cls}:hover { color: #fff; border-color: ${pal.a}; }
.${cls}:hover::before { transform: translate(-50%,-50%) scale(22); }
.${cls}:active { transform: scale(.94); }`,
      };

    case 12: // Dual Sonar Shockwave Button
      return {
        title,
        category: 'buttons',
        trigger: 'loop + hover',
        darkStage: sub % 2 === 1,
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  position: relative; padding: 12px 24px; background: ${pal.a}; color: #fff;
  border: 0; border-radius: ${sub * 6}px; font: 700 12px/1 monospace;
  text-transform: uppercase; cursor: pointer; transition: background .2s ease;
}
.${cls}::before, .${cls}::after {
  content: ""; position: absolute; inset: 0; border: 2px solid ${pal.a};
  border-radius: inherit; animation: ${k} 1.9s ease-out infinite;
}
.${cls}::after { animation-delay: .8s; }
.${cls}:hover { background: ${pal.b}; }
@keyframes ${k} { 0%{transform:scale(1);opacity:.9} 100%{transform:scale(1.38,1.58);opacity:0} }`,
      };

    case 13: // Barber-Pole Kinetic Stripes
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  padding: 12px 24px; color: #fff; border: 2px solid #111012;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  background: repeating-linear-gradient(${45 + sub * 90}deg, #1B1C1F 0 9px, #292C33 9px 18px);
  background-size: 26px 26px;
}
.${cls}:hover {
  border-color: ${pal.a};
  background-image: repeating-linear-gradient(${45 + sub * 90}deg, ${pal.a} 0 9px, #111012 9px 18px);
  animation: ${k} .65s linear infinite;
}
.${cls}:active { transform: scale(.94); }
@keyframes ${k} { to { background-position: 26px 0; } }`,
      };

    case 14: // Glitch RGB Offset Trigger
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: true,
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  padding: 12px 24px; background: ${pal.b}; color: #fff;
  border: 1.5px solid ${pal.a}; font: 700 12px/1 monospace;
  letter-spacing: .1em; text-transform: uppercase; cursor: pointer;
}
.${cls}:hover {
  background: ${pal.a};
  animation: ${k} .24s steps(3) infinite;
  box-shadow: -3px 0 #38BDF8, 3px 0 #FDE047;
}
.${cls}:active { transform: scale(.92); }
@keyframes ${k} {
  0%{transform:translate(0)} 33%{transform:translate(-2px,1px)} 66%{transform:translate(2px,-1px)}
}`,
      };

    case 15: // Arrow Slide & Icon Thrust
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: {
          tag: 'button',
          className: c,
          children: [
            { tag: 'span', text: label },
            { tag: 'span', className: 'ar', text: sub === 0 ? '->' : sub === 1 ? '>>' : sub === 2 ? '+>' : '=>' },
          ],
        },
        css: (cls) => `.${cls} {
  display: inline-flex; align-items: center; gap: 10px; padding: 12px 22px;
  background: ${pal.b}; color: #fff; border: 0; border-radius: ${sub % 2 === 0 ? '4px' : '999px'};
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: gap .24s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${cls} .ar { color: ${pal.a}; transition: transform .24s ease; }
.${cls}:hover { gap: 16px; background: ${pal.a}; }
.${cls}:hover .ar { color: #fff; transform: translateX(4px) scale(1.15); }
.${cls}:active { transform: scale(.94); }`,
      };

    case 16: // Expanding Pulse Beacon + Pill
      return {
        title,
        category: 'buttons',
        trigger: 'loop + hover',
        darkStage: true,
        node: {
          tag: 'button',
          className: c,
          children: [{ tag: 'span', className: 'led' }, { tag: 'span', text: label }],
        },
        css: (cls, k) => `.${cls} {
  display: inline-flex; align-items: center; gap: 9px; padding: 11px 22px;
  background: #1B1C1F; color: #fff; border: 1px solid rgba(255,255,255,.16);
  border-radius: 999px; font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: border-color .2s ease, transform .18s ease;
}
.${cls} .led { width: 8px; height: 8px; border-radius: 50%; background: ${pal.a}; animation: ${k} 1.3s ease-in-out infinite; }
.${cls}:hover { border-color: ${pal.a}; transform: translateY(-2px); box-shadow: 0 6px 18px ${pal.glow}; }
.${cls}:active { transform: scale(.94); }
@keyframes ${k} { 0%,100%{transform:scale(.75);opacity:.55} 50%{transform:scale(1.4);opacity:1} }`,
      };

    case 17: // Sharp-to-Soft Border Morph
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 22px; background: transparent; color: #111012;
  border: 2px solid #111012; border-radius: 0px;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: all .3s cubic-bezier(.16,1,.3,1);
}
.${cls}:hover {
  background: ${pal.a}; color: #fff; border-color: ${pal.a};
  border-radius: 999px; letter-spacing: .16em;
}
.${cls}:active { transform: scale(.92); }`,
      };

    case 18: // Horizontal Scanline Sweep CTA
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: true,
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px;
  background: #141518; color: #fff; border: 1px solid ${pal.a};
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
}
.${cls}::after {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px;
  background: ${pal.a}; box-shadow: 0 0 10px ${pal.a}; opacity: 0;
}
.${cls}:hover { box-shadow: inset 0 0 18px ${pal.glow}; }
.${cls}:hover::after { opacity: 1; animation: ${k} .75s linear infinite; }
.${cls}:active { transform: scale(.94); }
@keyframes ${k} { 0%{top:0} 100%{top:100%} }`,
      };

    case 19: // Dual Racing Top-Bottom Rules
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  position: relative; padding: 12px 24px; background: #fff; color: #111012;
  border: 0; font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: color .2s ease;
}
.${cls}::before, .${cls}::after {
  content: ""; position: absolute; width: 0; height: 2.5px; background: ${pal.a};
  transition: width .28s cubic-bezier(.16,1,.3,1);
}
.${cls}::before { top: 0; left: ${sub % 2 === 0 ? '0' : '50%'}; ${sub % 2 === 1 ? 'transform:translateX(-50%);' : ''} }
.${cls}::after { bottom: 0; right: ${sub % 2 === 0 ? '0' : '50%'}; ${sub % 2 === 1 ? 'transform:translateX(50%);' : ''} }
.${cls}:hover { color: ${pal.a}; }
.${cls}:hover::before, .${cls}:hover::after { width: 100%; }
.${cls}:active { background: ${pal.a}; color: #fff; }`,
      };

    case 20: // Skewed Kinetic Velocity CTA
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
        css: (cls) => `.${cls} {
  padding: 12px 24px; background: ${pal.b}; color: #fff; border: 0;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: transform .22s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${cls} span { display: inline-block; transition: transform .22s ease; }
.${cls}:hover { background: ${pal.a}; transform: skewX(${sub % 2 === 0 ? '-14deg' : '14deg'}) scale(1.04); }
.${cls}:hover span { transform: skewX(${sub % 2 === 0 ? '14deg' : '-14deg'}); }
.${cls}:active { transform: scale(.92); }`,
      };

    case 21: // Gradient Shimmer Spectrum CTA
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        darkStage: true,
        node: { tag: 'button', className: c, text: label },
        css: (cls, k) => `.${cls} {
  padding: 12px 26px; color: #fff; border: 0; border-radius: 6px;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  background: linear-gradient(90deg, ${pal.a}, ${pal.b}, ${pal.a});
  background-size: 200% 100%; transition: transform .2s ease;
}
.${cls}:hover { animation: ${k} 1.2s linear infinite; transform: translateY(-2px); box-shadow: 0 8px 20px ${pal.glow}; }
.${cls}:active { transform: scale(.94); }
@keyframes ${k} { to { background-position: -200% 0; } }`,
      };

    case 22: // Expanding Dot Capsule CTA
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: {
          tag: 'button',
          className: c,
          children: [{ tag: 'span', className: 'd' }, { tag: 'span', className: 't', text: label }],
        },
        css: (cls) => `.${cls} {
  position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 10px;
  padding: 12px 22px; background: #fff; color: #111012; border: 1.5px solid #111012;
  border-radius: 999px; font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: color .25s ease, border-color .25s ease;
}
.${cls} .d { width: 8px; height: 8px; border-radius: 50%; background: ${pal.a}; transition: transform .36s cubic-bezier(.16,1,.3,1); }
.${cls} .t { position: relative; z-index: 1; }
.${cls}:hover { color: #fff; border-color: ${pal.a}; }
.${cls}:hover .d { transform: scale(28); }
.${cls}:active { transform: scale(.94); }`,
      };

    case 23: // Folded Tag Peel Button
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  position: relative; padding: 12px 26px; background: ${pal.b}; color: #fff; border: 0;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
}
.${cls}::after {
  content: ""; position: absolute; right: 0; bottom: 0; width: 0; height: 0; border-style: solid;
  border-width: 0; border-color: ${pal.a} #E6E8EA transparent transparent;
  transition: border-width .22s cubic-bezier(.16,1,.3,1);
}
.${cls}:hover::after { border-width: 14px 14px 0 0; }
.${cls}:active { transform: scale(.94); background: ${pal.a}; }`,
      };

    default: // Floating Perspective Slab CTA
      return {
        title,
        category: 'buttons',
        trigger: 'hover + active',
        node: { tag: 'button', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 24px; background: ${pal.b}; color: #fff; border: 0;
  font: 700 12px/1 monospace; text-transform: uppercase; cursor: pointer;
  transition: transform .25s cubic-bezier(.16,1,.3,1), box-shadow .25s ease, background .2s ease;
}
.${cls}:hover {
  background: ${pal.a};
  transform: perspective(420px) rotateX(${sub % 2 === 0 ? '14deg' : '-14deg'}) translateY(-4px);
  box-shadow: 0 14px 24px ${pal.glow};
}
.${cls}:active { transform: translateY(2px) scale(.96); }`,
      };
  }
}

/**
 * 50 Distinct Pro Hover Effects (201 - 250)
 */
function buildProHover(idx: number, title: string, label: string): RawAnimSpec {
  const c = `a${idx}`;
  const mech = (idx - 201) % 10;
  const sub = Math.floor((idx - 201) / 10); // 0..4 distinct sub-variants
  const colors = ['#E0313F', '#2563EB', '#10B981', '#F59E0B', '#7C3AED'];
  const accent = colors[(idx + sub) % colors.length];
  const radius = ['0px', '8px', '999px', '14px 0 14px 0', '4px'][sub];

  switch (mech) {
    case 0: { // 3D Perspective Tilt Showcase (distinct angles & border styles)
      const tilts = [
        'rotateX(14deg) rotateY(-14deg)',
        'rotateX(-14deg) rotateY(14deg)',
        'rotateX(16deg) rotateZ(-4deg)',
        'rotateY(-18deg) rotateZ(3deg)',
        'rotateX(-12deg) rotateY(-16deg)',
      ];
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 18px 24px; background: ${sub % 2 === 0 ? '#1B1C1F' : '#111012'}; color: #fff;
  border: 1.5px solid ${sub >= 2 ? accent : 'rgba(255,255,255,.15)'}; border-radius: ${radius};
  font: 700 12px/1 monospace; cursor: pointer;
  transition: transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease, border-color .2s ease;
}
.${cls}:hover {
  transform: perspective(500px) ${tilts[sub]} scale(1.06);
  border-color: ${accent};
  box-shadow: ${sub % 2 === 0 ? `10px 14px 26px ${accent}55` : `-10px 14px 26px ${accent}55`};
}`,
      };
    }
    case 1: { // Stacked Card Fan Splay (distinct fan directions & geometry)
      const fans = [
        ['translate(-14px,-6px) rotate(-12deg)', 'translate(0,-10px)', 'translate(14px,-4px) rotate(10deg)'],
        ['translate(-18px,4px) rotate(-16deg)', 'translate(0,-14px) scale(1.04)', 'translate(18px,4px) rotate(16deg)'],
        ['translate(-8px,-12px) rotate(-8deg)', 'translate(8px,-12px) rotate(8deg)', 'translate(0,6px) scale(1.05)'],
        ['translate(-16px,-10px) skewX(-6deg)', 'translate(0,-6px)', 'translate(16px,6px) skewX(6deg)'],
        ['rotate(-18deg)', 'rotate(0deg) translateY(-10px)', 'rotate(18deg)'],
      ][sub];
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: {
          tag: 'div',
          className: c,
          children: [
            { tag: 'div', className: 'l1' },
            { tag: 'div', className: 'l2' },
            { tag: 'div', className: 'l3', text: label },
          ],
        },
        css: (cls) => `.${cls} { position: relative; width: 108px; height: 52px; cursor: pointer; }
.${cls} div {
  position: absolute; inset: 0; border: 1px solid #111012; border-radius: ${sub === 2 ? '999px' : `${sub * 3}px`};
  display: flex; align-items: center; justify-content: center;
  font: 700 11px/1 monospace; transition: transform .34s cubic-bezier(.16,1,.3,1);
}
.${cls} .l1 { background: ${accent}; }
.${cls} .l2 { background: #CBD7D7; }
.${cls} .l3 { background: #1B1C1F; color: #fff; }
.${cls}:hover .l1 { transform: ${fans[0]}; }
.${cls}:hover .l2 { transform: ${fans[1]}; }
.${cls}:hover .l3 { transform: ${fans[2]}; }`,
      };
    }
    case 2: { // Chromatic Prism RGB Split (distinct split vectors & outlines)
      const shadows = [
        `-4px 0 ${accent}, 4px 0 #38BDF8`,
        `0 -4px ${accent}, 0 4px #FDE047`,
        `-5px -3px ${accent}, 5px 3px #10B981`,
        `-6px 0 ${accent}, 6px 0 #A855F7, 0 0 14px ${accent}`,
        `4px -4px #38BDF8, -4px 4px ${accent}`,
      ][sub];
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        darkStage: true,
        node: { tag: 'div', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 14px 20px; font: 900 ${17 + sub}px/1 monospace; color: #fff;
  border: ${sub % 2 === 1 ? `1px dashed ${accent}66` : '0'};
  cursor: pointer; transition: text-shadow .22s ease, transform .22s ease, letter-spacing .22s ease;
}
.${cls}:hover { transform: scale(${1.06 + sub * 0.02}); letter-spacing: ${sub >= 2 ? '.16em' : '.06em'}; text-shadow: ${shadows}; }`,
      };
    }
    case 3: { // Laser Scan Frame (alternating horizontal, vertical & radial sweep)
      const vertical = sub % 2 === 0;
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        darkStage: true,
        node: { tag: 'div', className: c, text: label },
        css: (cls, k) => `.${cls} {
  position: relative; overflow: hidden; padding: 18px 26px; border-radius: ${radius};
  border: 1px solid rgba(255,255,255,.22); color: #fff; font: 700 12px/1 monospace; cursor: pointer;
}
.${cls}::after {
  content: ""; position: absolute;
  ${vertical ? 'left: 0; right: 0; top: -8px; height: 3px;' : 'top: 0; bottom: 0; left: -8px; width: 3px;'}
  background: ${accent}; box-shadow: 0 0 12px ${accent}; opacity: 0;
}
.${cls}:hover { border-color: ${accent}; box-shadow: inset 0 0 16px ${accent}33; }
.${cls}:hover::after { opacity: 1; animation: ${k} ${0.7 + sub * 0.12}s linear infinite; }
@keyframes ${k} { ${vertical ? 'from { top: 0; } to { top: 100%; }' : 'from { left: 0; } to { left: 100%; }'} }`,
      };
    }
    case 4: { // Split Color Gradient Wipe Text (4 directions)
      const degs = ['90deg', '-90deg', '180deg', '45deg', '135deg'][sub];
      const startPos = sub === 1 ? '-100% 0' : sub === 2 ? '0 100%' : '100% 0';
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 12px 16px; font: 900 ${18 + sub}px/1 sans-serif;
  background: linear-gradient(${degs}, ${accent} 50%, #111012 50%);
  background-size: 200% 200%; background-position: ${startPos};
  -webkit-background-clip: text; background-clip: text; color: transparent;
  cursor: pointer; transition: background-position .36s cubic-bezier(.16,1,.3,1), transform .25s ease;
}
.${cls}:hover { background-position: 0 0; transform: scale(1.05); }`,
      };
    }
    case 5: { // Staggered Multi-Bar Equalizer (distinct bar counts & heights)
      const barCount = 4 + (sub % 3);
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: {
          tag: 'div',
          className: c,
          children: Array.from({ length: barCount }, () => ({ tag: 'i' as const })),
        },
        css: (cls) => `.${cls} { display: inline-flex; align-items: ${sub % 2 === 0 ? 'flex-end' : 'center'}; gap: 5px; height: 42px; padding: 6px 14px; border: 1.5px solid #111012; border-radius: ${radius}; cursor: pointer; }
.${cls} i { width: ${5 + (sub % 3)}px; height: 10px; background: #111012; border-radius: ${sub >= 2 ? '999px' : '0'}; transition: height .28s cubic-bezier(.16,1,.3,1), background .2s ease; }
.${cls} i:nth-child(2){transition-delay:40ms} .${cls} i:nth-child(3){transition-delay:80ms} .${cls} i:nth-child(4){transition-delay:120ms} .${cls} i:nth-child(5){transition-delay:160ms} .${cls} i:nth-child(6){transition-delay:200ms}
.${cls}:hover i { background: ${accent}; }
.${cls}:hover i:nth-child(1){height:${18 + sub * 2}px} .${cls}:hover i:nth-child(2){height:${30 - sub * 2}px} .${cls}:hover i:nth-child(3){height:26px} .${cls}:hover i:nth-child(4){height:${14 + sub * 3}px} .${cls}:hover i:nth-child(5){height:29px} .${cls}:hover i:nth-child(6){height:20px}`,
      };
    }
    case 6: { // Orbiting Perimeter Satellite Dot (normal vs reverse & rounded vs chamfered)
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, children: [{ tag: 'span', className: 'sat' }, { tag: 'span', text: label }] },
        css: (cls, k) => `.${cls} { position: relative; padding: 16px 26px; border: 1px ${sub % 2 === 0 ? 'dashed' : 'solid'} rgba(17,16,18,.35); border-radius: ${sub * 4}px; font: 700 12px/1 monospace; cursor: pointer; }
.${cls} .sat { position: absolute; top: -4px; left: -4px; width: ${7 + sub}px; height: ${7 + sub}px; border-radius: ${sub % 2 === 0 ? '50%' : '2px'}; background: ${accent}; box-shadow: 0 0 8px ${accent}; }
.${cls}:hover .sat { animation: ${k} ${0.9 + sub * 0.2}s linear infinite ${sub % 2 === 1 ? 'reverse' : 'normal'}; }
@keyframes ${k} { 0%{top:-4px;left:-4px} 25%{top:-4px;left:calc(100% - 4px)} 50%{top:calc(100% - 4px);left:calc(100% - 4px)} 75%{top:calc(100% - 4px);left:-4px} 100%{top:-4px;left:-4px} }`,
      };
    }
    case 7: { // Capsule Icon-to-Label Expand (varied icons & sizes)
      const icons = ['+', '>', '*', '#', '~'];
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, children: [{ tag: 'span', className: 'ic', text: icons[sub] }, { tag: 'span', className: 'tx', text: label }] },
        css: (cls) => `.${cls} {
  display: inline-flex; align-items: center; width: 42px; height: 42px; padding: 0 14px;
  border-radius: ${sub % 2 === 0 ? '999px' : '8px'}; background: #1B1C1F; color: #fff; overflow: hidden; white-space: nowrap;
  font: 700 11px/1 monospace; cursor: pointer; transition: width .32s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.${cls} .ic { font-size: 16px; color: ${accent}; margin-right: 12px; flex-shrink: 0; transition: transform .3s ease; }
.${cls} .tx { opacity: 0; transition: opacity .2s ease; }
.${cls}:hover { width: ${138 + sub * 6}px; background: ${accent}; }
.${cls}:hover .ic { color: #fff; transform: rotate(90deg); } .${cls}:hover .tx { opacity: 1; }`,
      };
    }
    case 8: { // Hinge Cover Door Reveal (4 pivot edges)
      const origins = ['left center', 'top center', 'right center', 'bottom center', 'left center'][sub];
      const rot = ['rotateY(-125deg)', 'rotateX(115deg)', 'rotateY(125deg)', 'rotateX(-115deg)', 'rotateY(-145deg)'][sub];
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, children: [{ tag: 'div', className: 'in', text: 'OPENED' }, { tag: 'div', className: 'cov', text: label }] },
        css: (cls) => `.${cls} { position: relative; width: 128px; height: 48px; perspective: 460px; cursor: pointer; }
.${cls} .in, .${cls} .cov { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 700 11px/1 monospace; border-radius: ${sub * 2}px; }
.${cls} .in { background: ${accent}; color: #fff; }
.${cls} .cov { background: #1B1C1F; color: #fff; transform-origin: ${origins}; transition: transform .38s cubic-bezier(.16,1,.3,1); }
.${cls}:hover .cov { transform: ${rot}; }`,
      };
    }
    default: { // Defrost Optical Focus Reveal
      return {
        title,
        category: 'hover',
        trigger: 'hover',
        node: { tag: 'div', className: c, text: label },
        css: (cls) => `.${cls} {
  padding: 16px 24px; background: #1B1C1F; color: #fff; border-radius: ${radius};
  font: 700 13px/1 monospace; letter-spacing: ${0.14 + sub * 0.03}em;
  filter: blur(${2 + sub * 0.5}px); opacity: .76; cursor: pointer;
  transition: filter .26s ease, opacity .26s ease, letter-spacing .26s ease, background .2s ease, transform .22s ease;
}
.${cls}:hover { filter: blur(0); opacity: 1; letter-spacing: .06em; background: ${accent}; transform: scale(${1 + sub * 0.02}); }`,
      };
    }
  }
}

/**
 * 25 Distinct Pro Active, Click, Toggle & Focus Controls (251 - 275)
 * Each item (251..275) combines distinct interactive mechanics AND sub-variant geometry/direction.
 */
function buildProActive(idx: number, title: string, label: string): RawAnimSpec {
  const c = `a${idx}`;
  const mech = (idx - 251) % 8;
  const sub = Math.floor((idx - 251) / 8); // 0..3
  const accent = ['#E0313F', '#2563EB', '#10B981', '#F59E0B', '#7C3AED'][idx % 5];

  if (mech === 0) {
    const rounded = sub % 2 === 0 ? '999px' : '6px';
    return {
      title,
      category: 'active',
      trigger: 'click toggle',
      node: {
        tag: 'label',
        className: c,
        children: [
          { tag: 'input', type: 'checkbox', defaultChecked: idx % 2 === 0 },
          { tag: 'span', className: 'tr', children: [{ tag: 'span', className: 'th' }] },
        ],
      },
      css: (cls) => `.${cls} { display: inline-flex; cursor: pointer; }
.${cls} input { position: absolute; opacity: 0; pointer-events: none; }
.${cls} .tr { width: ${62 + sub * 4}px; height: 32px; padding: 3px; background: #1B1C1F; border-radius: ${rounded}; transition: background .24s ease; }
.${cls} .th { display: block; width: 26px; height: 26px; background: #fff; border-radius: ${rounded}; transition: transform .24s cubic-bezier(.34,1.56,.64,1); }
.${cls} input:checked + .tr { background: ${accent}; }
.${cls} input:checked + .tr .th { transform: translateX(${30 + sub * 4}px) rotate(${sub * 90}deg); }
.${cls}:active .th { width: 32px; }`,
    };
  }
  if (mech === 1) {
    const opts = sub === 0 ? ['01', '02', '03'] : sub === 1 ? ['A', 'B', 'C'] : sub === 2 ? ['LO', 'MD', 'HI'] : ['S', 'M', 'L'];
    return {
      title,
      category: 'active',
      trigger: 'click select',
      node: {
        tag: 'div',
        className: c,
        children: [
          { tag: 'label', children: [{ tag: 'input', type: 'radio', name: `r${idx}`, defaultChecked: true }, { tag: 'span', text: opts[0] }] },
          { tag: 'label', children: [{ tag: 'input', type: 'radio', name: `r${idx}` }, { tag: 'span', text: opts[1] }] },
          { tag: 'label', children: [{ tag: 'input', type: 'radio', name: `r${idx}` }, { tag: 'span', text: opts[2] }] },
        ],
      },
      css: (cls) => `.${cls} { display: inline-flex; background: ${sub % 2 === 0 ? '#D8DCE0' : '#1B1C1F'}; color: ${sub % 2 === 0 ? '#111012' : '#fff'}; padding: 4px; border-radius: ${sub >= 2 ? '999px' : '8px'}; gap: 4px; }
.${cls} label { cursor: pointer; } .${cls} input { position: absolute; opacity: 0; pointer-events: none; }
.${cls} span { display: block; padding: 8px 13px; border-radius: ${sub >= 2 ? '999px' : '6px'}; font: 700 11px/1 monospace; transition: all .22s cubic-bezier(.16,1,.3,1); }
.${cls} input:checked + span { background: ${accent}; color: #fff; transform: scale(1.06); }`,
    };
  }
  if (mech === 2) {
    return {
      title,
      category: 'active',
      trigger: 'active (click)',
      node: { tag: 'button', className: c, text: label },
      css: (cls) => `.${cls} {
  padding: 12px 24px; background: #fff; color: #111012; border-radius: ${sub * 4}px;
  border: 2px solid #111012; border-bottom-width: ${6 + sub}px; font: 700 12px/1 monospace;
  cursor: pointer; transition: transform .08s ease, border-bottom-width .08s ease;
}
.${cls}:active { transform: translateY(${4 + sub}px); border-bottom-width: 2px; background: ${accent}; color: #fff; }`,
    };
  }
  if (mech === 3) {
    const origins = ['left', 'center', 'right', 'bottom'][sub];
    return {
      title,
      category: 'active',
      trigger: 'hold click',
      node: { tag: 'button', className: c, children: [{ tag: 'span', text: label }] },
      css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px; border-radius: ${sub * 4}px;
  background: #1B1C1F; color: #fff; border: 0; font: 700 12px/1 monospace; cursor: pointer;
}
.${cls}::before {
  content: ""; position: absolute; inset: 0; background: ${accent};
  transform: ${sub === 3 ? 'scaleY(0)' : 'scaleX(0)'}; transform-origin: ${origins}; transition: transform .9s linear;
}
.${cls} span { position: relative; z-index: 1; }
.${cls}:active::before { transform: scale(1); }`,
    };
  }
  if (mech === 4) {
    return {
      title,
      category: 'active',
      trigger: 'active (click)',
      node: { tag: 'button', className: c, text: label },
      css: (cls) => `.${cls} {
  position: relative; overflow: hidden; padding: 12px 24px; border-radius: ${sub === 2 ? '999px' : '4px'};
  background: #111012; color: #fff; border: 0; font: 700 12px/1 monospace; cursor: pointer;
}
.${cls}::after {
  content: ""; position: absolute; left: ${sub === 1 ? '18%' : sub === 2 ? '82%' : '50%'}; top: 50%; width: 20px; height: 20px;
  border-radius: 50%; background: ${accent}; transform: translate(-50%,-50%) scale(0);
  opacity: 1; transition: transform .42s ease, opacity .42s ease;
}
.${cls}:active::after { transform: translate(-50%,-50%) scale(12); opacity: 0; transition: 0s; }`,
    };
  }
  if (mech === 5) {
    return {
      title,
      category: 'active',
      trigger: 'click toggle',
      node: {
        tag: 'label',
        className: c,
        children: [
          { tag: 'input', type: 'checkbox', defaultChecked: true },
          { tag: 'span', className: 'bx' },
          { tag: 'span', text: label },
        ],
      },
      css: (cls) => `.${cls} { display: inline-flex; align-items: center; gap: 10px; font: 700 12px/1 monospace; cursor: pointer; }
.${cls} input { position: absolute; opacity: 0; pointer-events: none; }
.${cls} .bx { position: relative; width: 24px; height: 24px; border-radius: ${sub % 2 === 1 ? '50%' : '4px'}; border: 2px solid #111012; transition: all .2s ease; }
.${cls} .bx::after { content: ""; position: absolute; left: 7px; top: 2px; width: 6px; height: 12px; border: solid #fff; border-width: 0 2.5px 2.5px 0; transform: rotate(45deg) scale(0); transition: transform .22s cubic-bezier(.34,1.56,.64,1); }
.${cls} input:checked + .bx { background: ${accent}; border-color: ${accent}; }
.${cls} input:checked + .bx::after { transform: rotate(45deg) scale(1); }`,
    };
  }
  if (mech === 6) {
    const axis = sub % 2 === 0 ? 'translateX' : 'translateY';
    return {
      title,
      category: 'active',
      trigger: 'active (click)',
      node: { tag: 'button', className: c, text: label },
      css: (cls, k) => `.${cls} {
  padding: 12px 24px; background: #1B1C1F; color: #fff; border: 1.5px solid ${accent};
  border-radius: ${sub * 4}px; font: 700 12px/1 monospace; cursor: pointer;
}
.${cls}:active { background: ${accent}; animation: ${k} .22s linear infinite; }
@keyframes ${k} { 0%,100%{transform:${axis}(0)} 25%{transform:${axis}(-4px)} 75%{transform:${axis}(4px)} }`,
    };
  }
  return {
    title,
    category: 'active',
    trigger: 'active (click)',
    node: { tag: 'button', className: c, text: label },
    css: (cls) => `.${cls} {
  padding: 12px 26px; background: ${accent}; color: #fff; border: 0;
  border-radius: ${sub === 0 ? '999px' : '4px'}; font: 700 12px/1 monospace; cursor: pointer;
  transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease;
}
.${cls}:hover { transform: scale(1.06); }
.${cls}:active { transform: scale(.82) rotate(${sub % 2 === 0 ? '-4deg' : '4deg'}); box-shadow: 0 0 0 10px rgba(17,16,18,.2); }`,
  };
}

/**
 * 10 Distinct Custom SVG & Native Cursor Animations (276 - 285)
 */
const CUSTOM_CURSOR_SPECS: RawAnimSpec[] = [
  {
    title: 'SVG Target Crosshair',
    category: 'cursors',
    trigger: 'svg crosshair',
    darkStage: true,
    node: { tag: 'div', className: 'a276', text: 'TARGET AIM' },
    css: (c) => `.${c} {
  padding: 18px 24px; background: #141518; color: #fff; border: 1px solid rgba(255,255,255,.25);
  font: 700 11px/1 monospace; transition: border-color .2s ease, transform .2s ease;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Ccircle cx='13' cy='13' r='9' fill='none' stroke='%23E0313F' stroke-width='2'/%3E%3Cline x1='13' y1='1' x2='13' y2='25' stroke='%23fff' stroke-width='1.5'/%3E%3Cline x1='1' y1='13' x2='25' y2='13' stroke='%23fff' stroke-width='1.5'/%3E%3C/svg%3E") 13 13, crosshair;
}
.${c}:hover { border-color: #E0313F; transform: scale(1.04); }`,
  },
  {
    title: 'Neon Diamond Pointer',
    category: 'cursors',
    trigger: 'svg diamond',
    darkStage: true,
    node: { tag: 'div', className: 'a277', text: 'DIAMOND CURSOR' },
    css: (c) => `.${c} {
  padding: 18px 24px; background: #1B1C1F; color: #38BDF8; border: 1px solid #38BDF8;
  font: 700 11px/1 monospace; transition: box-shadow .2s ease;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpolygon points='12,2 22,12 12,22 2,12' fill='%2338BDF8' stroke='%23fff' stroke-width='1.5'/%3E%3C/svg%3E") 12 12, pointer;
}
.${c}:hover { box-shadow: 0 0 20px rgba(56,189,248,.45); }`,
  },
  {
    title: 'Grab & Lift Card',
    category: 'cursors',
    trigger: 'grab / grabbing',
    node: { tag: 'div', className: 'a278', text: 'GRAB TO LIFT' },
    css: (c) => `.${c} {
  padding: 16px 24px; background: #fff; border: 1.5px solid #111012;
  font: 700 11px/1 monospace; cursor: grab; transition: transform .2s ease, box-shadow .2s ease;
}
.${c}:hover { transform: translateY(-4px); box-shadow: 0 12px 20px rgba(0,0,0,.14); }
.${c}:active { cursor: grabbing; transform: scale(1.06) rotate(-2deg); background: #E0313F; color: #fff; }`,
  },
  {
    title: 'Loupe Zoom Specimen',
    category: 'cursors',
    trigger: 'zoom-in / zoom-out',
    node: { tag: 'div', className: 'a279', text: 'INSPECT 1.3x' },
    css: (c) => `.${c} {
  padding: 16px 24px; background: #1B1C1F; color: #fff;
  font: 700 11px/1 monospace; cursor: zoom-in; transition: transform .28s cubic-bezier(.16,1,.3,1);
}
.${c}:hover { transform: scale(1.24); background: #E0313F; }
.${c}:active { cursor: zoom-out; transform: scale(.94); }`,
  },
  {
    title: 'Cell Tile Matrix',
    category: 'cursors',
    trigger: 'cursor: cell',
    node: { tag: 'div', className: 'a280', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c) => `.${c} { display: inline-grid; grid-template-columns: repeat(4, 24px); gap: 5px; cursor: cell; }
.${c} span { height: 24px; background: #1B1C1F; transition: transform .15s ease, background .15s ease; }
.${c} span:hover { background: #E0313F; transform: scale(1.25) rotate(10deg); }`,
  },
  {
    title: 'Emerald Ring Cursor',
    category: 'cursors',
    trigger: 'svg emerald',
    node: { tag: 'div', className: 'a281', text: 'RING POINTER' },
    css: (c) => `.${c} {
  padding: 16px 22px; background: #fff; border: 1.5px solid #10B981; color: #111012;
  font: 700 11px/1 monospace; transition: background .2s ease, color .2s ease;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8' fill='none' stroke='%2310B981' stroke-width='2.5'/%3E%3Ccircle cx='12' cy='12' r='2' fill='%2310B981'/%3E%3C/svg%3E") 12 12, pointer;
}
.${c}:hover { background: #10B981; color: #fff; }`,
  },
  {
    title: 'Split EW Rail Cursor',
    category: 'cursors',
    trigger: 'ew-resize',
    node: { tag: 'div', className: 'a282', children: [{ tag: 'span' }, { tag: 'span' }] },
    css: (c) => `.${c} {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  width: 78px; height: 46px; background: #1B1C1F; cursor: ew-resize; transition: gap .22s ease;
}
.${c} span { width: 3px; height: 22px; background: #fff; transition: background .2s ease, height .2s ease; }
.${c}:hover { gap: 14px; } .${c}:hover span { background: #E0313F; height: 30px; }`,
  },
  {
    title: 'Copy Ghost Layers',
    category: 'cursors',
    trigger: 'cursor: copy',
    node: { tag: 'div', className: 'a283', text: 'CLONE NODE' },
    css: (c) => `.${c} {
  padding: 14px 22px; background: #fff; border: 1px solid #111012; font: 700 11px/1 monospace;
  cursor: copy; transition: transform .24s ease, box-shadow .24s ease;
}
.${c}:hover { transform: translate(-4px, -4px); box-shadow: 5px 5px 0 #CBD7D7, 10px 10px 0 #E0313F; }`,
  },
  {
    title: 'Compass Move Handle',
    category: 'cursors',
    trigger: 'cursor: move',
    node: { tag: 'div', className: 'a284', text: '+ MOVE TILE +' },
    css: (c) => `.${c} {
  padding: 14px 20px; background: #1B1C1F; color: #fff; border: 1.5px dashed rgba(255,255,255,.35);
  font: 700 11px/1 monospace; cursor: move; transition: border-color .2s ease, transform .2s ease;
}
.${c}:hover { border-style: solid; border-color: #F59E0B; transform: scale(1.06); }`,
  },
  {
    title: 'Precision Plus Pen',
    category: 'cursors',
    trigger: 'svg plus nib',
    node: { tag: 'div', className: 'a285', text: 'DRAW VECTOR' },
    css: (c) => `.${c} {
  padding: 16px 24px; background: #F4F5F7; border: 1px solid #111012; font: 700 11px/1 monospace;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cpath d='M11 2V20M2 11H20' stroke='%23E0313F' stroke-width='2.5'/%3E%3C/svg%3E") 11 11, crosshair;
  transition: background .2s ease, color .2s ease;
}
.${c}:hover { background: #111012; color: #E0313F; }`,
  },
];

/**
 * 15 Distinct Pro Motion, 3D & Loader Animations (286 - 300)
 */
const PRO_MOTION_SPECS: RawAnimSpec[] = [
  {
    title: 'Triple 3D Gyroscope',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a286', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `.${c} { position: relative; width: 52px; height: 52px; perspective: 400px; }
.${c} span { position: absolute; inset: 0; border-radius: 50%; border: 2.5px solid transparent; border-top-color: #E0313F; }
.${c} span:nth-child(1) { animation: ${k}a 1.2s linear infinite; }
.${c} span:nth-child(2) { border-top-color: #38BDF8; animation: ${k}b 1.5s linear infinite; }
.${c} span:nth-child(3) { border-top-color: #fff; animation: ${k}c 1.8s linear infinite; }
@keyframes ${k}a { from{transform:rotateX(35deg) rotateY(-45deg) rotateZ(0)} to{transform:rotateX(35deg) rotateY(-45deg) rotateZ(360deg)} }
@keyframes ${k}b { from{transform:rotateX(50deg) rotateY(10deg) rotateZ(0)} to{transform:rotateX(50deg) rotateY(10deg) rotateZ(360deg)} }
@keyframes ${k}c { from{transform:rotateX(35deg) rotateY(55deg) rotateZ(0)} to{transform:rotateX(35deg) rotateY(55deg) rotateZ(360deg)} }`,
  },
  {
    title: 'Newton Cradle Spheres',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a287', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; gap: 4px; padding-top: 18px; }
.${c} i { width: 12px; height: 12px; border-radius: 50%; background: #1B1C1F; transform-origin: 50% -18px; }
.${c} i:first-child { background: #E0313F; animation: ${k}l 1.1s ease-in-out infinite; }
.${c} i:last-child { background: #E0313F; animation: ${k}r 1.1s ease-in-out infinite; }
@keyframes ${k}l { 0%,50%,100%{transform:rotate(0)} 25%{transform:rotate(32deg)} }
@keyframes ${k}r { 0%,50%,100%{transform:rotate(0)} 75%{transform:rotate(-32deg)} }`,
  },
  {
    title: 'Liquid Wave Filling Orb',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a288', children: [{ tag: 'span' }] },
    css: (c, k) => `.${c} {
  position: relative; width: 54px; height: 54px; border-radius: 50%;
  border: 2px solid #111012; overflow: hidden; background: #fff;
}
.${c} span {
  position: absolute; left: -35%; top: 45%; width: 170%; height: 170%;
  background: #E0313F; border-radius: 38%; animation: ${k} 2.8s linear infinite;
}
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: '7-Bar Spectrum Wave',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a289', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; align-items: center; gap: 4px; height: 42px; }
.${c} i { width: 4px; height: 10px; border-radius: 2px; background: #E0313F; animation: ${k} 1s ease-in-out infinite; }
.${c} i:nth-child(2){animation-delay:.1s;background:#fff} .${c} i:nth-child(3){animation-delay:.2s}
.${c} i:nth-child(4){animation-delay:.3s;background:#fff} .${c} i:nth-child(5){animation-delay:.4s}
.${c} i:nth-child(6){animation-delay:.5s;background:#fff} .${c} i:nth-child(7){animation-delay:.6s}
@keyframes ${k} { 0%,100%{height:8px} 50%{height:38px} }`,
  },
  {
    title: 'Flipping 3D Cube Mesh',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a290', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-grid; grid-template-columns: repeat(2, 18px); gap: 4px; }
.${c} i { height: 18px; background: #1B1C1F; animation: ${k} 1.4s ease-in-out infinite; }
.${c} i:nth-child(2){animation-delay:.18s;background:#E0313F} .${c} i:nth-child(3){animation-delay:.36s;background:#E0313F} .${c} i:nth-child(4){animation-delay:.54s}
@keyframes ${k} { 0%,100%{transform:scale(1)} 50%{transform:scale(.35) rotate(90deg)} }`,
  },
  {
    title: 'Radar Sweep Scanner',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a291' },
    css: (c, k) => `.${c} {
  position: relative; width: 54px; height: 54px; border-radius: 50%;
  border: 2px solid rgba(224,49,63,.55);
  background: conic-gradient(from 0deg, transparent 72%, rgba(224,49,63,.85));
  animation: ${k} 1.4s linear infinite;
}
.${c}::after {
  content: ""; position: absolute; inset: 18px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,.35);
}
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Elastic Diamond Morph',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a292' },
    css: (c, k) => `.${c} {
  width: 40px; height: 40px; background: #E0313F; animation: ${k} 2.6s ease-in-out infinite;
}
@keyframes ${k} {
  0%,100% { transform: rotate(45deg) scale(1); border-radius: 0; }
  50% { transform: rotate(225deg) scale(.72); border-radius: 50%; background: #1B1C1F; }
}`,
  },
  {
    title: 'Indeterminate Cyber Bar',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a293', children: [{ tag: 'span' }] },
    css: (c, k) => `.${c} { width: 160px; height: 6px; background: #CBD7D7; overflow: hidden; }
.${c} span { display: block; width: 42%; height: 100%; background: #E0313F; animation: ${k} 1.2s cubic-bezier(.4,0,.2,1) infinite; }
@keyframes ${k} { 0%{transform:translateX(-110%)} 100%{transform:translateX(260%)} }`,
  },
  {
    title: 'Concentric Hexagon Pulse',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a294' },
    css: (c, k) => `.${c} {
  width: 48px; height: 48px; background: #1B1C1F;
  clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%);
  animation: ${k} 1.6s ease-in-out infinite;
}
@keyframes ${k} { 0%,100%{transform:scale(.85) rotate(0);background:#1B1C1F} 50%{transform:scale(1.15) rotate(60deg);background:#E0313F} }`,
  },
  {
    title: 'Stepped Cyber Glitch Banner',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a295', text: 'SYS_ACTIVE' },
    css: (c, k) => `.${c} {
  font: 900 18px/1 monospace; color: #fff; animation: ${k} 2s steps(2) infinite;
}
@keyframes ${k} {
  0%,78%,100% { text-shadow: none; transform: none; }
  82% { text-shadow: -4px 0 #E0313F, 4px 0 #38BDF8; transform: skewX(8deg); }
  90% { text-shadow: 4px 0 #E0313F, -4px 0 #FDE047; transform: translateX(-3px); }
}`,
  },
  {
    title: 'Dual Satellite Orbiters',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a296', children: [{ tag: 'span' }] },
    css: (c, k) => `.${c} { position: relative; width: 48px; height: 48px; border: 1px solid rgba(255,255,255,.2); border-radius: 50%; animation: ${k} 1.4s linear infinite; }
.${c}::before, .${c}::after { content: ""; position: absolute; width: 10px; height: 10px; border-radius: 50%; }
.${c}::before { top: -5px; left: 50%; transform: translateX(-50%); background: #E0313F; }
.${c}::after { bottom: -5px; left: 50%; transform: translateX(-50%); background: #38BDF8; }
@keyframes ${k} { to { transform: rotate(360deg); } }`,
  },
  {
    title: 'Bouncing Stair Bars',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a297', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} { display: inline-flex; align-items: flex-end; gap: 6px; height: 40px; }
.${c} i { width: 8px; height: 14px; background: #1B1C1F; animation: ${k} .9s ease-in-out infinite alternate; }
.${c} i:nth-child(2){animation-delay:.15s;background:#E0313F} .${c} i:nth-child(3){animation-delay:.3s} .${c} i:nth-child(4){animation-delay:.45s;background:#E0313F}
@keyframes ${k} { from { transform: translateY(0); } to { transform: translateY(-20px); } }`,
  },
  {
    title: 'Heartbeat EKG Spike',
    category: 'motion',
    trigger: 'loop',
    darkStage: true,
    node: { tag: 'div', className: 'a298', children: [{ tag: 'span', text: 'LIVE' }] },
    css: (c, k) => `.${c} {
  padding: 12px 24px; background: #141518; color: #E0313F; border: 1.5px solid #E0313F;
  font: 900 14px/1 monospace; animation: ${k} 1.3s ease-in-out infinite;
}
@keyframes ${k} { 0%,100%{transform:scale(1)} 14%{transform:scale(1.16)} 28%{transform:scale(1)} 42%{transform:scale(1.1)} }`,
  },
  {
    title: 'Orbiting Glass Cube',
    category: 'motion',
    trigger: 'loop',
    node: { tag: 'div', className: 'a299', children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }, { tag: 'span' }] },
    css: (c, k) => `.${c} { position: relative; width: 32px; height: 32px; transform-style: preserve-3d; animation: ${k} 3.4s linear infinite; }
.${c} span { position: absolute; inset: 0; border: 2px solid #E0313F; background: rgba(27,28,31,.25); }
.${c} span:nth-child(1){transform:translateZ(16px)} .${c} span:nth-child(2){transform:rotateY(90deg) translateZ(16px)}
.${c} span:nth-child(3){transform:rotateY(180deg) translateZ(16px)} .${c} span:nth-child(4){transform:rotateY(-90deg) translateZ(16px)}
@keyframes ${k} { from{transform:rotateX(-22deg) rotateY(0)} to{transform:rotateX(-22deg) rotateY(360deg)} }`,
  },
  {
    title: 'Pro Velocity Crest',
    category: 'motion',
    trigger: 'loop + hover',
    node: { tag: 'div', className: 'a300', children: [{ tag: 'i' }, { tag: 'i' }, { tag: 'i' }] },
    css: (c, k) => `.${c} {
  display: inline-flex; align-items: center; gap: 6px; padding: 12px 22px; background: #1B1C1F;
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
}
.${c} i { width: 7px; height: 18px; background: #E0313F; transform: skewX(-22deg); animation: ${k} 1s ease-in-out infinite; }
.${c} i:nth-child(2){animation-delay:.14s;background:#fff} .${c} i:nth-child(3){animation-delay:.28s}
@keyframes ${k} { 0%,100%{transform:skewX(-22deg) scaleY(.65)} 50%{transform:skewX(-22deg) scaleY(1.3)} }`,
  },
];

const BUTTON_TITLES_100: [string, string][] = [
  ['Hydraulic Rise', 'Hydraulic'],
  ['Twin Diagonal Slash', 'Slash'],
  ['Conic Laser Ring', 'Laser Ring'],
  ['3D Keycap Bevel', 'Keycap'],
  ['X-Axis 3D Flipper', 'Flip 3D'],
  ['Dual Curtain Swap', 'Curtain'],
  ['Isometric Stack', 'Stack 3D'],
  ['Frosted Prism Sweep', 'Prism'],
  ['Elastic Jelly Morph', 'Jelly'],
  ['4-Corner Sniper Lock', 'Sniper'],
  ['Chamfer Armor Cut', 'Armor'],
  ['Radial Blast Core', 'Blast'],
  ['Dual Sonar Echo', 'Sonar'],
  ['Barber Track Scroll', 'Stripes'],
  ['RGB Slice Glitch', 'Glitch'],
  ['Arrow Thrust Boost', 'Thrust'],
  ['Live Signal Beacon', 'Beacon'],
  ['Edge-to-Pill Morph', 'Morph'],
  ['Scanline Laser CTA', 'Scanline'],
  ['Dual Edge Tracer', 'Trace'],
  ['Kinetic Velocity Skew', 'Velocity'],
  ['Spectrum Flow Pill', 'Spectrum'],
  ['Dot Expansion Pill', 'Expand'],
  ['Origami Peel Corner', 'Peel'],
  ['Perspective Slate', 'Slate 3D'],
  ['Cobalt Shutter', 'Cobalt'],
  ['Emerald Diagonal', 'Emerald'],
  ['Amber Conic Orbit', 'Amber Orbit'],
  ['Cherry Arcade Step', 'Arcade'],
  ['Y-Axis 3D Cube', 'Cube Y'],
  ['Horizontal Swap CTA', 'Swap X'],
  ['Double Shadow Stamp', 'Stamp 2X'],
  ['Tinted Glass Gleam', 'Glass CTA'],
  ['Rubber Squish Pill', 'Squish'],
  ['Precision Aim Lock', 'Target'],
  ['Hex Notch Trigger', 'Notch'],
  ['Edge Ignite Sphere', 'Ignite'],
  ['Twin Radar Pulse', 'Radar'],
  ['Vertical Hazard Tape', 'Hazard'],
  ['Neon Cyber Flicker', 'Cyber'],
  ['Double Chevron Run', 'Chevron'],
  ['Telemetry Pulse CTA', 'Telemetry'],
  ['Tracking Stretch Pill', 'Stretch'],
  ['Thermal Sweep Bar', 'Thermal'],
  ['Center Border Race', 'Border Zip'],
  ['Forward Tilt Dash', 'Dash'],
  ['Liquid Mesh Gradient', 'Mesh'],
  ['Orbital Core Expand', 'Core Pill'],
  ['Folded Tab Lift', 'Fold Tab'],
  ['Deep Floating Slab', 'Float 3D'],
  ['Mint Rising Curtain', 'Mint Rise'],
  ['Crimson Slash Gate', 'Crimson'],
  ['Electric Border Loop', 'Electric'],
  ['Stepped Tactile Key', 'Step Key'],
  ['Flip-Down Gate CTA', 'Gate 3D'],
  ['Upward Text Slide', 'Slide Up'],
  ['Brutalist Offset', 'Offset'],
  ['Crystal Foil Sweep', 'Crystal'],
  ['Hyper Bounce Pill', 'Bounce'],
  ['Crosshair Corner Clamp', 'Clamp'],
  ['Cyber Armor Invert', 'Invert'],
  ['Right Blast Sphere', 'Right Pop'],
  ['Ripple Wave Ring', 'Wave'],
  ['Diagonal Caution Rail', 'Caution'],
  ['Glitch Matrix Trigger', 'Matrix'],
  ['Boost Rocket Link', 'Rocket'],
  ['Pulse Active Capsule', 'Active'],
  ['Contour Capsule Morph', 'Contour'],
  ['Beam Scan Trigger', 'Beam'],
  ['Top-Bottom Borders', 'Enclose'],
  ['Dynamic Skew Snap', 'Skew Snap'],
  ['Prism Gradient Run', 'Prism Run'],
  ['Capsule Fill Expand', 'Fill Pill'],
  ['Corner Fold Reveal', 'Corner'],
  ['Tilted Deck Slab', 'Deck 3D'],
  ['Amber Top Curtain', 'Top Wipe'],
  ['Slash Mirror Door', 'Mirror'],
  ['Rotating Halo Ring', 'Halo Flow'],
  ['Steel Bevel Key', 'Steel Key'],
  ['Vertical Axis Flip', 'Flip Y'],
  ['Left Curtain Swap', 'Swap L'],
  ['Tri-Layer Shadow', 'Tri-Shadow'],
  ['Specular Blur Plate', 'Specular'],
  ['Spring Snap Capsule', 'Spring'],
  ['Corner Bracket Sight', 'Sight'],
  ['Polygon Invert Cut', 'Polygon'],
  ['Center Core Flash', 'Core Flash'],
  ['Echo Ring Trigger', 'Echo'],
  ['Barber Rail Pro', 'Rail Pro'],
  ['Digital Noise Glitch', 'Noise'],
  ['Dual-Chevron Surge', 'Surge'],
  ['Status Signal Pill', 'Signal'],
  ['Pill Stretch Flare', 'Flare'],
  ['Scanning Beam Lock', 'Scan Lock'],
  ['Split Center Trace', 'Split Zip'],
  ['Angular Dash Thrust', 'Angular'],
  ['Crimson Mesh Flow', 'Crimson Flow'],
  ['Bubble Expansion CTA', 'Bubble'],
  ['Peel Corner Badge', 'Badge'],
  ['Apex Kinetic Slab', 'Apex 3D'],
];

const HOVER_TITLES_50: [string, string][] = [
  ['3D Corner Pitch', 'PITCH 3D'],
  ['Deck Card Fan', 'FAN DECK'],
  ['Chromatic Split', 'PRISM'],
  ['Vertical Laser Scan', 'LASER'],
  ['Headline Fill Sweep', 'FILL TEXT'],
  ['Equalizer Spring Bars', 'AUDIO'],
  ['Satellite Border Dot', 'ORBIT'],
  ['Capsule Unfold Bar', 'EXPAND'],
  ['Left Hinge Door', 'HINGE'],
  ['Optic Focus Clear', 'OPTIC'],
  ['Deep Yaw Perspective', 'YAW 3D'],
  ['Stacked Splay Deck', 'SPLAY'],
  ['RGB Aberration', 'CHROMA'],
  ['Scanner Sweep Pass', 'SCANNER'],
  ['Monochrome Wipe', 'MONO'],
  ['Spectrum Bar Wave', 'WAVE'],
  ['Perimeter Tracer Dot', 'TRACER'],
  ['Icon-to-Pill Expand', 'PILL BAR'],
  ['Top Shutter Hinge', 'SHUTTER'],
  ['Defrost Blur Plate', 'DEFROST'],
  ['Isometric Card Tilt', 'ISO TILT'],
  ['Triple Layer Fan', 'CARDS'],
  ['Neon Glitch Split', 'OFFSET'],
  ['Telemetry Laser Line', 'BEAM'],
  ['Gradient Ink Text', 'INK WIPE'],
  ['Dynamic Bar Meters', 'METERS'],
  ['Orbital Point Loop', 'POINT'],
  ['Slide Drawer Capsule', 'DRAWER'],
  ['3D Flip Cover', 'COVER'],
  ['Razor Focus Text', 'RAZOR'],
  ['Reverse Pitch Slab', 'SLAB 3D'],
  ['Splayed Triad Deck', 'TRIAD'],
  ['Duotone RGB Glow', 'DUOTONE'],
  ['Horizon Scan Frame', 'HORIZON'],
  ['Split Chroma Fill', 'CHROMA'],
  ['Kinetic Equalizer', 'EQUALIZER'],
  ['Orbit Edge Beacon', 'EDGE DOT'],
  ['Unfold Action Pill', 'ACTION'],
  ['3D Door Swivel', 'SWIVEL'],
  ['Crystal Clear Optics', 'CRYSTAL'],
  ['Hover Perspective Pro', 'PERSP 3D'],
  ['Hand Fan Cards', 'HAND FAN'],
  ['Dual Shadow RGB', 'SHADOW'],
  ['Vertical Beam Trace', 'TRACE'],
  ['Smooth Type Fill', 'TYPE FILL'],
  ['Harmonic Hover Bars', 'HARMONIC'],
  ['Roaming Border Node', 'ROAM'],
  ['Expanding Info Pill', 'INFO BAR'],
  ['Flip Flap Reveal', 'FLIP FLAP'],
  ['Crisp Focus Lens', 'LENS'],
];

const ACTIVE_TITLES_25: [string, string][] = [
  ['Detent Toggle Pill', 'TOGGLE'],
  ['Segmented Radio Bar', 'TABS'],
  ['Mechanical Plunge', 'PLUNGE'],
  ['Hold Charge Meter', 'HOLD FILL'],
  ['Radial Tap Burst', 'BURST'],
  ['Animated Tick Box', 'CHECKED'],
  ['Recoil Click Shake', 'SHAKE'],
  ['Elastic Rebound Pill', 'REBOUND'],
  ['Switch Capsule Pro', 'SWITCH'],
  ['3-Step Selector', 'SELECT'],
  ['Click Bevel Drop', 'DROP'],
  ['Hold-to-Arm Bar', 'ARMING'],
  ['Center Wave Click', 'RIPPLE'],
  ['Confirm Checkmark', 'CONFIRM'],
  ['Error Buzz Tap', 'BUZZ'],
  ['Rubber Impact Pill', 'IMPACT'],
  ['Neon Pill Toggle', 'NEON'],
  ['Mode Switcher', 'MODES'],
  ['Keycap Latch Tap', 'LATCH'],
  ['Charging Meter', 'CHARGE'],
  ['Ink Detonation', 'DETONATE'],
  ['Tick Badge Box', 'VERIFIED'],
  ['Vibration Alert', 'ALERT'],
  ['Spring Snap Click', 'SNAP'],
  ['Tactile Seal Click', 'SEAL'],
];

export const EXTRA_SPECS_200: RawAnimSpec[] = [
  ...BUTTON_TITLES_100.map(([title, label], i) => buildProButton(101 + i, title, label)),
  ...HOVER_TITLES_50.map(([title, label], i) => buildProHover(201 + i, title, label)),
  ...ACTIVE_TITLES_25.map(([title, label], i) => buildProActive(251 + i, title, label)),
  ...CUSTOM_CURSOR_SPECS,
  ...PRO_MOTION_SPECS,
];
