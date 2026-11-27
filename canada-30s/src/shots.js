// THE GREAT CANADIAN MAPLE SYRUP HEIST : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, nightSky, ground, hills, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#B97F4E', '#E3B98F', '#8D5A3A', '#D8A877'];
const HAIRS = ['#8A5A2B', '#2A1E16', '#D9B26A', '#2A1E16', '#5A3A22'];
const { person, head } = people(SKIN, ['merchant', 'worker', 'sailor', 'scholar']);
const pp = (x, y, h, i, o = {}) => person(x, y, h, i, { hairs: HAIRS, ...o });
const CRED = '#C0392B', LAKEB = '#4F86B0', SYRUP = '#B8641E', PINE = '#2F5E3C';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

const CA = proj(40, -142, 11.2, 300, 83, 22);
const MAIN = [[-141, 69.6], [-141, 60.3], [-137, 59], [-130, 55.9], [-127, 51], [-123.3, 49], [-95, 49], [-89, 48], [-84.5, 46.5], [-82.5, 42.5], [-79, 43.2], [-76.5, 44.2], [-74.5, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47.1], [-67, 45], [-64.5, 45.5], [-61, 45.5], [-60, 46.2], [-64, 49], [-66.5, 50.2], [-57.5, 51.5], [-56, 52], [-60, 55.5], [-61.8, 57.5], [-64.5, 60.3], [-70, 61], [-72, 58.5], [-77.5, 62.4], [-78, 58], [-76.7, 56], [-79.5, 51.5], [-82.3, 52.9], [-85, 55.3], [-92.4, 57], [-94.8, 59], [-94, 61], [-90, 64], [-85, 66], [-82, 69], [-89, 69], [-95, 68.5], [-97.5, 69], [-104, 68], [-110, 68], [-115, 67.8], [-120, 69.5], [-125, 69.8], [-130, 70], [-136, 69]].map(([a, b]) => CA(a, b));
const ISLES = [[[-80, 71], [-70, 70], [-62, 66], [-66, 63], [-74, 65], [-79, 68], [-85, 70], [-90, 72], [-85, 73]], [[-118, 70], [-105, 70], [-102, 73], [-112, 73], [-118, 72]], [[-90, 77], [-75, 79], [-62, 82], [-80, 83], [-92, 80]], [[-100, 73], [-92, 72], [-90, 75], [-98, 76]], [[-122, 72], [-118, 74], [-124, 76], [-126, 73]]].map((p) => p.map(([a, b]) => CA(a, b)));
const pip = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const LAKES = []; for (let k = 0; LAKES.length < 260 && k < 9000; k++) { const x = 60 + rnd(k * 3) * 960, y = 500 + rnd(k * 7) * 720; if (pip(x, y, MAIN)) LAKES.push([x, y, 3 + rnd(k + 1) * 7]); }
function caMap(seed, lakes = 1) { seaPage(seed); cut(P_poly(MAIN), P.land, { shadow: 0.8, edge: 5 }); ISLES.forEach((p) => cut(P_poly(p), P.land, { shadow: 0.5, edge: 4 })); LAKES.forEach(([x, y, r], i) => { const q = clamp(lakes * 1.6 - rnd(i + 5) * 0.6); if (q > 0) ell(x, y, r * 1.4 * q, r * q, LAKEB); }); }
function maple(x, y, s, c = CRED, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(() => { ctx.beginPath(); const pts = [[0, -100], [18, -60], [45, -72], [36, -30], [80, -40], [62, -10], [80, 0], [30, 20], [36, 40], [6, 30], [6, 70], [-6, 70], [-6, 30], [-36, 40], [-30, 20], [-80, 0], [-62, -10], [-80, -40], [-36, -30], [-45, -72], [-18, -60]]; pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); }, c, { shadow: 0.4, edge: 3 }); ctx.restore(); }
function barrel(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-60, -150, 120, 150, 22), '#C98B4A', { shadow: 0.5, edge: 3 }); for (const h of [-128, -75, -22]) rr(-62, h, 124, 12, 4), (ctx.fillStyle = '#5E4428'), ctx.fill(); maple(0, -86, 0.22, CRED); ctx.restore(); }
function pine(x, y, s, c = PINE) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-10, -40, 20, 40, 4), '#5E4428', { shadow: 0.2, edge: 2 }); for (let k = 0; k < 3; k++) cut(P_poly([[-90 + k * 18, -30 - k * 70], [90 - k * 18, -30 - k * 70], [0, -150 - k * 70]]), c, { shadow: 0.4, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: hundreds of lakes flood the map of Canada
  { const lk = Wd('lakes', 0), re = Wd('rest', 0);
    add({ id: 'S01', at: 0, cam: [540, 860], zoom: 0.08, note: 'HOOK: map of Canada fills with hundreds of blue lakes; CANADA > THE REST OF THE WORLD', draw(lt, d, t) {
      caMap(1, seg(lt, 0.1, lk + 0.6));
      K.slip('CANADA', 540, 200, eob(seg(lt, 0.05, 0.3)), -0.03, 76);
      if (lt > lk - 0.1) K.slip('MORE LAKES', 330, 1360, eob(seg(lt, lk - 0.1, lk + 0.2)), -0.04, 56);
      if (lt > re - 0.1) K.slip('THAN THE REST OF THE WORLD', 600, 1470, eob(seg(lt, re - 0.1, re + 0.2)), 0.02, 40);
    } });
    cue(0.05, 'whoosh'); cue(0.1, 'bubbles', { dur: 1.8, gain: 0.5 }); cue(lk - 0.1, 'pop'); cue(re - 0.1, 'sparkle', { dur: 1 }); }

  // 2 · the longest coastline on Earth: a red line races around the edge
  { const st = cut_(1), lo = Wd('longest', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.06, note: 'a crimson line traces the whole coast incl. the Arctic islands; LONGEST COASTLINE, 243,000 KM', draw(lt, d, t) {
      caMap(2, 1); const p = eio(seg(lt, 0.1, d * 0.9));
      [MAIN, ...ISLES].forEach((poly, j) => { const q = clamp(p * 1.3 - j * 0.06); if (q <= 0) return; const n = poly.length, m = q * n; ctx.beginPath(); ctx.moveTo(...poly[0]); for (let i = 1; i <= Math.min(n, Math.ceil(m)); i++) { const a = poly[i - 1], b = poly[i % n], k = Math.min(1, m - (i - 1)); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); } ctx.strokeStyle = P.crimson; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); });
      K.slip('LONGEST COASTLINE', 540, 200, eob(seg(lt, lo - 0.1, lo + 0.2)), -0.03, 60);
      if (lt > lo + 0.4) counterSlip('', 243000 * eo(seg(lt, lo + 0.4, d * 0.9)), ' KM', 540, 1400, eob(seg(lt, lo + 0.4, lo + 0.7)), 62);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 3, gain: 0.4 }); cue(st + lo - 0.1, 'pop'); }

  // 3 · 3/4 of the world's maple syrup: a tapped maple drips, syrup pours on pancakes
  { const st = cut_(2), tq = Wd('three', 2) - st, mp = Wd('maple', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.08, note: 'a red maple tree with a tap + bucket drips; a grinning cook pours syrup onto pancakes; 3/4 OF THE WORLD', draw(lt, d, t) {
      Z(1450, 1.15); sky(3, 1, '#E7E0CF'); ground(1350, '#E9E2D2');
      cut(P_rr(150, 800, 70, 560, 10), '#6E4630'); for (let k = 0; k < 14; k++) maple(185 + Math.cos(k * 1.3) * 190, 640 - Math.sin(k * 2.1) * 140, 0.9, k % 3 ? CRED : '#E0782E', k);
      line([[220, 1080], [270, 1080]], '#9C9488', 8); cut(P_poly([[240, 1100], [320, 1100], [310, 1200], [250, 1200]]), '#9C9488', { shadow: 0.4, edge: 3 }); const dy = ((t * 1.5) % 1); ell(268, 1090 + dy * 20, 6, 9, SYRUP);
      cut(P_rr(560, 1300, 360, 30, 8), '#E9DCBC', { shadow: 0.5, edge: 3 }); for (let k = 0; k < 4; k++) cut(() => { ctx.beginPath(); ctx.ellipse(740, 1285 - k * 26, 140, 26, 0, 0, TAU); }, '#D9A060', { shadow: 0.3, edge: 3 });
      const po = eo(seg(lt, mp - 0.6, mp + 0.6)); if (po > 0) cut(() => { ctx.beginPath(); ctx.moveTo(620, 1196); ctx.quadraticCurveTo(740, 1170 + 40 * po, 860, 1196); ctx.lineTo(860, 1196 + 60 * po); ctx.lineTo(820, 1196 + 30 * po); ctx.lineTo(760, 1200 + 70 * po); ctx.lineTo(700, 1196 + 30 * po); ctx.lineTo(620, 1196 + 50 * po); ctx.closePath(); }, SYRUP, { shadow: 0.2, edge: 2 });
      pp(560, 1640, 440, 0, { role: 'worker', dir: 1, t, mood: 'grin', arm: 70 });
      ctx.restore(); if (lt > tq - 0.1) K.slip('3/4 OF THE WORLD’S', 640, 300, eob(seg(lt, tq - 0.1, tq + 0.2)), -0.03, 56);
      if (lt > mp - 0.1) K.slip('MAPLE SYRUP', 640, 460, eob(seg(lt, mp - 0.1, mp + 0.2)), 0.03, 66);
    } });
    cue(st, 'whoosh'); cue(st + tq - 0.1, 'pop'); cue(st + mp - 0.1, 'pop'); cue(st + mp, 'sparkle', { dur: 1, gain: 0.5 }); }

  // 4 · RE-HOOK (red + white maple confetti)
  { const st = cut_(3), tw = Wd('twist', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: falling red/white confetti + maple leaves, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 1, CRED); for (let k = 0; k < 10; k++) maple(rnd(k + 3) * W, ((t * 220 + k * 190) % 2100) - 100, 0.5, k % 2 ? CRED : '#F7EFDC', t + k);
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 5 · a strategic maple syrup reserve: a warehouse full of barrels
  { const st = cut_(4), sr = Wd('strategic', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], zoom: 0.08, note: 'inside a huge warehouse, rows of syrup barrels stack up, a proud guard stands by; STRATEGIC RESERVE', draw(lt, d, t) {
      K.parchment(5); cut(P_rr(-300, -300, W + 600, 1760, 0), '#B7B2A6', { shadow: 0, edge: 0 }); for (let k = 0; k < 6; k++) line([[-300, 300 + k * 60], [W + 300, 300 + k * 60]], 'rgba(62,44,30,0.12)', 4); ground(1450, '#8E8A80');
      let n = 0; for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { const q = eob(seg(lt, 0.1 + n * 0.04, 0.35 + n * 0.04)); n++; if (q > 0) barrel(110 + k * 145, 1450 - r * 165, 0.95 * q); }
      pp(920, 1660, 440, 1, { role: 'guard', dir: -1, t, mood: 'grin', arm: 30 });
      K.slip('MAPLE SYRUP', 540, 240, eob(seg(lt, 0.05, 0.3)), -0.03, 64);
      if (lt > sr - 0.1) K.slip('STRATEGIC RESERVE', 540, 400, eob(seg(lt, sr - 0.1, sr + 0.2)), 0.03, 60);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 8; k++) cue(st + 0.1 + k * 0.14, 'thud', { gain: 0.3 }); cue(st + sr - 0.1, 'pop'); }

  // 6 · 2012: thieves stole millions of dollars' worth
  { const st = cut_(5), yr = Wd('twenty', 5) - st, th = Wd('thieves', 5) - st, mi = Wd('millions', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.08, note: 'night: two masked thieves tiptoe out rolling barrels; 2012 ribbon, MILLIONS OF $ STOLEN', draw(lt, d, t) {
      Z(1420, 1.35); nightSky(6); cut(P_rr(-300, 600, 800, 900, 0), '#5E5A52', { shadow: 0.5, edge: 4 }); cut(P_rr(260, 1050, 200, 400, 6), '#2A2830', { shadow: 0, edge: 3 }); ground(1450, '#3A3A4E');
      for (let i = 0; i < 2; i++) { const x = lerp(360 + i * 30, 560 + i * 190, eo(seg(lt, th - 0.4 + i * 0.3, d))); barrel(x + 110, 1450, 0.8, (x / 60) % TAU * 0.4); ctx.save(); pp(x, 1460, 400, i + 3, { role: 'worker', dir: 1, t, mood: 'grin', walk: lt * 8 + i, arm: 60 }); ctx.restore(); ctx.save(); ctx.translate(x, 1460); ctx.scale(400 / 640, 400 / 640); rr(-60, -575, 130, 34, 12); ctx.fillStyle = '#1E1E24'; ctx.fill(); ctx.restore(); }
      ctx.restore(); K.ribbon('2012', 540, 250, eob(seg(lt, yr - 0.2, yr + 0.2)));
      if (lt > mi - 0.1) K.slip('MILLIONS OF $ STOLEN!', 540, 440, eob(seg(lt, mi - 0.1, mi + 0.2)), 0.03, 56);
    } });
    cue(st, 'whoosh'); cue(st + yr - 0.2, 'thud', { gain: 0.6 }); cue(st + th - 0.4, 'slide', { dur: 2, gain: 0.4 }); cue(st + mi - 0.1, 'pop'); }

  // 7 · police got about two thirds back
  { const st = cut_(6), tt = Wd('two', 6) - st, bk = Wd('back', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.08, note: 'daylight: an officer rolls barrels back; a big pie chart fills 2/3; GOT 2/3 BACK', draw(lt, d, t) {
      sky(7, 1, '#E7E0CF'); cut(P_rr(-300, 700, 700, 800, 0), '#8E8A80', { shadow: 0.5, edge: 4 }); ground(1450, '#B7B2A6');
      for (let k = 0; k < 2; k++) barrel(lerp(1200, 330 + k * 150, eo(seg(lt, 0.1 + k * 0.2, 1.4 + k * 0.2))), 1450, 0.85, 0);
      pp(lerp(1300, 760, eo(seg(lt, 0.1, 1.4))), 1640, 460, 5, { role: 'guard', dir: -1, t, mood: 'grin', walk: lt < 1.4 ? lt * 9 : null, arm: 40 });
      const pc = eio(seg(lt, tt - 0.3, tt + 0.5)); cut(P_circ(760, 700, 160), '#E9DCBC', { shadow: 0.5, edge: 5 }); if (pc > 0) cut(() => { ctx.beginPath(); ctx.moveTo(760, 700); ctx.arc(760, 700, 160, -Math.PI / 2, -Math.PI / 2 + TAU * (2 / 3) * pc); ctx.closePath(); }, SYRUP, { shadow: 0, edge: 3 });
      K.slip('POLICE', 330, 300, eob(seg(lt, 0.05, 0.3)), -0.04, 60);
      if (lt > tt - 0.1) K.slip('GOT 2/3 BACK', 540, 450, eob(seg(lt, tt - 0.1, tt + 0.2)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.3, gain: 0.4 }); cue(st + tt - 0.3, 'zip', { gain: 0.5 }); cue(st + bk, 'sparkle', { dur: 0.8 }); }

  // 8 · CTA: pine forest, lake, canoe, friends in toques
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: snowy peaks, pine forest, a lake with a red canoe, three friends wave', draw(lt, d, t) {
      sky(8, 1, '#D6E4E2'); cut(P_poly([[-300, 1100], [150, 640], [420, 900], [680, 600], [1050, 960], [1380, 800], [1380, 1100]]), '#8E9AAE', { shadow: 0.5, edge: 5 }); for (const [x, y] of [[150, 640], [680, 600]]) cut(P_poly([[x - 70, y + 70], [x, y], [x + 70, y + 70]]), P.edge, { shadow: 0, edge: 3 });
      for (let k = 0; k < 12; k++) pine(-20 + k * 100, 1180 + (k % 2) * 30, 0.8 + (k % 3) * 0.1); cut(P_rr(-300, 1220, W + 600, 200, 0), LAKEB, { shadow: 0.3, edge: 4 }); cut(() => { ctx.beginPath(); ctx.moveTo(380, 1300); ctx.quadraticCurveTo(540, 1340, 700, 1300); ctx.lineTo(680, 1320); ctx.quadraticCurveTo(540, 1350, 400, 1320); ctx.closePath(); }, CRED, { shadow: 0.4, edge: 3 }); ground(1420, '#E9E2D2');
      Z(1600, 1.25); for (let i = 0; i < 3; i++) { pp(330 + i * 210, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); } ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
