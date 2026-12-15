const TRAIL_W = 360;
const TRAIL_H = 225;

const HACKER_LINES = [
  'root@akow-node:~# ./exploit --status=404 --bypass-veil',
  '[+] HTTP 404 INTERCEPTED -> REDIRECTING KERNEL STREAM...',
  'const PAYLOAD = { alias: "Akow", ig: "@1slomkhanow", biz: "@Akbarbek_busines", tg: "@Islomxonow" };',
  '0x7FFE8A04  4D 4F 4E 53  2F 2F 34 30  34 5F 42 59 50 41 53 53  |MONS//404_BYPASS|',
  'ssh -i ~/.ssh/akow_ed25519 root@10.0.8.404 -p 2222',
  'decrypt_stream(cipher_buf, 0xE0313F) => OK [12.4ms]',
  'export interface MatrixVeil { readonly entropy: number; hook: "HTML5+CSS3"; }',
  '01001011 01001001 01001110 01000101 01010100 01001001 01000011',
  'SCANNING PORT 443 :: @Akbarbek_busines :: IG_BUSINESS_VERIFIED',
  'INJECTING_FRAGMENT_SHADER(u_trail, u_time, vec3(0.13, 0.77, 0.37));',
  'while (cursor.active) { repelBackground(pointer.vx, pointer.vy); }',
  'MOUNTING MODULE: @Islomxonow -> TELEGRAM_RELAY [CONNECTED]',
  '0x0040F1B0  E9 88 12 FF  3A 4B 90 11  41 4B 4F 57 00 40 34 30  |....:K..AKOW.@40|',
  'chmod +x ./900_anims_100_games.sh && ./render --live-sandbox',
  '[WARN] ERR_404_OVERRIDE_ACTIVE :: TRACE ROUTE UNLOCKED BY CURSOR',
  'const hash = sha256("Akow::@1slomkhanow::@Akbarbek_busines::@Islomxonow").slice(0, 16);',
  'gl_FragColor = vec4(mix(matrixRgb, crimsonRim, edgeGlow), alpha);',
  '[OK] 900 ANIMATIONS + 100 OFFLINE GAMES LOADED IN MEMORY',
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

  float nz = vnoise(v_uv * vec2(18.0, 11.0) + u_t * vec2(0.42, -0.28)) * 0.55
           + vnoise(v_uv * vec2(40.0, 26.0) - u_t * 0.55) * 0.45;

  float rawTrail = texture2D(u_trail, v_uv).r;

  float centerDist = length((v_uv - vec2(0.5, 0.48)) * vec2(1.25, 1.0));
  float wipeVal = u_reveal > 0.001
    ? clamp((u_reveal * 1.18 - centerDist) * 3.5 + 0.45, 0.0, 1.0)
    : 0.0;

  float combined = max(rawTrail, wipeVal);
  float tr = combined + (nz - 0.5) * 0.16;

  float revealMask = smoothstep(0.34, 0.44, tr);
  float veilAlpha = 1.0 - revealMask;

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

  vec3 hackerGreen = vec3(0.133, 0.773, 0.369);
  vec3 crimson = vec3(0.878, 0.192, 0.247);
  vec3 spark = mix(crimson, hackerGreen, 0.45 + 0.55 * sin(u_t * 3.0 + v_uv.y * 12.0));

  vec3 outRgb = mix(codeRgb, spark, glow * 0.92);
  outRgb = mix(outRgb, vec3(0.92, 1.0, 0.94), line * 0.92);
  outRgb += spark * glow * glow * 0.36;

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

  // Deterministic falling matrix rain streams
  const matrixCols = 42;
  const drops = Array.from({ length: matrixCols }, (_, i) => ({
    offset: (i * 19.37) % 40,
    speed: 4 + (i % 5) * 1.8,
  }));

  const drawAnimatedCode = (nowSec: number) => {
    const W = veilCanvas.width;
    const H = veilCanvas.height;

    vctx.fillStyle = '#07090B';
    vctx.fillRect(0, 0, W, H);

    // Matrix falling hex / binary rain layer
    vctx.font = '600 11px "JB Mono", monospace';
    vctx.textBaseline = 'top';
    const colW = W / matrixCols;
    for (let c = 0; c < matrixCols; c++) {
      const d = drops[c];
      const headRow = Math.floor((nowSec * d.speed + d.offset) % 44);
      const x = c * colW + 6;
      for (let r = 0; r < 8; r++) {
        const row = headRow - r;
        if (row < 0 || row > 42) continue;
        const charIdx = (c * 7 + row * 13 + Math.floor(nowSec * 6)) % 16;
        const hexChar = charIdx.toString(16).toUpperCase();
        const alpha = (1 - r / 8) * 0.22;
        vctx.fillStyle =
          r === 0
            ? 'rgba(187, 247, 208, 0.38)'
            : `rgba(34, 197, 94, ${alpha.toFixed(3)})`;
        vctx.fillText(hexChar, x, row * 17);
      }
    }

    // Subtle animated 32px blueprint grid
    const gridShiftY = (nowSec * 14) % 32;
    vctx.strokeStyle = 'rgba(34, 197, 94, 0.055)';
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

    // Dual crimson / green security scanline
    const scanY = ((nowSec * 115) % (H + 120)) - 60;
    const scanGrad = vctx.createLinearGradient(0, scanY - 36, 0, scanY + 36);
    scanGrad.addColorStop(0, 'rgba(34, 197, 94, 0)');
    scanGrad.addColorStop(0.5, 'rgba(224, 49, 63, 0.12)');
    scanGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
    vctx.fillStyle = scanGrad;
    vctx.fillRect(0, scanY - 36, W, 72);

    // Dual scrolling & live-typing hacker terminal streams
    const cols = [
      { x: 42, lineOffset: 0, scrollSpeed: 19 },
      { x: 660, lineOffset: 9, scrollSpeed: 24 },
    ];

    vctx.font = '500 13px "JB Mono", monospace';
    vctx.textBaseline = 'top';

    const lineH = 26;
    const totalLines = HACKER_LINES.length;

    cols.forEach((col, colIdx) => {
      const scrollPx = (nowSec * col.scrollSpeed) % (totalLines * lineH);
      const typingRow = Math.floor(nowSec * 2.6 + colIdx * 5) % totalLines;
      const typingFrac = (nowSec * 2.6 + colIdx * 5) % 1;

      vctx.strokeStyle = 'rgba(34, 197, 94, 0.1)';
      vctx.beginPath();
      vctx.moveTo(col.x - 14, 44);
      vctx.lineTo(col.x - 14, H - 44);
      vctx.stroke();

      for (let i = -2; i < 32; i++) {
        const rawIdx = ((i + col.lineOffset) % totalLines + totalLines) % totalLines;
        const y = i * lineH - scrollPx + (scrollPx > totalLines * lineH * 0.5 ? totalLines * lineH : 0);
        const wrappedY = ((y % (totalLines * lineH)) + totalLines * lineH) % (totalLines * lineH) - lineH;
        if (wrappedY < 32 || wrappedY > H - 32) continue;

        const lineNum = String(rawIdx + 1).padStart(3, '0');
        vctx.fillStyle = 'rgba(34, 197, 94, 0.34)';
        vctx.fillText(lineNum, col.x, wrappedY);

        const fullLine = HACKER_LINES[rawIdx];
        const isTyping = rawIdx === typingRow;
        const visibleCount = isTyping
          ? Math.max(1, Math.floor(fullLine.length * Math.min(1, typingFrac * 1.25)))
          : fullLine.length;
        const text = fullLine.slice(0, visibleCount);

        if (text.includes('404') || text.includes('[WARN]') || text.includes('0xE0313F')) {
          vctx.fillStyle = '#E0313F';
        } else if (text.includes('Akow') || text.includes('@1slomkhanow') || text.includes('@Islomxonow')) {
          vctx.fillStyle = '#38BDF8';
        } else if (text.startsWith('[OK]') || text.startsWith('[+]') || text.startsWith('root@')) {
          vctx.fillStyle = '#4ADE80';
        } else {
          vctx.fillStyle = 'rgba(134, 239, 172, 0.86)';
        }

        const textX = col.x + 40;
        vctx.fillText(text, textX, wrappedY);

        if (isTyping && Math.floor(nowSec * 4) % 2 === 0) {
          const tw = vctx.measureText(text).width;
          vctx.fillStyle = '#4ADE80';
          vctx.fillRect(textX + tw + 3, wrappedY + 1, 8, 14);
        }
      }
    });

    // Center prompt on closed hacker veil
    if (promptFade > 0.02) {
      const promptAlpha = (0.65 + 0.35 * Math.sin(nowSec * 3.1)) * promptFade;
      vctx.save();
      vctx.globalAlpha = promptFade;
      vctx.fillStyle = 'rgba(11, 14, 16, 0.94)';
      vctx.fillRect(W / 2 - 220, H / 2 - 24, 440, 48);
      vctx.strokeStyle = `rgba(34, 197, 94, ${promptAlpha.toFixed(2)})`;
      vctx.lineWidth = 1.5;
      vctx.strokeRect(W / 2 - 220, H / 2 - 24, 440, 48);

      vctx.font = '700 12.5px "JB Mono", monospace';
      vctx.fillStyle = '#4ADE80';
      vctx.textAlign = 'center';
      vctx.textBaseline = 'middle';
      vctx.fillText('HTTP 404 BYPASS // SWEEP CURSOR TO REVEAL', W / 2, H / 2);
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
      const decayAlpha = 1 - Math.pow(0.05, dt / 1600);
      tctx.globalCompositeOperation = 'source-over';
      tctx.fillStyle = `rgba(0, 0, 0, ${decayAlpha.toFixed(4)})`;
      tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);
      energy *= Math.pow(0.05, dt / 1700);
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
      drawBlob(tx, ty, 40);
      prevX = tx;
      prevY = ty;
    } else {
      const dx = tx - prevX;
      const dy = ty - prevY;
      const d = Math.hypot(dx, dy);

      if (d > 85) {
        drawBlob(tx, ty, 40);
      } else {
        const r = 40 + 15 * Math.min(1, d / 18);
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
