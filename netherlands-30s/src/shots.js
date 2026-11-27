// A COUNTRY BUILT BELOW THE SEA : Paper Passport (built to VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#E3B98F', '#B97F4E', '#EAC29C', '#8D5A3A'];
const HAIRS = ['#D9B26A', '#8A5A2B', '#2A1E16', '#C98B4A', '#2A1E16'];
const { person, head } = people(SKIN, ['merchant', 'sailor', 'worker', 'scholar']);
const pp = (x, y, h, i, o = {}) => person(x, y, h, i, { hairs: HAIRS, ...o });
const SEA = '#6F9BA8', GRASS = '#8EAE5E', ORANGE = '#E0782E', BRICK = ['#A8503E', '#8C4A3A', '#B9704E', '#7A3E30'];
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

function dHouse(x, y, w, h, c) { cut(() => { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y - h); const st = w / 6; ctx.lineTo(x - w / 2 + st, y - h); ctx.lineTo(x - w / 2 + st, y - h - 40); ctx.lineTo(x - w / 2 + 2 * st, y - h - 40); ctx.lineTo(x - w / 2 + 2 * st, y - h - 80); ctx.lineTo(x + w / 2 - 2 * st, y - h - 80); ctx.lineTo(x + w / 2 - 2 * st, y - h - 40); ctx.lineTo(x + w / 2 - st, y - h - 40); ctx.lineTo(x + w / 2 - st, y - h); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w / 2, y); ctx.closePath(); }, c, { shadow: 0.6, edge: 4 }); for (let r = 0; r < Math.floor(h / 100); r++) for (let j = 0; j < 2; j++) { rr(x - w / 4 + j * w / 2 - 18, y - h + 30 + r * 100, 36, 56, 4); ctx.fillStyle = '#F2EAD6'; ctx.fill(); } }
function windmill(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-90, 0], [90, 0], [55, -360], [-55, -360]]), '#7A5A34'); cut(P_poly([[-75, -350], [75, -350], [0, -440]]), '#4A3A2E'); rr(-25, -80, 50, 80, 20); ctx.fillStyle = '#3E2C1E'; ctx.fill(); ctx.translate(0, -360); ctx.rotate(t * 2); for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); cut(P_rr(-8, 0, 16, 300, 6), '#5E4428', { shadow: 0.4, edge: 2 }); cut(P_rr(8, 60, 60, 230, 4), '#F2EAD6', { shadow: 0.3, edge: 3 }); } circle(0, 0, 18, P.ink); ctx.restore(); }
function cow(x, y, s, dir = 1, t = 0, i = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); for (const k of [-50, -20, 30, 60]) cut(P_rr(k - 8, -60, 16, 60, 6), '#3E2C1E', { shadow: 0.2, edge: 2 }); cut(P_rr(-80, -150, 170, 95, 40), '#F2EAD6'); ell(-30, -120, 26, 18, '#3E2C1E', 0.3); ell(40, -90, 20, 14, '#3E2C1E'); cut(() => { ctx.beginPath(); ctx.ellipse(110, -150, 40, 32, 0.2, 0, TAU); }, '#F2EAD6', { shadow: 0.3, edge: 3 }); ell(130, -135, 18, 12, '#E8A7A0'); const bl = ((t + i) % 3) < 0.12; if (bl) line([[100, -162], [114, -162]], P.ink, 4); else circle(108, -162, 6, P.ink); ctx.restore(); }
function bike(x, y, s, t, i) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const wx of [-95, 95]) { ctx.beginPath(); ctx.arc(wx, -62, 58, 0, TAU); ctx.strokeStyle = P.ink; ctx.lineWidth = 9; ctx.stroke(); ctx.save(); ctx.translate(wx, -62); ctx.rotate(-t * 8); for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI / 3); line([[-54, 0], [54, 0]], 'rgba(62,44,30,0.5)', 3); } ctx.restore(); }
  const c = [P.crimson, P.royal, ORANGE, P.green][i % 4]; line([[-95, -62], [-20, -62], [40, -150], [-50, -150], [-95, -62]], c, 10); line([[-20, -62], [-50, -165]], c, 10); line([[40, -150], [95, -62]], c, 10); line([[40, -150], [55, -190], [80, -190]], P.ink, 8); cut(P_rr(-80, -178, 60, 18, 8), P.ink, { shadow: 0, edge: 2 });
  pp(-40, -50, 380, i, { dir: 1, t, mood: i % 2 ? 'grin' : 'smile', arm: 70 }); ctx.restore(); }
function tulip(x, y, s, c = P.crimson, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + x) * 0.04); ctx.scale(s, s); line([[0, 0], [0, -150]], '#4F6D4A', 10); cut(() => { ctx.beginPath(); ctx.ellipse(-28, -70, 14, 40, -0.6, 0, TAU); }, '#6E8B4A', { shadow: 0.2, edge: 2 }); cut(() => { ctx.beginPath(); ctx.moveTo(-40, -150); ctx.quadraticCurveTo(-46, -230, -26, -240); ctx.lineTo(-12, -205); ctx.lineTo(0, -245); ctx.lineTo(12, -205); ctx.lineTo(26, -240); ctx.quadraticCurveTo(46, -230, 40, -150); ctx.quadraticCurveTo(0, -125, -40, -150); ctx.closePath(); }, c, { shadow: 0.4, edge: 3 }); ctx.restore(); }

const NL = proj(110, 3.2, 210, 330, 53.6, 340);
const NLP = [[3.4, 51.4], [4.0, 51.9], [4.6, 52.9], [4.8, 53.2], [5.4, 53.4], [6.9, 53.4], [7.2, 53.2], [7.0, 52.2], [6.7, 52.0], [5.9, 51.8], [6.2, 51.3], [5.9, 50.8], [5.7, 50.8], [5.6, 51.3], [4.6, 51.4]].map(([a, b]) => NL(a, b));
const LAKE = [[5.0, 53.05], [5.45, 52.92], [5.62, 52.65], [5.15, 52.5], [5.0, 52.4], [5.05, 52.75]].map(([a, b]) => NL(a, b));
const POLDERS = [
  [[5.15, 52.55], [5.55, 52.64], [5.85, 52.55], [5.8, 52.36], [5.4, 52.3], [5.12, 52.38]],
  [[5.45, 52.86], [5.85, 52.86], [5.9, 52.62], [5.56, 52.64]],
  [[4.92, 52.9], [5.12, 52.9], [5.12, 52.76], [4.95, 52.76]]].map((p) => p.map(([a, b]) => NL(a, b)));

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: the sea rises ABOVE the land; only a dike holds it back
  { const qu = Wd('quarter', 0), be = Wd('below', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], zoom: 0.06, note: 'HOOK: cross-section — the sea surges up higher than the village, a dike holds it; SEA LEVEL line', draw(lt, d, t) {
      sky(1, 1, '#D6E4E2');
      const lvl = lerp(1250, 880, eio(seg(lt, 0.1, 1.0)));
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, lvl); for (let x = -300; x <= 360; x += 30) ctx.lineTo(x, lvl + Math.sin(x * 0.03 + t * 3) * 10); ctx.lineTo(360, H + 300); ctx.closePath(); }, SEA, { shadow: 0.4, edge: 5 });
      cut(P_poly([[250, H + 300], [250, 1250], [330, 840], [430, 840], [520, 1250], [520, H + 300]]), GRASS, { shadow: 0.8, edge: 5 });
      cut(P_rr(500, 1250, 900, 900, 0), GRASS, { shadow: 0.3, edge: 4 });
      for (let k = 0; k < 3; k++) dHouse(640 + k * 150, 1250, 130, 200 + (k % 2) * 50, BRICK[k]);
      cow(880, 1360, 0.55, -1, t, 1);
      for (let i = 0; i < 2; i++) pp(600 + i * 120, 1420, 300, i, { dir: -1, t, mood: lt > 0.8 ? 'wow' : 'smile', arm: lt > 1 ? 90 : 0 });
      if (lt > 0.9) { ctx.save(); ctx.setLineDash([24, 16]); line([[-300, 880], [W + 300, 880]], P.crimson, 7); ctx.restore(); K.label('SEA LEVEL', 760, 850, 34, P.crimson); const ah = eob(seg(lt, be - 0.3, be)); if (ah > 0) { line([[1000, 890], [1000, lerp(890, 1240, ah)]], P.crimson, 8); cut(P_poly([[982, lerp(890, 1240, ah) - 16], [1018, lerp(890, 1240, ah) - 16], [1000, lerp(890, 1240, ah) + 14]]), P.crimson, { shadow: 0, edge: 2 }); } }
      K.slip('THE NETHERLANDS', 540, 250, eob(seg(lt, 0.05, 0.35)), -0.03, 60);
      if (lt > qu - 0.1) K.slip('1/4 BELOW SEA LEVEL', 540, 420, eob(seg(lt, qu - 0.1, qu + 0.2)), 0.03, 54);
    } });
    cue(0.05, 'whoosh'); cue(0.1, 'slide', { dur: 1, gain: 0.7 }); cue(qu - 0.1, 'pop'); cue(be - 0.3, 'zip', { gain: 0.5 }); }

  // 2 · the Dutch built their own land: polders pop out of the lake on the map
  { const st = cut_(1), ld = Wd('land', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.08, note: 'map: three polders rise out of the IJsselmeer as new land, NEW LAND slip', draw(lt, d, t) {
      seaPage(2); cut(P_poly(NLP), P.land, { shadow: 0.8, edge: 6 }); cut(P_poly(LAKE), P.sea, { shadow: 0, edge: 3 });
      POLDERS.forEach((p, i) => { const q = eob(seg(lt, 0.2 + i * 0.3, 0.55 + i * 0.3)); if (q <= 0) return; const c = p.reduce((a, b) => [a[0] + b[0] / p.length, a[1] + b[1] / p.length], [0, 0]); ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(q, q); ctx.translate(-c[0], -c[1]); cut(P_poly(p), '#B7C98A', { shadow: 0.6, edge: 4 }); ctx.restore(); });
      const A = NL(4.9, 52.37); circle(A[0], A[1], 12, P.crimson); K.label('AMSTERDAM', A[0] - 60, A[1] + 44, 28);
      K.slip('NEW LAND!', 540, 230, eob(seg(lt, ld - 0.3, ld)), -0.03, 70);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + 0.2 + i * 0.3, 'pop'); }

  // 3 · dikes hold back the sea, windmills pump the water out
  { const st = cut_(2), dk = Wd('dikes', 2) - st, wm = Wd('windmills', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.06, note: 'a windmill on the dike spins and lifts water from the low field into the high canal; DIKES, WINDMILLS', draw(lt, d, t) {
      sky(3, 1, '#D6E4E2');
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 980); for (let x = -300; x <= 300; x += 30) ctx.lineTo(x, 980 + Math.sin(x * 0.03 + t * 3) * 8); ctx.lineTo(300, H + 300); ctx.closePath(); }, SEA, { shadow: 0.4, edge: 5 });
      cut(P_poly([[220, H + 300], [220, 1300], [300, 940], [460, 940], [560, 1300], [560, H + 300]]), GRASS, { shadow: 0.8, edge: 5 }); cut(P_rr(540, 1300, 900, 900, 0), GRASS, { shadow: 0.3, edge: 4 });
      windmill(380, 950, 0.85, t * (lt > wm - 0.3 ? 2.2 : 0.6));
      for (let k = 0; k < 6; k++) { const ph = (t * 1.4 + k / 6) % 1; ellDrop(lerp(640, 330, ph), lerp(1300, 960, ph) - Math.sin(ph * Math.PI) * 120, lt > wm - 0.3); }
      cow(820, 1460, 0.6, -1, t, 2); pp(680, 1560, 380, 2, { dir: 1, t, mood: 'grin', arm: 70 });
      if (lt > dk - 0.1) K.slip('DIKES', 300, 300, eob(seg(lt, dk - 0.1, dk + 0.2)), -0.04, 70);
      if (lt > wm - 0.1) K.slip('WINDMILLS', 760, 420, eob(seg(lt, wm - 0.1, wm + 0.2)), 0.04, 66);
    } });
    cue(st, 'whoosh'); cue(st + dk - 0.1, 'pop'); cue(st + wm - 0.1, 'pop'); cue(st + wm, 'slide', { dur: 1.4, gain: 0.4 }); }
  function ellDrop(x, y, on) { if (on) ell(x, y, 10, 14, '#BFE3F2'); }

  // 4 · more bikes than people
  { const st = cut_(3), bk = Wd('bikes', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.06, note: 'canal houses, a stream of smiling cyclists rides past; MORE BIKES THAN PEOPLE', draw(lt, d, t) {
      Z(1450, 1.35); sky(4, 1, '#D6E4E2'); for (let k = 0; k < 7; k++) dHouse(70 + k * 160, 1250, 150, 330 + (k % 3) * 60, BRICK[k % 4]); ground(1250, '#9C9488');
      for (let i = 0; i < 4; i++) { const x = ((lt * 380 + i * 360) % 1700) - 300; bike(x, 1520, 0.75, t, i); }
      ctx.restore(); K.slip('MORE BIKES', 540, 260, eob(seg(lt, bk - 0.3, bk)), -0.03, 70); if (lt > bk + 0.2) K.slip('THAN PEOPLE', 540, 420, eob(seg(lt, bk + 0.2, bk + 0.5)), 0.03, 58);
    } });
    cue(st, 'whoosh'); cue(st + bk - 0.3, 'pop'); for (let k = 0; k < 3; k++) cue(st + 0.3 + k * 0.6, 'tock', { gain: 0.4 }); }

  // 5 · Amsterdam: 100+ km of canals
  { const st = cut_(4), am = Wd('amsterdam', 4) - st, hu = Wd('hundred', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], zoom: 0.08, note: 'Amsterdam canal: gabled houses, a boat with waving passengers, counter to 100+ KM', draw(lt, d, t) {
      sky(5, 1, '#D6E4E2'); for (let k = 0; k < 7; k++) dHouse(70 + k * 160, 1150, 150, 380 + (k % 3) * 70, BRICK[(k + 1) % 4]); cut(P_rr(-300, 1150, W + 600, 50, 0), '#7A6A5A', { shadow: 0.3, edge: 3 });
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 1220); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, 1220 + Math.sin(x * 0.02 + t * 2) * 8); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, SEA, { shadow: 0.4, edge: 5 });
      const bx = lerp(-300, 640, eo(seg(lt, 0, d))); cut(P_rr(bx - 260, 1260, 520, 80, 30), '#3E4A5A', { shadow: 0.5, edge: 4 }); for (let i = 0; i < 4; i++) head(bx - 180 + i * 120, 1235, 44, i, t + i, i % 2 ? 'grin' : 'smile', 1, HAIRS[i]);
      K.slip('AMSTERDAM', 540, 250, eob(seg(lt, am - 0.1, am + 0.2)), -0.03, 72);
      if (lt > hu - 0.2) counterSlip('', 100 * eo(seg(lt, hu - 0.2, hu + 0.8)), '+ KM OF CANALS', 540, 420, eob(seg(lt, hu - 0.2, hu + 0.1)), 52);
    } });
    cue(st, 'whoosh'); cue(st + am - 0.1, 'pop'); cue(st + hu - 0.2, 'sparkle', { dur: 1 }); }

  // 6 · RE-HOOK (Dutch orange)
  { const st = cut_(5), wl = Wd('wild', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: spinning orange rays, THE WILD PART? slams in', draw(lt, d, t) {
      twistBG(t, 0, ORANGE, '#F0A060'); K.slip('THE WILD PART?', 540, 920, eob(seg(lt, wl - 0.3, wl)), -0.05, 96);
    } });
    cue(st, 'whoosh'); cue(st + wl - 0.3, 'slam', { gain: 0.7 }); }

  // 7 · 1637: one tulip bulb = one house
  { const st = cut_(6), tu = Wd('tulip', 6) - st, ho = Wd('house', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1050], zoom: 0.08, note: '1637 ribbon; a balance scale: one tulip on one side, a whole house on the other — it balances; merchant gasps', draw(lt, d, t) {
      K.parchment(7); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E7D7AE', { shadow: 0, edge: 0 }); ground(1450, '#9C7448');
      const tip = lt < ho ? 0.25 * eio(seg(lt, tu, tu + 0.6)) : lerp(0.25, 0, eob(seg(lt, ho - 0.2, ho + 0.4)));
      cut(P_rr(525, 900, 30, 550, 6), '#7A5A34'); cut(P_poly([[460, 1450], [620, 1450], [540, 1380]]), '#7A5A34');
      ctx.save(); ctx.translate(540, 900); ctx.rotate(-tip); line([[-330, 0], [330, 0]], '#5E4428', 16); circle(0, 0, 18, P.gold);
      for (const k of [-1, 1]) { line([[k * 330, 0], [k * 330 - 90, 180], [k * 330 + 90, 180], [k * 330, 0]], 'rgba(62,44,30,0.7)', 4); cut(P_rr(k * 330 - 120, 180, 240, 24, 10), P.gold, { shadow: 0.4, edge: 3 }); }
      ctx.save(); ctx.translate(-330, 180); ctx.rotate(tip); tulip(0, 0, eob(seg(lt, tu - 0.3, tu)) * 0.9, P.crimson, t); ctx.restore();
      ctx.save(); ctx.translate(330, 180); ctx.rotate(tip); const hq = eob(seg(lt, ho - 0.4, ho - 0.1)); if (hq > 0) { ctx.scale(hq * 0.75, hq * 0.75); dHouse(0, 0, 220, 230, BRICK[0]); } ctx.restore();
      ctx.restore();
      pp(160, 1640, 420, 0, { role: 'merchant', dir: 1, t, mood: lt > ho ? 'wow' : 'smile', arm: lt > ho ? 100 : 0 });
      K.ribbon('1637', 540, 240, eob(seg(lt, 0.05, 0.4)));
      if (lt > ho) K.slip('1 BULB = 1 HOUSE', 540, 440, eob(seg(lt, ho, ho + 0.3)), -0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'thud', { gain: 0.5 }); cue(st + tu - 0.3, 'pop'); cue(st + ho - 0.4, 'pop'); cue(st + ho, 'boing', { gain: 0.5 }); }

  // 8 · CTA: tulip fields + windmill
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: striped tulip fields, a windmill, three friends wave', draw(lt, d, t) {
      Z(1500, 1.3); sky(8, 1, '#D6E4E2'); windmill(800, 1180, 0.7, t); ground(1180, GRASS);
      for (let r = 0; r < 5; r++) for (let k = 0; k < 16; k++) tulip(-20 + k * 72 + (r % 2) * 36, 1230 + r * 70, 0.38 + r * 0.05, [P.crimson, ORANGE, '#F2C14E', '#D9748C', P.crimson][r], t + k);
      for (let i = 0; i < 3; i++) pp(300 + i * 200, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) });
      ctx.restore(); ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
