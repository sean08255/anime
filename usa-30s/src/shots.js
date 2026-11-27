// FIFTY STATES, ONE BIG STORY : the shot list (Paper Atlas, people WITH faces). Everything is cut paper.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

// ── a simplified USA (lon, lat → page px) ──
const px = (lon, lat) => [60 + (lon + 125) * 16.5, 560 + (49.5 - lat) * 20.6];
const LOWER48 = [[-124.7, 48.4], [-122.8, 49.0], [-95.2, 49.0], [-94.8, 49.4], [-89.6, 48.0], [-84.6, 46.5], [-82.5, 43.0], [-79.0, 43.3], [-76.5, 44.2], [-75, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47.1], [-67, 44.8], [-70.2, 43.6], [-70.6, 42.0], [-70, 41.7], [-71.9, 41.3], [-74, 40.6], [-74.0, 39.6], [-75.5, 38.8], [-76, 37], [-75.6, 35.2], [-77.9, 33.9], [-79.9, 32.6], [-81.4, 30.7], [-80.0, 26.8], [-80.4, 25.2], [-81.2, 25.4], [-82.6, 27.8], [-82.8, 29.2], [-84.3, 30.0], [-86.5, 30.4], [-89.0, 30.3], [-89.4, 29.1], [-91.3, 29.3], [-93.8, 29.7], [-95.0, 29.2], [-97.2, 27.7], [-97.2, 25.9], [-99.2, 26.5], [-101.4, 29.8], [-103.0, 29.0], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34.0], [-120.6, 34.6], [-122.4, 37.2], [-123.8, 39.8], [-124.2, 41.9], [-124.0, 46.2]].map(([a, b]) => px(a, b));
const ALASKA = [[-141, 69.6], [-141, 60.3], [-137, 59], [-135, 57.5], [-131, 55], [-133, 57], [-139.5, 59.9], [-146, 60.6], [-151, 59.2], [-154, 57.5], [-158, 56.5], [-163, 54.8], [-161, 58.6], [-165, 60.5], [-164.5, 63], [-161, 64.4], [-166, 65.3], [-162, 67], [-163.5, 68.8], [-156.5, 71.3], [-149, 70.4]].map(([lon, lat]) => [80 + (lon + 168) * 8, 1110 + (72 - lat) * 13]);
const HAWAII = [[-159.5, 22.05, 9], [-158, 21.45, 10], [-157, 21.1, 8], [-156.3, 20.8, 11], [-155.5, 19.6, 18]].map(([lon, lat, r]) => [440 + (lon + 160) * 42, 1250 + (22.5 - lat) * 42, r]);
const pip = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
// 50 state markers: 48 seeded inside the lower 48, plus Alaska and Hawaii
const DOTS = []; for (let i = 0; DOTS.length < 48 && i < 5000; i++) { const x = 90 + rnd(i * 5 + 1) * 920, y = 540 + rnd(i * 11 + 3) * 520; if (pip(x, y, LOWER48) && DOTS.every(([a, b]) => Math.hypot(a - x, b - y) > 62)) DOTS.push([x, y]); }
DOTS.push([230, 1230], HAWAII[4].slice(0, 2));
const NIGHT = '#2F3550';

/** the USA map page. p 0..1 = how many state markers have popped in */
function usMap(p = 1, o = {}) {
  K.parchment(o.seed || 3);
  ctx.fillStyle = P.sea; ctx.fillRect(-400, -400, W + 800, H + 800);
  ctx.strokeStyle = 'rgba(62,44,30,0.14)'; ctx.lineWidth = 2;
  for (let x = -360; x <= W + 360; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, H + 400); ctx.stroke(); }
  for (let y = -360; y <= H + 360; y += 130) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
  cut(P_poly(LOWER48), P.land, { shadow: 0.8, edge: 5 });
  cut(P_poly(ALASKA), P.land, { shadow: 0.6, edge: 4 });
  HAWAII.forEach(([x, y, r]) => cut(P_circ(x, y, r), P.land, { shadow: 0.4, edge: 3 }));
  ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(62,44,30,0.4)'; ctx.lineWidth = 3; ctx.strokeRect(60, 1090, 300, 270); ctx.strokeRect(390, 1180, 260, 180); ctx.setLineDash([]);
  K.label('ALASKA', 210, 1385, 26, P.sepia); K.label('HAWAII', 520, 1385, 26, P.sepia);
  DOTS.forEach(([x, y], i) => { const q = eob(seg(p, i / 55, i / 55 + 0.12)); if (q > 0) star(x, y, 15 * q, P.royal); });
}
/** a five-point paper star */
function star(x, y, r, c, rot = 0) { cut(() => { ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = rot - Math.PI / 2 + k * Math.PI / 5, rr_ = k % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } ctx.closePath(); }, c, { shadow: 0.3, edge: 2 }); }

// ── people with faces ──
const SKIN = ['#E3B98F', '#B97F4E', '#8D5A3A', '#D8A877', '#F0CBA4', '#6E4630'], HAIR = '#2A1E16';
const ROLES = ['worker', 'sailor', 'scholar', 'merchant'];
const person = (x, y, h, i, o = {}) => K.figure({ x, y, h, role: o.role || ROLES[i % 4], dir: o.dir ?? (i % 2 ? 1 : -1), skin: SKIN[i % 6], hair: HAIR, mood: o.mood || 'smile', t: o.t || 0, seed: i, arm: o.arm || 0, walk: o.walk });
function head(x, y, r, i, t, mood = 'smile', dir = -1) { ctx.save(); ctx.translate(x, y); ctx.scale(dir * r / 66, r / 66); ctx.translate(0, 540); cut(P_circ(0, -540, 66), SKIN[i % 6], { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.arc(0, -548, 68, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(30, -590, -66, -548); ctx.closePath(); }, HAIR, { shadow: 0.2, edge: 3 }); K.face(mood, t, i); ctx.restore(); }
function sky(seed, sun = 1) { K.parchment(seed); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1500); if (sun) cut(P_circ(830, 380, 85 * sun), '#EFC66A', { shadow: 0.4, edge: 5 }); }
function nightSky(seed) { K.parchment(seed); ctx.save(); ctx.globalAlpha = 0.88; ctx.fillStyle = NIGHT; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); for (let i = 0; i < 40; i++) circle(rnd(i + seed) * W, rnd(i + 40 + seed) * 1100, 2 + rnd(i) * 3, '#E9DCBC'); }
function ground(y, c = P.sepia) { cut(P_rr(-300, y, W + 600, 900, 0), c, { shadow: 0, edge: 0 }); }

// ── set pieces ──
/** the Declaration: a parchment sheet with its real heading, a quill */
function declaration(x, y, s, p, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s, s);
  cut(P_rr(-260, -330, 520, 660, 6), P.edge);
  ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 30px Caladea'; ctx.fillText('IN CONGRESS, JULY 4, 1776', 0, -270);
  ctx.font = '700 22px Caladea'; ctx.fillText('The unanimous Declaration of the', 0, -225); ctx.fillText('thirteen united States of America', 0, -195);
  ctx.strokeStyle = 'rgba(62,44,30,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const w = 400 * clamp(p * 9 - i); if (w > 0) { ctx.beginPath(); ctx.moveTo(-200, -140 + i * 34); ctx.lineTo(-200 + w, -140 + i * 34); ctx.stroke(); } }
  ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const q = clamp(p * 6 - 3 - i * 0.4); if (q <= 0) continue; ctx.beginPath(); const sx = -200 + (i % 3) * 140, sy = 210 + Math.floor(i / 3) * 50; for (let k = 0; k <= 20 * q; k++) ctx.lineTo(sx + k * 5, sy + Math.sin(k * 1.3 + i) * 8); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(x + 200 * s, y + 150 * s + Math.sin(t * 8) * 6); ctx.rotate(0.7); cut(() => { ctx.beginPath(); ctx.ellipse(0, -120, 24, 120, 0, 0, TAU); }, P.edge, { shadow: 0.5, edge: 3 }); line([[0, -230], [0, 10]], P.ink, 4); ctx.restore();
}
/** a firework burst: p 0..1 grows, then fades */
function burst(x, y, r, p, c) {
  if (p <= 0 || p >= 1) return; const g = eo(clamp(p * 2.2)), a = clamp((1 - p) * 2.5);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + p * 40);
  for (let k = 0; k < 14; k++) { ctx.save(); ctx.rotate(k / 14 * TAU); cut(P_rr(r * 0.25 * g, -6, r * 0.75 * g, 12, 6), c, { shadow: 0.3, edge: 2 }); circle(r * g + 8, 0, 9, c); ctx.restore(); }
  circle(0, 0, 14 * g, P.edge); ctx.restore();
}
/** the Grand Canyon: striped rock walls, a far wall, the river */
function canyon(t) {
  const C = ['#B5523B', '#C97B4A', '#A8442F', '#D69A5E', '#9C5A3C', '#C2683E', '#8A4B33'];
  C.forEach((c, i) => cut(P_rr(-300, 760 + i * 105, W + 600, 110, 0), c, { shadow: 0.3, edge: 0 }));
  const far = [], steps = 6; for (let i = 0; i <= steps; i++) far.push([300 + i * 38 + (i % 2) * 20, 760 + i * 112]); for (let i = steps; i >= 0; i--) far.push([780 - i * 34 - (i % 2) * 18, 760 + i * 112]);
  cut(P_poly(far), '#E2B583', { shadow: 0.8, edge: 4 });
  ctx.strokeStyle = 'rgba(138,75,51,0.45)'; ctx.lineWidth = 4; for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(300, 760 + i * 105); ctx.lineTo(780, 760 + i * 105); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(470, 1440); for (let x = 470; x <= 600; x += 10) ctx.lineTo(x, 1420 + Math.sin(x * 0.08 + t * 3) * 6); ctx.lineTo(600, 1460); ctx.lineTo(470, 1460); ctx.closePath(); }, P.sea, { shadow: 0.3, edge: 3 });
}
/** an astronaut (face visible through a clear visor) at (x, ground y) */
function astronaut(x, y, h, t, arm = 0) {
  const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -470, 70, 220, 14), '#B9B4A8');                                            // backpack
  for (const k of [-1, 1]) cut(P_rr(k * 34 - 26, -260, 52, 260, 20), '#F3EEE2', { shadow: 0.5, edge: 4 });
  cut(P_rr(-85, -480, 170, 250, 50), '#F3EEE2');
  rr(-40, -420, 80, 50, 8); ctx.fillStyle = P.royal; ctx.fill();
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(40, -440); ctx.rotate((-arm - 10) * Math.PI / 180); ctx.roundRect(-24, 0, 48, 220, 24); ctx.restore(); }, '#F3EEE2', { shadow: 0.5, edge: 4 });
  cut(P_circ(0, -560, 100), '#F3EEE2');
  cut(P_circ(10, -560, 74), K.P.skin, { shadow: 0, edge: 0 }); ctx.save(); ctx.translate(10, -20); K.face('grin', t, 3); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.18; circle(10, -560, 76, '#BFE3F2'); ctx.restore(); ell(-20, -600, 26, 12, 'rgba(255,255,255,0.55)', -0.6);
  ctx.restore();
}
/** an American flag on a pole; wave = t */
function flag(x, y, s, t, up = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, 0], [0, -560]], '#B9B4A8', 12);
  ctx.translate(0, -560 + (1 - up) * 380); const fw = 300, fh = 180;
  const wav = (xx) => Math.sin(xx * 0.03 - t * 4) * 8 * (xx / fw);
  for (let i = 0; i < 13; i++) { ctx.beginPath(); ctx.moveTo(0, i * fh / 13 + wav(0)); for (let xx = 0; xx <= fw; xx += 20) ctx.lineTo(xx, i * fh / 13 + wav(xx)); for (let xx = fw; xx >= 0; xx -= 20) ctx.lineTo(xx, (i + 1) * fh / 13 + wav(xx) + 0.5); ctx.closePath(); ctx.fillStyle = i % 2 ? '#F3EEE2' : P.crimson; ctx.fill(); }
  rr(0, 0, 130, fh * 7 / 13, 2); ctx.fillStyle = P.royal; ctx.fill();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) circle(14 + c * 25, 12 + r * 22, 4, '#F3EEE2');
  ctx.restore();
}
/** the Statue of Liberty on her pedestal: x = centre, y = base, torch flickers */
function liberty(x, y, s, t) {
  const G = '#6FA08A', GD = '#58887A'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-170, 0], [170, 0], [130, -300], [-130, -300]]), P.stone); cut(P_rr(-150, -340, 300, 50, 6), P.stoneDark);
  cut(P_poly([[-110, -340], [110, -340], [60, -780], [-60, -780]]), G);
  ctx.strokeStyle = GD; ctx.lineWidth = 6; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 30, -350); ctx.lineTo(k * 14, -760); ctx.stroke(); }
  cut(P_rr(-150, -620, 80, 110, 8), GD);                                                      // tablet
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(60, -760); ctx.rotate(0.32); ctx.roundRect(-26, -260, 52, 270, 26); ctx.restore(); }, G);
  const tx = 60 + Math.sin(0.32) * 250, ty = -760 - Math.cos(0.32) * 250; cut(P_rr(tx - 20, ty - 40, 40, 60, 6), P.gold);                                                     // torch handle
  ctx.save(); ctx.translate(tx, ty - 40); ctx.scale(1, 1 + 0.08 * Math.sin(t * 9));
  cut(() => { ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-30, -60, 0, -100); ctx.quadraticCurveTo(30, -60, 30, 0); ctx.closePath(); }, '#E0782E', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-14, -34, 0, -58); ctx.quadraticCurveTo(14, -34, 14, 0); ctx.closePath(); }, '#F2C14E', { shadow: 0, edge: 0 }); ctx.restore();
  for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(0, -850); ctx.rotate(-1.2 + k * 0.4); cut(P_poly([[-12, -60], [12, -60], [0, -130]]), G, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  ctx.save(); ctx.translate(0, -850); ctx.scale(70 / 66, 70 / 66); ctx.translate(-10, 540); cut(P_circ(10, -540, 66), G); K.face('calm', t, 7); ctx.restore();
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · fifty states: stars pop onto the map, counter to 50
  { const ff = Wd('fifty', 0);
    add({ id: 'S01', at: 0, cam: [540, 860], zoom: 0.06, note: 'US map, 50 stars pop in, counter', draw(lt, d, t) {
      usMap(seg(lt, 0.15, d * 0.95));
      const n = Math.round(50 * eo(seg(lt, ff - 0.3, d * 0.95)));
      K.slip(`${n} STATES`, 540, 300, lt > ff - 0.35 ? eob(seg(lt, ff - 0.35, ff - 0.05)) : 0, 0.02, 72);
    } });
    cue(0.05, 'whoosh'); for (let i = 0; i < 10; i++) cue(0.3 + i * 0.2, 'pop', { gain: 0.3 }); cue(ff, 'sparkle', { dur: 1 }); }

  // 2 · from the Atlantic to the Pacific: a crimson route coast to coast
  { const st = cut_(1), at = Wd('atlantic', 1) - st, pc = Wd('pacific', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.04, note: 'ATLANTIC + PACIFIC labels, crimson route east to west', draw(lt, d, t) {
      usMap(1, { seed: 5 }); K.compass(940, 1300, 0.5);
      if (lt > at - 0.15) { ctx.save(); ctx.globalAlpha = clamp((lt - at + 0.15) * 4); ctx.translate(1045, 760); ctx.rotate(Math.PI / 2); K.label('ATLANTIC', 0, 0, 44); ctx.restore(); }
      if (lt > pc - 0.15) { ctx.save(); ctx.globalAlpha = clamp((lt - pc + 0.15) * 4); ctx.translate(38, 760); ctx.rotate(-Math.PI / 2); K.label('PACIFIC', 0, 0, 44); ctx.restore(); }
      const route = [px(-74, 40.7), px(-87.6, 41.9), px(-104.9, 39.7), px(-122.4, 37.8)];
      const hd = K.dashedRoute(route, eio(seg(lt, at, pc + 0.3)));
      if (lt > at) circle(hd[0], hd[1], 16, P.crimson);
      K.slip('COAST TO COAST', 540, 300, eob(seg(lt, 0.1, 0.4)), -0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + at - 0.1, 'pop', { gain: 0.6 }); cue(st + at, 'slide', { dur: 1.6, gain: 0.5 }); cue(st + pc - 0.1, 'pop', { gain: 0.6 }); }

  // 3 · 1776: thirteen colonies declare independence
  { const st = cut_(2), th = Wd('thirteen', 2) - st, ind = Wd('independence', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: '1776 ribbon, the Declaration being written, three delegates', draw(lt, d, t) {
      K.hall(); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = P.sepia; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
      person(170, 1460, 520, 3, { role: 'scholar', dir: 1, t, mood: lt > ind ? 'grin' : 'smile' });
      person(910, 1460, 520, 0, { role: 'merchant', dir: -1, t, mood: lt > ind ? 'grin' : 'smile', arm: lt > ind ? 120 : 0 });
      cut(P_rr(250, 1180, 580, 40, 8), P.sepia); for (const x of [290, 790]) cut(P_rr(x - 12, 1220, 24, 240, 4), P.sepia);
      declaration(540, 860, 0.85, seg(lt, 0.2, d * 0.95), t);
      K.ribbon('1776', 540, 250, eob(seg(lt, 0.05, 0.4)));
      if (lt > th - 0.1) K.slip('13 COLONIES', 540, 1330, eob(seg(lt, th - 0.1, th + 0.2)), 0.03, 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + th - 0.1, 'pop'); cue(st + ind, 'thud', { gain: 0.6 }); }

  // 4 · every Fourth of July, the sky lights up
  { const st = cut_(3), fo = Wd('fourth', 3) - st, li = Wd('lights', 3) - st;
    const B = [[260, 520, 150, P.crimson], [780, 420, 170, '#F3EEE2'], [540, 700, 130, P.royal], [880, 760, 120, P.crimson], [200, 860, 120, '#F3EEE2'], [620, 360, 140, '#E0782E']];
    add({ id: 'S04', at: st, cam: [540, 1100], zoom: 0.08, note: 'night: fireworks burst on "lights", a crowd looks up amazed', draw(lt, d, t) {
      nightSky(8); ground(1450, '#3A3A4E');
      B.forEach(([x, y, r, c], i) => { const t0 = i < 2 ? fo + 0.2 + i * 0.5 : li - 0.3 + (i - 2) * 0.25; if (lt > t0) burst(x, y, r, (lt - t0) / 1.4, c); });
      for (let i = 0; i < 6; i++) person(110 + i * 172, 1480, 420, i + 1, { t, dir: i % 2 ? 1 : -1, mood: lt > li - 0.2 ? 'wow' : 'smile', arm: lt > li ? 55 + 15 * Math.sin(t * 6 + i) : 0 });
      if (lt > fo - 0.1) K.ribbon('JULY 4', 540, 230, eob(seg(lt, fo - 0.1, fo + 0.25)), 90);
    } });
    cue(st, 'whoosh'); cue(st + fo - 0.1, 'pop'); B.forEach((_, i) => cue(st + (i < 2 ? fo + 0.2 + i * 0.5 : li - 0.3 + (i - 2) * 0.25), 'thud', { gain: 0.45 })); cue(st + li, 'sparkle', { dur: 1.4 }); }

  // 5 · the Grand Canyon is over a mile deep
  { const st = cut_(4), gc = Wd('grand', 4) - st, mi = Wd('mile', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'striped canyon walls, river below, hiker gasps, depth arrow', draw(lt, d, t) {
      sky(10); canyon(t);
      person(160, 770, 420, 2, { role: 'worker', dir: 1, t, mood: lt > mi ? 'wow' : 'smile', arm: lt > mi ? 90 : 0 });
      if (lt > mi - 0.1) { const q = eo(seg(lt, mi - 0.1, mi + 0.5)); line([[900, 770], [900, lerp(770, 1420, q)]], P.ink, 8); cut(P_poly([[880, lerp(770, 1420, q) - 10], [920, lerp(770, 1420, q) - 10], [900, lerp(770, 1420, q) + 26]]), P.ink, { shadow: 0, edge: 3 }); K.slip('1 MILE+', 880, 1100, eob(seg(lt, mi, mi + 0.3)), -0.05, 50); }
      K.slip('GRAND CANYON', 540, 300, lt > gc - 0.1 ? eob(seg(lt, gc - 0.1, gc + 0.2)) : 0, -0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + gc - 0.1, 'pop'); cue(st + mi - 0.1, 'slide', { dur: 0.8, gain: 0.6 }); }

  // 6 · 1969: Americans walked on the Moon
  { const st = cut_(5), wk = Wd('walked', 5) - st, mo = Wd('moon', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1050], zoom: 0.08, note: '1969 ribbon, astronaut (face in visor) plants the flag, Earth in the sky', draw(lt, d, t) {
      nightSky(12);
      cut(P_circ(820, 560, 110), P.sea, { shadow: 0.5, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(790, 520, 50, 36, 0.4, 0, TAU); ctx.ellipse(860, 610, 34, 26, -0.3, 0, TAU); }, P.forest, { shadow: 0, edge: 0 });
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, 1300); ctx.quadraticCurveTo(540, 1180, 1380, 1300); ctx.lineTo(1380, 2200); ctx.lineTo(-300, 2200); ctx.closePath(); }, '#B9B4A8', { shadow: 0.6, edge: 5 });
      for (const [x, y, r] of [[160, 1380, 60], [760, 1500, 80], [980, 1360, 40], [420, 1560, 40]]) ell(x, y, r, r * 0.3, '#9C978C');
      const hop = lt > wk ? Math.abs(Math.sin((lt - wk) * 4)) * 50 : 0;
      astronaut(lerp(260, 380, eo(seg(lt, wk, d))), 1420 - hop, 520, t, lt > mo ? 60 : 10);
      flag(700, 1400, 0.9, t, eob(seg(lt, mo - 0.1, mo + 0.4)));
      K.ribbon('1969', 540, 240, eob(seg(lt, 0.05, 0.4)));
      if (lt > mo) K.slip('APOLLO 11', 300, 420, eob(seg(lt, mo, mo + 0.3)), -0.04, 48);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + wk, 'boing', { gain: 0.35 }); cue(st + mo - 0.1, 'slide', { dur: 0.5, gain: 0.5 }); cue(st + mo + 0.3, 'sparkle', { dur: 0.8 }); }

  // 7 · Lady Liberty has welcomed ships since 1886
  { const st = cut_(6), lb = Wd('liberty', 6) - st, sh = Wd('ships', 6) - st, yr = Wd('eighteen', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1000], zoom: 0.08, note: 'harbor: Statue of Liberty, a ship of waving passengers arrives, 1886 ribbon', draw(lt, d, t) {
      K.harbor(t, -999); liberty(330, 1160, 0.95, t);
      const sx = lerp(1400, 790, eo(seg(lt, lb - 0.2, sh + 1.0)));
      K.ship(sx, 1260 + Math.sin(t * 2) * 8, 0.8, Math.sin(t * 1.6) * 0.03);
      for (let i = 0; i < 4; i++) head(sx - 150 + i * 95, 1225 + Math.sin(t * 2) * 8, 38, i, t + i, i % 2 ? 'grin' : 'wow');
      K.slip('NEW YORK', 760, 260, eob(seg(lt, 0.1, 0.4)), -0.03, 56);
      if (lt > lb - 0.1) K.slip('LADY LIBERTY', 760, 420, eob(seg(lt, lb - 0.1, lb + 0.2)), 0.03, 50);
      if (lt > yr - 0.1) K.ribbon('1886', 760, 620, eob(seg(lt, yr - 0.1, yr + 0.3)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + lb - 0.1, 'pop'); cue(st + lb - 0.2, 'slide', { dur: 1.4, gain: 0.4 }); cue(st + yr - 0.1, 'thud', { gain: 0.6 }); }

  // 8 · fifty states, one big story: map + a waving crowd
  { const st = cut_(7), sy = Wd('story', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 900], zoom: -0.06, note: 'the map with 50 stars, a crowd of smiling faces waves', draw(lt, d, t) {
      usMap(1, { seed: 3 });
      K.slip('50 STATES', 540, 300, eob(seg(lt, 0.05, 0.3)), 0.02, 72);
      if (lt > sy - 0.1) K.slip('ONE BIG STORY', 540, 460, eob(seg(lt, sy - 0.1, sy + 0.2)), -0.03, 56);
      for (let i = 0; i < 7; i++) { const q = eob(seg(lt, 0.1 + i * 0.08, 0.4 + i * 0.08)); if (q > 0) person(80 + i * 153, 1530, 380 * q, i, { t, dir: i % 2 ? 1 : -1, mood: 'grin', arm: 110 + 30 * Math.sin(t * 7 + i) }); }
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 7; i++) cue(st + 0.15 + i * 0.08, 'pop', { gain: 0.3 }); cue(st + sy, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
