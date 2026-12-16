// Twinlight Atelier — six hand-painted twin pictures.
// Each painter receives the set of active differences: the left picture is
// painted with none, the right with all of them. A difference is a small,
// deliberate change of colour, count, presence or position — never noise.
import { wash, glow, blob, cloud, hill, tree, pine, house, windowPane, lamp, bird, boat, flower, cat, stars, grain, rng, INK, text } from './paint.js';

function sea(ctx, y, top, bottom, sparkleSeed = 4) {
  wash(ctx, 0, y, 800, 600 - y, [[0, top], [1, bottom]]);
  const r = rng(sparkleSeed);
  ctx.strokeStyle = 'rgba(255,240,205,0.5)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = r() * 800, yy = y + 8 + r() * (600 - y - 20), w = 8 + r() * 30;
    ctx.lineWidth = 1.6 + r() * 1.8;
    ctx.globalAlpha = 0.25 + r() * 0.55;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function clockFace(ctx, x, y, r, hourAngle, minAngle, face = '#f6ead2') {
  ctx.fillStyle = '#6b4632';
  ctx.beginPath(); ctx.arc(x, y, r + 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = '#4a3650'; ctx.lineWidth = i % 3 === 0 ? 3.4 : 1.8;
    ctx.beginPath();
    ctx.moveTo(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82);
    ctx.lineTo(x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94);
    ctx.stroke();
  }
  ctx.strokeStyle = '#33243e'; ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52); ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78); ctx.stroke();
  ctx.fillStyle = '#b5542d';
  ctx.beginPath(); ctx.arc(x, y, 4.4, 0, Math.PI * 2); ctx.fill();
}

function gear(ctx, x, y, r, teeth, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = rot + (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : r * 0.8;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#3a2c42';
  ctx.beginPath(); ctx.arc(x, y, r * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c877';
  ctx.beginPath(); ctx.arc(x, y, r * 0.15, 0, Math.PI * 2); ctx.fill();
}


/* Evening polish: identical foreground detail painted into both twins,
   kept clear of every difference so fairness is unchanged. */
function coveDetail(ctx) {
  // distant third sailboat + foam around the pier posts
  boat(ctx, 452, 452, 0.3, '#3c3355', 'rgba(246,234,210,0.85)');
  ctx.strokeStyle = 'rgba(255,240,215,0.55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(140 + i * 56, 554, 15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  // shore fence + grass tufts + foreground rocks
  ctx.fillStyle = '#3a2c42';
  for (let x = 44; x <= 392; x += 29) ctx.fillRect(x, 458, 4, 20);
  ctx.fillRect(40, 464, 360, 3.4);
  ctx.strokeStyle = '#7d8a5a'; ctx.lineWidth = 2.4;
  const r = rng(913);
  for (let i = 0; i < 42; i++) { const x = 18 + r() * 764, y = 566 + r() * 28; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 3, y - 13, x + 8 + r() * 6, y - 17); ctx.stroke(); }
  blob(ctx, 36, 596, 96, 34, '#2e2748', 0.18, 921);
  blob(ctx, 772, 598, 110, 38, '#2e2748', 0.18, 923);
  blob(ctx, 52, 584, 52, 20, '#463a63', 0.2, 927);
  // final polish: sun-path and lighthouse reflections shimmering on the
  // water, kept clear of the sail, the pier cat and the cottage window
  const rr = rng(941);
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const y = 498 + rr() * 88, w = 14 + rr() * 34;
    ctx.strokeStyle = 'rgba(255,190,110,0.75)'; ctx.lineWidth = 2.4;
    ctx.globalAlpha = 0.18 + rr() * 0.4;
    ctx.beginPath(); ctx.moveTo(168 - w / 2 + (rr() - 0.5) * 36, y); ctx.lineTo(168 + w / 2 + (rr() - 0.5) * 36, y); ctx.stroke();
  }
  for (let i = 0; i < 20; i++) {
    const y = 500 + rr() * 86, w = 10 + rr() * 26;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(232,106,90,0.8)' : 'rgba(246,234,210,0.8)';
    ctx.lineWidth = 2.2; ctx.globalAlpha = 0.16 + rr() * 0.38;
    ctx.beginPath(); ctx.moveTo(648 - w / 2 + (rr() - 0.5) * 30, y); ctx.lineTo(648 + w / 2 + (rr() - 0.5) * 30, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // harbour lanterns on the shore path, identical in both twins
  for (const x of [452, 596]) {
    ctx.fillStyle = '#33243e'; ctx.fillRect(x - 2, 438, 4, 34);
    glow(ctx, x, 432, 30, 'rgba(255,217,138,0.85)', 0.75);
    ctx.fillStyle = '#ffe9ad'; ctx.beginPath(); ctx.arc(x, 432, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33243e'; ctx.lineWidth = 2; ctx.stroke();
  }
}
function workshopDetail(ctx) {
  // potted plant, stacked books, hanging keys, rug pattern
  ctx.fillStyle = '#8e4a3d'; ctx.beginPath(); ctx.moveTo(38, 512); ctx.lineTo(86, 512); ctx.lineTo(78, 552); ctx.lineTo(46, 552); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4e8a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [dx, dy] of [[-22,-44],[-8,-58],[6,-62],[20,-48],[0,-40]]) { ctx.beginPath(); ctx.moveTo(62, 512); ctx.quadraticCurveTo(62 + dx * 0.5, 512 + dy * 0.6, 62 + dx, 512 + dy); ctx.stroke(); }
  const cols = ['#3f8a8a', '#c24b3f', '#e8c877', '#5d4a7d'];
  cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(716 - i * 3, 528 - i * 17, 58, 15); ctx.fillStyle = 'rgba(246,234,210,0.8)'; ctx.fillRect(722 - i * 3, 532 - i * 17, 40, 3); });
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3;
  for (const x of [486, 516]) { ctx.beginPath(); ctx.arc(x, 150, 9, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, 159); ctx.lineTo(x, 190); ctx.moveTo(x, 182); ctx.lineTo(x + 11, 182); ctx.moveTo(x, 190); ctx.lineTo(x + 9, 190); ctx.stroke(); }
  ctx.fillStyle = 'rgba(246,234,210,0.5)';
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(232 + i * 26, 540 + (i % 2) * 9 - 4, 2.6, 0, Math.PI * 2); ctx.fill(); }
  // final polish: a hanging pendant lamp, wainscot rail and rug fringe,
  // all identical and clear of the gears, keys and moon window
  ctx.strokeStyle = '#2e2140'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(400, 0); ctx.lineTo(400, 46); ctx.stroke();
  glow(ctx, 400, 78, 92, 'rgba(255,217,138,0.8)', 0.55);
  ctx.fillStyle = '#3f8a8a';
  ctx.beginPath(); ctx.moveTo(368, 78); ctx.quadraticCurveTo(400, 38, 432, 78); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9ad'; ctx.beginPath(); ctx.arc(400, 82, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(46,33,64,0.85)'; ctx.fillRect(0, 452, 800, 7);
  ctx.fillStyle = 'rgba(246,234,210,0.16)'; ctx.fillRect(0, 452, 800, 2);
  ctx.strokeStyle = 'rgba(246,234,210,0.55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let x = 196; x <= 604; x += 17) { ctx.beginPath(); ctx.moveTo(x, 562); ctx.lineTo(x - 4, 576); ctx.stroke(); }
}
function stationDetail(ctx) {
  // catenary wires, puddle reflections, crates and a poster board
  ctx.strokeStyle = 'rgba(200,210,240,0.4)'; ctx.lineWidth = 2;
  for (const y of [238, 254]) { ctx.beginPath(); ctx.moveTo(0, y + 14); ctx.quadraticCurveTo(400, y - 16, 800, y + 8); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,217,138,0.28)';
  for (const x of [96, 296, 496, 696]) { ctx.beginPath(); ctx.ellipse(x, 566, 34, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#6e4a34'; ctx.fillRect(724, 496, 54, 40); ctx.fillRect(734, 462, 42, 34);
  ctx.strokeStyle = '#3a2c22'; ctx.lineWidth = 2.4; ctx.strokeRect(724, 496, 54, 40); ctx.strokeRect(734, 462, 42, 34);
  ctx.beginPath(); ctx.moveTo(724, 496); ctx.lineTo(778, 536); ctx.moveTo(778, 496); ctx.lineTo(724, 536); ctx.stroke();
  ctx.fillStyle = '#33243e'; ctx.fillRect(22, 330, 8, 210);
  glow(ctx, 26, 322, 34, 'rgba(255,217,138,0.8)', 0.7);
  ctx.fillStyle = '#ffe9ad'; ctx.beginPath(); ctx.arc(26, 322, 8, 0, Math.PI * 2); ctx.fill();
  // final polish: wet-platform reflections of the carriage windows and a
  // painted platform edge, identical and clear of suitcase, cat and lamp
  ctx.fillStyle = 'rgba(246,234,210,0.75)'; ctx.fillRect(0, 542, 800, 5);
  ctx.fillStyle = 'rgba(232,163,92,0.85)'; ctx.fillRect(0, 549, 800, 4);
  const rr = rng(1103);
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = 404 + rr() * 372, y = 558 + rr() * 34, w = 12 + rr() * 30;
    ctx.strokeStyle = i % 4 === 0 ? 'rgba(178,84,66,0.8)' : 'rgba(255,217,138,0.85)';
    ctx.lineWidth = 2.4; ctx.globalAlpha = 0.14 + rr() * 0.34;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(200,210,240,0.22)'; ctx.lineWidth = 2;
  for (let x = 64; x < 800; x += 92) { ctx.beginPath(); ctx.moveTo(x, 556); ctx.lineTo(x - 18, 600); ctx.stroke(); }
}
function festivalDetail(ctx) {
  // coloured light reflections shimmering on the harbour water
  const cols = ['rgba(232,106,146,0.55)','rgba(244,201,93,0.55)','rgba(127,208,201,0.55)','rgba(154,184,242,0.55)'];
  const r = rng(733);
  ctx.lineCap = 'round';
  for (let i = 0; i < 64; i++) {
    const x = 30 + r() * 740, y = 512 + r() * 76, w = 10 + r() * 26;
    ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.35 + r() * 0.5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // final polish: moon-path on the water and foreground dock posts with
  // rope, identical and clear of the bunting and the boat lantern
  const rr = rng(1217);
  for (let i = 0; i < 22; i++) {
    const y = 508 + rr() * 82, w = 12 + rr() * 30;
    ctx.strokeStyle = 'rgba(246,234,210,0.85)'; ctx.lineWidth = 2.4;
    ctx.globalAlpha = 0.16 + rr() * 0.36;
    ctx.beginPath(); ctx.moveTo(112 - w / 2 + (rr() - 0.5) * 34, y); ctx.lineTo(112 + w / 2 + (rr() - 0.5) * 34, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#241a33';
  for (const x of [36, 764]) { ctx.fillRect(x - 7, 536, 14, 64); ctx.beginPath(); ctx.arc(x, 536, 9, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(201,163,92,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(36, 548); ctx.quadraticCurveTo(150, 578, 268, 560); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(764, 548); ctx.quadraticCurveTo(668, 576, 576, 562); ctx.stroke();
}

/* ------------------------------------------------------------------ */
/* 1 — Lighthouse Cove at dusk                                         */
/* ------------------------------------------------------------------ */
function paintCove(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 400, [[0, '#3d3a6e'], [0.45, '#9a5a7d'], [0.78, '#e88a5a'], [1, '#f7c873']]);
  stars(ctx, 46, 12, 190);
  // sun (difference: it has sunk and reddened in the twin)
  const sunY = has('sun') ? 330 : 292;
  glow(ctx, 168, sunY, 130, 'rgba(255,190,110,0.85)', 0.8);
  ctx.fillStyle = has('sun') ? '#e86a4a' : '#ffd98a';
  ctx.beginPath(); ctx.arc(168, sunY, 40, 0, Math.PI * 2); ctx.fill();
  cloud(ctx, 300, 96, 1.05, 'rgba(247,196,168,0.85)', 21);
  cloud(ctx, 600, 66, 0.8, 'rgba(226,164,180,0.8)', 31);
  cloud(ctx, 96, 168, 0.66, 'rgba(240,178,150,0.75)', 41);
  cloud(ctx, 712, 150, 0.62, 'rgba(233,170,168,0.7)', 51);
  hill(ctx, 392, 66, '#5d4a72', 8);
  hill(ctx, 420, 44, '#463a5e', 18);
  sea(ctx, 408, '#7a5a86', '#2e3a63', 6);
  // sun path on the water
  const r = rng(77);
  ctx.strokeStyle = 'rgba(255,205,130,0.75)'; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const yy = 416 + i * 7, w = 14 + r() * (26 + i * 2.4);
    ctx.lineWidth = 2.6; ctx.globalAlpha = 0.35 + r() * 0.5;
    ctx.beginPath(); ctx.moveTo(168 - w / 2 + (r() - 0.5) * 16, yy); ctx.lineTo(168 + w / 2, yy); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // rocky point + lighthouse
  blob(ctx, 648, 470, 190, 96, '#3c3355', 0.14, 61);
  blob(ctx, 620, 440, 140, 66, '#4a3f66', 0.16, 63);
  const lx = 648, ly = 428;
  ctx.fillStyle = '#f2e7d5';
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly); ctx.lineTo(lx - 24, ly - 196); ctx.lineTo(lx + 24, ly - 196); ctx.lineTo(lx + 34, ly);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly); ctx.lineTo(lx - 24, ly - 196); ctx.lineTo(lx + 24, ly - 196); ctx.lineTo(lx + 34, ly);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#c24b3f';
  const stripes = has('stripes') ? [0.14, 0.44] : [0.14, 0.44, 0.74];
  for (const t of stripes) ctx.fillRect(lx - 36, ly - 196 * t - 26, 72, 30);
  ctx.fillStyle = 'rgba(60,40,80,0.18)';
  ctx.fillRect(lx + 8, ly - 196, 28, 196);
  ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly); ctx.lineTo(lx - 24, ly - 196); ctx.lineTo(lx + 24, ly - 196); ctx.lineTo(lx + 34, ly);
  ctx.closePath(); ctx.stroke();
  windowPane(ctx, lx - 8, ly - 158, 16, 22, true);
  windowPane(ctx, lx - 8, ly - 92, 16, 22, false);
  // gallery + lamp (difference: lamp dark in the twin)
  ctx.fillStyle = '#33243e';
  ctx.fillRect(lx - 32, ly - 208, 64, 10);
  for (let i = 0; i < 7; i++) ctx.fillRect(lx - 30 + i * 10, ly - 222, 3, 15);
  if (!has('lamp')) {
    glow(ctx, lx, ly - 238, 96, 'rgba(255,224,150,0.95)', 0.9);
    ctx.fillStyle = 'rgba(255,226,160,0.20)';
    ctx.beginPath();
    ctx.moveTo(lx, ly - 238); ctx.lineTo(lx - 330, ly - 300); ctx.lineTo(lx - 330, ly - 168);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = has('lamp') ? '#4a4a63' : '#ffe9ad';
  ctx.fillRect(lx - 17, ly - 254, 34, 32);
  ctx.strokeStyle = '#33243e'; ctx.lineWidth = 3; ctx.strokeRect(lx - 17, ly - 254, 34, 32);
  ctx.beginPath(); ctx.moveTo(lx, ly - 254); ctx.lineTo(lx, ly - 222); ctx.stroke();
  ctx.fillStyle = '#8e3b34';
  ctx.beginPath();
  ctx.moveTo(lx - 24, ly - 254); ctx.lineTo(lx, ly - 284); ctx.lineTo(lx + 24, ly - 254);
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // shore the cottages stand on
  blob(ctx, 240, 466, 300, 40, '#55466e', 0.1, 67);
  blob(ctx, 220, 456, 260, 30, '#65537e', 0.1, 69);
  // cottages on the shore
  house(ctx, 56, 452, 104, 84, '#e9d3ae', '#8e4a3d', { chimney: true, cols: 2, rows: 1, lit: (c) => !(has('window') && c === 0) });
  house(ctx, 196, 458, 88, 70, '#d9b8a6', '#6e4a63', { cols: 2, rows: 1, lit: (c) => c === 1 });
  house(ctx, 316, 450, 76, 60, '#e4cdb4', '#7d5340', { cols: 1, rows: 1, lit: () => true });
  pine(ctx, 176, 456, 1.05, '#33456b');
  pine(ctx, 428, 452, 0.9, '#2e4066');
  pine(ctx, 462, 456, 1.15, '#33456b');
  tree(ctx, 30, 470, 0.72, '#5d4a72', '#46334a', 71);
  // pier, boat, cat
  ctx.fillStyle = '#4c3626';
  ctx.fillRect(120, 508, 300, 10);
  for (let i = 0; i < 6; i++) ctx.fillRect(136 + i * 56, 508, 9, 44);
  ctx.strokeStyle = 'rgba(255,235,200,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(128 + i * 34, 508); ctx.lineTo(128 + i * 34, 518); ctx.stroke(); }
  boat(ctx, 512, 512, 1.06, '#7d3b32', has('sail') ? '#3f8a8a' : '#c24b3f');
  boat(ctx, 96, 548, 0.62, '#4a5a7d', '#e9dcc2');
  lamp(ctx, 404, 508, 0.82, true);
  if (!has('cat')) cat(ctx, 252, 508, 0.92, '#2e2a3a');
  // birds (difference: two have flown away)
  bird(ctx, 352, 128, 1.05); bird(ctx, 402, 104, 0.85); bird(ctx, 448, 136, 0.95);
  if (!has('birds')) { bird(ctx, 496, 112, 0.75); bird(ctx, 300, 158, 0.7); }
  coveDetail(ctx);
  grain(ctx, 101);
}

/* ------------------------------------------------------------------ */
/* 2 — The Clockmaker's Workshop                                       */
/* ------------------------------------------------------------------ */
function paintWorkshop(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#4a3550'], [0.7, '#5d4054'], [1, '#3c2c42']]);
  const r = rng(15);
  ctx.strokeStyle = 'rgba(255,230,200,0.06)'; ctx.lineWidth = 2;
  for (let x = 0; x < 800; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 470); ctx.stroke(); }
  wash(ctx, 0, 470, 800, 130, [[0, '#6e4a34'], [1, '#4c3222']]);
  ctx.strokeStyle = 'rgba(30,18,12,0.35)';
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(0, 486 + i * 18); ctx.lineTo(800, 478 + i * 18); ctx.stroke(); }
  // arched window with moon (difference: crescent in the twin)
  ctx.fillStyle = '#241d3d';
  ctx.beginPath();
  ctx.moveTo(566, 330); ctx.lineTo(566, 150); ctx.arc(646, 150, 80, Math.PI, 0); ctx.lineTo(726, 330);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(566, 330); ctx.lineTo(566, 150); ctx.arc(646, 150, 80, Math.PI, 0); ctx.lineTo(726, 330);
  ctx.closePath(); ctx.clip();
  stars(ctx, 34, 23, 320);
  glow(ctx, 676, 128, 66, 'rgba(246,234,200,0.8)', 0.7);
  ctx.fillStyle = '#f6ead2';
  ctx.beginPath(); ctx.arc(676, 128, 27, 0, Math.PI * 2); ctx.fill();
  if (has('moon')) {
    ctx.fillStyle = '#241d3d';
    ctx.beginPath(); ctx.arc(690, 118, 24, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(190,170,140,0.55)';
    ctx.beginPath(); ctx.arc(666, 118, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(684, 140, 4.4, 0, Math.PI * 2); ctx.fill();
  }
  hill(ctx, 340, 30, '#17122b', 29);
  ctx.restore();
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(566, 330); ctx.lineTo(566, 150); ctx.arc(646, 150, 80, Math.PI, 0); ctx.lineTo(726, 330);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(646, 72); ctx.lineTo(646, 330); ctx.moveTo(566, 226); ctx.lineTo(726, 226); ctx.stroke();
  // grandfather clock (differences: hands, pendulum bob colour)
  ctx.fillStyle = '#5d3a26';
  ctx.fillRect(66, 108, 118, 392);
  ctx.fillStyle = '#6e4630'; ctx.fillRect(56, 92, 138, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(66, 108, 118, 392);
  clockFace(ctx, 125, 178, 44, has('hands') ? 2.6 : 5.5, has('hands') ? 0.4 : 1.05);
  ctx.fillStyle = 'rgba(240,225,195,0.13)';
  ctx.fillRect(88, 246, 74, 196);
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 4; ctx.strokeRect(88, 246, 74, 196);
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(125, 252); ctx.lineTo(125, 392); ctx.stroke();
  ctx.fillStyle = has('pendulum') ? '#7d8aa8' : '#e8c877';
  ctx.beginPath(); ctx.arc(125, 404, 21, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#c9a35c';
  ctx.fillRect(84, 262, 10, 92); ctx.fillRect(156, 262, 10, 92);
  // gear wall (difference: one gear gone)
  gear(ctx, 268, 150, 46, 12, '#b5542d', 0.2);
  gear(ctx, 344, 116, 30, 10, '#c9a35c', 0.7);
  if (!has('gear')) gear(ctx, 352, 196, 38, 11, '#7d8aa8', 0.4);
  gear(ctx, 262, 238, 27, 9, '#8a9a6b', 1.1);
  gear(ctx, 432, 156, 34, 10, '#a86a8a', 0.1);
  // shelf with books and jars (difference: one book's spine)
  ctx.fillStyle = '#5d3a26'; ctx.fillRect(226, 322, 292, 12);
  const spine = ['#b5542d', '#3f7a7a', '#c9a35c', '#7d4a72', '#5d7a45', '#a83f4a', '#46618a'];
  spine.forEach((c, i) => {
    const col = has('book') && i === 3 ? '#3f7a7a' : c;
    ctx.fillStyle = col;
    const bh = 62 + ((i * 13) % 17);
    ctx.fillRect(238 + i * 27, 322 - bh, 22, bh);
    ctx.fillStyle = 'rgba(246,234,210,0.75)';
    ctx.fillRect(238 + i * 27, 322 - bh + 8, 22, 4);
    ctx.fillRect(238 + i * 27, 322 - 14, 22, 4);
  });
  for (let i = 0; i < 3; i++) {
    const jx = 452 + i * 26;
    ctx.fillStyle = 'rgba(214,232,226,0.5)';
    ctx.fillRect(jx, 282, 20, 40);
    ctx.fillStyle = ['#c9a35c', '#b5542d', '#7d8aa8'][i];
    ctx.beginPath(); ctx.arc(jx + 10, 308, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(jx + 2, 274, 16, 9);
  }
  // workbench, lamp (difference: shade colour), teapot (difference: gone)
  ctx.fillStyle = '#6e4630'; ctx.fillRect(216, 428, 380, 20);
  ctx.fillStyle = '#553521';
  ctx.fillRect(232, 448, 18, 66); ctx.fillRect(560, 448, 18, 66);
  glow(ctx, 300, 372, 120, 'rgba(255,214,140,0.75)', 0.65);
  ctx.strokeStyle = '#33243e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(268, 428); ctx.quadraticCurveTo(276, 384, 300, 366); ctx.stroke();
  ctx.fillStyle = has('shade') ? '#3f7a7a' : '#b5542d';
  ctx.beginPath();
  ctx.moveTo(272, 374); ctx.lineTo(300, 336); ctx.lineTo(332, 374);
  ctx.quadraticCurveTo(302, 386, 272, 374);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9ad';
  ctx.beginPath(); ctx.arc(302, 378, 9, 0, Math.PI * 2); ctx.fill();
  // open clock on the bench
  gear(ctx, 412, 402, 26, 10, '#c9a35c', 0.5);
  gear(ctx, 452, 412, 17, 9, '#b5542d', 0.9);
  ctx.strokeStyle = '#d8c9a8'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(380, 420); ctx.lineTo(430, 396); ctx.stroke();
  ctx.fillStyle = '#f2e7d5'; ctx.fillRect(486, 398, 62, 30);
  ctx.strokeStyle = 'rgba(74,54,80,0.7)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(492, 406 + i * 8); ctx.lineTo(540 - i * 9, 406 + i * 8); ctx.stroke(); }
  if (!has('teapot')) {
    ctx.fillStyle = '#46618a';
    ctx.beginPath(); ctx.ellipse(560, 410, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(538, 404); ctx.quadraticCurveTo(520, 396, 524, 384); ctx.quadraticCurveTo(536, 390, 542, 398); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#46618a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(586, 408, 11, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = '#33455e'; ctx.fillRect(550, 390, 20, 6);
    ctx.strokeStyle = 'rgba(246,234,210,0.65)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(522, 378); ctx.quadraticCurveTo(516, 364, 524, 352); ctx.stroke();
  }
  // framed seascape + sconce on the bare wall
  ctx.fillStyle = '#8a6238'; ctx.fillRect(596, 356, 116, 84);
  wash(ctx, 604, 364, 100, 68, [[0, '#e88a5a'], [0.62, '#9a5a7d'], [1, '#3d3a6e']]);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(636, 398, 11, 0, Math.PI * 2); ctx.fill();
  blob(ctx, 654, 424, 58, 16, '#33243e', 0.14, 39);
  ctx.fillStyle = '#f2e7d5'; ctx.fillRect(682, 384, 7, 30);
  ctx.fillStyle = '#c24b3f'; ctx.fillRect(682, 392, 7, 6); ctx.fillRect(682, 404, 7, 6);
  glow(ctx, 540, 368, 44, 'rgba(255,214,140,0.8)', 0.7);
  ctx.fillStyle = '#ffe9ad';
  ctx.beginPath(); ctx.arc(540, 368, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#33243e'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(540, 376); ctx.lineTo(540, 396); ctx.stroke();
  // rug + sleeping cat
  blob(ctx, 400, 540, 250, 42, '#7d3b4a', 0.06, 33);
  blob(ctx, 400, 540, 205, 31, '#96606a', 0.06, 35);
  blob(ctx, 400, 540, 150, 21, '#7d3b4a', 0.06, 37);
  cat(ctx, 660, 522, 1.05, '#c98a4a');
  void r;
  workshopDetail(ctx);
  grain(ctx, 103);
}

/* ------------------------------------------------------------------ */
/* 3 — Market Street in the morning                                    */
/* ------------------------------------------------------------------ */
function awning(ctx, x, y, w, colorA, colorB) {
  const n = 7;
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    const x0 = x + (w / n) * i;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x0 + w / n, y);
    ctx.lineTo(x0 + w / n + 7, y + 34);
    ctx.arc(x0 + w / n / 2 + 3.5, y + 34, w / n / 2, 0, Math.PI);
    ctx.lineTo(x0 + 7, y + 34);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.strokeRect(x, y, w, 3);
}

function paintMarket(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 430, [[0, '#8fc3dd'], [0.55, '#cfe6dd'], [1, '#f7e3b4']]);
  glow(ctx, 706, 84, 110, 'rgba(255,232,170,0.9)', 0.85);
  ctx.fillStyle = '#ffe9ad';
  ctx.beginPath(); ctx.arc(706, 84, 34, 0, Math.PI * 2); ctx.fill();
  cloud(ctx, 150, 76, 0.9, 'rgba(255,252,244,0.92)', 13);
  cloud(ctx, 430, 54, 0.7, 'rgba(255,252,244,0.85)', 17);
  cloud(ctx, 600, 138, 0.55, 'rgba(255,250,238,0.8)', 19);
  bird(ctx, 268, 116, 0.9, 'rgba(52,64,84,0.8)');
  bird(ctx, 318, 94, 0.7, 'rgba(52,64,84,0.8)');
  // clock tower behind the roofs (difference: the time)
  ctx.fillStyle = '#d9b8a6'; ctx.fillRect(356, 128, 74, 252);
  ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(404, 128, 26, 252);
  ctx.fillStyle = '#5d7a8a';
  ctx.beginPath();
  ctx.moveTo(346, 132); ctx.lineTo(393, 52); ctx.lineTo(440, 132);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#4a3650'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(393, 52); ctx.lineTo(393, 30); ctx.stroke();
  ctx.fillStyle = '#c24b3f';
  ctx.beginPath(); ctx.moveTo(393, 30); ctx.lineTo(416, 37); ctx.lineTo(393, 45); ctx.closePath(); ctx.fill();
  clockFace(ctx, 393, 178, 27, has('tower') ? 3.4 : 2.35, has('tower') ? 5.2 : 0.0);
  windowPane(ctx, 380, 238, 26, 40, false);
  // row of shops
  const shops = [
    { x: 18, w: 168, h: 238, wall: '#f0d9b5', roof: '#b5542d' },
    { x: 196, w: 150, h: 206, wall: '#e8b8a0', roof: '#7d4a5e' },
    { x: 442, w: 162, h: 226, wall: '#dfe4c2', roof: '#5d7a45' },
    { x: 614, w: 168, h: 248, wall: '#f2cfc0', roof: '#46618a' },
  ];
  for (const s of shops) {
    ctx.fillStyle = s.wall; ctx.fillRect(s.x, 452 - s.h, s.w, s.h);
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(s.x + s.w * 0.74, 452 - s.h, s.w * 0.26, s.h);
    ctx.fillStyle = s.roof;
    ctx.beginPath();
    ctx.moveTo(s.x - 8, 452 - s.h); ctx.lineTo(s.x + s.w / 2, 452 - s.h - 46); ctx.lineTo(s.x + s.w + 8, 452 - s.h);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    windowPane(ctx, s.x + 22, 452 - s.h + 34, 34, 44, false);
    windowPane(ctx, s.x + s.w - 56, 452 - s.h + 34, 34, 44, false);
    // shutters (difference on the green shop: teal instead of plum)
    const shutter = has('shutters') && s.x === 442 ? '#3f8a8a' : '#7d4a72';
    ctx.fillStyle = shutter;
    ctx.fillRect(s.x + 8, 452 - s.h + 34, 12, 44);
    ctx.fillRect(s.x + 58, 452 - s.h + 34, 12, 44);
    ctx.fillRect(s.x + s.w - 70, 452 - s.h + 34, 12, 44);
    ctx.fillRect(s.x + s.w - 20, 452 - s.h + 34, 12, 44);
    // shopfront
    ctx.fillStyle = 'rgba(52,64,84,0.85)';
    ctx.fillRect(s.x + 16, 368, s.w - 78, 84);
    ctx.fillStyle = 'rgba(255,240,205,0.28)';
    ctx.beginPath();
    ctx.moveTo(s.x + 24, 452); ctx.lineTo(s.x + 66, 368); ctx.lineTo(s.x + 92, 368); ctx.lineTo(s.x + 50, 452);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5d4632'; ctx.lineWidth = 4; ctx.strokeRect(s.x + 16, 368, s.w - 78, 84);
    ctx.fillStyle = '#6b4632';
    ctx.fillRect(s.x + s.w - 52, 362, 38, 90);
    ctx.fillStyle = '#e8c877';
    ctx.beginPath(); ctx.arc(s.x + s.w - 44, 410, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  // awnings (difference: bakery awning turned green)
  awning(ctx, 26, 330, 150, has('awning') ? '#5d8a50' : '#c24b3f', '#f6ead2');
  awning(ctx, 204, 330, 134, '#3f7a7a', '#f6ead2');
  awning(ctx, 450, 330, 146, '#c9862d', '#f6ead2');
  awning(ctx, 622, 330, 150, '#7d4a72', '#f6ead2');
  // hanging bakery sign (difference: pretzel becomes a star)
  ctx.strokeStyle = '#33243e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(102, 300); ctx.lineTo(102, 322); ctx.stroke();
  ctx.fillStyle = '#f6ead2';
  ctx.beginPath(); ctx.arc(102, 348, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 4; ctx.stroke();
  if (has('sign')) {
    ctx.fillStyle = '#c9862d';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const rr = i % 2 === 0 ? 17 : 7.5;
      const px = 102 + Math.cos(a) * rr, py = 348 + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else {
    ctx.strokeStyle = '#a86a34'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(102, 344, 13, 0.4, Math.PI - 0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(90, 352); ctx.quadraticCurveTo(102, 364, 114, 352); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(91, 338); ctx.lineTo(113, 358); ctx.moveTo(113, 338); ctx.lineTo(91, 358); ctx.stroke();
  }
  // street
  wash(ctx, 0, 452, 800, 148, [[0, '#cbb49a'], [1, '#a8896b']]);
  const r = rng(41);
  ctx.strokeStyle = 'rgba(90,66,44,0.35)'; ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 472 + row * 34;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(800, y); ctx.stroke();
    for (let x = (row % 2) * 40; x < 800; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 34); ctx.stroke();
    }
  }
  void r;
  // flower cart (difference: the tulips changed colour)
  ctx.fillStyle = '#6e4630'; ctx.fillRect(470, 486, 150, 14);
  ctx.fillRect(482, 500, 12, 34); ctx.fillRect(596, 500, 12, 34);
  for (const wx of [496, 596]) {
    ctx.strokeStyle = '#33243e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(wx, 544, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * 16, 544 - Math.sin(a) * 16);
      ctx.lineTo(wx + Math.cos(a) * 16, 544 + Math.sin(a) * 16);
      ctx.stroke();
    }
  }
  const tulip = has('tulips') ? '#e8e3f2' : '#d94f6a';
  for (let i = 0; i < 6; i++) flower(ctx, 488 + i * 24, 488, 0.92, i % 2 ? tulip : '#f4a259');
  ctx.fillStyle = '#8a6238'; ctx.fillRect(478, 470, 134, 18);
  // crates of fruit
  for (let i = 0; i < 3; i++) {
    const cx = 238 + i * 58;
    ctx.fillStyle = '#a87c4f'; ctx.fillRect(cx, 500, 50, 36);
    ctx.strokeStyle = 'rgba(70,48,28,0.6)'; ctx.lineWidth = 2;
    ctx.strokeRect(cx, 500, 50, 36);
    ctx.beginPath(); ctx.moveTo(cx, 512); ctx.lineTo(cx + 50, 512); ctx.moveTo(cx, 524); ctx.lineTo(cx + 50, 524); ctx.stroke();
    const fruit = ['#e8862d', '#c23b4a', '#9ab54a'][i];
    for (let f = 0; f < 5; f++) {
      ctx.fillStyle = fruit;
      ctx.beginPath(); ctx.arc(cx + 10 + f * 9, 496 - (f % 2) * 7, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5d8a50';
      ctx.beginPath(); ctx.ellipse(cx + 13 + f * 9, 488 - (f % 2) * 7, 4.6, 2.2, -0.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  // balloons (difference: one balloon missing)
  const balloons = [
    [672, 300, '#c24b3f'], [700, 272, '#3f8a8a'], [728, 302, '#c9862d'],
    [686, 338, '#7d4a72'], [716, 340, '#5d8a50'],
  ];
  ctx.strokeStyle = 'rgba(60,48,60,0.65)'; ctx.lineWidth = 1.6;
  balloons.forEach(([bx, by, c], i) => {
    if (has('balloon') && i === 1) return;
    ctx.beginPath(); ctx.moveTo(700, 452); ctx.quadraticCurveTo(bx - 8, (by + 452) / 2, bx, by + 26); ctx.stroke();
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(bx, by, 21, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath(); ctx.ellipse(bx - 7, by - 9, 6, 10, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(bx - 4, by + 25); ctx.lineTo(bx + 4, by + 25); ctx.lineTo(bx, by + 32); ctx.closePath(); ctx.fill();
  });
  // pigeons (difference: one fewer)
  const pigeon = (x, y, s) => {
    ctx.fillStyle = '#8a93a8';
    ctx.beginPath(); ctx.ellipse(x, y, 15 * s, 10 * s, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 14 * s, y - 9 * s, 6.4 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5d8a7a';
    ctx.beginPath(); ctx.ellipse(x + 10 * s, y - 4 * s, 7 * s, 5 * s, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6e7690';
    ctx.beginPath();
    ctx.moveTo(x - 13 * s, y - 2 * s); ctx.lineTo(x - 27 * s, y - 9 * s); ctx.lineTo(x - 24 * s, y + 3 * s);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c9862d'; ctx.lineWidth = 1.8 * s;
    ctx.beginPath(); ctx.moveTo(x - 2 * s, y + 9 * s); ctx.lineTo(x - 2 * s, y + 15 * s);
    ctx.moveTo(x + 5 * s, y + 9 * s); ctx.lineTo(x + 5 * s, y + 15 * s); ctx.stroke();
  };
  pigeon(120, 548, 1); pigeon(168, 566, 0.88); pigeon(88, 574, 0.8);
  if (!has('pigeon')) pigeon(210, 552, 0.92);
  lamp(ctx, 36, 500, 0.9, false);
  lamp(ctx, 764, 500, 0.9, false);
  grain(ctx, 107);
}

/* ------------------------------------------------------------------ */
/* 4 — The Botanical Glasshouse                                        */
/* ------------------------------------------------------------------ */
function paintGlasshouse(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#bfe0d8'], [0.5, '#e6efc8'], [1, '#cfe0b0']]);
  glow(ctx, 128, 96, 150, 'rgba(255,240,190,0.9)', 0.8);
  // glass dome ribs
  ctx.strokeStyle = 'rgba(70,110,105,0.55)';
  for (let i = 0; i < 7; i++) {
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-60 + i * 150, 470);
    ctx.quadraticCurveTo(400, -230 + Math.abs(i - 3) * 36, 860 - i * 150, 470);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  for (const [y, sag] of [[92, 66], [176, 52], [268, 38]]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(400, y + sag, 800, y); ctx.stroke();
  }
  // a tinted pane (difference)
  if (has('pane')) {
    ctx.fillStyle = 'rgba(240,170,90,0.4)';
    ctx.beginPath();
    ctx.moveTo(508, 108); ctx.lineTo(622, 92); ctx.lineTo(640, 196); ctx.lineTo(524, 214);
    ctx.closePath(); ctx.fill();
  }
  // far foliage
  blob(ctx, 90, 430, 150, 110, '#7fae72', 0.2, 201);
  blob(ctx, 720, 424, 160, 118, '#74a468', 0.2, 203);
  blob(ctx, 400, 452, 230, 92, '#8ab87c', 0.2, 205);
  tree(ctx, 108, 478, 1.18, '#5d9455', '#5a4632', 207);
  tree(ctx, 700, 484, 1.28, '#548c4e', '#5a4632', 209);
  // ground path
  wash(ctx, 0, 478, 800, 122, [[0, '#9ab87a'], [1, '#77985c']]);
  ctx.fillStyle = '#e2d3ac';
  ctx.beginPath();
  ctx.moveTo(330, 600); ctx.lineTo(384, 486); ctx.lineTo(430, 486); ctx.lineTo(500, 600);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,96,60,0.4)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    const y = 506 + i * 26;
    ctx.beginPath(); ctx.moveTo(384 - i * 13, y); ctx.lineTo(432 + i * 16, y); ctx.stroke();
  }
  // fountain (difference: water stopped in the twin)
  const fx = 406;
  ctx.fillStyle = '#b8c4c2';
  ctx.beginPath(); ctx.ellipse(fx, 500, 92, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8fd0d8';
  ctx.beginPath(); ctx.ellipse(fx, 494, 80, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(fx, 500, 92, 24, 0, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = '#a8b8b4';
  ctx.fillRect(fx - 10, 428, 20, 66);
  ctx.beginPath(); ctx.ellipse(fx, 430, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(fx - 5, 392, 10, 36);
  ctx.beginPath(); ctx.ellipse(fx, 392, 24, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.arc(fx, 378, 8, 0, Math.PI * 2); ctx.fill();
  if (!has('fountain')) {
    ctx.strokeStyle = 'rgba(190,235,245,0.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    for (const dx of [-58, -34, 34, 58]) {
      ctx.beginPath();
      ctx.moveTo(fx, 380);
      ctx.quadraticCurveTo(fx + dx * 0.7, 404, fx + dx, 486);
      ctx.stroke();
    }
    for (const dx of [-24, 24]) {
      ctx.beginPath();
      ctx.moveTo(fx, 380);
      ctx.quadraticCurveTo(fx + dx, 396, fx + dx * 1.5, 424);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    const r = rng(211);
    for (let i = 0; i < 26; i++) {
      ctx.beginPath(); ctx.arc(fx - 74 + r() * 148, 484 + r() * 16, 1.6 + r() * 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  // giant bloom (difference: colour)
  const bloom = has('bloom') ? '#8a6ac9' : '#e86a92';
  ctx.strokeStyle = '#4e7a45'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(196, 540); ctx.quadraticCurveTo(186, 440, 200, 356); ctx.stroke();
  ctx.fillStyle = '#5d9455';
  ctx.beginPath(); ctx.ellipse(168, 452, 40, 15, -0.55, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(232, 478, 42, 15, 0.5, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.ellipse(200 + Math.cos(a) * 42, 318 + Math.sin(a) * 42, 40, 21, a, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.ellipse(200 + Math.cos(a) * 34, 318 + Math.sin(a) * 34 - 5, 24, 9, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f4c95d';
  ctx.beginPath(); ctx.arc(200, 318, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d99a35';
  const rd = rng(213);
  for (let i = 0; i < 22; i++) {
    const a = rd() * Math.PI * 2, rr = rd() * 20;
    ctx.beginPath(); ctx.arc(200 + Math.cos(a) * rr, 318 + Math.sin(a) * rr, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  // monstera leaves right
  for (const [lx2, ly2, s, rot] of [[624, 420, 1.15, -0.5], [676, 462, 0.95, 0.35], [588, 478, 0.85, -0.95]]) {
    ctx.save(); ctx.translate(lx2, ly2); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#3f7a4a';
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 52, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8ab87c';
    for (const dy of [-30, -8, 16]) {
      ctx.beginPath(); ctx.ellipse(-30, dy, 16, 5.4, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(30, dy + 8, 16, 5.4, -0.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(230,245,210,0.55)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 50); ctx.stroke();
    ctx.restore();
  }
  // hanging pots (difference: one pot missing)
  const pots = [[262, 168], [400, 128], [540, 168]];
  pots.forEach(([px, py], i) => {
    if (has('pot') && i === 2) return;
    ctx.strokeStyle = 'rgba(70,90,60,0.8)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(px, py - 74); ctx.lineTo(px - 20, py); ctx.moveTo(px, py - 74); ctx.lineTo(px + 20, py); ctx.stroke();
    blob(ctx, px, py - 16, 40, 26, '#5d9455', 0.26, 220 + i * 7);
    ctx.strokeStyle = '#4e7a45'; ctx.lineWidth = 3;
    for (const dx of [-26, -8, 12, 28]) {
      ctx.beginPath(); ctx.moveTo(px + dx, py - 4);
      ctx.quadraticCurveTo(px + dx * 1.25, py + 30, px + dx * 0.9, py + 52 + Math.abs(dx));
      ctx.stroke();
    }
    ctx.fillStyle = '#b5542d';
    ctx.beginPath();
    ctx.moveTo(px - 26, py); ctx.lineTo(px + 26, py); ctx.lineTo(px + 18, py + 34); ctx.lineTo(px - 18, py + 34);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(px - 29, py - 7, 58, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  });
  // flower beds
  const bed = (x0, colors, seed) => {
    const r2 = rng(seed);
    blob(ctx, x0 + 80, 556, 104, 34, '#6e9a58', 0.14, seed);
    for (let i = 0; i < 11; i++) {
      flower(ctx, x0 + 8 + r2() * 150, 548 + r2() * 30, 0.72 + r2() * 0.3, colors[i % colors.length]);
    }
  };
  bed(36, ['#e86a92', '#f4a259', '#f6ead2'], 231);
  bed(576, ['#8a6ac9', '#e86a92', '#f4c95d'], 233);
  // watering can (difference: colour)
  const can = has('can') ? '#c9862d' : '#3f8a8a';
  ctx.fillStyle = can;
  ctx.beginPath();
  ctx.moveTo(298, 548); ctx.lineTo(356, 548); ctx.lineTo(348, 592); ctx.lineTo(306, 592);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = can; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(302, 556); ctx.quadraticCurveTo(268, 540, 258, 514); ctx.stroke();
  ctx.beginPath(); ctx.arc(327, 540, 24, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = can;
  ctx.beginPath(); ctx.ellipse(256, 510, 13, 8, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(298, 548); ctx.lineTo(356, 548); ctx.lineTo(348, 592); ctx.lineTo(306, 592);
  ctx.closePath(); ctx.stroke();
  // butterfly (difference: absent in the twin)
  if (!has('butterfly')) {
    const bx = 486, by = 262;
    ctx.fillStyle = '#e8862d';
    for (const sgn of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(bx + sgn * 20, by - 12, 22, 14, sgn * -0.55, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(bx + sgn * 16, by + 12, 17, 11, sgn * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#33243e';
      ctx.beginPath(); ctx.arc(bx + sgn * 26, by - 16, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8862d';
    }
    ctx.fillStyle = '#33243e';
    ctx.beginPath(); ctx.ellipse(bx, by, 5, 19, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33243e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx, by - 18); ctx.quadraticCurveTo(bx - 12, by - 34, bx - 18, by - 36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx, by - 18); ctx.quadraticCurveTo(bx + 12, by - 34, bx + 18, by - 36); ctx.stroke();
  }
  // frog on a lily pad (difference: absent)
  if (!has('frog')) {
    ctx.fillStyle = '#4e8a4a';
    ctx.beginPath(); ctx.ellipse(512, 514, 34, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6ab04c';
    ctx.beginPath(); ctx.ellipse(512, 500, 17, 12, 0, 0, Math.PI * 2); ctx.fill();
    for (const dx of [-9, 9]) {
      ctx.beginPath(); ctx.arc(512 + dx, 488, 6.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f6ead2';
      ctx.beginPath(); ctx.arc(512 + dx, 488, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b2030';
      ctx.beginPath(); ctx.arc(512 + dx, 488, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6ab04c';
    }
    ctx.strokeStyle = '#3f7a3a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(512, 502, 8, 0.25, Math.PI - 0.25); ctx.stroke();
  }
  grain(ctx, 109);
}

/* ------------------------------------------------------------------ */
/* 5 — The Night Train                                                 */
/* ------------------------------------------------------------------ */
function paintStation(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 430, [[0, '#141a38'], [0.6, '#27335e'], [1, '#3d4470']]);
  stars(ctx, 110, 301, 330);
  // moon (difference: crescent in the twin)
  glow(ctx, 668, 92, 92, 'rgba(246,234,200,0.75)', 0.75);
  ctx.fillStyle = '#f6ead2';
  ctx.beginPath(); ctx.arc(668, 92, 33, 0, Math.PI * 2); ctx.fill();
  if (has('moon')) {
    ctx.fillStyle = '#1b2247';
    ctx.beginPath(); ctx.arc(686, 80, 29, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(190,170,140,0.5)';
    ctx.beginPath(); ctx.arc(656, 82, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(680, 106, 5, 0, Math.PI * 2); ctx.fill();
  }
  cloud(ctx, 180, 84, 0.85, 'rgba(70,84,128,0.85)', 303);
  cloud(ctx, 470, 60, 0.62, 'rgba(62,76,120,0.8)', 305);
  hill(ctx, 356, 52, '#232c52', 307);
  // station building
  ctx.fillStyle = '#4a3a58'; ctx.fillRect(36, 238, 300, 196);
  ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(252, 238, 84, 196);
  ctx.fillStyle = '#33243e';
  ctx.beginPath();
  ctx.moveTo(22, 242); ctx.lineTo(186, 168); ctx.lineTo(350, 242);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#f6ead2';
  ctx.fillRect(96, 256, 180, 40);
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 4; ctx.strokeRect(96, 256, 180, 40);
  text(ctx, 'TWINLIGHT', 186, 277, 27, '#4a3650');
  // platform sign (difference: platform number)
  ctx.fillStyle = '#27335e';
  ctx.fillRect(392, 196, 86, 64);
  ctx.strokeStyle = '#e8c877'; ctx.lineWidth = 3.4; ctx.strokeRect(392, 196, 86, 64);
  text(ctx, has('platform') ? '3' : '2', 435, 222, 38, '#f6ead2');
  text(ctx, 'PLATFORM', 435, 248, 12.5, '#c9d4ee', 'center', 700, 'Verdana, sans-serif');
  ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(435, 260); ctx.lineTo(435, 434); ctx.stroke();
  // station clock (difference: the time)
  clockFace(ctx, 186, 348, 34, has('clock') ? 0.5 : 5.76, has('clock') ? 3.6 : 0.0);
  for (let i = 0; i < 3; i++) windowPane(ctx, 62 + i * 44, 322, 30, 52, i !== 1);
  windowPane(ctx, 268, 322, 34, 52, true);
  // canopy
  ctx.fillStyle = '#3a2c4a';
  ctx.beginPath();
  ctx.moveTo(336, 300); ctx.lineTo(800, 262); ctx.lineTo(800, 292); ctx.lineTo(336, 332);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(232,200,119,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(336, 332); ctx.lineTo(800, 292); ctx.stroke();
  for (const px of [520, 660, 782]) {
    ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(px, 434); ctx.lineTo(px, 306 - (px - 336) * 0.086); ctx.stroke();
  }
  // the train (differences: one dark window, steam)
  const ty = 434;
  ctx.fillStyle = '#7d2e35';
  ctx.beginPath();
  ctx.moveTo(356, ty); ctx.lineTo(356, ty - 96);
  ctx.quadraticCurveTo(356, ty - 118, 386, ty - 118);
  ctx.lineTo(800, ty - 118); ctx.lineTo(800, ty);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#93383f'; ctx.fillRect(356, ty - 118, 444, 26);
  ctx.fillStyle = '#e8c877'; ctx.fillRect(356, ty - 34, 444, 7);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(356, ty); ctx.lineTo(356, ty - 96);
  ctx.quadraticCurveTo(356, ty - 118, 386, ty - 118);
  ctx.lineTo(800, ty - 118);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const wx = 392 + i * 68;
    const lit = !(has('trainwindow') && i === 3);
    windowPane(ctx, wx, ty - 84, 46, 42, lit);
    if (lit && i % 2 === 0) {
      ctx.fillStyle = 'rgba(74,54,80,0.75)';
      ctx.beginPath(); ctx.arc(wx + 23, ty - 56, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(wx + 23, ty - 40, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#33243e';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.arc(392 + i * 62, ty + 12, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a5f73';
    ctx.beginPath(); ctx.arc(392 + i * 62, ty + 12, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#33243e';
  }
  if (!has('steam')) {
    cloud(ctx, 372, 268, 0.72, 'rgba(238,240,248,0.88)', 311);
    cloud(ctx, 330, 226, 0.55, 'rgba(226,230,244,0.8)', 313);
    cloud(ctx, 296, 192, 0.4, 'rgba(214,220,238,0.7)', 315);
  } else {
    cloud(ctx, 372, 268, 0.6, 'rgba(238,240,248,0.75)', 311);
  }
  // platform + tracks
  wash(ctx, 0, 434, 800, 166, [[0, '#5a4a63'], [1, '#3c3049']]);
  ctx.fillStyle = '#e8c877'; ctx.fillRect(0, 446, 800, 5);
  ctx.strokeStyle = 'rgba(20,16,32,0.5)'; ctx.lineWidth = 3;
  for (let x = 0; x < 800; x += 52) { ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x - 14, 600); ctx.stroke(); }
  // bench, suitcases (difference: case colour), cat (difference: gone)
  ctx.fillStyle = '#6e4630';
  ctx.fillRect(96, 500, 170, 12);
  ctx.fillRect(96, 472, 170, 10);
  ctx.fillRect(104, 482, 10, 18); ctx.fillRect(248, 482, 10, 18);
  ctx.fillRect(106, 512, 12, 36); ctx.fillRect(244, 512, 12, 36);
  if (!has('cat')) cat(ctx, 196, 500, 0.95, '#e8e0d0');
  const caseCol = has('suitcase') ? '#3f7a7a' : '#b5542d';
  ctx.fillStyle = caseCol;
  ctx.fillRect(300, 492, 64, 46);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(300, 492, 64, 46);
  ctx.strokeStyle = '#5d3a26'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(318, 492); ctx.quadraticCurveTo(332, 472, 346, 492); ctx.stroke();
  ctx.fillStyle = 'rgba(246,234,210,0.85)';
  ctx.fillRect(300, 510, 64, 7);
  ctx.fillStyle = '#46618a'; ctx.fillRect(312, 444, 46, 48);
  ctx.strokeStyle = INK; ctx.strokeRect(312, 444, 46, 48);
  ctx.fillStyle = '#e8c877'; ctx.fillRect(330, 444, 9, 48);
  // waiting travellers (the same in both pictures)
  const traveller = (x, y, coat, hat) => {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(x, y + 4, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(x - 17, y); ctx.lineTo(x - 12, y - 74); ctx.quadraticCurveTo(x, y - 86, x + 12, y - 74);
    ctx.lineTo(x + 17, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c39a';
    ctx.beginPath(); ctx.arc(x, y - 96, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hat;
    ctx.beginPath(); ctx.ellipse(x, y - 106, 21, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 12, y - 124, 24, 19);
    ctx.fillStyle = '#f2e7d5'; ctx.fillRect(x - 4, y - 78, 8, 26);
  };
  traveller(470, 556, '#3f5a72', '#33243e');
  traveller(652, 560, '#7d3b4a', '#5d3a26');
  // lamps (difference: one lamp dark)
  lamp(ctx, 52, 548, 1.0, true);
  lamp(ctx, 560, 548, 1.0, !has('lamp'));
  lamp(ctx, 744, 548, 1.0, true);
  stationDetail(ctx);
  grain(ctx, 113);
}

/* ------------------------------------------------------------------ */
/* 6 — Harbour Festival, finale                                        */
/* ------------------------------------------------------------------ */
function paintFestival(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 420, [[0, '#191238'], [0.55, '#3a2a63'], [1, '#7d4a72']]);
  stars(ctx, 130, 401, 320);
  glow(ctx, 96, 82, 80, 'rgba(246,234,200,0.7)', 0.7);
  ctx.fillStyle = '#f6ead2';
  ctx.beginPath(); ctx.arc(96, 82, 29, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(190,170,140,0.5)';
  ctx.beginPath(); ctx.arc(86, 74, 6, 0, Math.PI * 2); ctx.fill();
  // fireworks (difference: colour and shape)
  const firework = (x, y, color, seed, rays = 14) => {
    const r = rng(seed);
    ctx.strokeStyle = color; ctx.lineCap = 'round';
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2 + r() * 0.14;
      const len = 44 + r() * 30;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12);
      ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * (len + 7), y + Math.sin(a) * (len + 7), 3.2, 0, Math.PI * 2); ctx.fill();
    }
    glow(ctx, x, y, 66, color, 0.4);
  };
  firework(300, 118, has('firework') ? '#7fd0c9' : '#f28ab2', 403, has('firework') ? 10 : 15);
  firework(560, 84, '#f4c95d', 405, 12);
  firework(690, 168, '#9ab8f2', 407, 11);
  // promenade the fair stands on
  wash(ctx, 0, 418, 800, 76, [[0, '#4a3566'], [1, '#37254e']]);
  ctx.strokeStyle = 'rgba(232,200,119,0.28)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(800, 420); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,14,38,0.4)';
  for (let x = 24; x < 800; x += 56) { ctx.beginPath(); ctx.moveTo(x, 424); ctx.lineTo(x - 10, 492); ctx.stroke(); }
  // ferris wheel (differences: one cabin colour, one cabin missing)
  const wx = 196, wy = 300, wr = 148;
  ctx.strokeStyle = '#2e2450'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(wx - 84, 486); ctx.lineTo(wx, wy); ctx.lineTo(wx + 84, 486); ctx.stroke();
  ctx.strokeStyle = '#c9b8e8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(wx, wy, wr * 0.72, 0, Math.PI * 2); ctx.stroke();
  const cabinCols = ['#e86a92', '#f4c95d', '#7fd0c9', '#9ab8f2', '#f28a5a', '#b48ae8', '#8ad08a', '#e86a92'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const cx = wx + Math.cos(a) * wr, cy = wy + Math.sin(a) * wr;
    ctx.strokeStyle = 'rgba(201,184,232,0.75)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(cx, cy); ctx.stroke();
    if (has('cabin') && i === 5) continue;
    const col = has('cabinc') && i === 1 ? '#7fd0c9' : cabinCols[i];
    glow(ctx, cx, cy + 14, 30, 'rgba(255,224,160,0.65)', 0.55);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx - 17, cy + 4); ctx.lineTo(cx + 17, cy + 4); ctx.lineTo(cx + 13, cy + 30); ctx.lineTo(cx - 13, cy + 30);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#ffe9ad'; ctx.fillRect(cx - 10, cy + 10, 20, 11);
    ctx.fillStyle = '#33243e';
    ctx.beginPath(); ctx.moveTo(cx - 19, cy + 4); ctx.lineTo(cx, cy - 9); ctx.lineTo(cx + 19, cy + 4); ctx.closePath(); ctx.fill();
  }
  glow(ctx, wx, wy, 40, 'rgba(255,224,160,0.9)', 0.8);
  ctx.fillStyle = '#ffe9ad';
  ctx.beginPath(); ctx.arc(wx, wy, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // carousel (difference: a horse changed colour)
  const cx0 = 560;
  ctx.fillStyle = '#5d3a5e'; ctx.fillRect(cx0 - 118, 452, 236, 20);
  ctx.fillStyle = '#e8c877'; ctx.fillRect(cx0 - 118, 452, 236, 5);
  ctx.fillStyle = '#8a6238'; ctx.fillRect(cx0 - 9, 300, 18, 156);
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? '#f6ead2' : '#c24b6a';
    ctx.beginPath();
    ctx.moveTo(cx0, 246);
    ctx.lineTo(cx0 - 138 + i * 34.5, 322);
    ctx.lineTo(cx0 - 138 + (i + 1) * 34.5, 322);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx0 - 138, 322); ctx.lineTo(cx0, 246); ctx.lineTo(cx0 + 138, 322); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const bx = cx0 - 122 + i * 35;
    glow(ctx, bx, 330, 17, 'rgba(255,224,160,0.85)', 0.8);
    ctx.fillStyle = '#ffe9ad';
    ctx.beginPath(); ctx.arc(bx, 330, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#f4c95d';
  ctx.beginPath(); ctx.arc(cx0, 240, 10, 0, Math.PI * 2); ctx.fill();
  const horse = (x, y, s, body, mane) => {
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x, 452); ctx.stroke();
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(x, y, 34 * s, 17 * s, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 24 * s, y - 8 * s);
    ctx.quadraticCurveTo(x + 44 * s, y - 34 * s, x + 56 * s, y - 30 * s);
    ctx.quadraticCurveTo(x + 62 * s, y - 18 * s, x + 48 * s, y - 14 * s);
    ctx.quadraticCurveTo(x + 38 * s, y - 4 * s, x + 30 * s, y + 6 * s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.moveTo(x + 30 * s, y - 26 * s);
    ctx.quadraticCurveTo(x + 18 * s, y - 8 * s, x + 26 * s, y + 10 * s);
    ctx.quadraticCurveTo(x + 36 * s, y - 6 * s, x + 40 * s, y - 24 * s);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = body; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 24 * s, y + 10 * s); ctx.quadraticCurveTo(x - 36 * s, y + 28 * s, x - 28 * s, y + 42 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 22 * s, y + 10 * s); ctx.quadraticCurveTo(x + 38 * s, y + 24 * s, x + 46 * s, y + 20 * s); ctx.stroke();
    ctx.strokeStyle = mane; ctx.lineWidth = 6 * s;
    ctx.beginPath(); ctx.moveTo(x - 33 * s, y - 6 * s); ctx.quadraticCurveTo(x - 50 * s, y + 8 * s, x - 44 * s, y + 30 * s); ctx.stroke();
    ctx.fillStyle = '#33243e';
    ctx.beginPath(); ctx.arc(x + 50 * s, y - 24 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c24b6a';
    ctx.fillRect(x - 13 * s, y - 17 * s, 26 * s, 13 * s);
  };
  horse(cx0 - 76, 398, 0.92, '#f2e7d5', '#c9862d');
  horse(cx0 + 6, 386, 1.0, has('horse') ? '#9ab8f2' : '#e8b8c9', '#7d4a72');
  horse(cx0 + 84, 402, 0.86, '#d9c9a8', '#46618a');
  // harbour water + boats with lanterns (difference: one lantern dark)
  sea(ctx, 486, '#3d2f66', '#1c1740', 409);
  boat(ctx, 120, 536, 0.78, '#5d3a5e', '#e9dcc2');
  boat(ctx, 700, 548, 0.66, '#3f4a72', '#f2cfc0');
  const lantern = (x, y, lit) => {
    if (lit) glow(ctx, x, y, 34, 'rgba(255,205,110,0.9)', 0.85);
    ctx.fillStyle = lit ? '#ffd98a' : '#4a4a63';
    ctx.beginPath(); ctx.ellipse(x, y, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c24b3f'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.stroke();
  };
  lantern(120, 486, true);
  lantern(700, 506, !has('lantern'));
  // string lights across the top (difference: a stretch turned blue)
  const stringLights = (x0, y0, x1, y1, sag, blueFrom) => {
    ctx.strokeStyle = 'rgba(240,230,210,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
    ctx.stroke();
    const cols = ['#ffd98a', '#f28ab2', '#7fd0c9', '#f4c95d', '#9ab8f2'];
    for (let i = 1; i < 12; i++) {
      const t = i / 12;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
      const col = blueFrom !== null && i >= blueFrom && i < blueFrom + 4 ? '#5a8af2' : cols[i % cols.length];
      glow(ctx, x, y + 9, 15, 'rgba(255,224,160,0.6)', 0.55);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y + 9, 5.2, 0, Math.PI * 2); ctx.fill();
    }
  };
  stringLights(24, 196, 392, 150, 66, has('lights') ? 5 : null);
  stringLights(430, 150, 788, 206, 60, null);
  // bunting (difference: flags missing in the twin)
  ctx.strokeStyle = 'rgba(240,230,210,0.6)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(356, 452); ctx.quadraticCurveTo(560, 512, 764, 452); ctx.stroke();
  const flagCols = ['#e86a92', '#f4c95d', '#7fd0c9', '#9ab8f2', '#f28a5a'];
  for (let i = 0; i < 11; i++) {
    if (has('bunting') && i >= 4 && i <= 6) continue;
    const t = (i + 0.5) / 11;
    const x = 356 + t * 408;
    const y = 452 + Math.sin(t * Math.PI) * 30;
    ctx.fillStyle = flagCols[i % flagCols.length];
    ctx.beginPath();
    ctx.moveTo(x - 13, y); ctx.lineTo(x + 13, y); ctx.lineTo(x, y + 26);
    ctx.closePath(); ctx.fill();
  }
  festivalDetail(ctx);
  grain(ctx, 127);
}

export const LEVELS = [
  {
    id: 'cove', name: 'Lighthouse Cove', sub: 'Dusk over Gullwater Bay', time: 150, hints: 3,
    paint: paintCove,
    diffs: [
      { id: 'sun', x: 168, y: 310, r: 52, label: 'the sun has sunk lower and reddened' },
      { id: 'lamp', x: 648, y: 190, r: 44, label: 'the lighthouse lamp is dark' },
      { id: 'stripes', x: 648, y: 272, r: 46, label: 'a red stripe is missing from the tower' },
      { id: 'sail', x: 530, y: 468, r: 46, label: 'the sail changed colour' },
      { id: 'window', x: 80, y: 390, r: 40, label: 'a cottage window went dark' },
      { id: 'birds', x: 486, y: 118, r: 52, spots: [[300, 158]], label: 'two birds have flown away' },
      { id: 'cat', x: 252, y: 492, r: 42, label: 'the pier cat is gone' },
    ],
  },
  {
    id: 'workshop', name: "The Clockmaker's Workshop", sub: 'Every clock tells a different hour', time: 150, hints: 3,
    paint: paintWorkshop,
    diffs: [
      { id: 'hands', x: 125, y: 178, r: 52, label: 'the grandfather clock shows another hour' },
      { id: 'pendulum', x: 125, y: 404, r: 36, label: 'the pendulum bob turned silver' },
      { id: 'moon', x: 676, y: 128, r: 44, label: 'the moon became a crescent' },
      { id: 'gear', x: 352, y: 196, r: 46, label: 'a gear is missing from the wall' },
      { id: 'book', x: 330, y: 282, r: 40, label: 'a book spine changed colour' },
      { id: 'shade', x: 302, y: 358, r: 42, label: 'the lamp shade changed colour' },
      { id: 'teapot', x: 560, y: 404, r: 44, label: 'the teapot is gone' },
    ],
  },
  {
    id: 'market', name: 'Market Street', sub: 'Morning, and the stalls are opening', time: 165, hints: 3,
    paint: paintMarket,
    diffs: [
      { id: 'tower', x: 393, y: 178, r: 42, label: 'the tower clock shows another hour' },
      { id: 'awning', x: 152, y: 346, r: 52, spots: [[52, 346]], label: 'the bakery awning turned green' },
      { id: 'sign', x: 102, y: 348, r: 40, label: 'the pretzel sign became a star' },
      { id: 'shutters', x: 475, y: 282, r: 46, spots: [[546, 282], [590, 282]], label: 'the shutters changed colour' },
      { id: 'tulips', x: 545, y: 462, r: 52, spots: [[608, 462], [488, 462]], label: 'the tulips changed colour' },
      { id: 'balloon', x: 700, y: 272, r: 42, label: 'a balloon is missing' },
      { id: 'pigeon', x: 210, y: 552, r: 40, label: 'a pigeon has wandered off' },
    ],
  },
  {
    id: 'glasshouse', name: 'The Botanical Glasshouse', sub: 'Warm air, green light, quiet water', time: 165, hints: 3,
    paint: paintGlasshouse,
    diffs: [
      { id: 'bloom', x: 200, y: 318, r: 66, label: 'the great bloom changed colour' },
      { id: 'fountain', x: 406, y: 432, r: 58, label: 'the fountain has stopped' },
      { id: 'pot', x: 540, y: 168, r: 50, label: 'a hanging pot is missing' },
      { id: 'pane', x: 602, y: 138, r: 52, label: 'a glass pane turned amber' },
      { id: 'can', x: 312, y: 556, r: 50, label: 'the watering can changed colour' },
      { id: 'butterfly', x: 486, y: 262, r: 44, label: 'the butterfly is gone' },
      { id: 'frog', x: 512, y: 500, r: 42, label: 'the frog has hopped away' },
    ],
  },
  {
    id: 'station', name: 'The Night Train', sub: 'Platform two, eleven fifty-eight', time: 180, hints: 3,
    paint: paintStation,
    diffs: [
      { id: 'moon', x: 668, y: 92, r: 48, label: 'the moon became a crescent' },
      { id: 'platform', x: 435, y: 228, r: 48, label: 'the platform number changed' },
      { id: 'clock', x: 186, y: 348, r: 46, label: 'the station clock shows another hour' },
      { id: 'trainwindow', x: 619, y: 371, r: 44, label: 'a carriage window went dark' },
      { id: 'steam', x: 326, y: 226, r: 56, label: 'most of the steam has drifted away' },
      { id: 'suitcase', x: 332, y: 514, r: 46, label: 'the suitcase changed colour' },
      { id: 'cat', x: 196, y: 484, r: 42, label: 'the bench cat is gone' },
      { id: 'lamp', x: 584, y: 468, r: 44, label: 'a platform lamp is dark' },
    ],
  },
  {
    id: 'festival', name: 'Harbour Festival', sub: 'The finale: fireworks over the water', time: 180, hints: 3,
    paint: paintFestival,
    diffs: [
      { id: 'firework', x: 300, y: 118, r: 62, label: 'the great firework changed colour' },
      { id: 'cabinc', x: 251, y: 450, r: 44, label: 'a ferris cabin changed colour' },
      { id: 'cabin', x: 140, y: 176, r: 46, label: 'a ferris cabin is missing' },
      { id: 'horse', x: 566, y: 386, r: 54, label: 'a carousel horse changed colour' },
      { id: 'lights', x: 215, y: 212, r: 56, spots: [[262, 198], [172, 218]], label: 'a stretch of string lights turned blue' },
      { id: 'bunting', x: 560, y: 482, r: 52, label: 'three bunting flags are missing' },
      { id: 'lantern', x: 700, y: 506, r: 40, label: 'a boat lantern is dark' },
    ],
  },
];
