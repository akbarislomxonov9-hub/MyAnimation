import type { OfflineGameSpec } from './offlineGames100';

/**
 * Generates a complete, standalone, zero-dependency HTML5 + CSS + JS file
 * for the selected offline game so users can copy or download and run it anywhere.
 */
export function buildStandaloneGameHtml(game: OfflineGameSpec): string {
  const safeTitle = game.title.replace(/[<>&"]/g, '');
  const safeError = game.errorCode.replace(/[<>&"]/g, '');

  const commonHead = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${safeTitle} (${game.id}) — Offline Arcade</title>
  <style>
    :root {
      --bg: ${game.darkDefault ? '#14161D' : '#F7F7F7'};
      --ink: ${game.darkDefault ? '#EAECEF' : '#535353'};
      --card: ${game.darkDefault ? '#1B1E28' : '#FFFFFF'};
      --accent: ${game.accent};
      --muted: ${game.darkDefault ? '#8B93A7' : '#757575'};
    }
    * { box-sizing: border-box; user-select: none; -webkit-user-select: none; }
    body {
      margin: 0;
      min-height: 100dvh;
      display: grid;
      place-items: center;
      background: var(--bg);
      color: var(--ink);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      padding: 16px;
    }
    .arcade-shell {
      width: 100%;
      max-width: 820px;
      background: var(--card);
      border: 2px solid color-mix(in srgb, var(--ink) 18%, transparent);
      padding: 16px;
    }
    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .badge {
      background: var(--accent);
      color: #fff;
      padding: 3px 8px;
    }
    canvas {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 7;
      background: var(--bg);
      border: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
      touch-action: none;
    }
    .controls {
      margin-top: 12px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .hint { font-size: 11px; color: var(--muted); }
    .pad { display: flex; gap: 8px; flex-wrap: wrap; }
    button {
      font: inherit;
      font-size: 12px;
      font-weight: 700;
      min-height: 44px;
      padding: 8px 16px;
      border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
      background: transparent;
      color: var(--ink);
      cursor: pointer;
      touch-action: manipulation;
    }
    button.primary {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    button:active { transform: translateY(1px); }
  </style>
</head>`;

  if (game.engine === 'dino') {
    return `${commonHead}
<body>
  <main class="arcade-shell">
    <div class="topbar">
      <div><span class="badge">${game.id}</span> ${safeTitle} · ${safeError}</div>
      <div id="hud-score">HI 00000 &nbsp; 00000</div>
    </div>
    <canvas id="dino-canvas" width="760" height="300"></canvas>
    <div class="controls">
      <div class="hint">Keys: SPACE / ↑ Jump · ↓ Duck · Tap screen on mobile</div>
      <div class="pad">
        <button type="button" id="btn-duck">↓ DUCK</button>
        <button type="button" id="btn-jump" class="primary">↑ JUMP (SPACE)</button>
        <button type="button" id="btn-reset">RESTART</button>
      </div>
    </div>
  </main>

  <script>
    const canvas = document.getElementById('dino-canvas');
    const ctx = canvas.getContext('2d');
    const hudScore = document.getElementById('hud-score');
    const W = canvas.width, H = canvas.height, GROUND_Y = H - 46;

    // 2px pixel-art bitmaps matching classic Chrome T-Rex
    const SPRITES = {
      trexIdle: [
        '          ########  ',
        '         ########## ',
        '         ## ####### ',
        '         ########## ',
        '         ########## ',
        '         #####      ',
        '         ########   ',
        '#       ######      ',
        '#      ########     ',
        '##    ###########   ',
        '###  ########## #   ',
        '###############     ',
        '###############     ',
        ' #############      ',
        '  ###########       ',
        '   #########        ',
        '    ###  ###        ',
        '    ##    ##        ',
        '    ##    ##        ',
        '    ###   ###       '
      ],
      trexRun1: [
        '          ########  ',
        '         ########## ',
        '         ## ####### ',
        '         ########## ',
        '         ########## ',
        '         #####      ',
        '         ########   ',
        '#       ######      ',
        '#      ########     ',
        '##    ###########   ',
        '###  ########## #   ',
        '###############     ',
        '###############     ',
        ' #############      ',
        '  ###########       ',
        '   #########        ',
        '    ###  ###        ',
        '    ##    ###       ',
        '    ###             ',
        '                    '
      ],
      trexRun2: [
        '          ########  ',
        '         ########## ',
        '         ## ####### ',
        '         ########## ',
        '         ########## ',
        '         #####      ',
        '         ########   ',
        '#       ######      ',
        '#      ########     ',
        '##    ###########   ',
        '###  ########## #   ',
        '###############     ',
        '###############     ',
        ' #############      ',
        '  ###########       ',
        '   #########        ',
        '    ###  ###        ',
        '    ###   ##        ',
        '          ###       ',
        '                    '
      ],
      trexDuck1: [
        '               ########  ',
        '              ########## ',
        '              ## ####### ',
        '#   ########  ########## ',
        '## ########## ########## ',
        '######################## ',
        ' ####################### ',
        '  ##################     ',
        '    ############         ',
        '     ###   ###           ',
        '     ##     ###          ',
        '     ###                 '
      ],
      trexDuck2: [
        '               ########  ',
        '              ########## ',
        '              ## ####### ',
        '#   ########  ########## ',
        '## ########## ########## ',
        '######################## ',
        ' ####################### ',
        '  ##################     ',
        '    ############         ',
        '     ###   ###           ',
        '     ###    ##           ',
        '           ###           '
      ],
      trexCrash: [
        '          ########  ',
        '         ########## ',
        '         #  ####### ',
        '         #  ####### ',
        '         ########## ',
        '         #####      ',
        '         ########   ',
        '#       ######      ',
        '#      ########     ',
        '##    ###########   ',
        '###  ########## #   ',
        '###############     ',
        '###############     ',
        ' #############      ',
        '  ###########       ',
        '   #########        ',
        '    ###  ###        ',
        '    ##    ##        ',
        '    ##    ##        ',
        '    ###   ###       '
      ],
      pteroUp: [
        '     ###         ',
        '    ####         ',
        '   #####         ',
        '### #######      ',
        ' ############    ',
        '   ############  ',
        '      #######    '
      ],
      pteroDown: [
        '###              ',
        ' ###########     ',
        '   ############  ',
        '    #########    ',
        '    #####        ',
        '    ####         ',
        '     ##          '
      ]
    };

    function drawBitmap(grid, x, y, px, color) {
      ctx.fillStyle = color;
      for (let r = 0; r < grid.length; r++) {
        const row = grid[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c] === '#') ctx.fillRect(Math.round(x + c * px), Math.round(y + r * px), px, px);
        }
      }
    }

    function beep(freq, dur) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ac = beep.ac || (beep.ac = new AC());
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start();
        osc.stop(ac.currentTime + dur);
      } catch {}
    }

    let state = 'READY';
    let score = 0;
    let hiScore = Number(localStorage.getItem('${game.id}_hi') || 0);
    let speed = ${6.2 * game.speedScale};
    let dinoY = GROUND_Y - 40;
    let dinoVy = 0;
    let ducking = false;
    let tick = 0;
    let obstacles = [];
    let clouds = [{ x: 180, y: 65 }, { x: 420, y: 45 }, { x: 640, y: 82 }];
    let pebbles = Array.from({ length: 26 }, (_, i) => ({ x: i * 32, w: 3 + (i % 5) * 2, yOff: 6 + (i % 3) * 5 }));

    function resetGame(autoStart = true) {
      state = autoStart ? 'PLAYING' : 'READY';
      score = 0;
      speed = ${6.2 * game.speedScale};
      dinoY = GROUND_Y - 40;
      dinoVy = 0;
      obstacles = [];
      tick = 0;
    }

    function jump() {
      if (state === 'READY') {
        resetGame(true);
      } else if (state === 'GAME_OVER') {
        resetGame(true);
        return;
      }
      if (dinoY >= GROUND_Y - 40.5 && !ducking) {
        dinoVy = -11.8 * ${Math.sqrt(game.gravityScale).toFixed(2)};
        beep(540, 0.07);
      }
    }

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        jump();
      }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        ducking = true;
        if (dinoY < GROUND_Y - 40) dinoVy += 2.2;
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') ducking = false;
    });

    const btnJump = document.getElementById('btn-jump');
    const btnDuck = document.getElementById('btn-duck');
    const btnReset = document.getElementById('btn-reset');
    btnJump.addEventListener('pointerdown', (e) => { e.preventDefault(); jump(); });
    btnDuck.addEventListener('pointerdown', (e) => { e.preventDefault(); ducking = true; });
    btnDuck.addEventListener('pointerup', () => { ducking = false; });
    btnDuck.addEventListener('pointercancel', () => { ducking = false; });
    btnReset.addEventListener('click', () => resetGame(true));
    canvas.addEventListener('pointerdown', () => jump());

    function drawCactus(x, h, count, color) {
      ctx.fillStyle = color;
      for (let i = 0; i < count; i++) {
        const cx = Math.round(x + i * 16);
        const ch = h - (i % 2) * 8;
        ctx.fillRect(cx + 4, GROUND_Y - ch, 6, ch);
        ctx.fillRect(cx, GROUND_Y - ch + 8, 4, 10);
        ctx.fillRect(cx, GROUND_Y - ch + 14, 14, 4);
        ctx.fillRect(cx + 10, GROUND_Y - ch + 4, 4, 12);
      }
    }

    function frame() {
      requestAnimationFrame(frame);
      tick++;
      const night = ${game.darkDefault} || (Math.floor(score / 700) % 2 === 1);
      const bg = night ? '#14161D' : '#F7F7F7';
      const ink = night ? '#EAECEF' : '#535353';
      const accent = '${game.accent}';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Clouds
      ctx.fillStyle = night ? 'rgba(255,255,255,0.14)' : 'rgba(83,83,83,0.18)';
      for (const c of clouds) {
        if (state === 'PLAYING') c.x -= speed * 0.16;
        if (c.x < -60) c.x = W + 40;
        ctx.fillRect(c.x, c.y, 44, 10);
        ctx.fillRect(c.x + 10, c.y - 7, 22, 8);
      }

      // Ground horizon + pebbles
      ctx.fillStyle = ink;
      ctx.fillRect(0, GROUND_Y, W, 2);
      for (const p of pebbles) {
        if (state === 'PLAYING') p.x -= speed;
        if (p.x < -12) p.x = W + Math.random() * 20;
        ctx.fillRect(Math.round(p.x), GROUND_Y + p.yOff, p.w, 2);
      }

      if (state === 'PLAYING') {
        score += 0.18 * (speed / 6.2);
        speed = Math.min(13.5, ${6.2 * game.speedScale} + score * 0.0022);
        if (Math.floor(score) > 0 && Math.floor(score) % 100 === 0 && tick % 6 === 0) beep(780, 0.09);

        dinoVy += (ducking && dinoY < GROUND_Y - 40 ? 1.15 : 0.62) * ${game.gravityScale};
        dinoY += dinoVy;
        if (dinoY > GROUND_Y - 40) { dinoY = GROUND_Y - 40; dinoVy = 0; }

        if (tick % Math.max(48, Math.round(92 - speed * 3.5)) === 0 && Math.random() < 0.8) {
          const isPtero = score > 180 && Math.random() < 0.28;
          if (isPtero) {
            const alt = [GROUND_Y - 26, GROUND_Y - 56, GROUND_Y - 84][Math.floor(Math.random() * 3)];
            obstacles.push({ kind: 'ptero', x: W + 30, y: alt, w: 34, h: 16 });
          } else {
            const count = 1 + Math.floor(Math.random() * 3);
            const h = 28 + Math.floor(Math.random() * 18);
            obstacles.push({ kind: 'cactus', x: W + 30, y: GROUND_Y - h, w: count * 15, h, count });
          }
        }
      }

      // Obstacles + forgiving AABB collision
      const isDuck = ducking && dinoY >= GROUND_Y - 41;
      const dinoBox = isDuck
        ? { x: 56, y: GROUND_Y - 22, w: 46, h: 20 }
        : { x: 56, y: dinoY + 4, w: 30, h: 34 };

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        if (state === 'PLAYING') ob.x -= speed;
        if (ob.kind === 'ptero') {
          const flap = Math.floor(tick / 10) % 2 === 0 ? SPRITES.pteroUp : SPRITES.pteroDown;
          drawBitmap(flap, ob.x, ob.y, 2, accent);
        } else {
          drawCactus(ob.x, ob.h, ob.count, ink);
        }
        if (
          dinoBox.x < ob.x + ob.w - 4 &&
          dinoBox.x + dinoBox.w > ob.x + 4 &&
          dinoBox.y < ob.y + ob.h - 3 &&
          dinoBox.y + dinoBox.h > ob.y + 3
        ) {
          if (state === 'PLAYING') {
            state = 'GAME_OVER';
            beep(180, 0.16);
            if (Math.floor(score) > hiScore) {
              hiScore = Math.floor(score);
              localStorage.setItem('${game.id}_hi', String(hiScore));
            }
          }
        }
        if (ob.x < -70) obstacles.splice(i, 1);
      }

      // Draw T-Rex
      if (state === 'GAME_OVER') {
        drawBitmap(SPRITES.trexCrash, 52, dinoY, 2, accent);
      } else if (state === 'READY') {
        drawBitmap(SPRITES.trexIdle, 52, dinoY, 2, ink);
      } else if (isDuck) {
        const df = Math.floor(tick / 6) % 2 === 0 ? SPRITES.trexDuck1 : SPRITES.trexDuck2;
        drawBitmap(df, 52, GROUND_Y - 24, 2, ink);
      } else {
        const rf = dinoY < GROUND_Y - 41 ? SPRITES.trexIdle : (Math.floor(tick / 6) % 2 === 0 ? SPRITES.trexRun1 : SPRITES.trexRun2);
        drawBitmap(rf, 52, dinoY, 2, ink);
      }

      const hiStr = String(hiScore).padStart(5, '0');
      const scStr = String(Math.floor(score)).padStart(5, '0');
      hudScore.textContent = 'HI ' + hiStr + '   ' + scStr;

      if (state === 'READY') {
        ctx.fillStyle = ink;
        ctx.font = '700 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NO INTERNET · PRESS SPACE OR TAP JUMP TO RUN', W / 2, 118);
        ctx.textAlign = 'left';
      } else if (state === 'GAME_OVER') {
        ctx.fillStyle = accent;
        ctx.font = '700 16px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('G A M E   O V E R  —  PRESS SPACE OR TAP TO RETRY', W / 2, 118);
        ctx.textAlign = 'left';
      }
    }
    frame();
  </script>
</body>
</html>`;
  }

  // Complete playable HTML5 Canvas code tailored for the active non-dino offline engine
  return `${commonHead}
<body>
  <main class="arcade-shell">
    <div class="topbar">
      <div><span class="badge">${game.id}</span> ${safeTitle} · ${safeError}</div>
      <div id="hud">SCORE 00000</div>
    </div>
    <canvas id="game" width="760" height="320"></canvas>
    <div class="controls">
      <div class="hint">${game.controlsHint}</div>
      <div class="pad">
        <button type="button" id="left">← LEFT</button>
        <button type="button" id="act" class="primary">↑ ACTION</button>
        <button type="button" id="down">↓ DOWN</button>
        <button type="button" id="right">RIGHT →</button>
        <button type="button" id="rst">RESTART</button>
      </div>
    </div>
  </main>

  <script>
    const canvas = document.getElementById('game');
    const ctx = canvas.getContext('2d');
    const hud = document.getElementById('hud');
    const W = canvas.width, H = canvas.height;
    const ENGINE = '${game.engine}';
    const SPD = ${game.speedScale};
    const GRAV = ${game.gravityScale};
    const DENS = ${game.density};
    const ACCENT = '${game.accent}';
    const SEC = '${game.secondary}';
    const keys = { left: false, right: false, up: false, down: false, tap: false };

    let score = 0, over = false, tick = 0;
    let px = W / 2, py = H / 2, vy = 0, vx = 3.8 * SPD;
    let obs = [], bullets = [], bricks = [];

    function init() {
      score = 0; over = false; tick = 0;
      px = W / 2; py = ENGINE === 'jumper' ? H - 60 : H / 2;
      vy = ENGINE === 'jumper' ? -9 : -3.8 * SPD; vx = 3.8 * SPD;
      obs = []; bullets = [];
      bricks = Array.from({ length: 32 }, (_, i) => ({ x: 48 + (i % 8) * 84, y: 32 + Math.floor(i / 8) * 24, alive: true }));
      if (ENGINE === 'flappy') obs = [{ x: W + 80, gap: 150 }, { x: W + 340, gap: 190 }];
      if (ENGINE === 'snake') { obs = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]; vx = 1; vy = 0; bullets = [{ x: 20, y: 10 }]; }
      if (ENGINE === 'aim') obs = [{ x: W * 0.35, y: H * 0.5, r: 24, life: 130 }, { x: W * 0.65, y: H * 0.45, r: 22, life: 140 }];
      if (ENGINE === 'jumper') obs = Array.from({ length: 8 }, (_, i) => ({ x: i === 0 ? W / 2 - 42 : 60 + ((i * 173) % (W - 200)), y: H - 28 - i * 42, w: 84 }));
    }

    const bindHold = (id, key) => {
      const el = document.getElementById(id);
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[key] = true; if (key === 'up') keys.tap = true; if (over) init(); });
      el.addEventListener('pointerup', () => { keys[key] = false; });
      el.addEventListener('pointercancel', () => { keys[key] = false; });
    };
    bindHold('left', 'left'); bindHold('right', 'right'); bindHold('act', 'up'); bindHold('down', 'down');
    document.getElementById('rst').addEventListener('click', init);

    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
      if (k === 'arrowleft' || k === 'a') keys.left = true;
      if (k === 'arrowright' || k === 'd') keys.right = true;
      if (k === 'arrowup' || k === 'w' || k === ' ') { keys.up = true; keys.tap = true; if (over) init(); }
      if (k === 'arrowdown' || k === 's') keys.down = true;
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') keys.left = false;
      if (k === 'arrowright' || k === 'd') keys.right = false;
      if (k === 'arrowup' || k === 'w' || k === ' ') keys.up = false;
      if (k === 'arrowdown' || k === 's') keys.down = false;
    });

    canvas.addEventListener('pointerdown', (e) => {
      keys.tap = true;
      if (over) { init(); return; }
      if (ENGINE === 'aim') {
        const r = canvas.getBoundingClientRect();
        const cx = ((e.clientX - r.left) / r.width) * W;
        const cy = ((e.clientY - r.top) / r.height) * H;
        for (let i = obs.length - 1; i >= 0; i--) {
          if (Math.hypot(cx - obs[i].x, cy - obs[i].y) <= obs[i].r + 12) { obs.splice(i, 1); score += 25; }
        }
      }
    });

    init();
    function loop() {
      requestAnimationFrame(loop);
      tick++;
      const dark = ${game.darkDefault};
      ctx.fillStyle = dark ? '#14161D' : '#F2F4F7';
      ctx.fillRect(0, 0, W, H);
      const ink = dark ? '#EAECEF' : '#111012';

      if (!over) {
        if (ENGINE === 'surf' || ENGINE === 'dodge' || ENGINE === 'shooter') {
          if (keys.left) px -= 5.6 * SPD;
          if (keys.right) px += 5.6 * SPD;
          px = Math.max(24, Math.min(W - 24, px));
          if (ENGINE === 'shooter' && (keys.up || tick % 14 === 0)) bullets.push({ x: px, y: H - 44 });
          if (tick % Math.max(16, Math.round(32 / DENS)) === 0) obs.push({ x: 24 + Math.random() * (W - 48), y: ENGINE === 'surf' ? H + 16 : -16, r: 12 });
          ctx.fillStyle = ACCENT;
          ctx.fillRect(px - 14, ENGINE === 'surf' ? 50 : H - 34, 28, 18);
          ctx.fillStyle = SEC;
          for (let i = bullets.length - 1; i >= 0; i--) {
            bullets[i].y -= 8; ctx.fillRect(bullets[i].x - 2, bullets[i].y, 4, 12);
            if (bullets[i].y < -12) bullets.splice(i, 1);
          }
          for (let i = obs.length - 1; i >= 0; i--) {
            const o = obs[i];
            o.y += ENGINE === 'surf' ? -4.2 * SPD : 2.8 * SPD;
            ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
            const targetY = ENGINE === 'surf' ? 58 : H - 26;
            if (Math.hypot(o.x - px, o.y - targetY) < o.r + 12) over = true;
            for (let j = bullets.length - 1; j >= 0; j--) {
              if (Math.hypot(bullets[j].x - o.x, bullets[j].y - o.y) < o.r + 6) { bullets.splice(j, 1); obs.splice(i, 1); score += 15; break; }
            }
            if (o.y < -40 || o.y > H + 40) obs.splice(i, 1);
          }
          if (ENGINE !== 'shooter') score += 0.25 * SPD;
        } else if (ENGINE === 'flappy') {
          if (keys.tap) vy = -6.8 * Math.sqrt(GRAV);
          vy += 0.36 * GRAV; py += vy;
          if (py < 10 || py > H - 10) over = true;
          ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(140, py, 13, 0, Math.PI * 2); ctx.fill();
          for (const p of obs) {
            p.x -= 3.2 * SPD;
            ctx.fillStyle = ink;
            ctx.fillRect(p.x, 0, 44, p.gap - 54);
            ctx.fillRect(p.x, p.gap + 54, 44, H);
            if (152 > p.x && 128 < p.x + 44 && (py - 12 < p.gap - 54 || py + 12 > p.gap + 54)) over = true;
            if (p.x < -50) { p.x = W + 60; p.gap = 84 + Math.random() * (H - 168); score += 10; }
          }
        } else if (ENGINE === 'snake') {
          if (keys.left && vx === 0) { vx = -1; vy = 0; }
          if (keys.right && vx === 0) { vx = 1; vy = 0; }
          if (keys.up && vy === 0) { vx = 0; vy = -1; }
          if (keys.down && vy === 0) { vx = 0; vy = 1; }
          if (tick % Math.max(4, Math.round(9 / SPD)) === 0) {
            const cols = Math.floor(W / 16), rows = Math.floor(H / 16);
            const nh = { x: (obs[0].x + vx + cols) % cols, y: (obs[0].y + vy + rows) % rows };
            if (obs.some((s) => s.x === nh.x && s.y === nh.y)) over = true;
            else {
              obs.unshift(nh);
              if (nh.x === bullets[0].x && nh.y === bullets[0].y) { score += 15; bullets[0] = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) }; }
              else obs.pop();
            }
          }
          ctx.fillStyle = SEC; ctx.fillRect(bullets[0].x * 16 + 2, bullets[0].y * 16 + 2, 12, 12);
          obs.forEach((s, idx) => { ctx.fillStyle = idx === 0 ? ACCENT : ink; ctx.fillRect(s.x * 16 + 1, s.y * 16 + 1, 14, 14); });
        } else {
          if (keys.left) px -= 6 * SPD; if (keys.right) px += 6 * SPD;
          px = Math.max(40, Math.min(W - 40, px));
          if (ENGINE === 'brick') {
            py += vy; const bx = (loop.bx = (loop.bx ?? W / 2) + vx);
            if (bx < 8 || bx > W - 8) vx *= -1;
            if (py < 8) vy *= -1;
            if (py > H - 28 && bx > px - 48 && bx < px + 48) vy = -Math.abs(vy);
            if (py > H + 12) over = true;
            for (const b of bricks) {
              if (!b.alive) continue;
              ctx.fillStyle = ACCENT; ctx.fillRect(b.x, b.y, 70, 14);
              if (bx > b.x && bx < b.x + 70 && py > b.y && py < b.y + 14) { b.alive = false; vy *= -1; score += 10; }
            }
            ctx.fillStyle = ink; ctx.fillRect(px - 48, H - 22, 96, 10);
            ctx.fillStyle = SEC; ctx.beginPath(); ctx.arc(bx, py, 7, 0, Math.PI * 2); ctx.fill();
          } else if (ENGINE === 'pong') {
            if (keys.up) py -= 5.8 * SPD; if (keys.down) py += 5.8 * SPD;
            py = Math.max(8, Math.min(H - 76, py));
            const botY = (loop.botY = (loop.botY ?? H / 2 - 34) + (((loop.pby ?? H / 2) - 34 - (loop.botY ?? H / 2 - 34)) * 0.065 * SPD));
            let bx = (loop.pbx = (loop.pbx ?? W / 2) + (loop.pbvx ?? -4.2 * SPD));
            let by = (loop.pby = (loop.pby ?? H / 2) + (loop.pbvy ?? 2.6 * SPD));
            if (by < 8 || by > H - 8) loop.pbvy = -(loop.pbvy ?? 2.6 * SPD);
            if (bx < 34 && by > py && by < py + 68) { loop.pbvx = Math.abs(loop.pbvx ?? -4.2 * SPD) * 1.03; score += 10; }
            if (bx > W - 34 && by > botY && by < botY + 68) { loop.pbvx = -Math.abs(loop.pbvx ?? 4.2 * SPD); }
            if (bx < 0) over = true;
            if (bx > W) { score += 40; loop.pbx = W / 2; loop.pby = H / 2; loop.pbvx = -4.2 * SPD; }
            ctx.fillStyle = ACCENT; ctx.fillRect(20, py, 10, 68);
            ctx.fillStyle = ink; ctx.fillRect(W - 30, botY, 10, 68);
            ctx.fillStyle = SEC; ctx.beginPath(); ctx.arc(loop.pbx, loop.pby, 7, 0, Math.PI * 2); ctx.fill();
          } else if (ENGINE === 'jumper') {
            if (keys.left) px -= 5.4 * SPD; if (keys.right) px += 5.4 * SPD;
            if (px < 0) px = W; if (px > W) px = 0;
            vy += 0.34 * GRAV; py += vy;
            if (vy > 0) {
              for (const pl of obs) {
                if (px > pl.x - 10 && px < pl.x + pl.w + 10 && py > pl.y - 10 && py < pl.y + 8) { vy = -9.6 * Math.sqrt(GRAV); score += 10; }
              }
            }
            if (py < H * 0.4) {
              const dy = H * 0.4 - py; py = H * 0.4;
              for (const pl of obs) { pl.y += dy; if (pl.y > H + 10) { pl.y = -10; pl.x = 40 + Math.random() * (W - 140); } }
            }
            if (py > H + 20) over = true;
            ctx.fillStyle = ink; for (const pl of obs) ctx.fillRect(pl.x, pl.y, pl.w, 8);
            ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(px, py - 8, 11, 0, Math.PI * 2); ctx.fill();
          } else {
            if (tick % Math.max(30, Math.round(62 / (SPD * DENS * 0.7))) === 0) obs.push({ x: 42 + Math.random() * (W - 84), y: 42 + Math.random() * (H - 84), r: 24, life: 140 });
            for (let i = obs.length - 1; i >= 0; i--) {
              const t = obs[i]; t.life -= SPD;
              if (t.life <= 0) { obs.splice(i, 1); if (obs.length === 0) over = true; continue; }
              ctx.strokeStyle = SEC; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(t.x, t.y, t.r * (t.life / 140) + 6, 0, Math.PI * 2); ctx.stroke();
              ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(t.x, t.y, t.r * 0.65, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
        keys.tap = false;
      } else {
        ctx.fillStyle = ACCENT; ctx.font = '700 18px monospace'; ctx.textAlign = 'center';
        ctx.fillText('GAME OVER — TAP OR PRESS SPACE TO RETRY', W / 2, H / 2);
        ctx.textAlign = 'left';
      }
      hud.textContent = 'SCORE ' + String(Math.floor(score)).padStart(5, '0');
    }
    loop();
  </script>
</body>
</html>`;
}
