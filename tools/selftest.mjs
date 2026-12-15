// Twinlight Atelier — structural self-test (node tools/selftest.mjs).
// Checks every picture: enough differences, unique ids, click targets
// inside the painting and far enough apart to click unambiguously,
// and that each painter runs against a recording stub context.
import { LEVELS } from '../game/src/scenes.js';

let passed = 0, failed = 0;
function check(name, ok) {
  if (ok) { passed++; } else { failed++; console.error('FAIL', name); }
}

function stubCtx() {
  const gradient = { addColorStop() {} };
  const target = {
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    measureText: () => ({ width: 40 }),
    save() {}, restore() {}, beginPath() {}, closePath() {},
    moveTo() {}, lineTo() {}, quadraticCurveTo() {}, arc() {}, arcTo() {},
    ellipse() {}, rect() {}, fill() {}, stroke() {}, clip() {},
    fillRect() {}, strokeRect() {}, fillText() {}, drawImage() {},
    translate() {}, rotate() {}, scale() {},
  };
  return new Proxy(target, {
    get(obj, prop) { return prop in obj ? obj[prop] : undefined; },
    set() { return true; },
  });
}

check('six pictures', LEVELS.length === 6);
for (const level of LEVELS) {
  check(level.id + ': at least 7 differences', level.diffs.length >= 7);
  const ids = new Set(level.diffs.map((d) => d.id));
  check(level.id + ': unique diff ids', ids.size === level.diffs.length);
  for (const d of level.diffs) {
    check(level.id + '/' + d.id + ': target inside painting',
      d.x > 0 && d.x < 800 && d.y > 0 && d.y < 600 && d.r >= 34);
    check(level.id + '/' + d.id + ': has a label', typeof d.label === 'string' && d.label.length > 8);
  }
  for (let i = 0; i < level.diffs.length; i++) {
    for (let j = i + 1; j < level.diffs.length; j++) {
      const a = level.diffs[i], b = level.diffs[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      check(level.id + ': ' + a.id + ' vs ' + b.id + ' separable', dist > 44);
    }
  }
  let painted = true;
  try {
    level.paint(stubCtx(), new Set());
    level.paint(stubCtx(), new Set(level.diffs.map((d) => d.id)));
  } catch (err) {
    painted = false;
    console.error(level.id, err);
  }
  check(level.id + ': painter runs both twins', painted);
  check(level.id + ': timer and hints sane', level.time >= 120 && level.hints === 3);
}
console.log('selftest: ' + passed + ' passed, ' + failed + ' failed');
process.exitCode = failed ? 1 : 0;
