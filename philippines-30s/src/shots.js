// SEVEN THOUSAND ISLANDS, ONE BIG BAYANIHAN : the shot list (Paper Atlas, people WITH faces). Everything is cut paper.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

// ── a simplified Philippines (lon, lat → page px) ──
const px = (lon, lat) => [170 + (lon - 116.5) * 78, 220 + (21.2 - lat) * 78];
const ISLANDS = {
  luzon: [[120.6, 18.5], [121.0, 18.6], [122.2, 18.5], [122.3, 17.1], [122.5, 16.2], [121.6, 15.8], [121.6, 14.9], [122.0, 14.0], [122.6, 14.3], [123.1, 13.7], [124.0, 13.0], [124.1, 12.6], [123.9, 12.6], [123.3, 13.0], [122.6, 13.5], [121.9, 13.8], [121.0, 13.6], [120.6, 14.2], [120.6, 14.6], [120.2, 14.8], [119.9, 15.4], [119.8, 16.3], [120.3, 16.5], [120.4, 17.5]],
  mindoro: [[120.3, 13.5], [121.2, 13.4], [121.5, 12.6], [121.2, 12.2], [120.8, 12.5], [120.4, 13.0]],
  palawan: [[119.5, 11.4], [119.7, 11.0], [119.2, 10.2], [118.6, 9.6], [117.8, 8.7], [117.2, 8.3], [117.5, 8.8], [118.4, 9.8], [119.0, 10.6]],
  panay: [[121.9, 11.9], [122.6, 11.5], [123.1, 11.0], [122.5, 10.6], [122.0, 10.5], [121.9, 11.2]],
  negros: [[122.9, 10.9], [123.5, 10.8], [123.2, 9.6], [123.1, 9.1], [122.6, 9.4], [122.4, 9.9], [123.0, 10.4]],
  cebu: [[123.9, 11.2], [124.1, 10.8], [123.7, 9.9], [123.4, 9.6], [123.5, 10.3], [123.8, 11.0]],
  bohol: [[123.8, 10.1], [124.4, 10.1], [124.6, 9.7], [124.1, 9.6], [123.8, 9.8]],
  samar: [[124.3, 12.6], [125.2, 12.5], [125.7, 11.3], [125.0, 11.0], [124.6, 11.5], [124.4, 12.1]],
  leyte: [[124.3, 11.5], [125.0, 11.2], [125.1, 10.4], [124.9, 10.0], [124.6, 10.2], [124.4, 10.9]],
  masbate: [[123.2, 12.4], [123.8, 12.3], [124.0, 12.0], [123.6, 11.9], [123.2, 12.1]],
  mindanao: [[122.0, 7.0], [122.2, 7.8], [122.8, 8.0], [123.4, 8.6], [123.9, 8.2], [124.3, 8.6], [124.8, 8.9], [125.4, 9.8], [125.6, 9.4], [126.1, 9.3], [126.5, 8.0], [126.3, 7.0], [126.1, 6.3], [125.6, 7.2], [125.4, 6.0], [124.9, 5.8], [124.2, 6.2], [124.0, 6.8], [124.2, 7.2], [123.6, 7.8], [123.3, 7.5], [122.8, 7.4], [122.3, 6.9]],
};
const BIG = Object.entries(ISLANDS).map(([k, pts]) => ({ k, pts: pts.map(([a, b]) => px(a, b)) }));
const pip = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
// small islands: named ones + seeded specks near the big ones
const SMALL = [[122.0, 20.5], [121.9, 19.3], [121.2, 19.2], [124.3, 13.7], [121.95, 13.4], [121.9, 14.8], [122.3, 12.5], [123.55, 9.2], [126.0, 9.8], [124.7, 9.2], [122.0, 6.6], [121.0, 6.0], [120.5, 5.8], [121.4, 6.1], [119.9, 5.1], [120.1, 12.0], [119.9, 11.8], [125.6, 10.1], [121.0, 10.8], [120.9, 11.5]].map(([a, b], i) => [...px(a, b), 7 + rnd(i) * 8]);
for (let i = 0; SMALL.length < 150 && i < 4000; i++) {
  const [x, y] = px(117 + rnd(i * 3 + 1) * 9.6, 5 + rnd(i * 7 + 2) * 15.5);
  const near = BIG.some(({ pts }) => pts.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < 55));
  const inside = BIG.some(({ pts }) => pip(x, y, pts));
  if (near && !inside) SMALL.push([x, y, 3 + rnd(i) * 5]);
}

/** the archipelago. p 0..1 = how many islands have popped in (Luzon first). */
function phMap(p = 1, o = {}) {
  K.parchment(o.seed || 3);
  ctx.fillStyle = P.sea; ctx.fillRect(-400, -400, W + 800, H + 800);
  ctx.strokeStyle = 'rgba(62,44,30,0.14)'; ctx.lineWidth = 2;
  for (let x = -360; x <= W + 360; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, H + 400); ctx.stroke(); }
  for (let y = -360; y <= H + 360; y += 130) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
  BIG.forEach(({ k, pts }, i) => {
    const q = k === 'luzon' ? 1 : eob(seg(p, 0.05 + i * 0.05, 0.25 + i * 0.05)); if (q <= 0) return;
    const c = pts.reduce((a, b) => [a[0] + b[0] / pts.length, a[1] + b[1] / pts.length], [0, 0]);
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(q, q); ctx.translate(-c[0], -c[1]);
    cut(P_poly(pts), o.hi === k ? P.gold : P.land, { shadow: 0.8, edge: 5 }); ctx.restore();
  });
  SMALL.forEach(([x, y, r], i) => { const q = eob(seg(p, 0.35 + rnd(i + 9) * 0.5, 0.5 + rnd(i + 9) * 0.5)); if (q > 0) cut(P_circ(x, y, r * q), P.land, { shadow: 0.3, edge: 2 }); });
}
/** paper speech bubble with a word in it */
function bubble(text, x, y, sc, rot = 0, size = 46, tail = -1) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px Caladea`;
  const w = ctx.measureText(text).width + 60, h = size * 1.6;
  cut(() => { ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.moveTo(tail * 20, h / 2 - 4); ctx.lineTo(tail * 50, h / 2 + 36); ctx.lineTo(tail * -20, h / 2 - 4); }, P.edge, { shadow: 0.6, edge: 0 });
  ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
/** zoom the page around (cx, cy) */
const zoomAt = (cx, cy, s) => { ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); };


// ── set pieces for this story ──
const SKIN = ['#C9935F', '#B97F4E', '#D8A877', '#A9713F'], HAIR = '#2A1E16';
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
function sky(seed, sun = 1) { K.parchment(seed); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1500); if (sun) cut(P_circ(830, 380, 85 * sun), '#EFC66A', { shadow: 0.4, edge: 5 }); }
function ground(y, c = P.sepia) { cut(P_rr(-300, y, W + 600, 900, 0), c, { shadow: 0, edge: 0 }); }
/** a person with a face. role sets the clothes; i varies skin + blink */
const person = (x, y, h, i, o = {}) => K.figure({ x, y, h, role: o.role || ['worker', 'sailor', 'scholar', 'merchant'][i % 4], dir: o.dir ?? (i % 2 ? 1 : -1), skin: SKIN[i % 4], hair: o.role === 'worker' || !o.role ? undefined : HAIR, mood: o.mood || 'smile', t: o.t || 0, seed: i, arm: o.arm || 0, walk: o.walk });
/** a head only (for jeepney windows): face toward +x */
function head(x, y, r, i, t, mood = 'smile', dir = -1) { ctx.save(); ctx.translate(x, y); ctx.scale(dir * r / 66, r / 66); ctx.translate(0, 540); cut(P_circ(0, -540, 66), SKIN[i % 4], { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.arc(0, -548, 68, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(30, -590, -66, -548); ctx.closePath(); }, HAIR, { shadow: 0.2, edge: 3 }); K.face(mood, t, i); ctx.restore(); }
/** rice terraces: curved stepped bands; p 0..1 = how many are carved (top first) */
function terraces(p, t) {
  cut(P_poly([[-300, 1500], [-300, 640], [220, 470], [560, 560], [900, 430], [1380, 620], [1380, 1500]]), '#6E7D4C', { shadow: 0.6, edge: 5 });
  for (let i = 0; i < 9; i++) {
    const q = eo(seg(p, i / 10, i / 10 + 0.2)); if (q <= 0) continue; const y = 620 + i * 95;
    ctx.save(); ctx.globalAlpha = clamp(q * 1.5); ctx.translate(0, (1 - q) * -60);
    cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + 95); ctx.lineTo(-300, y); for (let x = -300; x <= 1380; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.006 + i * 1.3) * 34); ctx.lineTo(1380, y + 95); ctx.closePath(); }, i % 2 ? '#93A066' : P.forest, { shadow: 0.7, edge: 4 });
    ctx.strokeStyle = 'rgba(157,180,176,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -300; x <= 1380; x += 40) ctx.lineTo(x, y + 18 + Math.sin(x * 0.006 + i * 1.3) * 34); ctx.stroke();
    ctx.restore();
  }
}
function sprouts(x0, y, n, g) { if (g <= 0) return; ctx.strokeStyle = '#4F6D4A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = x0 + i * 34; for (const a of [-0.35, 0, 0.35]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(a) * 30 * g, y - Math.cos(a) * 44 * g); ctx.stroke(); } } }
/** the Chocolate Hills: rows of round hills; brown 0..1 */
function hills(brown, t) {
  const rows = [[760, 0.55, 9], [900, 0.75, 7], [1080, 1, 5], [1290, 1.3, 4]];
  rows.forEach(([y, s, n], r) => { for (let i = 0; i < n; i++) { const x = (i + 0.5) * (W + 200) / n - 100 + (r % 2) * 60, rr_ = 120 * s, k = clamp(brown * 1.4 - rnd(i + r * 9) * 0.4);
    cut(() => { ctx.beginPath(); ctx.ellipse(x, y, rr_, rr_ * 0.95, 0, Math.PI, TAU); ctx.closePath(); }, mix('#7E9B55', '#7A4A2C', k), { shadow: 0.6, edge: 4 }); } });
  cut(P_rr(-300, 1290, W + 600, 900, 0), '#7E8B5A', { shadow: 0, edge: 0 });
}
function city() { for (let i = 0; i < 7; i++) { const x = -60 + i * 180, h = 380 + rnd(i + 3) * 380; cut(P_rr(x, 1250 - h, 160, h + 10, 4), i % 2 ? P.stone : P.stoneDark, { shadow: 0.5, edge: 4 }); for (let r = 0; r < Math.floor(h / 110); r++) for (const dx of [30, 95]) { rr(x + dx, 1250 - h + 40 + r * 110, 36, 54, 4); ctx.fillStyle = 'rgba(62,44,30,0.55)'; ctx.fill(); } } }
/** a jeepney facing left at (x, ground y) with passengers' heads in the windows */
function jeepney(x, y, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 14) * 3); ctx.scale(s, s);
  cut(P_rr(-380, -300, 760, 230, 22), P.royal); cut(P_rr(-470, -190, 140, 120, 14), P.stone);                 // body + hood
  cut(P_rr(-400, -330, 800, 50, 14), P.edge);                                                                   // roof
  for (let i = 0; i < 5; i++) { cut(P_rr(-300 + i * 130, -275, 100, 90, 8), '#E9DCBC', { shadow: 0, edge: 3 }); head(-250 + i * 130, -198, 32, i + 1, t + i, i === 2 ? 'grin' : 'smile'); }
  rr(-380, -150, 760, 22, 6); ctx.fillStyle = P.green; ctx.fill(); rr(-380, -118, 760, 12, 6); ctx.fillStyle = '#F2C14E'; ctx.fill();
  cut(P_rr(-490, -190, 30, 60, 6), P.edge, { shadow: 0, edge: 2 });                                            // headlight
  for (const wx of [-300, 260]) { cut(P_circ(wx, -60, 66), P.ink, { shadow: 0.5, edge: 4 }); ctx.save(); ctx.translate(wx, -60); ctx.rotate(-t * 9); for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); rr(-4, -40, 8, 40, 3); ctx.fillStyle = P.stone; ctx.fill(); } ctx.restore(); circle(wx, -60, 18, P.stone); }
  K.label('JEEPNEY', 20, -55, 34, P.edge);
  ctx.restore();
}
/** a bahay kubo (bamboo + thatch house) with its carrying poles; x = centre, y = pole height */
function kubo(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const dx of [-170, 170]) cut(P_rr(dx - 12, -40, 24, 120, 6), '#B79A5C', { shadow: 0.4, edge: 3 });     // stilts
  cut(P_rr(-220, -330, 440, 300, 6), '#D2B278');
  ctx.strokeStyle = 'rgba(122,92,50,0.6)'; ctx.lineWidth = 4; for (let k = -200; k < 220; k += 28) { ctx.beginPath(); ctx.moveTo(k, -330); ctx.lineTo(k, -30); ctx.stroke(); }
  cut(P_rr(-60, -250, 120, 220, 6), '#7A5A34', { shadow: 0, edge: 3 }); cut(P_rr(110, -260, 80, 80, 4), '#7A5A34', { shadow: 0, edge: 3 });
  cut(P_poly([[-290, -310], [0, -560], [290, -310]]), '#B8893F');
  ctx.strokeStyle = 'rgba(94,64,30,0.55)'; ctx.lineWidth = 5; for (let k = 0; k < 9; k++) { const yy = -340 - k * 26; const w = 290 * (1 - (k * 26 + 30) / 250); ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  cut(P_rr(-520, 60, 1040, 26, 13), '#C9A35A', { shadow: 0.5, edge: 3 });                                    // bamboo pole
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · more than seven thousand islands: the archipelago pops in, counter
  { const sv = Wd('seven', 0);
    add({ id: 'S01', at: 0, cam: [540, 860], zoom: 0.06, note: 'islands pop in, counter to 7,641', draw(lt, d, t) {
      phMap(seg(lt, 0.1, d * 0.9));
      const n = Math.round(7641 * eo(seg(lt, sv - 0.2, d * 0.95)));
      K.slip(`${n.toLocaleString('en-US')} ISLANDS`, 540, 220, lt > sv - 0.25 ? eob(seg(lt, sv - 0.25, sv + 0.05)) : 0, 0.02, 64);
    } });
    cue(0.05, 'whoosh'); for (let i = 0; i < 10; i++) cue(0.4 + i * 0.22, 'pop', { gain: 0.3 }); cue(sv, 'sparkle', { dur: 1 }); }

  // 2 · strung across the western Pacific
  { const st = cut_(1), pc = Wd('pacific', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: -0.12, note: 'whole map: PACIFIC OCEAN label, compass, sailing ship', draw(lt, d, t) {
      phMap(1, { seed: 5 }); K.compass(160, 1380, 0.6);
      K.ship(lerp(1150, 900, eo(seg(lt, 0, d))), 1180 + Math.sin(t * 2) * 8, 0.32, Math.sin(t * 1.6) * 0.05);
      if (lt > pc - 0.15) { ctx.save(); ctx.globalAlpha = clamp((lt - pc + 0.15) * 4); ctx.translate(985, 800); ctx.rotate(Math.PI / 2); K.label('PACIFIC OCEAN', 0, 0, 52); ctx.restore(); ctx.globalAlpha = 1; }
      K.label('SOUTH CHINA SEA', 250, 700, 30, P.sepia);
    } });
    cue(st, 'whoosh'); cue(st, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + pc - 0.1, 'pop', { gain: 0.6 }); }

  // 3 · the Ifugao carved rice terraces by hand
  { const st = cut_(2), ig = Wd('ifugao', 2) - st, rc = Wd('rice', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'terraces get carved step by step, a smiling farmer digs', draw(lt, d, t) {
      sky(12); terraces(seg(lt, 0.1, d * 0.95), t);
      person(780, 1460, 440, 0, { role: 'worker', mood: 'grin', t, arm: 40 + 40 * Math.abs(Math.sin(t * 5)), dir: -1 });
      K.slip('IFUGAO', 540, 280, lt > ig - 0.1 ? eob(seg(lt, ig - 0.1, ig + 0.2)) : 0, -0.03, 64);
      if (lt > rc - 0.1) K.slip('RICE TERRACES', 540, 430, eob(seg(lt, rc - 0.1, rc + 0.2)), 0.03, 50);
    } });
    cue(st, 'whoosh'); cue(st + ig - 0.1, 'pop'); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.55, 'thud', { gain: 0.3 }); cue(st + rc - 0.1, 'pop', { gain: 0.6 }); }

  // 4 · people still farm them today
  { const st = cut_(3), td = Wd('today', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.1, note: 'three farmers plant rice, sprouts grow, they wave', draw(lt, d, t) {
      sky(14); terraces(1, t);
      for (let r = 0; r < 3; r++) sprouts(60 + r * 40, 1100 + r * 190, 28, eob(seg(lt, 0.1 + r * 0.25, 0.6 + r * 0.25)));
      [[260, 1230, 1], [560, 1420, 2], [860, 1230, 3]].forEach(([x, y, i]) => person(x, y, 360, i, { role: 'worker', t, mood: lt > td ? 'grin' : 'smile', arm: lt > td ? 120 + 25 * Math.sin(t * 9 + i) : 20 + 15 * Math.sin(t * 4 + i), dir: i === 3 ? -1 : 1 }));
      if (lt > td - 0.1) K.slip('STILL FARMED TODAY', 540, 300, eob(seg(lt, td - 0.1, td + 0.2)), -0.02, 54);
    } });
    cue(st, 'whoosh'); cue(st + td - 0.1, 'pop'); cue(st + td, 'sparkle', { dur: 0.8, gain: 0.6 }); }

  // 5 · Bohol: over a thousand hills turn brown each dry season
  { const st = cut_(4), th = Wd('thousand', 4) - st, br = Wd('brown', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.08, note: 'BOHOL: rows of green hills turn brown as the sun grows', draw(lt, d, t) {
      const b = eio(seg(lt, br - 0.3, br + 1.0)); sky(16, 1 + 0.5 * b); hills(b, t);
      K.slip('BOHOL', 540, 260, eob(seg(lt, 0.05, 0.35)), -0.03, 64);
      if (lt > th - 0.1) K.slip('1,000+ HILLS', 540, 420, eob(seg(lt, th - 0.1, th + 0.2)), 0.03, 52);
      if (lt > br + 0.2) K.slip('DRY SEASON', 820, 560, eob(seg(lt, br + 0.2, br + 0.5)), -0.05, 40);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.5 }); cue(st + th - 0.1, 'pop'); cue(st + br - 0.3, 'slide', { dur: 1.3, gain: 0.5 }); }

  // 6 · so they're called the Chocolate Hills
  { const st = cut_(5), ch = Wd('chocolate', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.12, note: 'brown hills, a kid gasps WOW, CHOCOLATE HILLS slip', draw(lt, d, t) {
      sky(18, 1.4); hills(1, t);
      person(300, 1500, 520, 2, { role: 'scholar', mood: lt > ch ? 'wow' : 'smile', t, arm: lt > ch ? 100 : 10, dir: 1 });
      person(800, 1500, 460, 1, { role: 'sailor', mood: lt > ch ? 'grin' : 'smile', t, dir: -1 });
      if (lt > ch - 0.1) K.slip('CHOCOLATE HILLS', 540, 300, eob(seg(lt, ch - 0.1, ch + 0.2)), -0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + ch - 0.1, 'boing', { gain: 0.5 }); cue(st + ch, 'pop'); }

  // 7 · jeepneys, from old army jeeps, still fill the streets
  { const st = cut_(6), ar = Wd('army', 6) - st, sr = Wd('streets', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.06, note: 'a jeepney full of smiling passengers drives through the city', draw(lt, d, t) {
      sky(20); city(); ground(1250, '#6E625A'); ctx.setLineDash([60, 40]); line([[-300, 1400], [1380, 1400]], P.edge, 10); ctx.setLineDash([]);
      jeepney(lerp(1500, 520, eo(seg(lt, 0, 1.2))), 1470, 0.95, t);
      if (lt > sr - 0.2) jeepney(lerp(1700, 1080, eo(seg(lt, sr - 0.2, sr + 0.8))), 1300, 0.55, t + 1);
      if (lt > ar - 0.1) K.slip('FROM OLD ARMY JEEPS', 540, 300, eob(seg(lt, ar - 0.1, ar + 0.2)), -0.02, 52);
    } });
    cue(st, 'whoosh'); cue(st, 'slide', { dur: 1.2, gain: 0.6 }); cue(st + ar - 0.1, 'pop'); cue(st + sr - 0.2, 'slide', { dur: 1, gain: 0.4 }); }

  // 8 · neighbors carry the whole house
  { const st = cut_(7), mv = Wd('moves', 7) - st, ca = Wd('carry', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1000], zoom: 0.06, note: 'a bahay kubo lifts onto poles; eight neighbors walk it along', draw(lt, d, t) {
      sky(22); ground(1460, '#9C8A5E');
      const up = eob(seg(lt, ca - 0.2, ca + 0.3)), walking = lt > ca + 0.2, wk = walking ? (lt - ca) * 9 : 0, dx = walking ? (lt - ca - 0.2) * 70 : 0;
      ctx.save(); ctx.translate(dx, 0);
      kubo(540, 1380 - up * 300 + (walking ? Math.sin(wk * 2) * 5 : 0), 1);
      for (let i = 0; i < 8; i++) { const x = 100 + i * 125; person(x, 1470, 380, i, { role: ['worker', 'sailor', 'merchant', 'scholar'][i % 4], dir: 1, t, mood: walking ? 'grin' : 'smile', arm: 55 * up, walk: walking ? wk + i : null }); }
      ctx.restore();
      if (lt > mv - 0.1) K.slip('MOVING DAY', 540, 260, eob(seg(lt, mv - 0.1, mv + 0.2)), -0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + mv - 0.1, 'pop'); cue(st + ca - 0.2, 'inhale', { dur: 0.5, gain: 0.5 }); cue(st + ca + 0.2, 'thud', { gain: 0.5 }); }

  // 9 · it's called bayanihan
  { const st = cut_(8), by = Wd('bayanihan', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 1150], zoom: 0.1, note: 'close: happy faces under the house, BAYANIHAN slip', draw(lt, d, t) {
      sky(24); ground(1460, '#9C8A5E');
      const wk = (lt + 3) * 9; kubo(540 + lt * 40, 1080 + Math.sin(wk * 2) * 5, 1.1);
      for (let i = 0; i < 6; i++) person(30 + i * 200 + lt * 40, 1500, 560, i + 2, { role: ['worker', 'sailor', 'merchant', 'scholar'][i % 4], dir: 1, t, mood: 'grin', arm: 55, walk: wk + i });
      K.slip('BAYANIHAN', 540, 220, lt > by - 0.1 ? eob(seg(lt, by - 0.1, by + 0.25)) : 0, -0.03, 84);
      if (lt > by + 0.5) K.slip('community spirit', 540, 365, eob(seg(lt, by + 0.5, by + 0.8)), 0.04, 44);
    } });
    cue(st, 'whoosh'); cue(st + by - 0.1, 'slam', { gain: 0.5 }); cue(st + by + 0.1, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
