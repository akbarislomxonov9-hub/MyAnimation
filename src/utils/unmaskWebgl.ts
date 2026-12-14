import type { PreparedModelLayers } from './maskGenerator';

const TRAIL_W = 360;
const TRAIL_H = 239;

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
uniform sampler2D u_a;
uniform sampler2D u_b;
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
  vec4 texA = texture2D(u_a, v_uv);
  vec4 texB = texture2D(u_b, v_uv);
  float a = mix(texA.a, texB.a, 0.5);
  if (a <= 0.002) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float nz = vnoise(v_uv * vec2(14.0, 9.3) + u_t * vec2(0.35, -0.2)) * 0.55
           + vnoise(v_uv * vec2(34.0, 22.0) - u_t * 0.5) * 0.45;

  float rawTrail = texture2D(u_trail, v_uv).r;

  // Radial wipe field centered on face (0.540, 0.490) when u_reveal > 0
  float faceDist = length((v_uv - vec2(0.540, 0.490)) * vec2(1.0, 0.68));
  float wipeVal = clamp((u_reveal * 0.62 - faceDist) * 3.8 + 0.45, 0.0, 1.0);
  float combined = max(rawTrail, u_reveal > 0.001 ? wipeVal : 0.0);

  float tr = combined + (nz - 0.5) * 0.16;
  float m = smoothstep(0.40, 0.47, tr);
  vec3 rgb = mix(texA.rgb, texB.rgb, m);

  // Subtle ambient laser scan gleam across visor when masked
  float scanPhase = fract(u_t * 0.22);
  float scanBand = exp(-pow((v_uv.y - (0.33 + scanPhase * 0.20)) * 28.0, 2.0));
  float visorZone = smoothstep(0.33, 0.37, v_uv.y) * (1.0 - smoothstep(0.47, 0.51, v_uv.y))
                  * smoothstep(0.38, 0.42, v_uv.x) * (1.0 - smoothstep(0.67, 0.71, v_uv.x));
  rgb += vec3(0.878, 0.192, 0.247) * scanBand * visorZone * (1.0 - m) * 0.16;

  // Spatial edge detector on raw trail + wipe ring
  vec2 px = vec2(1.6 / 360.0, 1.6 / 239.0);
  float tx1 = texture2D(u_trail, v_uv + vec2(px.x, 0.0)).r;
  float tx0 = texture2D(u_trail, v_uv - vec2(px.x, 0.0)).r;
  float ty1 = texture2D(u_trail, v_uv + vec2(0.0, px.y)).r;
  float ty0 = texture2D(u_trail, v_uv - vec2(0.0, px.y)).r;
  float trailGrad = length(vec2(tx1 - tx0, ty1 - ty0));

  float wipeEdge = u_reveal > 0.001 && u_reveal < 0.999
    ? smoothstep(0.14, 0.0, abs(wipeVal - 0.44)) * 0.12
    : 0.0;

  float edge = smoothstep(0.012, 0.07, max(trailGrad, wipeEdge));
  float glow = edge * (1.0 - smoothstep(0.0, 0.2, abs(tr - 0.43)));
  float line = edge * smoothstep(0.405, 0.43, tr) * (1.0 - smoothstep(0.43, 0.455, tr));

  vec3 red = vec3(0.878, 0.192, 0.247);
  rgb = mix(rgb, red, glow * 0.78);
  rgb = mix(rgb, vec3(1.0, 0.86, 0.87), line * 0.9);
  rgb += red * glow * glow * 0.25;

  gl_FragColor = vec4(rgb * a, a);
}
`;

export interface UnmaskController {
  stampPointer: (frameX: number, frameY: number, isStart?: boolean) => void;
  resetTrailPointer: () => void;
  resizeBackingStore: (scaleS: number) => void;
  setFullReveal: (active: boolean) => void;
  playIntroSweep: () => void;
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

export function initUnmaskWebGL(
  canvas: HTMLCanvasElement,
  layers: PreparedModelLayers,
  initialScaleS: number
): UnmaskController | null {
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

  const texA = createTexture(gl, layers.layerA);
  const texB = createTexture(gl, layers.layerB);

  const trailCanvas = document.createElement('canvas');
  trailCanvas.width = TRAIL_W;
  trailCanvas.height = TRAIL_H;
  const tctx = trailCanvas.getContext('2d')!;
  tctx.fillStyle = '#000000';
  tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);

  const texTrail = createTexture(gl, trailCanvas);
  if (!texA || !texB || !texTrail) return null;

  const uA = gl.getUniformLocation(prog, 'u_a');
  const uB = gl.getUniformLocation(prog, 'u_b');
  const uTrail = gl.getUniformLocation(prog, 'u_trail');
  const uT = gl.getUniformLocation(prog, 'u_t');
  const uReveal = gl.getUniformLocation(prog, 'u_reveal');

  gl.uniform1i(uA, 0);
  gl.uniform1i(uB, 1);
  gl.uniform1i(uTrail, 2);

  let rafId = 0;
  let energy = 0;
  let lastTime = 0;
  let prevX: number | null = null;
  let prevY: number | null = null;
  let destroyed = false;

  let revealTarget = 0;
  let revealCurr = 0;
  let sweepRaf = 0;

  const renderFrame = (now: number) => {
    if (destroyed) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texA);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texB);
    gl.activeTexture(gl.TEXTURE2);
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
      const decayAlpha = 1 - Math.pow(0.05, dt / 850);
      tctx.globalCompositeOperation = 'source-over';
      tctx.fillStyle = `rgba(0, 0, 0, ${decayAlpha.toFixed(4)})`;
      tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);
      energy *= Math.pow(0.05, dt / 900);
    } else if (energy > 0) {
      energy = 0;
      tctx.globalCompositeOperation = 'source-over';
      tctx.fillStyle = '#000000';
      tctx.fillRect(0, 0, TRAIL_W, TRAIL_H);
    }

    const revealDiff = revealTarget - revealCurr;
    if (Math.abs(revealDiff) > 0.002) {
      revealCurr += revealDiff * (1 - Math.exp(-dt / 140));
    } else {
      revealCurr = revealTarget;
    }

    renderFrame(now);
    // Keep lightweight ambient visor scan animation alive smoothly
    rafId = requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (!rafId && !destroyed) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const drawBlob = (x: number, y: number, r: number) => {
    const grad = tctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.58)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    tctx.globalCompositeOperation = 'lighter';
    tctx.fillStyle = grad;
    tctx.beginPath();
    tctx.arc(x, y, r, 0, Math.PI * 2);
    tctx.fill();
  };

  const stampPointer = (frameX: number, frameY: number, isStart = false) => {
    const tx = (frameX / 1440) * TRAIL_W;
    const ty = ((frameY + 28) / 956) * TRAIL_H;

    if (tx < -40 || tx > TRAIL_W + 40 || ty < -40 || ty > TRAIL_H + 40) {
      prevX = null;
      prevY = null;
      return;
    }

    if (isStart || prevX === null || prevY === null) {
      drawBlob(tx, ty, 26);
      prevX = tx;
      prevY = ty;
    } else {
      const dx = tx - prevX;
      const dy = ty - prevY;
      const d = Math.hypot(dx, dy);

      if (d > 70) {
        drawBlob(tx, ty, 26);
      } else {
        const r = 26 + 11 * Math.min(1, d / 18);
        const step = Math.max(2, r * 0.25);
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
    ensureLoop();
  };

  const resetTrailPointer = () => {
    prevX = null;
    prevY = null;
  };

  const setFullReveal = (active: boolean) => {
    revealTarget = active ? 1 : 0;
    ensureLoop();
  };

  const playIntroSweep = () => {
    if (destroyed) return;
    const start = performance.now();
    const duration = 950;
    let first = true;

    const stepSweep = (now: number) => {
      if (destroyed) return;
      const p = Math.min(1, (now - start) / duration);
      // Smooth S-curve sweep across visor & mask (x: 600 -> 960, y: 330 -> 570)
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const fx = 620 + Math.sin(ease * Math.PI * 1.4) * 145 + ease * 130;
      const fy = 335 + ease * 215;
      stampPointer(fx, fy, first);
      first = false;

      if (p < 1) {
        sweepRaf = requestAnimationFrame(stepSweep);
      } else {
        resetTrailPointer();
      }
    };
    sweepRaf = requestAnimationFrame(stepSweep);
  };

  const resizeBackingStore = (scaleS: number) => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(360, Math.min(2048, Math.round(1440 * scaleS * dpr)));
    const h = Math.round(w * (956 / 1440));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      renderFrame(performance.now());
    }
  };

  resizeBackingStore(initialScaleS);
  ensureLoop();

  return {
    stampPointer,
    resetTrailPointer,
    resizeBackingStore,
    setFullReveal,
    playIntroSweep,
    destroy: () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (sweepRaf) cancelAnimationFrame(sweepRaf);
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteTexture(texTrail);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
