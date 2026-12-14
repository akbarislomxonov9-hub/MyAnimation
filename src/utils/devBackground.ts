export function buildDevBackgroundDataUrl(): string {
  const W = 1440;
  const H = 900;

  // Crisp architectural 48px grid
  const gridLines: string[] = [];
  for (let x = 48; x < W; x += 48) {
    gridLines.push(`M${x},0V${H}`);
  }
  for (let y = 48; y < H; y += 48) {
    gridLines.push(`M0,${y}H${W}`);
  }

  // Left-margin line numbers & code snippets
  const leftCode = [
    '001  import { UnmaskShader, Field08 } from "@mons/core";',
    '002  export interface FrameMatrix { s: number; fx: number; fy: number; }',
    '003  const CHERRY_ACCENT = 0xE0313F;',
    '004  fn smoothstep(edge0: f32, edge1: f32, x: f32) -> f32 {',
    '005    let t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);',
    '006    return t * t * (3.0 - 2.0 * t);',
    '007  }',
    '008  // WebGL fragment kernel · radial trail buffer 360x239',
    '009  const trail = texture2D(u_trail, v_uv).r + (nz - 0.5) * 0.16;',
    '010  let grad = length(vec2(tx1 - tx0, ty1 - ty0));',
    '011  const edge = smoothstep(0.012, 0.07, grad);',
    '012  gl_FragColor = vec4(rgb * alpha, alpha);',
  ];

  // Right-margin AST / runtime diagnostics code
  const rightCode = [
    '019  type PipelineNode<T> = { id: string; next?: PipelineNode<T> };',
    '020  async function mountFieldRuntime(canvas: HTMLCanvasElement) {',
    '021    const gl = canvas.getContext("webgl", { premultipliedAlpha: true });',
    '022    if (!gl) return fallbackLayerA();',
    '023    await loadTextures([LAYER_A, LAYER_B]);',
    '024    return compileProgram(VERT_SRC, FRAG_SRC);',
    '025  }',
    '026  const PARALLAX_DEPTHS = [24, 20, 18, 14, 9, 8, 7];',
    '027  // Repel vector: c += (target - c) * (1 - exp(-dt / 220))',
    '028  export const BUILD_HASH = "0x8F4A_SYS08";',
  ];

  const leftTextEls = leftCode
    .map((line, i) => {
      const y = 76 + i * 24;
      const esc = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<text x="28" y="${y}">${esc}</text>`;
    })
    .join('');

  const rightTextEls = rightCode
    .map((line, i) => {
      const y = 520 + i * 24;
      const esc = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<text x="1030" y="${y}">${esc}</text>`;
    })
    .join('');

  // Circuit / AST connector nodes along perimeter
  const nodes = `
    <g stroke="#4D4A4E" stroke-width="1" fill="none" stroke-opacity="0.28">
      <path d="M44,395 H176 L210,429 H310" />
      <path d="M1110,120 H1265 L1295,150 H1410" />
      <path d="M1070,790 H1240 L1275,755 H1400" />
      <circle cx="176" cy="395" r="3" fill="#E0313F" stroke="none" />
      <circle cx="1265" cy="120" r="3" fill="#E0313F" stroke="none" />
      <circle cx="1240" cy="790" r="3" fill="#4D4A4E" stroke="none" />
    </g>
  `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
    <g stroke="#8E949B" stroke-width="1" stroke-opacity="0.22" fill="none">
      <path d="${gridLines.join('')}" />
    </g>
    ${nodes}
    <g font-family="monospace" font-size="11.5" letter-spacing="0.4" fill="#4D4A4E" fill-opacity="0.52">
      ${leftTextEls}
      ${rightTextEls}
    </g>
    <g font-family="monospace" font-size="10" font-weight="700" letter-spacing="1.8" fill="#E0313F" fill-opacity="0.55">
      <text x="1140" y="96">&lt;RENDER_KERNEL /&gt; :: 60FPS</text>
      <text x="32" y="838">[AST_READY] 0xE0313F</text>
    </g>
  </svg>`;

  const encoded = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${encoded}`;
}
