const TRAIL_W = 360;
const TRAIL_H = 225;

const CODE_LINES = [
  'import { UnmaskKernel, ShaderPass } from "@mons/webgl";',
  'import { FieldSystem08, Vector2 } from "./runtime/core";',
  '',
  'export interface TrailUniforms {',
  '  readonly u_time: number;',
  '  readonly u_reveal: number;',
  '  readonly accentHex: 0xE0313F;',
  '}',
  '',
  'const FRAG_KERNEL = /* glsl */ `',
  '  float nz = vnoise(v_uv * vec2(14.0, 9.3) + u_t * vec2(0.35, -0.2));',
  '  float tr = texture2D(u_trail, v_uv).r + (nz - 0.5) * 0.18;',
  '  float mask = smoothstep(0.36, 0.45, tr);',
  '  vec3 rim = mix(vec3(0.878, 0.192, 0.247), vec3(1.0, 0.86, 0.87), edge);',
  '  gl_FragColor = vec4(mix(codeRgb, rim, glow) * alpha, alpha);',
  '`;',
  '',
  'export async function bootstrapFieldStage(canvas: HTMLCanvasElement) {',
  '  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });',
  '  if (!gl) throw new Error("WEBGL_UNAVAILABLE");',
  '  const buffer = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);',
  '  await loadPortraitCutout("/assets/portrait_exact.png");',
  '  return { status: "READY", fps: 60, accent: "#E0313F" };',
  '}',
  '',
  '// Magnetic repel parallax · exponential settle dt / 220ms',
  'function updateRepel(curr: Vector2, target: Vector2, dt: number) {',
  '  const k = 1 - Math.exp(-dt / 220);',
  '  curr.x += (target.x - curr.x) * k;',
  '  curr.y += (target.y - curr.y) * k;',
  '}',
  '',
  'const SYSTEM_TAGS = ["TRK_01/HOOD", "TRK_02/SHELL", "SYS_08/DEV"];',
  'while (energy > 0.004) renderFrame(performance.now());',
];

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D u_veil;
uniform sampler2D u_trail;
uniform float u_t;
uniform float u_reveal;
varying vec2 v_uv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 codeRgb = texture2D(u_veil, v_uv).rgb;

  float nz = vnoise(v_uv * vec2(16.0, 10.0) + u_t * vec2(0.32, -0.22)) * 0.55
           + vnoise(v_uv * vec2(36.0, 24.0) - u_t * 0.45) * 0.45;

  float rawTrail = texture2D(u_trail, v_uv).r;

  // Expanding radial wipe when full reveal is toggled
  float centerDist = length((v_uv - vec2(0.5, 0.48)) * vec2(1.25, 1.0));
  float wipeVal = u_reveal > 0.001
    ? clamp((u_reveal * 1.18 - centerDist) * 3.5 + 0.45, 0.0, 1.0)
    : 0.0;

  float combined = max(rawTrail, wipeVal);
  float tr = combined + (nz - 0.5) * 0.16;

  float revealMask = smoothstep(0.35, 0.44, tr);
  float veilAlpha = 1.0 - revealMask;

  // Spatial gradient for cherry-red + pink-white edge rim
  vec2 px = vec2(1.8 / 360.0, 1.8 / 225.0);
  float tx1 = texture2D(u_trail, v_uv + vec2(px.x, 0.0)).r;
  float tx0 = texture2D(u_trail, v_uv - vec2(px.x, 0.0)).r;
  float ty1 = texture2D(u_trail, v_uv + vec2(0.0, px.y)).r;
  float ty0 = texture2D(u_trail, v_uv - vec2(0.0, px.y)).r;
  float trailGrad = length(vec2(tx1 - tx0, ty1 - ty0));

  float wipeEdge = u_reveal > 0.001 && u_reveal < 0.999
    ? smoothstep(0.16, 0.0, abs(wipeVal - 0.40)) * 0.14
    : 0.0;

  float edge = smoothstep(0.010, 0.065, max(trailGrad, wipeEdge));
  float glow = edge * (1.0 - smoothstep(0.0, 0.22, abs(tr - 0.395)));
  float line = edge * smoothstep(0.365, 0.395, tr) * (1.0 - smoothstep(0.395, 0.425, tr));

  vec3 red = vec3(0.878, 0.192, 0.247);
  vec3 pink = vec3(1.0, 0.86, 0.87);

  vec3 outRgb = mix(codeRgb, red, glow * 0.92);
  outRgb = mix(outRgb, pink, line * 0.95);
  outRgb += red * glow * glow * 0.35;

  float outAlpha = clamp(max(veilAlpha, glow * 0.92), 0.0, 1.0);
  gl_FragColor = vec4(outRgb * outAlpha, outAlpha);
}
`;

export interface CodeVeilController {
  stampViewport: (normX: number, normY: number, isStart?: boolean) => void;
  resetTrailPointer: () => void;
  setFullReveal: (active: boolean) => void;
  resize: (vw: number, vh: number) => void;
  destroy: () => void;
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createTexture(gl: WebGLRenderingContext, source: HTMLCanvasElement): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  return tex;
}

export function initCodeVeilWebGL(
  canvas: HTMLCanvasElement,
  initialW: number,
  initialH: number
): CodeVeilController | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // Live animated code canvas (720p internal resolution for crisp monospace + fast GPU upload)
  const veilCanvas = document.createElement('canvas');
  veilCanvas.width = 1280;
  veilCanvas.height = 720;
  const vctx = veilCanvas.getContext('2d')!;

  const trailCanvas = document.createElement('canvas');
  trailCanvas.width = TRAIL_W;
  trailCanvas.height = TRAIL_H;
  const tctx = trailCanvas.getContext('2d')!;
  tctx.fillStyle = '#000000';
  tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);

  const texVeil = createTexture(gl, veilCanvas);
  const texTrail = createTexture(gl, trailCanvas);
  if (!texVeil || !texTrail) return null;

  const uVeil = gl.getUniformLocation(prog, 'u_veil');
  const uTrail = gl.getUniformLocation(prog, 'u_trail');
  const uT = gl.getUniformLocation(prog, 'u_t');
  const uReveal = gl.getUniformLocation(prog, 'u_reveal');

  gl.uniform1i(uVeil, 0);
  gl.uniform1i(uTrail, 1);

  let rafId = 0;
  let energy = 0;
  let lastTime = 0;
  let prevX: number | null = null;
  let prevY: number | null = null;
  let destroyed = false;
  let revealTarget = 0;
  let revealCurr = 0;
  let promptFade = 1;

  // Typing state for multiple active IDE panes
  const drawAnimatedCode = (nowSec: number) => {
    const W = veilCanvas.width;
    const H = veilCanvas.height;

    // Deep obsidian IDE surface
    vctx.fillStyle = '#0B0C0F';
    vctx.fillRect(0, 0, W, H);

    // Subtle animated 32px blueprint grid drifting gently
    const gridShiftY = (nowSec * 12) % 32;
    vctx.strokeStyle = 'rgba(203, 215, 215, 0.045)';
    vctx.lineWidth = 1;
    vctx.beginPath();
    for (let x = 0; x < W; x += 32) {
      vctx.moveTo(x, 0);
      vctx.lineTo(x, H);
    }
    for (let y = -32 + gridShiftY; y < H; y += 32) {
      vctx.moveTo(0, y);
      vctx.lineTo(W, y);
    }
    vctx.stroke();

    // Subtle scanning red telemetry bus line
    const scanY = ((nowSec * 90) % (H + 120)) - 60;
    const scanGrad = vctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    scanGrad.addColorStop(0, 'rgba(224, 49, 63, 0)');
    scanGrad.addColorStop(0.5, 'rgba(224, 49, 63, 0.08)');
    scanGrad.addColorStop(1, 'rgba(224, 49, 63, 0)');
    vctx.fillStyle = scanGrad;
    vctx.fillRect(0, scanY - 40, W, 80);

    // 2 scrolling & typing code columns
    const cols = [
      { x: 48, lineOffset: 0, speed: 1.8, scrollSpeed: 16 },
      { x: 668, lineOffset: 15, speed: 2.2, scrollSpeed: 21 },
    ];

    vctx.font = '500 13.5px "JB Mono", monospace';
    vctx.textBaseline = 'top';

    const lineH = 25;
    const totalLines = CODE_LINES.length;

    cols.forEach((col, colIdx) => {
      const scrollPx = (nowSec * col.scrollSpeed) % (totalLines * lineH);
      const typingRow = Math.floor(nowSec * 2.4 + colIdx * 7) % totalLines;
      const typingFrac = (nowSec * 2.4 + colIdx * 7) % 1;

      // Column vertical divider
      vctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      vctx.beginPath();
      vctx.moveTo(col.x - 16, 48);
      vctx.lineTo(col.x - 16, H - 48);
      vctx.stroke();

      for (let i = -2; i < 34; i++) {
        const rawIdx = ((i + col.lineOffset) % totalLines + totalLines) % totalLines;
        const y = i * lineH - scrollPx + (scrollPx > totalLines * lineH * 0.5 ? totalLines * lineH : 0);
        const wrappedY = ((y % (totalLines * lineH)) + totalLines * lineH) % (totalLines * lineH) - lineH;
        if (wrappedY < 30 || wrappedY > H - 30) continue;

        const lineNum = String(rawIdx + 1).padStart(3, '0');
        vctx.fillStyle = 'rgba(203, 215, 215, 0.24)';
        vctx.fillText(lineNum, col.x, wrappedY);

        const fullLine = CODE_LINES[rawIdx];
        const isTyping = rawIdx === typingRow;
        const visibleCount = isTyping
          ? Math.max(1, Math.floor(fullLine.length * Math.min(1, typingFrac * 1.25)))
          : fullLine.length;
        const text = fullLine.slice(0, visibleCount);

        // Syntax-tinted coloring
        if (text.trimStart().startsWith('//')) {
          vctx.fillStyle = 'rgba(203, 215, 215, 0.42)';
        } else if (
          text.includes('import') ||
          text.includes('export') ||
          text.includes('const') ||
          text.includes('function') ||
          text.includes('async')
        ) {
          vctx.fillStyle = '#E9EAEC';
        } else if (text.includes('0xE0313F') || text.includes('#E0313F') || text.includes('vec3')) {
          vctx.fillStyle = '#E0313F';
        } else {
          vctx.fillStyle = 'rgba(203, 215, 215, 0.84)';
        }

        const textX = col.x + 42;
        vctx.fillText(text, textX, wrappedY);

        // Blinking cherry-red block cursor on active typing line
        if (isTyping && Math.floor(nowSec * 3.5) % 2 === 0) {
          const tw = vctx.measureText(text).width;
          vctx.fillStyle = '#E0313F';
          vctx.fillRect(textX + tw + 3, wrappedY + 1, 8, 15);
        }
      }
    });

    // Center prompt pill indicator on the closed code veil (fades out once wiped)
    if (promptFade > 0.02) {
      const promptAlpha = (0.65 + 0.35 * Math.sin(nowSec * 2.6)) * promptFade;
      vctx.save();
      vctx.globalAlpha = promptFade;
      vctx.fillStyle = 'rgba(27, 28, 31, 0.92)';
      vctx.fillRect(W / 2 - 205, H / 2 - 22, 410, 44);
      vctx.strokeStyle = `rgba(224, 49, 63, ${promptAlpha.toFixed(2)})`;
      vctx.lineWidth = 1.5;
      vctx.strokeRect(W / 2 - 205, H / 2 - 22, 410, 44);

      vctx.font = '700 13px "JB Mono", monospace';
      vctx.fillStyle = '#FFFFFF';
      vctx.textAlign = 'center';
      vctx.textBaseline = 'middle';
      vctx.fillText('SWEEP CURSOR ACROSS CODE TO REVEAL', W / 2, H / 2);
      vctx.textAlign = 'left';
      vctx.restore();
    }
  };

  const renderFrame = (now: number) => {
    if (destroyed) return;
    drawAnimatedCode(now * 0.001);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texVeil);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, veilCanvas);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texTrail);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trailCanvas);

    gl.uniform1f(uT, now * 0.001);
    gl.uniform1f(uReveal, revealCurr);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  const tick = (now: number) => {
    if (destroyed) return;
    const dt = lastTime ? Math.min(64, now - lastTime) : 16.67;
    lastTime = now;

    if (energy > 0.004) {
      const decayAlpha = 1 - Math.pow(0.05, dt / 1500);
      tctx.globalCompositeOperation = 'source-over';
      tctx.fillStyle = `rgba(0, 0, 0, ${decayAlpha.toFixed(4)})`;
      tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);
      energy *= Math.pow(0.05, dt / 1600);
    } else if (energy > 0) {
      energy = 0;
      tctx.globalCompositeOperation = 'source-over';
      tctx.fillStyle = '#000000';
      tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);
    }

    const revealDiff = revealTarget - revealCurr;
    if (Math.abs(revealDiff) > 0.002) {
      revealCurr += revealDiff * (1 - Math.exp(-dt / 150));
    } else {
      revealCurr = revealTarget;
    }

    const targetPrompt = energy > 0.04 || revealCurr > 0.05 ? 0 : 1;
    promptFade += (targetPrompt - promptFade) * (1 - Math.exp(-dt / 220));

    renderFrame(now);
    rafId = requestAnimationFrame(tick);
  };

  const drawBlob = (x: number, y: number, r: number) => {
    const grad = tctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.65)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    tctx.globalCompositeOperation = 'lighter';
    tctx.fillStyle = grad;
    tctx.beginPath();
    tctx.arc(x, y, r, 0, Math.PI * 2);
    tctx.fill();
  };

  const stampViewport = (normX: number, normY: number, isStart = false) => {
    const tx = normX * TRAIL_W;
    const ty = normY * TRAIL_H;

    if (tx < -40 || tx > TRAIL_W + 40 || ty < -40 || ty > TRAIL_H + 40) {
      prevX = null;
      prevY = null;
      return;
    }

    if (isStart || prevX === null || prevY === null) {
      drawBlob(tx, ty, 38);
      prevX = tx;
      prevY = ty;
    } else {
      const dx = tx - prevX;
      const dy = ty - prevY;
      const d = Math.hypot(dx, dy);

      if (d > 85) {
        drawBlob(tx, ty, 38);
      } else {
        const r = 38 + 14 * Math.min(1, d / 18);
        const step = Math.max(2, r * 0.24);
        const count = Math.max(1, Math.ceil(d / step));
        for (let i = 1; i <= count; i++) {
          const t = i / count;
          drawBlob(prevX + dx * t, prevY + dy * t, r);
        }
      }
      prevX = tx;
      prevY = ty;
    }

    energy = 1;
  };

  const resetTrailPointer = () => {
    prevX = null;
    prevY = null;
  };

  const setFullReveal = (active: boolean) => {
    revealTarget = active ? 1 : 0;
  };

  const resize = (vw: number, vh: number) => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(320, Math.min(2048, Math.round(vw * dpr)));
    const h = Math.max(320, Math.min(1440, Math.round(vh * dpr)));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  resize(initialW, initialH);
  lastTime = performance.now();
  rafId = requestAnimationFrame(tick);

  return {
    stampViewport,
    resetTrailPointer,
    setFullReveal,
    resize,
    destroy: () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      gl.deleteTexture(texVeil);
      gl.deleteTexture(texTrail);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
