// Twinlight Atelier — painter's toolbox.
// Every scene is drawn with layered canvas paths: washes, ink contours,
// speckled paper grain and soft light. No images, no emoji, no network.

export const INK = 'rgba(43,32,48,0.55)';

export function rng(seed) {
  let s = 2166136261;
  for (const ch of String(seed)) { s ^= ch.codePointAt(0); s = Math.imul(s, 16777619); }
  return () => {
    s = Math.imul(s ^ (s >>> 15), 2246822519);
    s ^= s >>> 13;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function wash(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function glow(ctx, x, y, r, color, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function blob(ctx, x, y, rx, ry, color, wobble = 0.16, seed = 1) {
  const r = rng(seed);
  ctx.beginPath();
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 2 * wobble;
    const px = x + Math.cos(a) * rx * k;
    const py = y + Math.sin(a) * ry * k;
    if (i === 0) ctx.moveTo(px, py);
    else {
      const pa = ((i - 0.5) / steps) * Math.PI * 2;
      ctx.quadraticCurveTo(x + Math.cos(pa) * rx * 1.08, y + Math.sin(pa) * ry * 1.08, px, py);
    }
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function cloud(ctx, x, y, s, color, seed = 7) {
  blob(ctx, x, y, 62 * s, 20 * s, color, 0.22, seed);
  blob(ctx, x - 38 * s, y + 7 * s, 40 * s, 15 * s, color, 0.22, seed + 1);
  blob(ctx, x + 42 * s, y + 6 * s, 44 * s, 16 * s, color, 0.22, seed + 2);
  blob(ctx, x + 4 * s, y - 13 * s, 38 * s, 18 * s, color, 0.2, seed + 3);
}

export function hill(ctx, baseY, amp, color, seed = 3, width = 800) {
  const r = rng(seed);
  const pts = [];
  for (let x = -40; x <= width + 40; x += 80) pts.push([x, baseY - r() * amp]);
  ctx.beginPath();
  ctx.moveTo(-40, 620);
  ctx.lineTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i]; const [px, py] = pts[i - 1];
    ctx.quadraticCurveTo(px + 40, py, (px + x) / 2, (py + y) / 2);
  }
  ctx.lineTo(width + 40, 620);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function tree(ctx, x, y, s, leaf, trunk = '#5a4030', seed = 5) {
  ctx.strokeStyle = trunk;
  ctx.lineCap = 'round';
  ctx.lineWidth = 9 * s;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 46 * s, x - 2 * s, y - 84 * s); ctx.stroke();
  ctx.lineWidth = 5 * s;
  ctx.beginPath(); ctx.moveTo(x, y - 52 * s); ctx.quadraticCurveTo(x - 26 * s, y - 74 * s, x - 40 * s, y - 96 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 2 * s, y - 60 * s); ctx.quadraticCurveTo(x + 28 * s, y - 80 * s, x + 42 * s, y - 100 * s); ctx.stroke();
  blob(ctx, x, y - 118 * s, 58 * s, 46 * s, leaf, 0.24, seed);
  blob(ctx, x - 42 * s, y - 94 * s, 38 * s, 30 * s, leaf, 0.24, seed + 11);
  blob(ctx, x + 44 * s, y - 96 * s, 40 * s, 31 * s, leaf, 0.24, seed + 23);
  blob(ctx, x - 8 * s, y - 132 * s, 34 * s, 24 * s, 'rgba(255,255,255,0.13)', 0.2, seed + 37);
}

export function pine(ctx, x, y, s, color) {
  ctx.fillStyle = '#4c3626';
  ctx.fillRect(x - 3 * s, y - 22 * s, 6 * s, 22 * s);
  ctx.fillStyle = color;
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s, top = y - (96 - i * 26) * s, bot = y - (34 + i * 22) * s;
    ctx.beginPath();
    ctx.moveTo(x, top); ctx.lineTo(x - w / 2, bot); ctx.lineTo(x + w / 2, bot);
    ctx.closePath(); ctx.fill();
  }
}

export function house(ctx, x, y, w, h, wall, roof, opts = {}) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(x + w * 0.72, y - h, w * 0.28, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.09, y - h);
  ctx.lineTo(x + w / 2, y - h - w * 0.42);
  ctx.lineTo(x + w * 1.09, y - h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.stroke();
  if (opts.chimney) {
    ctx.fillStyle = '#8a5a4a';
    ctx.fillRect(x + w * 0.68, y - h - w * 0.34, w * 0.13, w * 0.3);
  }
  const cols = opts.cols || 2, rows = opts.rows || 2;
  for (let c = 0; c < cols; c++) for (let r2 = 0; r2 < rows; r2++) {
    const wx = x + w * (0.14 + c * (0.72 / Math.max(1, cols - 1 || 1)) * (cols > 1 ? 1 : 0)) - (cols === 1 ? -w * 0.22 : 0);
    const wy = y - h + h * (0.16 + r2 * 0.34);
    windowPane(ctx, wx, wy, w * 0.17, h * 0.2, opts.lit && opts.lit(c, r2));
  }
  if (opts.door !== false) {
    ctx.fillStyle = opts.doorColor || '#6b4632';
    const dw = w * 0.2, dh = h * 0.34;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - dw / 2, y);
    ctx.lineTo(x + w / 2 - dw / 2, y - dh + dw / 2);
    ctx.arc(x + w / 2, y - dh + dw / 2, dw / 2, Math.PI, 0);
    ctx.lineTo(x + w / 2 + dw / 2, y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c877';
    ctx.beginPath(); ctx.arc(x + w / 2 + dw * 0.3, y - dh * 0.45, 3, 0, Math.PI * 2); ctx.fill();
  }
}

export function windowPane(ctx, x, y, w, h, lit) {
  ctx.fillStyle = lit ? '#ffd98a' : '#33455e';
  ctx.fillRect(x, y, w, h);
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,110,0.55)', 0.35);
  ctx.strokeStyle = 'rgba(43,32,48,0.7)'; ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + h - 2); ctx.lineTo(x + w * 0.55, y + 2); ctx.lineTo(x + w * 0.8, y + 2); ctx.lineTo(x + w * 0.28, y + h - 2);
  ctx.closePath(); ctx.fill();
}

export function lamp(ctx, x, y, s = 1, lit = true) {
  ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 92 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 92 * s); ctx.quadraticCurveTo(x + 16 * s, y - 100 * s, x + 24 * s, y - 90 * s); ctx.stroke();
  if (lit) glow(ctx, x + 24 * s, y - 80 * s, 46 * s, 'rgba(255,214,130,0.8)', 0.75);
  ctx.fillStyle = lit ? '#ffe3a1' : '#5a5f73';
  ctx.beginPath(); ctx.arc(x + 24 * s, y - 80 * s, 9 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 2.4 * s; ctx.stroke();
  ctx.fillStyle = '#2e2a3a';
  ctx.beginPath();
  ctx.moveTo(x + 11 * s, y - 88 * s); ctx.lineTo(x + 24 * s, y - 99 * s); ctx.lineTo(x + 37 * s, y - 88 * s);
  ctx.closePath(); ctx.fill();
}

export function bird(ctx, x, y, s, color = 'rgba(40,36,60,0.85)') {
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y - 1 * s);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.stroke();
}

export function boat(ctx, x, y, s, hull, sail) {
  ctx.strokeStyle = '#4c3626'; ctx.lineWidth = 3.4 * s;
  ctx.beginPath(); ctx.moveTo(x, y - 6 * s); ctx.lineTo(x, y - 74 * s); ctx.stroke();
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(x + 3 * s, y - 72 * s);
  ctx.quadraticCurveTo(x + 40 * s, y - 44 * s, x + 34 * s, y - 12 * s);
  ctx.lineTo(x + 3 * s, y - 12 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.moveTo(x - 3 * s, y - 64 * s);
  ctx.quadraticCurveTo(x - 30 * s, y - 40 * s, x - 26 * s, y - 12 * s);
  ctx.lineTo(x - 3 * s, y - 12 * s);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 44 * s, y - 8 * s);
  ctx.lineTo(x + 48 * s, y - 8 * s);
  ctx.quadraticCurveTo(x + 36 * s, y + 16 * s, x, y + 18 * s);
  ctx.quadraticCurveTo(x - 34 * s, y + 16 * s, x - 44 * s, y - 8 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.stroke();
}

export function flower(ctx, x, y, s, petal, center = '#f4c95d') {
  ctx.strokeStyle = '#4e7a45'; ctx.lineWidth = 2.4 * s;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 3 * s, y - 16 * s, x, y - 30 * s); ctx.stroke();
  ctx.fillStyle = '#5d8a50';
  ctx.beginPath(); ctx.ellipse(x - 7 * s, y - 12 * s, 8 * s, 3.6 * s, -0.6, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.fillStyle = petal;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 8 * s, y - 34 * s + Math.sin(a) * 8 * s, 7 * s, 4.6 * s, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath(); ctx.arc(x, y - 34 * s, 5 * s, 0, Math.PI * 2); ctx.fill();
}

export function cat(ctx, x, y, s, fur) {
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(x, y - 14 * s, 24 * s, 15 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 22 * s, y - 30 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
  for (const dx of [-8, 7]) {
    ctx.beginPath();
    ctx.moveTo(x + (22 + dx - 5) * s, y - 39 * s);
    ctx.lineTo(x + (22 + dx) * s, y - 52 * s);
    ctx.lineTo(x + (22 + dx + 6) * s, y - 38 * s);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = fur; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 22 * s, y - 16 * s); ctx.quadraticCurveTo(x - 42 * s, y - 30 * s, x - 36 * s, y - 52 * s); ctx.stroke();
  ctx.fillStyle = '#2b2030';
  ctx.beginPath(); ctx.arc(x + 27 * s, y - 32 * s, 1.9 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(43,32,48,0.6)'; ctx.lineWidth = 1.4 * s;
  for (const dy of [-2, 2]) {
    ctx.beginPath(); ctx.moveTo(x + 30 * s, y + (-27 + dy) * s); ctx.lineTo(x + 42 * s, y + (-29 + dy * 2) * s); ctx.stroke();
  }
}

export function stars(ctx, count, seed, maxY = 300, color = 'rgba(255,246,214,') {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * 800, y = r() * maxY, s = 0.8 + r() * 1.9;
    ctx.fillStyle = color + (0.35 + r() * 0.6) + ')';
    ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    if (s > 2.1) {
      ctx.strokeStyle = color + '0.5)'; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6);
      ctx.stroke();
    }
  }
}

export function grain(ctx, seed = 99, alpha = 0.05) {
  const r = rng(seed);
  ctx.save();
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = r() > 0.5 ? `rgba(255,250,235,${alpha})` : `rgba(30,22,40,${alpha})`;
    ctx.fillRect(r() * 800, r() * 600, 1.6, 1.6);
  }
  const v = ctx.createRadialGradient(400, 300, 240, 400, 300, 560);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(24,16,36,0.20)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 800, 600);
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700, family = 'Georgia, "Times New Roman", serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
