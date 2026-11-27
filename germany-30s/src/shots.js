// GERMANY: TOGETHER AGAIN : the shot list (Paper Atlas, people WITH faces). Everything is cut paper.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

// ── a simplified Germany (lon, lat → page px) ──
const px = (lon, lat) => [120 + (lon - 5.8) * 92, 300 + (55.2 - lat) * 138];
const DE = [[7.0, 53.3], [8.0, 53.6], [8.6, 53.9], [9.0, 54.8], [9.9, 54.8], [10.9, 54.0], [11.5, 54.1], [12.5, 54.4], [13.6, 54.5], [14.2, 53.9], [14.4, 53.3], [14.1, 52.8], [14.7, 52.1], [14.8, 51.0], [14.3, 50.9], [12.9, 50.4], [12.1, 50.3], [12.5, 49.7], [13.4, 49.0], [13.8, 48.7], [13.0, 48.3], [12.8, 47.6], [13.0, 47.5], [11.1, 47.4], [10.2, 47.3], [9.6, 47.5], [8.6, 47.6], [7.6, 47.6], [7.6, 48.1], [8.2, 48.9], [6.4, 49.2], [6.4, 49.5], [6.1, 50.1], [6.4, 50.3], [6.0, 50.8], [6.1, 51.2], [5.9, 51.8], [6.7, 51.9], [7.0, 52.3], [7.1, 52.6], [7.2, 53.0]].map(([a, b]) => px(a, b));
// the 16 state capitals
const CAPS = [[10.13, 54.32], [9.99, 53.55], [11.41, 53.63], [8.80, 53.08], [9.73, 52.37], [13.40, 52.52], [13.06, 52.39], [11.63, 52.12], [6.77, 51.23], [11.03, 50.98], [13.74, 51.05], [8.24, 50.08], [8.27, 49.92], [6.99, 49.24], [9.18, 48.78], [11.58, 48.14]].map(([a, b]) => px(a, b));
const BERLIN = px(13.40, 52.52), MAINZ = px(8.27, 49.92), MUNICH = px(11.58, 48.14);
const NIGHT = '#2F3550', BAV = '#4F7FB8';

function deMap(p = 1, o = {}) {
  K.parchment(o.seed || 3);
  ctx.fillStyle = P.sea; ctx.fillRect(-400, -400, W + 800, H + 800);
  ctx.strokeStyle = 'rgba(62,44,30,0.14)'; ctx.lineWidth = 2;
  for (let x = -360; x <= W + 360; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, H + 400); ctx.stroke(); }
  for (let y = -360; y <= H + 360; y += 130) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
  cut(P_poly(DE), P.land, { shadow: 0.8, edge: 6 });
  CAPS.forEach(([x, y], i) => { const q = eob(seg(p, i / 18, i / 18 + 0.15)); if (q > 0) star(x, y, 18 * q, i === 5 ? P.crimson : P.ink); });
}
function star(x, y, r, c) { cut(() => { ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }, c, { shadow: 0.3, edge: 2 }); }

// ── people with faces ──
const SKIN = ['#E3B98F', '#F0CBA4', '#B97F4E', '#D8A877', '#8D5A3A', '#EAC29C'], HAIR = ['#2A1E16', '#8A5A2B', '#D9B26A', '#2A1E16'];
const ROLES = ['worker', 'sailor', 'scholar', 'merchant'];
const person = (x, y, h, i, o = {}) => K.figure({ x, y, h, role: o.role || ROLES[i % 4], dir: o.dir ?? (i % 2 ? 1 : -1), skin: SKIN[i % 6], hair: HAIR[i % 4], mood: o.mood || 'smile', t: o.t || 0, seed: i, arm: o.arm || 0, walk: o.walk });
function sky(seed, sun = 1) { K.parchment(seed); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1500); if (sun) cut(P_circ(830, 380, 85 * sun), '#EFC66A', { shadow: 0.4, edge: 5 }); }
function nightSky(seed) { K.parchment(seed); ctx.save(); ctx.globalAlpha = 0.88; ctx.fillStyle = NIGHT; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); for (let i = 0; i < 40; i++) circle(rnd(i + seed) * W, rnd(i + 40 + seed) * 1100, 2 + rnd(i) * 3, '#E9DCBC'); }
function ground(y, c = P.sepia) { cut(P_rr(-300, y, W + 600, 900, 0), c, { shadow: 0, edge: 0 }); }
function heart(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -20, -40, -80, 0, -40); ctx.bezierCurveTo(40, -80, 70, -20, 0, 30); ctx.closePath(); }, P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }

// ── set pieces ──
/** a wooden screw press; pull 0..1 lowers the platen */
function press(x, y, s, pull) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const WD = '#7A5A34', WL = '#9C7448';
  for (const dx of [-220, 190]) cut(P_rr(dx, -720, 50, 720, 6), WD);
  cut(P_rr(-250, -760, 500, 60, 8), WD); cut(P_rr(-250, -380, 500, 40, 6), WL);
  line([[0, -700], [0, -560 + pull * 60]], P.ink, 22); ctx.save(); ctx.translate(0, -640); ctx.rotate(pull * 1.2 - 0.6); cut(P_rr(-150, -10, 300, 20, 10), WL, { shadow: 0.5, edge: 3 }); ctx.restore();
  cut(P_rr(-150, -560 + pull * 60, 300, 40, 6), '#5E4428');
  cut(P_rr(-170, -340, 340, 30, 4), P.edge); for (let i = 0; i < 5; i++) { rr(-150, -332 + 0, 300, 4, 2); }
  ctx.restore();
}
function book(x, y, s, rot, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-50, -36, 100, 72, 6), c, { shadow: 0.5, edge: 3 }); line([[0, -36], [0, 36]], 'rgba(62,44,30,0.6)', 5); for (const k of [-1, 1]) for (let j = 0; j < 3; j++) line([[k * 12, -16 + j * 14], [k * 40, -16 + j * 14]], P.edge, 3); ctx.restore(); }
/** loaves: kind 0 round, 1 long, 2 pretzel, 3 rye block, 4 braid */
function loaf(x, y, s, kind) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const B = '#C98B4A', BD = '#9C6233';
  if (kind === 0) { cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 70, 50, 0, 0, TAU); }, B); for (const k of [-1, 0, 1]) line([[k * 25 - 12, -25], [k * 25 + 12, 15]], BD, 5); }
  if (kind === 1) { cut(P_rr(-90, -30, 180, 60, 30), '#D9A060'); for (const k of [-1, 0, 1]) line([[k * 45 - 14, -14], [k * 45 + 14, 10]], BD, 5); }
  if (kind === 2) { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = P.edge; ctx.beginPath(); ctx.moveTo(-50, 40); ctx.bezierCurveTo(-110, -10, -60, -70, 0, -20); ctx.bezierCurveTo(60, -70, 110, -10, 50, 40); ctx.moveTo(-50, 40); ctx.lineTo(30, -5); ctx.moveTo(50, 40); ctx.lineTo(-30, -5); ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#8A4E25'; ctx.stroke(); ctx.restore(); for (let k = 0; k < 6; k++) circle(-40 + k * 16, -30 + (k % 2) * 30, 3, P.edge); }
  if (kind === 3) { cut(P_rr(-70, -45, 140, 90, 10), '#6E4630'); for (let k = 0; k < 8; k++) circle(-50 + (k % 4) * 33, -20 + Math.floor(k / 4) * 35, 4, '#C9A35A'); }
  if (kind === 4) { for (let k = 0; k < 4; k++) cut(() => { ctx.beginPath(); ctx.ellipse(-60 + k * 40, (k % 2) * 8, 34, 28, 0.4, 0, TAU); }, k % 2 ? B : '#D9A060', { shadow: 0.4, edge: 3 }); }
  ctx.restore();
}
/** a beer-tent wall in Bavarian blue and white, with bunting */
function tent(t) {
  K.parchment(14); for (let i = -2; i < 14; i++) cut(P_rr(i * 90, -300, 90, 1800, 0), i % 2 ? P.edge : BAV, { shadow: 0, edge: 0 });
  for (let r = 0; r < 2; r++) { ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, 520 + r * 200); ctx.quadraticCurveTo(540, 600 + r * 200, 1130, 520 + r * 200); ctx.stroke();
    for (let k = 0; k < 14; k++) { const u = k / 13, xx = lerp(-50, 1130, u), yy = (1 - u) * (1 - u) * (520 + r * 200) + 2 * u * (1 - u) * (600 + r * 200) + u * u * (520 + r * 200); cut(P_poly([[xx - 30, yy], [xx + 30, yy], [xx, yy + 60 + Math.sin(t * 4 + k) * 5]]), k % 2 ? BAV : P.edge, { shadow: 0.3, edge: 2 }); } }
}
function castle(x, y, s) {
  const WL = '#EDE6D6', WD = '#D6CDB8', RF = '#5A6B7E'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tower = (tx, ty, w, h) => { cut(P_rr(tx - w / 2, ty - h, w, h, 4), WL); cut(P_poly([[tx - w / 2 - 12, ty - h + 4], [tx, ty - h - w * 1.5], [tx + w / 2 + 12, ty - h + 4]]), RF); for (let k = 0; k < Math.floor(h / 90); k++) { rr(tx - 12, ty - h + 40 + k * 90, 24, 44, 12); ctx.fillStyle = 'rgba(62,44,30,0.55)'; ctx.fill(); } };
  cut(P_rr(-260, -330, 420, 330, 4), WD); cut(P_poly([[-280, -326], [-50, -470], [180, -326]]), RF);
  for (let k = 0; k < 5; k++) for (let r = 0; r < 2; r++) { rr(-230 + k * 80, -280 + r * 120, 30, 60, 15); ctx.fillStyle = 'rgba(62,44,30,0.55)'; ctx.fill(); }
  tower(-300, 0, 90, 420); tower(200, 0, 110, 560); tower(330, 0, 70, 300); tower(-120, -330, 60, 180);
  ctx.restore();
}
/** a wall slab; fall 0..1 tips it over around its base */
function slab(x, y, w, h, fall, i) {
  ctx.save(); ctx.translate(x + (i % 2 ? w : 0), y); ctx.rotate((i % 2 ? 1 : -1) * eio(fall) * 1.45); ctx.translate(-(i % 2 ? w : 0), 0);
  cut(P_rr(0, -h, w, h, 6), '#B7B2A6', { shadow: 0.7, edge: 4 });
  const C = [P.crimson, BAV, '#E0782E', P.green, '#F2C14E']; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.strokeStyle = C[(i + k) % 5]; ctx.beginPath(); for (let j = 0; j <= 6; j++) ctx.lineTo(16 + j * (w - 32) / 6, -h * 0.25 - k * 70 + Math.sin(j * 1.7 + i + k) * 20); ctx.stroke(); }
  ctx.restore();
}
function gate(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const C = '#CFC4AA'; cut(P_rr(-300, -360, 600, 70, 4), C); cut(P_rr(-260, -420, 520, 60, 4), C); for (let k = 0; k < 6; k++) cut(P_rr(-280 + k * 104, -290, 40, 290, 4), C); cut(P_rr(-70, -480, 140, 60, 6), '#7E8B5A'); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · sixteen states, in the heart of Europe
  { const sx = Wd('sixteen', 0), eu = Wd('europe', 0);
    add({ id: 'S01', at: 0, cam: [540, 860], zoom: 0.06, note: 'Germany map, 16 capital stars pop, counter; HEART OF EUROPE', draw(lt, d, t) {
      deMap(seg(lt, 0.2, sx + 0.9));
      const n = Math.round(16 * eo(seg(lt, sx - 0.2, sx + 0.9)));
      K.slip(`${n} STATES`, 540, 200, lt > sx - 0.25 ? eob(seg(lt, sx - 0.25, sx + 0.05)) : 0, 0.02, 72);
      if (lt > eu - 0.15) { heart(540, 860, eob(seg(lt, eu - 0.15, eu + 0.2)) * 1.4); K.slip('HEART OF EUROPE', 540, 1470, eob(seg(lt, eu, eu + 0.3)), -0.03, 50); }
      if (lt > sx + 0.4) K.label('BERLIN', BERLIN[0], BERLIN[1] - 40, 30);
    } });
    cue(0.05, 'whoosh'); for (let i = 0; i < 8; i++) cue(sx - 0.1 + i * 0.12, 'pop', { gain: 0.3 }); cue(eu - 0.1, 'sparkle', { dur: 1 }); }

  // 2 · c. 1450, Gutenberg's printing press in Mainz
  { const st = cut_(1), gb = Wd('gutenberg', 1) - st, pr = Wd('printing', 1) - st, mz = Wd('mainz', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'workshop: Gutenberg (bearded, smiling) pulls the press, pages stack up', draw(lt, d, t) {
      K.parchment(6); cut(P_rr(-300, -300, W + 600, 1760, 0), '#CDB58C', { shadow: 0, edge: 0 }); ground(1460, '#7A5A34');
      const pull = lt > pr ? Math.abs(Math.sin((lt - pr) * 3)) : 0;
      press(640, 1460, 1, pull);
      for (let k = 0; k < Math.min(6, Math.floor(Math.max(0, lt - pr) * 3)); k++) cut(P_rr(820, 1440 - k * 14, 180, 12, 2), P.edge, { shadow: 0.3, edge: 2 });
      person(260, 1460, 560, 3, { role: 'scholar', dir: 1, t, mood: lt > pr ? 'grin' : 'smile', arm: 70 });
      ctx.save(); ctx.translate(260, 1460); ctx.scale(560 / 640, 560 / 640); cut(() => { ctx.beginPath(); ctx.moveTo(-30, -500); ctx.quadraticCurveTo(20, -400, 62, -500); ctx.quadraticCurveTo(20, -470, -30, -500); ctx.closePath(); }, '#8A5A2B', { shadow: 0.3, edge: 3 }); ctx.restore();
      K.ribbon('c. 1450', 540, 230, eob(seg(lt, 0.05, 0.4)), 90);
      if (lt > gb - 0.1) K.slip('GUTENBERG', 540, 410, eob(seg(lt, gb - 0.1, gb + 0.2)), -0.03, 56);
      if (lt > mz - 0.1) K.slip('MAINZ', 840, 560, eob(seg(lt, mz - 0.1, mz + 0.2)), 0.04, 46);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + gb - 0.1, 'pop'); for (let i = 0; i < 4; i++) cue(st + pr + i * 1.05, 'thud', { gain: 0.45 }); cue(st + mz - 0.1, 'pop', { gain: 0.5 }); }

  // 3 · and soon books were everywhere
  { const st = cut_(2), ev = Wd('everywhere', 2) - st;
    const R = [[-60, 300], [300, 120], [1140, 260], [1150, 900], [940, 1500], [80, 1400], [-80, 820], [540, 80]];
    add({ id: 'S03', at: st, cam: [540, 860], zoom: -0.08, note: 'books fly out from Mainz along crimson routes across the map', draw(lt, d, t) {
      deMap(1, { seed: 7 });
      R.forEach(([x, y], i) => { const p = eio(seg(lt, 0.05 + i * 0.07, 0.9 + i * 0.07)); if (p <= 0) return; const h = K.dashedRoute([MAINZ, [lerp(MAINZ[0], x, 0.5), lerp(MAINZ[1], y, 0.5) - 60], [x, y]], p); book(h[0], h[1], 0.7, Math.sin(t * 3 + i) * 0.2, [P.crimson, P.royal, P.green, P.wine][i % 4]); });
      circle(MAINZ[0], MAINZ[1], 14, P.ink); K.slip('MAINZ', MAINZ[0] - 40, MAINZ[1] + 70, 1, -0.03, 36);
      if (lt > ev - 0.15) K.slip('BOOKS FOR EVERYONE', 540, 200, eob(seg(lt, ev - 0.15, ev + 0.15)), 0.02, 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + ev - 0.1, 'pop'); }

  // 4 · 3,000+ kinds of bread
  { const st = cut_(3), th = Wd('three', 3) - st, br = Wd('bread', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'bakery shelves fill with loaves + pretzels, a happy baker', draw(lt, d, t) {
      K.parchment(9); cut(P_rr(-300, -300, W + 600, 1760, 0), '#D9C49A', { shadow: 0, edge: 0 });
      for (let r = 0; r < 3; r++) { cut(P_rr(60, 640 + r * 230, 960, 24, 4), '#7A5A34'); for (let k = 0; k < 5; k++) loaf(160 + k * 190, 640 + r * 230 - 50, eob(seg(lt, 0.1 + (r * 5 + k) * 0.11, 0.35 + (r * 5 + k) * 0.11)) * 0.95, (r * 2 + k) % 5); }
      cut(P_rr(-300, 1360, W + 600, 900, 0), '#9C7448', { shadow: 0.6, edge: 5 });
      person(540, 1500, 460, 0, { role: 'worker', dir: 1, t, mood: lt > br ? 'grin' : 'smile', arm: lt > br ? 110 : 30 });
      cut(P_rr(540 - 60 * 0.72, 1500 - 700 * 0.72, 120 * 0.72, 90 * 0.72, 16), P.edge, { shadow: 0.3, edge: 3 });
      if (lt > th - 0.1) K.slip('3,000+ BREADS', 540, 330, eob(seg(lt, th - 0.1, th + 0.2)), -0.03, 64);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.15 + i * 0.2, 'pop', { gain: 0.3 }); cue(st + th - 0.1, 'pop'); cue(st + br, 'sparkle', { dur: 0.8, gain: 0.6 }); }

  // 5 · Oktoberfest began in 1810 as a royal wedding party
  { const st = cut_(4), yr = Wd('eighteen', 4) - st, wd = Wd('wedding', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1050], zoom: 0.08, note: 'blue-white tent, bunting, the royal couple + cheering guests, 1810 ribbon', draw(lt, d, t) {
      tent(t); ground(1460, '#9C7448');
      for (let i = 0; i < 4; i++) person([110, 300, 780, 970][i], 1480, 400, i + 1, { dir: i < 2 ? 1 : -1, t, mood: lt > wd ? 'grin' : 'smile', arm: lt > wd ? 60 + 20 * Math.sin(t * 7 + i) : 0 });
      person(460, 1480, 560, 0, { role: 'king', dir: 1, t, mood: 'grin', arm: lt > wd ? 40 : 0 });
      person(640, 1480, 540, 3, { role: 'queen', dir: -1, t, mood: 'grin', arm: lt > wd ? 40 : 0 });
      if (lt > wd) heart(550, 720 - (lt - wd) * 40, eob(seg(lt, wd, wd + 0.3)));
      K.slip('OKTOBERFEST', 540, 240, eob(seg(lt, 0.05, 0.35)), -0.03, 64);
      if (lt > yr - 0.1) K.ribbon('1810', 540, 420, eob(seg(lt, yr - 0.1, yr + 0.25)), 90);
      if (lt > wd - 0.1) K.slip('ROYAL WEDDING', 820, 590, eob(seg(lt, wd - 0.1, wd + 0.2)), 0.04, 42);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + yr - 0.1, 'thud', { gain: 0.6 }); cue(st + wd, 'sparkle', { dur: 1 }); }

  // 6 · Neuschwanstein looks like a fairy tale
  { const st = cut_(5), ns = Wd('neuschwanstein', 5) - st, ft = Wd('fairy', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.1, note: 'mountains, a white castle with slate towers, sparkles, a hiker gasps', draw(lt, d, t) {
      sky(16);
      cut(P_poly([[-300, 1200], [80, 560], [380, 900], [640, 520], [1000, 860], [1380, 600], [1380, 1300], [-300, 1300]]), '#9C8C70', { shadow: 0.5, edge: 5 });
      for (const [x, y] of [[80, 560], [640, 520], [1380, 600]]) cut(P_poly([[x - 70, y + 90], [x, y], [x + 70, y + 90]]), P.edge, { shadow: 0, edge: 3 });
      cut(P_poly([[-300, 1300], [200, 1080], [560, 1000], [900, 1080], [1380, 1250], [1380, 1500], [-300, 1500]]), P.forest, { shadow: 0.6, edge: 5 });
      castle(600, 1030, 0.9);
      cut(P_rr(-300, 1400, W + 600, 900, 0), '#6E7D4C', { shadow: 0.4, edge: 4 });
      person(170, 1520, 460, 4, { role: 'sailor', dir: 1, t, mood: lt > ft - 0.2 ? 'wow' : 'smile', arm: lt > ft ? 80 : 0 });
      if (lt > ft) for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + t, r = 330 + Math.sin(t * 3 + k) * 30; star(600 + Math.cos(a) * r, 760 + Math.sin(a) * r * 0.5, 16 * eob(seg(lt, ft + k * 0.05, ft + 0.3 + k * 0.05)), '#F2C14E'); }
      if (lt > ns - 0.1) K.slip('NEUSCHWANSTEIN', 540, 250, eob(seg(lt, ns - 0.1, ns + 0.2)), -0.03, 60);
      K.slip('BAVARIA', 830, 400, eob(seg(lt, 0.05, 0.3)), 0.04, 40);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.4 }); cue(st + ns - 0.1, 'pop'); cue(st + ft, 'sparkle', { dur: 1.4 }); }

  // 7 · 1989: the Berlin Wall fell
  { const st = cut_(6), yr = Wd('nineteen', 6) - st, fl = Wd('fell', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1050], zoom: 0.08, note: 'night, Brandenburg Gate behind the wall; slabs topple on "fell", crowd cheers', draw(lt, d, t) {
      nightSky(20); gate(540, 1180, 1.1); ground(1180, '#3A3A4E');
      for (let k = 0; k < 7; k++) slab(-40 + k * 165, 1300, 160, 420, lt > fl - 0.55 ? seg(lt, fl - 0.55 + k * 0.05, fl - 0.05 + k * 0.05) : 0, k);
      for (let i = 0; i < 6; i++) person(100 + i * 176, 1520, 380, i, { t, dir: i % 2 ? 1 : -1, mood: lt > fl ? 'grin' : 'calm', arm: lt > fl + 0.3 ? 60 + 20 * Math.sin(t * 7 + i) : 0 });
      K.ribbon('1989', 540, 260, lt > yr - 0.1 ? eob(seg(lt, yr - 0.1, yr + 0.3)) : 0);
      K.slip('BERLIN WALL', 540, 460, eob(seg(lt, 0.1, 0.4)), -0.03, 54);
    } });
    cue(st, 'whoosh'); cue(st + yr - 0.1, 'pop', { gain: 0.5 }); cue(st + fl - 0.55, 'slam'); for (let k = 0; k < 4; k++) cue(st + fl - 0.2 + k * 0.1, 'thud', { gain: 0.45 }); }

  // 8 · families split for decades could hug again
  { const st = cut_(7), dc = Wd('decades', 7) - st, hg = Wd('hug', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1100], zoom: 0.1, note: 'two relatives run together and hug, a heart pops, rubble behind', draw(lt, d, t) {
      nightSky(22); gate(540, 1180, 1.1); ground(1180, '#3A3A4E');
      for (let k = 0; k < 5; k++) cut(P_rr(40 + k * 220, 1240, 150, 60, 6), '#B7B2A6', { shadow: 0.5, edge: 3 });
      const g = eio(seg(lt, 0.1, hg));
      person(lerp(120, 470, g), 1530, 560, 1, { dir: 1, t, mood: lt > hg ? 'grin' : 'smile', arm: lt > hg - 0.2 ? 75 : 0, walk: lt < hg ? lt * 10 : null });
      person(lerp(960, 610, g), 1530, 540, 4, { dir: -1, t, mood: lt > hg ? 'grin' : 'smile', arm: lt > hg - 0.2 ? 75 : 0, walk: lt < hg ? lt * 10 + 1 : null });
      if (lt > hg) heart(540, 820 - (lt - hg) * 30, eob(seg(lt, hg, hg + 0.3)) * 1.3);
      if (lt > dc - 0.1) K.slip('28 YEARS APART', 540, 300, eob(seg(lt, dc - 0.1, dc + 0.2)), -0.03, 56);
    } });
    cue(st, 'whoosh'); cue(st + dc - 0.1, 'pop'); cue(st + hg, 'sparkle', { dur: 1.2 }); }

  // 9 · one country, together again (1990)
  { const st = cut_(8), tg = Wd('together', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 900], zoom: -0.06, note: 'the map with 16 stars, a waving crowd, 1990 ribbon', draw(lt, d, t) {
      deMap(1, { seed: 3 });
      K.slip('ONE COUNTRY', 540, 200, eob(seg(lt, 0.05, 0.3)), 0.02, 64);
      for (let i = 0; i < 6; i++) { const q = eob(seg(lt, 0.1 + i * 0.08, 0.4 + i * 0.08)); if (q > 0) person(110 + i * 172, 1590, 420 * q, i, { t, dir: i % 2 ? 1 : -1, mood: 'grin', arm: 70 + 20 * Math.sin(t * 7 + i) }); }
      if (lt > tg - 0.1) K.ribbon('1990', 540, 1010, eob(seg(lt, tg - 0.1, tg + 0.25)), 80);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.15 + i * 0.08, 'pop', { gain: 0.3 }); cue(st + tg, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
