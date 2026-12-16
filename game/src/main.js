// Twinlight Atelier — a spot-the-difference game of six twin paintings.
// Two near-identical pictures hang side by side; click every place where
// the right-hand twin quietly disagrees with the left.
import { LEVELS } from './scenes.js';
import { roundRect, text, glow, rng } from './paint.js';
import * as sfx from './audio.js';

const W = 1280, H = 720;
const PANELS = [
  { x: 36, y: 122, w: 588, h: 441 },
  { x: 656, y: 122, w: 588, h: 441 },
];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem('twinlight-' + key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('twinlight-' + key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

const game = {
  screen: 'title',
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  message: '',
  messageAt: 0,
  hint: null,
  wrongMarks: [],
  particles: [],
  shake: 0,
  magnifier: false,
  mouse: { x: -99, y: -99 },
  unlocked: store.get('unlocked', 1),
  stars: store.get('stars', {}),
  best: store.get('best', 0),
  lastTickSecond: -1,
  startedAt: 0,
};

const panelCache = new Map();
function panelImage(level, altered) {
  const key = level.id + (altered ? '-twin' : '-orig');
  if (!panelCache.has(key)) {
    const c = document.createElement('canvas');
    c.width = 800; c.height = 600;
    const g = c.getContext('2d');
    level.paint(g, altered ? new Set(level.diffs.map((d) => d.id)) : new Set());
    panelCache.set(key, c);
  }
  return panelCache.get(key);
}

function level() { return LEVELS[game.levelIndex]; }
function remaining() { return level().diffs.length - game.found.size; }

function announce(msg) { if (statusEl) statusEl.textContent = msg; }

function startLevel(index, keepScore = true) {
  game.levelIndex = index;
  game.found = new Set();
  game.streak = 0;
  game.bestStreak = 0;
  game.mistakes = 0;
  game.hintsLeft = level().hints;
  game.hintsUsed = 0;
  game.levelScore = 0;
  if (!keepScore) game.score = 0;
  game.timeLeft = level().time;
  game.hint = null;
  game.wrongMarks = [];
  game.particles = [];
  game.message = level().sub + ' — find ' + level().diffs.length + ' differences.';
  game.messageAt = performance.now();
  game.screen = 'play';
  game.startedAt = performance.now();
  panelImage(level(), false);
  panelImage(level(), true);
  sfx.pageTurn();
  announce(level().name + '. Find ' + level().diffs.length + ' differences.');
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function burst(sx, sy) {
  const r = rng(Math.floor(sx * 7 + sy));
  for (const panel of PANELS) {
    const cx = panel.x + (sx / 800) * panel.w;
    const cy = panel.y + (sy / 600) * panel.h;
    for (let i = 0; i < 16; i++) {
      const a = r() * Math.PI * 2, sp = 26 + r() * 90;
      game.particles.push({
        x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 34,
        born: performance.now(), life: 620 + r() * 420,
        size: 2 + r() * 3.4, color: ['#ffd98a', '#f28ab2', '#7fd0c9', '#fff3d6'][i % 4],
      });
    }
  }
}

function completeLevel() {
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.levelScore += timeBonus;
  game.score += timeBonus;
  const total = level().diffs.length;
  let stars = 1;
  if (game.mistakes <= 2 && game.hintsUsed === 0) stars = 3;
  else if (game.mistakes <= 5) stars = 2;
  const prev = game.stars[level().id] || 0;
  if (stars > prev) game.stars[level().id] = stars;
  game.unlocked = Math.max(game.unlocked, Math.min(LEVELS.length, game.levelIndex + 2));
  if (game.score > game.best) game.best = game.score;
  store.set('stars', game.stars);
  store.set('unlocked', game.unlocked);
  store.set('best', game.best);
  game.earnedStars = stars;
  game.timeBonus = timeBonus;
  game.screen = game.levelIndex === LEVELS.length - 1 ? 'finale' : 'complete';
  void total;
  sfx.fanfare();
  announce('Picture complete. ' + stars + ' stars.');
}

function clickScene(panelIndex, mx, my) {
  const panel = PANELS[panelIndex];
  const sx = ((mx - panel.x) / panel.w) * 800;
  const sy = ((my - panel.y) / panel.h) * 600;
  let bestDiff = null, bestDist = Infinity;
  for (const d of level().diffs) {
    // A difference may change several places (two birds, four shutters);
    // every changed place is a valid click target via d.spots.
    const targets = [[d.x, d.y], ...(d.spots || [])];
    for (const [tx, ty] of targets) {
      const dist = Math.hypot(sx - tx, sy - ty);
      if (dist <= d.r && dist < bestDist) { bestDiff = d; bestDist = dist; }
    }
  }
  if (bestDiff && game.found.has(bestDiff.id)) return; // already ringed: no penalty
  if (bestDiff) {
    game.found.add(bestDiff.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const gained = 100 + (game.streak - 1) * 25;
    game.score += gained;
    game.levelScore += gained;
    game.message = 'Found: ' + bestDiff.label + '  +' + gained;
    game.messageAt = performance.now();
    if (game.hint && game.hint.id === bestDiff.id) game.hint = null;
    burst(bestDiff.x, bestDiff.y);
    sfx.foundChime(game.streak - 1);
    announce('Found. ' + remaining() + ' differences left.');
    if (remaining() === 0) completeLevel();
  } else {
    game.mistakes += 1;
    game.streak = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.shake = performance.now();
    game.wrongMarks.push({ panel: panelIndex, x: mx, y: my, at: performance.now() });
    game.message = 'Not there — the twin agrees at that spot.  −5s';
    game.messageAt = performance.now();
    sfx.wrongThud();
    if (game.timeLeft <= 0) failLevel();
  }
}

function failLevel() {
  game.screen = 'failed';
  announce('Time up. ' + remaining() + ' differences remained.');
}

function useHint() {
  if (game.screen !== 'play' || game.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 40);
  game.levelScore = Math.max(0, game.levelScore - 40);
  game.hint = { id: pick.id, x: pick.x, y: pick.y, at: performance.now() };
  game.message = 'A hint glimmers on both pictures.  −40';
  game.messageAt = performance.now();
  sfx.hintBell();
}

/* ------------------------------ drawing ------------------------------ */

function backdrop() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241a3d');
  g.addColorStop(0.55, '#37254e');
  g.addColorStop(1, '#1d1533');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const r = rng(7);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = 'rgba(255,240,210,' + (0.05 + r() * 0.22) + ')';
    ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.8 + r() * 1.6, 0, Math.PI * 2); ctx.fill();
  }
  glow(ctx, 640, 96, 420, 'rgba(232,160,110,0.35)', 0.5);
}

function framePanel(panel, image, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#8a6238';
  roundRect(ctx, panel.x - 13, panel.y - 13, panel.w + 26, panel.h + 26, 10);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#c9a35c';
  roundRect(ctx, panel.x - 8, panel.y - 8, panel.w + 16, panel.h + 16, 7);
  ctx.fill();
  ctx.fillStyle = '#f6ead2';
  ctx.fillRect(panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6);
  ctx.drawImage(image, panel.x, panel.y, panel.w, panel.h);
  ctx.strokeStyle = 'rgba(43,32,48,0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(panel.x, panel.y, panel.w, panel.h);
  // gilt corner ornaments on the frame, like a gallery painting
  ctx.fillStyle = '#ffe9ad';
  for (const [cx, cy] of [[panel.x - 8, panel.y - 8], [panel.x + panel.w + 8, panel.y - 8],
                          [panel.x - 8, panel.y + panel.h + 8], [panel.x + panel.w + 8, panel.y + panel.h + 8]]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 9); ctx.lineTo(cx + 9, cy); ctx.lineTo(cx, cy + 9); ctx.lineTo(cx - 9, cy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a4a1c'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#b5542d';
    ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9ad';
  }
  // brass plaque
  const labelW = ctx.measureText(label).width;
  void labelW;
  ctx.fillStyle = '#6e4f28';
  roundRect(ctx, panel.x + panel.w / 2 - 74, panel.y + panel.h + 16, 148, 24, 6);
  ctx.fill();
  text(ctx, label, panel.x + panel.w / 2, panel.y + panel.h + 29, 14.5, '#f6ead2', 'center', 700, 'Verdana, sans-serif');
}

function drawMarkers(now) {
  for (const d of level().diffs) {
    if (!game.found.has(d.id)) continue;
    for (const panel of PANELS) {
      const cx = panel.x + (d.x / 800) * panel.w;
      const cy = panel.y + (d.y / 600) * panel.h;
      const rr = Math.max(20, d.r * (panel.w / 800) * 0.8);
      glow(ctx, cx, cy, rr * 1.7, 'rgba(255,217,138,0.7)', 0.5);
      ctx.strokeStyle = '#ffd98a';
      ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(122,74,28,0.9)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, rr + 3.4, 0, Math.PI * 2); ctx.stroke();
      // little star badge on the ring, dark-backed so it reads at a glance
      const sx = cx + rr * 0.72, sy = cy - rr * 0.72;
      ctx.fillStyle = '#33243e';
      ctx.beginPath(); ctx.arc(sx, sy, 11.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
        const rad = i % 2 === 0 ? 8 : 3.6;
        const px = sx + Math.cos(a) * rad, py = sy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    }
  }
  if (game.hint && now - game.hint.at < 2600) {
    const t = (now - game.hint.at) / 2600;
    for (const panel of PANELS) {
      const cx = panel.x + (game.hint.x / 800) * panel.w;
      const cy = panel.y + (game.hint.y / 600) * panel.h;
      for (let i = 0; i < 3; i++) {
        const rr = 14 + ((t * 3 + i / 3) % 1) * 46;
        ctx.strokeStyle = 'rgba(127,208,201,' + (0.85 - ((t * 3 + i / 3) % 1) * 0.7) + ')';
        ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  game.wrongMarks = game.wrongMarks.filter((m) => now - m.at < 750);
  for (const m of game.wrongMarks) {
    const a = 1 - (now - m.at) / 750;
    ctx.strokeStyle = 'rgba(240,96,96,' + a + ')';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
  }
}

function drawParticles(now) {
  game.particles = game.particles.filter((p) => now - p.born < p.life);
  for (const p of game.particles) {
    const t = (now - p.born) / 1000;
    const x = p.x + p.vx * t;
    const y = p.y + p.vy * t + 130 * t * t;
    ctx.globalAlpha = 1 - (now - p.born) / p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const buttons = [];
function button(id, x, y, w, h, label, opts = {}) {
  const hover = game.mouse.x >= x && game.mouse.x <= x + w && game.mouse.y >= y && game.mouse.y <= y + h;
  buttons.push({ id, x, y, w, h, disabled: !!opts.disabled });
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = hover && !opts.disabled ? 16 : 8;
  ctx.shadowOffsetY = 4;
  const g = ctx.createLinearGradient(x, y, x, y + h);
  if (opts.disabled) { g.addColorStop(0, '#5a5470'); g.addColorStop(1, '#443e5c'); }
  else if (opts.primary) { g.addColorStop(0, '#e8a35c'); g.addColorStop(1, '#c96a3d'); }
  else if (opts.active) { g.addColorStop(0, '#3f8a8a'); g.addColorStop(1, '#2e6a72'); }
  else { g.addColorStop(0, '#5d4a7d'); g.addColorStop(1, '#463663'); }
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, 11);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = hover && !opts.disabled ? '#ffd98a' : 'rgba(246,234,210,0.4)';
  ctx.lineWidth = hover && !opts.disabled ? 2.6 : 1.6;
  roundRect(ctx, x, y, w, h, 11);
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 17, opts.disabled ? '#a49cc0' : '#fff6e2', 'center', 700, 'Verdana, sans-serif');
}

function drawPlay(now) {
  backdrop();
  const shakeAge = now - game.shake;
  ctx.save();
  if (shakeAge < 320) ctx.translate(Math.sin(shakeAge * 0.09) * 5 * (1 - shakeAge / 320), 0);
  framePanel(PANELS[0], panelImage(level(), false), 'THE ORIGINAL');
  framePanel(PANELS[1], panelImage(level(), true), 'THE TWIN');
  drawMarkers(now);
  ctx.restore();
  drawParticles(now);
  drawMagnifier();

  // header
  text(ctx, 'TWINLIGHT ATELIER · PICTURE ' + (game.levelIndex + 1) + ' OF ' + LEVELS.length, 40, 32, 16.5, '#ffd98a', 'left', 700, 'Verdana, sans-serif');
  text(ctx, level().name, 40, 66, 27, '#fff6e2', 'left');
  text(ctx, level().sub, 41, 92, 15.5, '#c9bde0', 'left', 600, 'Georgia, serif');
  // remaining counter, centre stage
  const left = remaining();
  ctx.fillStyle = 'rgba(29,21,51,0.72)';
  roundRect(ctx, 500, 14, 280, 82, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,138,0.65)'; ctx.lineWidth = 2;
  roundRect(ctx, 500, 14, 280, 82, 14); ctx.stroke();
  text(ctx, left + (left === 1 ? ' difference left' : ' differences left'), 640, 42, 27, '#ffd98a');
  const total = level().diffs.length;
  for (let i = 0; i < total; i++) {
    const cx = 640 + (i - (total - 1) / 2) * 30;
    ctx.beginPath(); ctx.arc(cx, 74, 9, 0, Math.PI * 2);
    if (i < game.found.size) {
      ctx.fillStyle = '#ffd98a'; ctx.fill();
      ctx.strokeStyle = '#7a4a1c'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = '#5d3a14'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 4.4, 74); ctx.lineTo(cx - 1.2, 77.6); ctx.lineTo(cx + 4.8, 69.8); ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(246,234,210,0.75)'; ctx.lineWidth = 2.2; ctx.stroke();
    }
  }
  // score / streak / timer, right
  text(ctx, 'SCORE  ' + game.score, 1240, 32, 22, '#fff6e2', 'right', 700, 'Verdana, sans-serif');
  const streakLabel = game.streak >= 2 ? 'STREAK ×' + game.streak + '  (next +' + (100 + game.streak * 25) + ')' : 'Find two in a row to start a streak';
  text(ctx, streakLabel, 1240, 60, 15.5, game.streak >= 2 ? '#f2a65a' : '#c9bde0', 'right', 700, 'Verdana, sans-serif');
  const frac = Math.max(0, game.timeLeft / level().time);
  ctx.fillStyle = 'rgba(246,234,210,0.18)';
  roundRect(ctx, 980, 78, 260, 13, 6); ctx.fill();
  ctx.fillStyle = frac < 0.22 ? '#e85a5a' : frac < 0.45 ? '#f2a65a' : '#7fd0c9';
  if (frac > 0) { roundRect(ctx, 980, 78, Math.max(13, 260 * frac), 13, 6); ctx.fill(); }
  text(ctx, fmtTime(game.timeLeft), 962, 85, 19, frac < 0.22 ? '#ff9a9a' : '#fff6e2', 'right', 700, 'Verdana, sans-serif');

  // footer: message + controls
  const msgAge = now - game.messageAt;
  ctx.globalAlpha = msgAge > 5200 ? Math.max(0.35, 1 - (msgAge - 5200) / 2000) : 1;
  text(ctx, game.message, 40, 632, 18.5, '#e9dcff', 'left', 600, 'Georgia, serif');
  ctx.globalAlpha = 1;
  button('hint', 40, 654, 196, 46, 'Hint  (' + game.hintsLeft + ' left)', { disabled: game.hintsLeft <= 0 });
  button('lens', 250, 654, 196, 46, game.magnifier ? 'Lens: on' : 'Magnifying lens', { active: game.magnifier });
  button('restart', 460, 654, 170, 46, 'Restart picture');
  button('map', 644, 654, 170, 46, 'Gallery map');
  button('mute', 828, 654, 150, 46, sfx.isMuted() ? 'Sound: off' : 'Sound: on');
  text(ctx, 'Click either picture where they disagree · H hint · L lens · M mute', 1240, 632, 14.5, '#a99cc9', 'right', 600, 'Verdana, sans-serif');
}

function drawMagnifier() {
  if (!game.magnifier || game.screen !== 'play') return;
  const { x: mx, y: my } = game.mouse;
  const idx = PANELS.findIndex((p) => mx >= p.x && mx <= p.x + p.w && my >= p.y && my <= p.y + p.h);
  if (idx < 0) return;
  const panel = PANELS[idx];
  const img = panelImage(level(), idx === 1);
  const R = 96, zoom = 2.1;
  const sx = ((mx - panel.x) / panel.w) * 800;
  const sy = ((my - panel.y) / panel.h) * 600;
  const srcW = (R * 2 / zoom) * (800 / panel.w);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 22;
  ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2);
  ctx.fillStyle = '#1d1533'; ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2); ctx.clip();
  ctx.drawImage(img, sx - srcW / 2, sy - srcW / 2, srcW, srcW, mx - R, my - R, R * 2, R * 2);
  ctx.restore();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#6e4f28'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mx + R * 0.72, my + R * 0.72);
  ctx.lineTo(mx + R * 1.18, my + R * 1.18);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,217,138,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.stroke();
}

function starRow(cx, cy, earned, size = 21) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (size * 2.5);
    ctx.fillStyle = i < earned ? '#ffd98a' : 'rgba(246,234,210,0.22)';
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k / 10) * Math.PI * 2;
      const rad = k % 2 === 0 ? size : size * 0.45;
      const px = x + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    if (i < earned) { ctx.strokeStyle = '#7a4a1c'; ctx.lineWidth = 1.8; ctx.stroke(); }
  }
}

function drawTitle() {
  backdrop();
  const demo = LEVELS[0];
  const saved = game.levelIndex;
  game.levelIndex = 0;
  const p1 = { x: 92, y: 238, w: 512, h: 384 };
  const p2 = { x: 676, y: 238, w: 512, h: 384 };
  const keep = PANELS.slice();
  PANELS[0] = p1; PANELS[1] = p2;
  framePanel(p1, panelImage(demo, false), 'THE ORIGINAL');
  framePanel(p2, panelImage(demo, true), 'THE TWIN');
  const keepFound = game.found;
  game.found = new Set(demo.diffs.slice(0, 3).map((d) => d.id));
  drawMarkers(performance.now());
  game.found = keepFound;
  PANELS[0] = keep[0]; PANELS[1] = keep[1];
  game.levelIndex = saved;
  text(ctx, 'TWINLIGHT ATELIER', 640, 78, 58, '#ffd98a');
  text(ctx, 'Six twin paintings. Every twin is lying about a few small things.', 640, 128, 22, '#e9dcff', 'center', 600);
  text(ctx, 'Click each place where the pictures disagree — before the light runs out.', 640, 158, 19, '#c9bde0', 'center', 600);
  button('play', 490, 178, 300, 52, game.unlocked > 1 ? 'Continue the gallery' : 'Enter the gallery', { primary: true, size: 20 });
  if (game.best > 0) text(ctx, 'Best score so far: ' + game.best, 640, 668, 16, '#a99cc9', 'center', 600, 'Verdana, sans-serif');
}

function drawMap() {
  backdrop();
  text(ctx, 'THE GALLERY', 640, 74, 44, '#ffd98a');
  text(ctx, 'Six pictures hang in the atelier. Each twin hides more than the last.', 640, 118, 19, '#c9bde0', 'center', 600);
  LEVELS.forEach((lv, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 92 + col * 384, y = 152 + row * 252, w = 344, h = 216;
    const locked = i + 1 > game.unlocked;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 7;
    ctx.fillStyle = '#8a6238';
    roundRect(ctx, x - 8, y - 8, w + 16, h + 16, 10); ctx.fill();
    ctx.restore();
    ctx.drawImage(panelImage(lv, false), x, y, w, h - 58);
    if (locked) {
      ctx.fillStyle = 'rgba(24,18,44,0.72)';
      ctx.fillRect(x, y, w, h - 58);
      text(ctx, 'LOCKED', x + w / 2, y + (h - 58) / 2, 24, '#c9bde0', 'center', 700, 'Verdana, sans-serif');
    }
    ctx.fillStyle = '#2c2147';
    ctx.fillRect(x, y + h - 58, w, 58);
    text(ctx, (i + 1) + '. ' + lv.name, x + 14, y + h - 38, 16.5, '#fff6e2', 'left');
    text(ctx, lv.diffs.length + ' differences · ' + fmtTime(lv.time), x + 14, y + h - 15, 14.5, '#a99cc9', 'left', 600, 'Verdana, sans-serif');
    starRow(x + w - 62, y + h - 28, game.stars[lv.id] || 0, 13);
    if (!locked) buttons.push({ id: 'level:' + i, x: x - 8, y: y - 8, w: w + 16, h: h + 16 });
  });
  button('title', 540, 664, 200, 44, 'Back to title');
}

function drawEnd(now, kind) {
  drawPlay(now);
  ctx.fillStyle = 'rgba(20,14,38,0.68)';
  ctx.fillRect(0, 0, W, H);
  const x = 390, y = 168, w = 500, h = 384;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#453266'); g.addColorStop(1, '#2c2147');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, 18); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 2.6;
  roundRect(ctx, x, y, w, h, 18); ctx.stroke();
  if (kind === 'failed') {
    text(ctx, 'The light ran out', 640, y + 62, 38, '#ff9a9a');
    text(ctx, remaining() + ' difference' + (remaining() === 1 ? '' : 's') + ' stayed hidden in ' + level().name + '.', 640, y + 112, 19, '#e9dcff', 'center', 600);
    const hidden = level().diffs.filter((d) => !game.found.has(d.id));
    hidden.slice(0, 4).forEach((d, i) => {
      text(ctx, '·  ' + d.label, 640, y + 152 + i * 30, 17.5, '#c9bde0', 'center', 600);
    });
    button('retry', 470, y + 276, 340, 50, 'Try this picture again', { primary: true, size: 19 });
    button('map2', 540, y + 336, 200, 38, 'Gallery map');
  } else {
    text(ctx, kind === 'finale' ? 'The gallery is complete!' : 'Picture complete', 640, y + 58, 38, '#ffd98a');
    starRow(640, y + 116, game.earnedStars || 1, 26);
    text(ctx, level().name + ' — every lie found.', 640, y + 162, 19, '#e9dcff', 'center', 600);
    text(ctx, 'Time bonus  +' + (game.timeBonus || 0) + '      Mistakes  ' + game.mistakes + '      Best streak  ×' + game.bestStreak, 640, y + 200, 17.5, '#c9bde0', 'center', 600, 'Verdana, sans-serif');
    text(ctx, 'Score  ' + game.score + (game.best ? '      Best  ' + game.best : ''), 640, y + 234, 21, '#fff6e2', 'center', 700, 'Verdana, sans-serif');
    if (kind === 'finale') {
      const totalStars = LEVELS.reduce((sum, lv) => sum + (game.stars[lv.id] || 0), 0);
      text(ctx, 'Total stars: ' + totalStars + ' of ' + LEVELS.length * 3 + ' — replay any picture to gild it.', 640, y + 268, 17, '#a99cc9', 'center', 600);
      button('map2', 470, y + 292, 340, 52, 'Back to the gallery', { primary: true, size: 19 });
    } else {
      button('next', 470, y + 278, 340, 50, 'Next picture: ' + LEVELS[game.levelIndex + 1].name, { primary: true, size: 18 });
      button('map2', 540, y + 340, 200, 38, 'Gallery map');
    }
  }
}

function draw(now) {
  buttons.length = 0;
  if (game.screen === 'title') drawTitle();
  else if (game.screen === 'map') drawMap();
  else if (game.screen === 'play') drawPlay(now);
  else drawEnd(now, game.screen);
}

function update(now, dt) {
  if (game.screen === 'play' && !shotMode) {
    game.timeLeft -= dt;
    const sec = Math.ceil(game.timeLeft);
    if (sec <= 10 && sec !== game.lastTickSecond && sec > 0) { game.lastTickSecond = sec; sfx.tick(); }
    if (game.timeLeft <= 0) { game.timeLeft = 0; failLevel(); }
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  update(now, dt);
  draw(now);
  requestAnimationFrame(frame);
}

/* ------------------------------ input ------------------------------ */

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointermove', (event) => { game.mouse = toGameCoords(event); });
canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGameCoords(event);
  game.mouse = { x, y };
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (b.disabled || b.h === 0) continue;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      press(b.id);
      return;
    }
  }
  if (game.screen === 'play') {
    const idx = PANELS.findIndex((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
    if (idx >= 0) clickScene(idx, x, y);
  }
});

function press(id) {
  if ((game.screen === 'complete' || game.screen === 'failed' || game.screen === 'finale')
      && !['next', 'retry', 'map2'].includes(id)) return;
  if (id === 'play') { game.screen = 'map'; sfx.pageTurn(); }
  else if (id === 'title') game.screen = 'title';
  else if (id === 'map' || id === 'map2') { game.screen = 'map'; sfx.pageTurn(); }
  else if (id === 'hint') useHint();
  else if (id === 'lens') game.magnifier = !game.magnifier;
  else if (id === 'restart' || id === 'retry') startLevel(game.levelIndex, false);
  else if (id === 'next') startLevel(game.levelIndex + 1, true);
  else if (id === 'mute') sfx.setMuted(!sfx.isMuted());
  else if (id.startsWith('level:')) startLevel(Number(id.slice(6)), false);
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') sfx.setMuted(!sfx.isMuted());
  else if (key === 'h') useHint();
  else if (key === 'l') game.magnifier = !game.magnifier;
  else if (key === 'r' && (game.screen === 'play' || game.screen === 'failed')) startLevel(game.levelIndex, false);
  else if (key === 'escape') game.screen = game.screen === 'play' ? 'map' : 'title';
  else if ((key === 'enter' || key === ' ') && game.screen === 'title') game.screen = 'map';
  else if ((key === 'enter' || key === ' ') && game.screen === 'complete') startLevel(game.levelIndex + 1, true);
  else if (/^[1-6]$/.test(key) && game.screen === 'map') {
    const i = Number(key) - 1;
    if (i + 1 <= game.unlocked) startLevel(i, false);
  }
});

/* ------------------------- screenshot staging ------------------------- */
// ?shot=cover|workshop|station|festival|map|title stages a real moment of
// play for the entry screenshots: real rendering, real markers, real counter.
function stageShot() {
  const stages = {
    cover: { level: 0, found: 3, score: 375, streak: 3, timeLeft: 104, message: 'Found: a red stripe is missing from the tower  +150' },
    workshop: { level: 1, found: 2, score: 225, streak: 2, timeLeft: 96, message: 'Found: the pendulum bob turned silver  +125' },
    station: { level: 4, found: 3, score: 375, streak: 3, timeLeft: 121, message: 'Found: the station clock shows another hour  +150' },
    festival: { level: 5, found: 4, score: 550, streak: 4, timeLeft: 118, message: 'Found: a carousel horse changed colour  +175' },
  };
  if (shotMode === 'map') { game.unlocked = 6; game.stars = { cove: 3, workshop: 2, market: 3, glasshouse: 2, station: 3 }; game.screen = 'map'; return; }
  if (shotMode === 'title') { game.screen = 'title'; return; }
  const stage = stages[shotMode] || stages.cover;
  startLevel(stage.level, false);
  game.found = new Set(level().diffs.slice(0, stage.found).map((d) => d.id));
  game.score = stage.score;
  game.levelScore = stage.score;
  game.streak = stage.streak;
  game.bestStreak = stage.streak;
  game.timeLeft = stage.timeLeft;
  game.message = stage.message;
  game.messageAt = performance.now();
}

if (shotMode) stageShot();
requestAnimationFrame(frame);

// Exposed for the headless self-test: pure logic, no rendering tricks.
window.__twinlight = { LEVELS, game, startLevel, clickScene, useHint, remaining };
