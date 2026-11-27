// THE PHILIPPINES ISN'T ONE ISLAND : the shot list (Paper Atlas). Everything is cut paper.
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

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const LUZ = px(121.2, 15.6);

  // 1 · one island? (close on Luzon, the rest of the sea empty)
  { const one = Wd('one', 0);
    add({ id: 'S01', at: 0, cam: LUZ, zoom: 0.05, note: 'close on a single island: ONE ISLAND? slip', draw(lt, d, t) {
      ctx.save(); zoomAt(LUZ[0], LUZ[1], 1.9); phMap(0); ctx.restore();
      K.slip('ONE ISLAND?', 540, 330, lt > one - 0.1 ? eob(seg(lt, one - 0.1, one + 0.2)) : 0, -0.04, 64);
    } });
    cue(0.05, 'whoosh'); cue(one - 0.1, 'pop'); }

  // 2 · over seven thousand: zoom out, islands pop in, counter
  { const st = cut_(1), sv = Wd('seven', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.0, note: 'zoom out, islands pop in, counter to 7,641', draw(lt, d, t) {
      const z = lerp(1.9, 1, eio(seg(lt, 0, 0.9))), cx = lerp(LUZ[0], 540, eio(seg(lt, 0, 0.9))), cy = lerp(LUZ[1], 860, eio(seg(lt, 0, 0.9)));
      ctx.save(); ctx.translate(540, 860); ctx.scale(z, z); ctx.translate(-cx, -cy); phMap(seg(lt, 0.2, d * 0.95)); ctx.restore();
      const n = Math.round(7641 * eo(seg(lt, sv - 0.2, d * 0.95)));
      K.slip(`${n.toLocaleString('en-US')} ISLANDS`, 540, 250, lt > sv - 0.25 ? eob(seg(lt, sv - 0.25, sv + 0.05)) : 0, 0.02, 64);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.3 + i * 0.14, 'pop', { gain: 0.35 }); cue(st + sv, 'sparkle', { dur: 1 }); }

  // 3 · scattered across the Pacific
  { const st = cut_(2), pc = Wd('pacific', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 860], zoom: -0.12, note: 'whole map: PACIFIC OCEAN label, compass, a sailing ship', draw(lt, d, t) {
      phMap(1, { seed: 5 }); K.compass(160, 1380, 0.6);
      K.ship(lerp(1150, 900, eo(seg(lt, 0, d))), 1180 + Math.sin(t * 2) * 8, 0.32, Math.sin(t * 1.6) * 0.05);
      if (lt > pc - 0.15) { const a = clamp((lt - pc + 0.15) * 4); ctx.save(); ctx.globalAlpha = a; ctx.translate(985, 800); ctx.rotate(Math.PI / 2); K.label('PACIFIC OCEAN', 0, 0, 52); ctx.restore(); ctx.globalAlpha = 1; }
      K.label('SOUTH CHINA SEA', 250, 700, 30, P.sepia);
    } });
    cue(st, 'whoosh'); cue(st, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + pc - 0.1, 'pop', { gain: 0.6 }); }

  // 4 · named after a Spanish king (1543, Philip II)
  { const st = cut_(3), nm = Wd('named', 3) - st, kg = Wd('king', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'throne hall, King Philip II, 1543 ribbon, LAS ISLAS FILIPINAS slip', draw(lt, d, t) {
      K.hall(); K.figure({ x: 540, y: 1380, h: 720, role: 'king', arm: 30 + 10 * Math.sin(t * 2) });
      K.ribbon('1543', 540, 300, eob(seg(lt, 0.05, 0.4)));
      K.slip('LAS ISLAS FILIPINAS', 540, 490, lt > nm - 0.05 ? eob(seg(lt, nm - 0.05, nm + 0.25)) : 0, -0.03, 50);
      K.slip('KING PHILIP II', 540, 1200, lt > kg - 0.1 ? eob(seg(lt, kg - 0.1, kg + 0.2)) : 0, 0.04, 56);
    } });
    cue(st, 'whoosh'); cue(st + nm, 'pop', { gain: 0.5 }); cue(st + kg - 0.1, 'thud', { gain: 0.6 }); }

  // 5 · over a hundred million people
  { const st = cut_(4), hu = Wd('hundred', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], zoom: -0.1, note: 'a crowd of paper people fills the page, 100,000,000+ slip', draw(lt, d, t) {
      K.parchment(6); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1500); cut(P_circ(840, 420, 85), '#EFC66A', { shadow: 0.4, edge: 5 });
      cut(P_rr(-300, 1430, W + 600, 900, 0), P.sepia, { shadow: 0, edge: 0 });
      const roles = ['worker', 'merchant', 'sailor', 'scholar', 'guard', 'worker', 'sailor', 'merchant'];
      for (let row = 2; row >= 0; row--) for (let i = 0; i < 7; i++) {
        const k = row * 7 + i, q = eob(seg(lt, 0.1 + rnd(k + 3) * 0.9, 0.35 + rnd(k + 3) * 0.9)); if (q <= 0) continue;
        const h = (300 - row * 60) * q;
        K.figure({ x: 60 + i * 160 + (row % 2) * 80, y: 1430 - row * 120, h, role: roles[(k * 3) % 8], dir: k % 2 ? 1 : -1, arm: (k % 3 === 0) ? 60 + 20 * Math.sin(t * 5 + k) : 0 });
      }
      K.slip('100,000,000+', 540, 330, lt > hu - 0.1 ? eob(seg(lt, hu - 0.1, hu + 0.2)) : 0, -0.03, 70);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.2 + i * 0.16, 'pop', { gain: 0.35 }); cue(st + hu, 'pop'); }

  // 6 · over 170 languages: "thank you" bubbles over the map
  { const st = cut_(5), sv = Wd('seventy', 5) - st;
    const B = [['Salamat', 520, 760, -1, 'Tagalog'], ['Agyamanak', 400, 360, 1, 'Ilocano'], ['Dios mabalos', 820, 620, -1, 'Bikol'], ['Salamat gid', 380, 1060, 1, 'Hiligaynon'], ['Daghang salamat', 640, 1240, -1, 'Cebuano']];
    add({ id: 'S06', at: st, cam: [540, 860], zoom: 0.08, note: '"thank you" in five languages pops over the map, 170+ seal', draw(lt, d, t) {
      phMap(1, { seed: 7 });
      B.forEach(([w, x, y, tl], i) => bubble(w, x, y, eob(seg(lt, 0.1 + i * 0.28, 0.35 + i * 0.28)), (i % 2 ? 0.03 : -0.03), 46, tl));
      K.slip('"THANK YOU"', 540, 180, eob(seg(lt, 0.05, 0.3)), -0.02, 44);
      if (lt > sv - 0.15) { const q = eob(seg(lt, sv - 0.15, sv + 0.15)) * 1.15; K.seal(880, 1450, q, ''); ctx.save(); ctx.translate(880, 1450); ctx.scale(q, q); ctx.font = '700 50px Caladea'; ctx.fillStyle = '#F3E9D2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('170+', 0, 4); ctx.restore(); }
    } });
    cue(st, 'whoosh'); B.forEach((_, i) => cue(st + 0.15 + i * 0.28, 'pop', { gain: 0.5 })); cue(st + sv, 'thud', { gain: 0.7 }); }

  // 7 · not bad for one island (pull back, whole archipelago, seal)
  { const st = cut_(6), one = Wd('one', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 860], zoom: -0.1, note: 'the full archipelago, ONE ISLAND? crossed out, 7,641 slip', draw(lt, d, t) {
      phMap(1, { seed: 3 });
      K.slip('7,641 ISLANDS', 540, 250, eob(seg(lt, 0.05, 0.3)), 0.02, 64);
      const s = lt > one - 0.1 ? eob(seg(lt, one - 0.1, one + 0.2)) : 0;
      if (s > 0) { K.slip('ONE ISLAND?', 330, 1440, s, -0.06, 62); ctx.save(); ctx.translate(330, 1440); ctx.rotate(-0.06); ctx.scale(s, s); line([[-235, 16], [235, -16]], P.crimson, 14); ctx.restore(); }
    } });
    cue(st, 'whoosh'); cue(st + one - 0.1, 'slam', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
