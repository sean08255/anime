// BRAZIL TOUCHES ALMOST EVERY COUNTRY IN SOUTH AMERICA : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#B97F4E', '#E3B98F', '#8D5A3A', '#D8A877', '#6E4630', '#F0CBA4'];
const { person, head } = people(SKIN, ['worker', 'sailor', 'merchant', 'scholar']);
const GREEN = '#3F7D4E', GREEN2 = '#5E9A5A', YEL = '#F2C14E', JUNGLE = ['#2F5E3C', '#3F7D4E', '#5E9A5A', '#7EAE6A'];
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

const SAp = proj(140, -82, 16, 230, 13, 16);
const SA = [[-77.5, 8.5], [-72, 12], [-62, 10.6], [-60, 8.5], [-52, 5], [-50, 0], [-44.5, -2.6], [-35, -5.4], [-34.8, -7.5], [-39, -13.5], [-41, -22], [-48.5, -26], [-53.4, -33.7], [-58.4, -34.6], [-57.5, -38], [-62, -39], [-65, -42], [-67.5, -46.5], [-69, -51.5], [-68.5, -54.8], [-73, -53], [-75.5, -47], [-73.5, -42], [-73.7, -37], [-71.6, -30], [-70.3, -18.4], [-75.2, -15.4], [-81.2, -6], [-80, -1.5], [-80.5, 0.8], [-78.9, 1.8], [-77.3, 3.9]].map(([a, b]) => SAp(a, b));
const BR = [[-60, 5.2], [-56, 2], [-51.6, 4.2], [-50, 0], [-44.5, -2.6], [-35, -5.4], [-34.8, -7.5], [-39, -13.5], [-41, -22], [-48.5, -26], [-53.4, -33.7], [-57.6, -30.2], [-53.8, -27.2], [-54.2, -25.5], [-54.6, -22.3], [-57.5, -19.7], [-58.2, -16.3], [-60, -13.7], [-65.3, -10], [-70, -11], [-73.7, -7.4], [-70, -4], [-69.4, -1.1], [-70, 0.6], [-67, 1.8], [-64, 4]].map(([a, b]) => SAp(a, b));
const NB = [['VENEZUELA', -66, 7], ['COLOMBIA', -73.5, 4], ['GUYANA', -59, 5.5], ['SURINAME', -56, 4], ['PERU', -75, -10], ['BOLIVIA', -64.5, -17], ['PARAGUAY', -58.5, -23], ['ARGENTINA', -65, -36], ['URUGUAY', -56, -32.8]].map(([n, a, b]) => [n, ...SAp(a, b)]);
const CHILE = SAp(-71, -32), ECUA = SAp(-78.3, -1.5), BSB = SAp(-47.9, -15.8);
function check(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 22), GREEN, { shadow: 0.4, edge: 3 }); line([[-10, 0], [-3, 8], [11, -9]], P.edge, 6); ctx.restore(); }
function cross(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 28), P.crimson, { shadow: 0.5, edge: 4 }); line([[-11, -11], [11, 11]], P.edge, 7); line([[11, -11], [-11, 11]], P.edge, 7); ctx.restore(); }
function saMap(seed) { seaPage(seed); cut(P_poly(SA), P.land, { shadow: 0.8, edge: 6 }); cut(P_poly(BR), GREEN2, { shadow: 0.5, edge: 5 }); K.label('BRAZIL', BSB[0] - 30, BSB[1] - 120, 40, '#F7EFDC'); }
function tree(x, y, s, c, t, k) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5 + k) * 0.02); ctx.scale(s, s); cut(P_rr(-12, -180, 24, 180, 6), '#6E4630', { shadow: 0.3, edge: 2 }); for (let j = 0; j < 4; j++) cut(P_circ(Math.cos(j * 1.7) * 70, -200 - Math.sin(j * 2.1) * 50, 80 - j * 6), c, { shadow: 0.4, edge: 3 }); ctx.restore(); }
function toucan(x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 4); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 40, 60, 0, 0, TAU); }, '#1E1E1E', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -10, 26, 30, 0, 0, TAU); }, P.edge, { shadow: 0, edge: 0 }); cut(() => { ctx.beginPath(); ctx.moveTo(20, -40); ctx.quadraticCurveTo(110, -60, 120, -20); ctx.quadraticCurveTo(80, -10, 20, -15); ctx.closePath(); }, '#E0782E', { shadow: 0.3, edge: 3 }); circle(8, -30, 7, P.ink); ctx.restore(); }
function coffeePlant(x, y, s, t, k, pick) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, 0], [0, -260]], '#6E4630', 10); for (let j = 0; j < 6; j++) { const yy = -40 - j * 38, d = j % 2 ? 1 : -1; cut(() => { ctx.beginPath(); ctx.ellipse(d * 60, yy, 60, 22, d * 0.3, 0, TAU); }, GREEN, { shadow: 0.3, edge: 3 }); if (j > 0 && !(pick && j === 3)) for (let c = 0; c < 3; c++) circle(d * (20 + c * 14), yy + 16, 9, P.crimson); } ctx.restore(); }
function cup(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-70, -110, 140, 110, 24), P.edge); ctx.beginPath(); ctx.arc(76, -60, 26, -1.2, 1.2); ctx.strokeStyle = P.edge; ctx.lineWidth = 14; ctx.stroke(); ell(0, -104, 60, 12, '#5E3A22'); for (let k = 0; k < 3; k++) { ctx.beginPath(); const sx = -30 + k * 30; ctx.moveTo(sx, -130); ctx.bezierCurveTo(sx - 20, -170 - Math.sin(t * 3 + k) * 10, sx + 20, -200, sx, -240); ctx.strokeStyle = 'rgba(247,239,220,0.8)'; ctx.lineWidth = 7; ctx.stroke(); } ctx.restore(); }
function congress(x, y, s, p) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const q = (a, b) => eob(seg(p, a, b));
  const base = q(0, 0.3); if (base > 0) cut(P_rr(-360, -60 * base, 720, 60 * base, 4), '#EDE6D6');
  const tw = q(0.25, 0.65); if (tw > 0) for (const k of [-1, 1]) cut(P_rr(k * 40 - 32, -60 - 420 * tw, 64, 420 * tw, 4), '#EDE6D6');
  const dm = q(0.55, 0.9); if (dm > 0) { cut(() => { ctx.beginPath(); ctx.arc(-230, -60, 90 * dm, Math.PI, TAU); ctx.closePath(); }, '#EDE6D6'); cut(() => { ctx.beginPath(); ctx.moveTo(140, -60); ctx.quadraticCurveTo(230, -60 - 140 * dm, 320, -60); ctx.closePath(); ctx.moveTo(140, -60); ctx.lineTo(320, -60); }, '#EDE6D6'); cut(() => { ctx.beginPath(); ctx.ellipse(230, -60 - 70 * dm, 100 * dm, 30 * dm, 0, 0, TAU); }, '#D6CDB8', { shadow: 0, edge: 3 }); }
  ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Brazil floods green across the map, neighbours tick ✓, two get ✗
  { const bg = Wd('big', 0), ev = Wd('every', 0), tw = Wd('two', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0.06, note: 'HOOK: South America; Brazil grows green, 9 neighbours get ✓, Chile + Ecuador get ✗', draw(lt, d, t) {
      seaPage(1); cut(P_poly(SA), P.land, { shadow: 0.8, edge: 6 });
      const g = eob(seg(lt, 0.15, 0.7)); const c = BSB; ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(g, g); ctx.translate(-c[0], -c[1]); cut(P_poly(BR), GREEN2, { shadow: 0.5, edge: 5 }); ctx.restore();
      if (g > 0.8) K.label('BRAZIL', BSB[0] - 30, BSB[1] - 120, 40, '#F7EFDC');
      NB.forEach(([n, x, y], i) => check(x, y, eob(seg(lt, ev - 0.2 + i * 0.12, ev + i * 0.12))));
      cross(CHILE[0], CHILE[1], eob(seg(lt, tw - 0.1, tw + 0.15)) * 1.2); cross(ECUA[0], ECUA[1], eob(seg(lt, tw + 0.05, tw + 0.3)) * 1.2);
      if (lt > bg - 0.1) K.slip('SO BIG…', 760, 1200, eob(seg(lt, bg - 0.1, bg + 0.2)), 0.04, 54);
    } });
    cue(0.05, 'whoosh'); cue(0.15, 'slide', { dur: 0.6, gain: 0.5 }); for (let i = 0; i < 9; i++) cue(ev - 0.2 + i * 0.12, 'pop', { gain: 0.3 }); cue(tw - 0.1, 'thud'); cue(tw + 0.05, 'thud'); }

  // 2 · Chile and Ecuador
  { const st = cut_(1), ec = Wd('ecuador', 1) - st;
    add({ id: 'S02', at: st, cam: [(CHILE[0] + ECUA[0]) / 2, 700], zoom: 0.1, note: 'map: CHILE and ECUADOR slips beside the two ✗ marks', draw(lt, d, t) {
      saMap(2); cross(CHILE[0], CHILE[1], 1.2); cross(ECUA[0], ECUA[1], 1.2);
      K.slip('CHILE', CHILE[0] + 40, CHILE[1] + 90, eob(seg(lt, 0.05, 0.3)), -0.04, 50); K.slip('ECUADOR', ECUA[0] + 110, ECUA[1] - 80, eob(seg(lt, ec - 0.2, ec + 0.1)), 0.04, 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + ec - 0.2, 'pop'); }

  // 3 · the Amazon, the largest rainforest on Earth
  { const st = cut_(2), am = Wd('amazon', 2) - st, la = Wd('largest', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.08, note: 'layered rainforest, winding river, a toucan, an explorer gasps; AMAZON, LARGEST RAINFOREST ON EARTH', draw(lt, d, t) {
      sky(3, 1, '#CFE3D6'); ground(1280, '#5E9A5A');
      for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) tree(-40 + k * 160 + (r % 2) * 80, 900 + r * 160, 1.1 - r * 0.15, JUNGLE[r], t, k + r * 9);
      cut(() => { ctx.beginPath(); ctx.moveTo(380, 1300); ctx.bezierCurveTo(700, 1350, 300, 1480, 700, 1600); ctx.lineTo(960, 1600); ctx.bezierCurveTo(560, 1480, 960, 1350, 560, 1300); ctx.closePath(); }, '#8FB0A8', { shadow: 0.3, edge: 4 });
      toucan(820, 920, 1.1, t);
      person(220, 1560, 440, 1, { role: 'sailor', dir: 1, t, mood: lt > la ? 'wow' : 'smile', arm: lt > la ? 90 : 0 });
      K.slip('THE AMAZON', 540, 250, eob(seg(lt, am - 0.1, am + 0.2)), -0.03, 70);
      if (lt > la - 0.1) K.slip('LARGEST RAINFOREST ON EARTH', 540, 420, eob(seg(lt, la - 0.1, la + 0.2)), 0.03, 42);
    } });
    cue(st, 'whoosh'); cue(st + am - 0.1, 'pop'); cue(st + la - 0.1, 'sparkle', { dur: 1 }); }

  // 4 · more coffee than any other country for 100+ years
  { const st = cut_(3), ce = Wd('century', 3) - st, co = Wd('coffee', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.08, note: 'coffee rows with red cherries, a smiling farmer picks, a steaming cup; #1 COFFEE GROWER, 100+ YEARS', draw(lt, d, t) {
      Z(1500, 1.5); sky(4, 1, '#E9D8B0'); hills(1050, '#7EAE6A', 40, 0.005); ground(1250, '#8A5A3A');
      for (let k = 0; k < 6; k++) coffeePlant(80 + k * 190, 1330, 0.9, t, k, k === 2 && lt > co);
      person(470, 1560, 420, 0, { dir: 1, t, mood: 'grin', arm: 80 + 20 * Math.sin(t * 4) });
      ctx.restore(); cup(860, 1450, 1.1, t);
      if (lt > ce - 0.1) K.slip('100+ YEARS', 300, 300, eob(seg(lt, ce - 0.1, ce + 0.2)), -0.04, 58);
      if (lt > co - 0.1) K.slip('#1 IN COFFEE', 700, 450, eob(seg(lt, co - 0.1, co + 0.2)), 0.04, 66);
    } });
    cue(st, 'whoosh'); cue(st + ce - 0.1, 'pop'); cue(st + co - 0.1, 'pop'); cue(st + co, 'sparkle', { dur: 0.8, gain: 0.5 }); }

  // 5 · RE-HOOK
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: green/yellow spinning rings, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 2, GREEN2); ctx.save(); ctx.globalAlpha = 0.5; circle(540, 960, 260, YEL); ctx.restore();
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6 · Brasília built from nothing in under 4 years
  { const st = cut_(5), bs = Wd('bras', 5) - st, no = Wd('nothing', 5) - st, fo = Wd('four', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.08, note: 'empty plain; the Congress towers and domes rise; year counter 1956→1960; builders cheer', draw(lt, d, t) {
      sky(6, 1, '#D6E4E2'); ground(1300, '#C9A36A');
      congress(540, 1300, 1.3, seg(lt, no - 0.4, d * 0.92));
      for (let i = 0; i < 2; i++) person(120 + i * 840, 1600, 400, i + 2, { role: 'worker', dir: i ? -1 : 1, t, mood: lt > fo ? 'grin' : 'smile', arm: lt > fo ? 100 : 30 + 30 * Math.abs(Math.sin(t * 5 + i)) });
      K.slip('BRASÍLIA', 540, 240, eob(seg(lt, bs - 0.1, bs + 0.2)), -0.03, 70);
      if (lt > no - 0.4) K.ribbon(String(Math.round(lerp(1956, 1960, eio(seg(lt, no - 0.4, fo + 0.3))))), 540, 420, eob(seg(lt, no - 0.4, no - 0.1)), 80);
      if (lt > fo - 0.1) K.slip('UNDER 4 YEARS!', 540, 590, eob(seg(lt, fo - 0.1, fo + 0.2)), 0.03, 54);
    } });
    cue(st, 'whoosh'); cue(st + bs - 0.1, 'pop'); for (let k = 0; k < 6; k++) cue(st + no - 0.3 + k * 0.4, 'thud', { gain: 0.35 }); cue(st + fo - 0.1, 'sparkle', { dur: 1 }); }

  // 7 · from above it looks like an airplane
  { const st = cut_(6), ab = Wd('above', 6) - st, ap = Wd('airplane', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.1, note: "aerial plan: curved 'wings' of blocks + the long 'body' axis, a paper airplane outline traces over it", draw(lt, d, t) {
      Z(1060, 1.08); K.parchment(7); ctx.fillStyle = '#C9B07E'; ctx.fillRect(-300, -300, W + 600, H + 600);
      cut(() => { ctx.beginPath(); ctx.ellipse(760, 1250, 200, 380, -0.3, 0, TAU); }, '#7A9AB8', { shadow: 0.3, edge: 4 });
      const wing = (k) => { const a = -1.15 + k * 2.3 / 23; return [540 + Math.sin(a) * 430, 1050 - Math.cos(a) * 230 + 80]; };
      for (let k = 0; k < 24; k++) { const [x, y] = wing(k); const q = eob(seg(lt, 0.05 + k * 0.03, 0.3 + k * 0.03)); if (q > 0) cut(P_rr(x - 20 * q, y - 14 * q, 40 * q, 28 * q, 3), '#EDE6D6', { shadow: 0.3, edge: 2 }); }
      for (let k = 0; k < 10; k++) { const y = 700 + k * 75, q = eob(seg(lt, 0.1 + k * 0.05, 0.35 + k * 0.05)); if (q > 0) cut(P_rr(540 - 26 * q, y - 18 * q, 52 * q, 36 * q, 3), '#F2EAD6', { shadow: 0.3, edge: 2 }); }
      const pq = eio(seg(lt, ap - 0.4, ap + 0.2)); if (pq > 0) { ctx.save(); ctx.globalAlpha = pq; ctx.setLineDash([22, 14]); ctx.strokeStyle = P.crimson; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(540, 640); ctx.lineTo(590, 1000); ctx.lineTo(990, 1060); ctx.lineTo(590, 1110); ctx.lineTo(570, 1400); ctx.lineTo(680, 1460); ctx.lineTo(540, 1470); ctx.lineTo(400, 1460); ctx.lineTo(510, 1400); ctx.lineTo(490, 1110); ctx.lineTo(90, 1060); ctx.lineTo(490, 1000); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      ctx.restore(); K.slip('FROM ABOVE…', 540, 260, eob(seg(lt, ab - 0.1, ab + 0.2)), -0.03, 64);
      if (lt > ap - 0.1) K.slip('AN AIRPLANE!', 540, 430, eob(seg(lt, ap - 0.1, ap + 0.2)), 0.03, 70);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1, gain: 0.4 }); cue(st + ap - 0.4, 'zip', { gain: 0.5 }); cue(st + ap - 0.1, 'pop'); }

  // 8 · CTA: Rio beach, Sugarloaf, friends wave
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: Rio — Sugarloaf-style peaks, sea, sand, three friends wave', draw(lt, d, t) {
      Z(1520, 1.2); sky(8, 1, '#CFE3E8');
      cut(() => { ctx.beginPath(); ctx.moveTo(500, 1200); ctx.quadraticCurveTo(560, 760, 700, 760); ctx.quadraticCurveTo(800, 780, 840, 1200); ctx.closePath(); }, '#5E7A5A', { shadow: 0.6, edge: 5 });
      cut(() => { ctx.beginPath(); ctx.moveTo(220, 1200); ctx.quadraticCurveTo(260, 960, 360, 950); ctx.quadraticCurveTo(450, 960, 480, 1200); ctx.closePath(); }, '#6E8B5E', { shadow: 0.5, edge: 5 });
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 1200); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, 1200 + Math.sin(x * 0.02 + t * 2) * 8); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, '#6FA3B5', { shadow: 0.4, edge: 5 });
      cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 1380); ctx.quadraticCurveTo(540, 1330, 1380, 1400); ctx.lineTo(1380, H + 300); ctx.closePath(); }, '#EBD3A0', { shadow: 0.4, edge: 5 });
      for (let i = 0; i < 3; i++) person(300 + i * 220, 1640, 440, i + 3, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) });
      ctx.restore(); ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
