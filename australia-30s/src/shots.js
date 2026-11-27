// AUSTRALIA LOST A WAR TO EMUS : Paper Passport (built to VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, nightSky, ground, hills, star, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#E3B98F', '#B97F4E', '#F0CBA4', '#8D5A3A', '#D8A877'];
const { person } = people(SKIN, ['worker', 'sailor', 'merchant', 'scholar']);
const RED = '#C4683E', RED2 = '#A8502E', OUT = '#D99A5B', KANGA = '#B7794A', EMU = '#6E5F52';

/** a paper kangaroo facing dir, hopping (hop 0..1 lifts it) */
function roo(x, y, s, dir = 1, hop = 0, t = 0, seed = 0) {
  ctx.save(); ctx.translate(x, y - hop * 60 * s); ctx.scale(s * dir, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-40, -60); ctx.quadraticCurveTo(-150, -10, -200, 10); ctx.lineTo(-190, 24); ctx.quadraticCurveTo(-130, 10, -30, -20); ctx.closePath(); }, KANGA, { shadow: 0.4, edge: 3 });  // tail
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -90, 62, 95, 0.35, 0, TAU); }, KANGA);                                                                                                     // body
  cut(() => { ctx.beginPath(); ctx.ellipse(10, -50, 40, 46, 0.2, 0, TAU); }, '#D9A877', { shadow: 0, edge: 0 });                                                                       // belly
  cut(P_rr(-30, -20, 110, 26, 13), KANGA, { shadow: 0.4, edge: 3 });                                                                                                                       // foot
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(40, -130); ctx.rotate(0.6); ctx.roundRect(-10, 0, 20, 60, 10); ctx.restore(); }, KANGA, { shadow: 0.3, edge: 3 });             // arm
  for (const k of [0, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(28 + k * 22, -228, 12, 34, -0.2 + k * 0.4, 0, TAU); }, KANGA, { shadow: 0.3, edge: 3 });                              // ears
  cut(() => { ctx.beginPath(); ctx.ellipse(45, -180, 46, 36, 0.15, 0, TAU); ctx.ellipse(85, -170, 32, 22, 0.2, 0, TAU); }, KANGA);                                                       // head + snout
  const bl = ((t + seed * 1.3) % 2.9) < 0.12; if (bl) line([[50, -190], [66, -190]], P.ink, 5); else { circle(58, -190, 8, P.ink); circle(60, -193, 3, P.edge); }
  circle(114, -172, 7, P.ink); ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(96, -160, 12, 0.2, 1.4); ctx.stroke();
  ctx.restore();
}
/** a paper emu facing dir, running (run = phase) */
function emu(x, y, s, dir = 1, run = 0, t = 0, seed = 0) {
  ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(run)) * 14 * s); ctx.scale(s * dir, s);
  for (const k of [-1, 1]) { const a = Math.sin(run + (k > 0 ? 0 : Math.PI)) * 0.5; ctx.save(); ctx.translate(k * 10, -150); ctx.rotate(a); cut(P_rr(-7, 0, 14, 150, 7), '#8A7A66', { shadow: 0.3, edge: 2 }); cut(P_rr(-4, 140, 40, 12, 6), '#8A7A66', { shadow: 0, edge: 2 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(-10, -200, 110, 75, -0.1, 0, TAU); }, EMU);
  ctx.strokeStyle = 'rgba(40,30,24,0.4)'; ctx.lineWidth = 4; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-90 + k * 30, -230); ctx.lineTo(-100 + k * 30, -170); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(60, -230); ctx.quadraticCurveTo(110, -300, 95, -380); ctx.lineTo(120, -385); ctx.quadraticCurveTo(140, -300, 90, -210); ctx.closePath(); }, '#7E8FA0', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(112, -395, 32, 26, 0, 0, TAU); }, EMU, { shadow: 0.3, edge: 3 }); cut(P_poly([[136, -402], [178, -392], [136, -384]]), '#3E2C1E', { shadow: 0, edge: 2 });
  const bl = ((t + seed * 1.1) % 2.7) < 0.12; if (bl) line([[110, -402], [126, -402]], P.ink, 4); else { circle(120, -402, 7, P.ink); circle(122, -405, 2.5, P.edge); }
  ctx.restore();
}
function outback(seed, sunset = false) { K.parchment(seed); ctx.fillStyle = sunset ? '#F0B07A' : '#E9D3A6'; ctx.fillRect(-300, -300, W + 600, 1500); cut(P_circ(820, 380, 85), sunset ? '#E0782E' : '#EFC66A', { shadow: 0.4, edge: 5 }); hills(1150, RED2, 25, 0.004); ground(1300, OUT); for (let k = 0; k < 12; k++) cut(P_circ(rnd(k + seed) * W, 1340 + rnd(k + 7) * 200, 14 + rnd(k) * 10), '#8E9A5A', { shadow: 0.2, edge: 2 }); }
function wheat(x, y, s, t, k) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + k) * 0.05); ctx.scale(s, s); line([[0, 0], [0, -120]], '#C9A35A', 5); for (let j = 0; j < 5; j++) { ell(-8, -100 - j * 12, 7, 12, '#D9B26A', -0.5); ell(8, -100 - j * 12, 7, 12, '#D9B26A', 0.5); } ctx.restore(); }
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };
const AU = proj(80, 112.5, 22.5, 450, -10, 22.5);
const AUS = [[113.5, -22], [114.2, -26.3], [115.0, -33.6], [117.9, -35.1], [123, -33.9], [129, -31.6], [134, -32.4], [137.8, -35.6], [140.6, -38.0], [144, -38.4], [146.3, -39.1], [150, -37.5], [151.3, -33.8], [153.6, -28.2], [153, -25.5], [149, -21.5], [146.2, -18.8], [145.4, -14.9], [143.5, -14], [142.5, -10.7], [141.6, -12.8], [141.5, -17], [139.5, -17.5], [136.7, -15.8], [136.9, -12.3], [132.6, -11.5], [130.1, -13.2], [129.4, -14.9], [126.8, -13.8], [124.4, -16.3], [122.2, -17.9], [119.5, -20.0], [116.7, -20.6], [114.0, -21.8]].map(([a, b]) => AU(a, b));
const TAS = [[144.6, -40.7], [148.3, -40.9], [148.0, -43.2], [146.0, -43.6], [145.2, -42.2]].map(([a, b]) => AU(a, b));
const REEF = [[143.6, -11.5], [144.6, -14.5], [146.2, -17.0], [148.3, -19.5], [150.6, -21.8], [152.6, -23.8]].map(([a, b]) => AU(a, b));
const ULURU = AU(131.0, -25.3);
function auMap(seed) { seaPage(seed); cut(P_poly(AUS), OUT, { shadow: 0.8, edge: 6 }); cut(P_poly(TAS), OUT, { shadow: 0.5, edge: 4 }); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: a mob of kangaroos hops in and outnumbers three surprised people
  { const ka = Wd('kangaroos', 0), pe = Wd('people', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], zoom: 0.06, note: 'HOOK: outback, kangaroos hop in and outnumber 3 surprised people; KANGAROOS > PEOPLE', draw(lt, d, t) {
      Z(1560, 1.45); outback(1);
      for (let k = 0; k < 9; k++) { const q = seg(lt, 0.05 + k * 0.12, 0.6 + k * 0.12); if (q <= 0) continue; const x = lerp(1250, 60 + (k % 5) * 110, eo(q)), y = 1360 + Math.floor(k / 5) * 140; roo(x, y, 0.75 + (k % 3) * 0.08, -1, q < 1 ? Math.abs(Math.sin(q * 9)) : Math.abs(Math.sin(t * 5 + k)) * 0.3, t, k); }
      for (let i = 0; i < 3; i++) person(600 + i * 120, 1600, 360, i, { dir: -1, t, mood: lt > ka ? 'wow' : 'smile', arm: lt > pe ? 80 : 0 });
      ctx.restore();
      if (lt > ka - 0.1) K.slip('KANGAROOS', 330, 330, eob(seg(lt, ka - 0.1, ka + 0.2)), -0.04, 60);
      if (lt > pe - 0.1) { K.slip('>', 640, 330, eob(seg(lt, pe - 0.2, pe)), 0, 70); K.slip('PEOPLE', 850, 330, eob(seg(lt, pe - 0.1, pe + 0.2)), 0.04, 50); }
    } });
    cue(0.05, 'whoosh'); for (let k = 0; k < 9; k++) cue(0.4 + k * 0.12, 'boing', { gain: 0.25 }); cue(pe - 0.1, 'pop'); }

  // 2 · tens of millions: the map fills with kangaroo dots
  { const st = cut_(1), mi = Wd('millions', 1) - st;
    const DOTS = []; for (let k = 0; DOTS.length < 120 && k < 3000; k++) { const x = 100 + rnd(k * 3) * 880, y = 460 + rnd(k * 7) * 760; let c = false; for (let i = 0, j = AUS.length - 1; i < AUS.length; j = i++) { const [xi, yi] = AUS[i], [xj, yj] = AUS[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } if (c) DOTS.push([x, y]); }
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.06, note: 'map of Australia fills with 120 tiny kangaroos, TENS OF MILLIONS', draw(lt, d, t) {
      auMap(2); DOTS.forEach(([x, y], i) => { const q = eob(seg(lt, rnd(i) * 1.1, 0.25 + rnd(i) * 1.1)); if (q > 0) roo(x, y + 12, 0.16 * q, i % 2 ? 1 : -1, Math.abs(Math.sin(t * 6 + i)) * 0.4, t, i); });
      K.slip('TENS OF MILLIONS', 540, 280, eob(seg(lt, mi - 0.3, mi)), -0.02, 64);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 6; k++) cue(st + 0.1 + k * 0.18, 'pop', { gain: 0.3 }); }

  // 3a · the Great Barrier Reef on the map
  { const st = cut_(2), rf = Wd('reef', 2) - st, bg = Wd('biggest', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.12, note: 'map: the reef draws along the Queensland coast in coral colours', draw(lt, d, t) {
      auMap(3); const p = eio(seg(lt, 0.1, rf + 0.3)); ctx.save(); ctx.setLineDash([2, 22]); ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = '#E8806A';
      ctx.beginPath(); REEF.forEach(([x, y], i) => { const k = i / (REEF.length - 1); if (k <= p) (i ? ctx.lineTo(x + 26, y) : ctx.moveTo(x + 26, y)); }); ctx.stroke(); ctx.restore();
      K.slip('GREAT BARRIER REEF', 640, 300, eob(seg(lt, rf - 0.2, rf + 0.1)), -0.03, 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.2, gain: 0.4 }); cue(st + rf - 0.2, 'pop');
  // 3b · underwater: the biggest coral reef system on Earth
    const st2 = st + bg - 0.35;
    add({ id: 'S04', at: st2, cam: [540, 1000], zoom: 0.1, note: 'underwater: coral, fish, a smiling snorkeler; BIGGEST ON EARTH', draw(lt, d, t) {
      K.parchment(4); ctx.fillStyle = '#6FA3B5'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = '#5B8FA3'; ctx.fillRect(-300, 900, W + 600, 1200);
      for (let k = 0; k < 9; k++) { const x = 40 + k * 130, h = 200 + rnd(k) * 200, c = ['#E8806A', '#F2C14E', '#D9748C', '#8E6FB0', '#E0782E'][k % 5]; ctx.save(); ctx.translate(x, 1500); ctx.rotate(Math.sin(t * 1.5 + k) * 0.05); for (let j = 0; j < 4; j++) cut(P_rr(-14 + (j - 1.5) * 34, -h + j * 30, 28, h - j * 30, 14), c, { shadow: 0.4, edge: 3 }); ctx.restore(); }
      for (let k = 0; k < 7; k++) { const fx = ((t * (60 + k * 15) + k * 200) % 1400) - 160, fy = 700 + k * 90 + Math.sin(t * 2 + k) * 20; ctx.save(); ctx.translate(fx, fy); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 40, 22, 0, 0, TAU); ctx.moveTo(-36, 0); ctx.lineTo(-64, -20); ctx.lineTo(-64, 20); ctx.closePath(); }, ['#F2C14E', '#E0782E', '#4F7FB8'][k % 3], { shadow: 0.3, edge: 2 }); circle(22, -4, 5, P.ink); ctx.restore(); }
      ctx.save(); ctx.translate(560 + Math.sin(t) * 30, 1000); ctx.rotate(-1.1); person(0, 0, 460, 2, { role: 'sailor', dir: 1, t, mood: 'wow', arm: 100 }); ctx.restore();
      K.slip('BIGGEST ON EARTH', 540, 300, eob(seg(lt, 0.15, 0.45)), 0.03, 62);
      for (let k = 0; k < 6; k++) { const by = 1100 - ((t * 120 + k * 140) % 700); circle(420 + k * 18, by, 8 + (k % 3) * 3, 'rgba(247,239,220,0.7)'); }
    } });
    cue(st2, 'whoosh'); cue(st2, 'bubbles', { dur: 2, gain: 0.5 }); cue(st2 + 0.15, 'pop'); }

  // 4a · in the desert: a pin drops in the middle of the map
  { const st = cut_(3), ul = Wd('uluru', 3) - st;
    add({ id: 'S05', at: st, cam: [ULURU[0], ULURU[1]], zoom: 0.4, note: 'map: zoom toward the centre, a pin drops on Uluru', draw(lt, d, t) {
      auMap(5); const q = eob(seg(lt, 0.2, 0.5)); cut(P_circ(ULURU[0], ULURU[1] - 40 * q, 24 * q), P.crimson, { shadow: 0.5, edge: 4 }); line([[ULURU[0], ULURU[1]], [ULURU[0], ULURU[1] - 20 * q]], P.crimson, 6);
      K.slip('THE DESERT', ULURU[0], ULURU[1] - 160, eob(seg(lt, 0.1, 0.4)), -0.03, 48);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop');
  // 4b · Uluru at sunset, sacred to the Anangu
    const st2 = st + ul - 0.3, sa = Wd('sacred', 3) - st - (ul - 0.3);
    add({ id: 'S06', at: st2, cam: [540, 1100], zoom: 0.08, note: 'Uluru glows red at sunset, visitors watch quietly from a distance; ULURU, SACRED SITE', draw(lt, d, t) {
      outback(6, true);
      cut(() => { ctx.beginPath(); ctx.moveTo(60, 1250); ctx.quadraticCurveTo(80, 900, 300, 860); ctx.lineTo(820, 850); ctx.quadraticCurveTo(1000, 880, 1030, 1250); ctx.closePath(); }, RED, { shadow: 0.7, edge: 6 });
      ctx.strokeStyle = 'rgba(120,50,20,0.35)'; ctx.lineWidth = 7; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(180 + k * 90, 880); ctx.quadraticCurveTo(170 + k * 92, 1050, 150 + k * 95, 1240); ctx.stroke(); }
      for (let i = 0; i < 3; i++) person(200 + i * 150, 1620, 330, i + 2, { dir: 1, t, mood: 'calm' });
      K.slip('ULURU', 540, 300, eob(seg(lt, 0.1, 0.4)), -0.03, 80);
      if (lt > sa - 0.1) K.slip('SACRED TO THE ANANGU', 540, 470, eob(seg(lt, sa - 0.1, sa + 0.2)), 0.03, 44);
    } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'pop'); cue(st2 + sa - 0.1, 'sparkle', { dur: 1, gain: 0.5 }); }

  // 5 · RE-HOOK
  { const st = cut_(4), sg = Wd('strangest', 4) - st;
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: spinning outback-red rings, STRANGEST STORY? slams in', draw(lt, d, t) {
      twistBG(t, 2, RED); K.slip('STRANGEST STORY?', 540, 920, eob(seg(lt, sg - 0.3, sg)), -0.05, 84);
    } });
    cue(st, 'whoosh'); cue(st + sg - 0.3, 'slam', { gain: 0.7 }); }

  // 6a · 1932: emus raid the wheat
  { const st = cut_(5), so = Wd('soldiers', 5) - st;
    add({ id: 'S08', at: st, cam: [540, 1100], zoom: 0.06, note: '1932 ribbon, emus run through a wheat field, a farmer gasps', draw(lt, d, t) {
      Z(1560, 1.4); sky(8, 1, '#E9D3A6'); ground(1250, '#C9A35A'); for (let k = 0; k < 40; k++) wheat(-20 + (k % 20) * 58, 1300 + Math.floor(k / 20) * 120, 1, t, k);
      for (let k = 0; k < 4; k++) emu(lerp(1300 + k * 150, 150 + k * 230, eo(seg(lt, 0.1 + k * 0.15, 1.4 + k * 0.15))), 1420 + (k % 2) * 60, 0.8, -1, t * 12 + k, t, k);
      person(820, 1640, 380, 0, { role: 'worker', dir: -1, t, mood: 'wow', arm: 100 });
      ctx.restore(); K.ribbon('1932', 540, 280, eob(seg(lt, 0.05, 0.4)));
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'thud', { gain: 0.5 }); cue(st + 0.2, 'slide', { dur: 1.5, gain: 0.4 });
  // 6b · soldiers vs emus
    const st2 = st + so - 0.3, em = Wd('emus', 5) - st - (so - 0.3);
    add({ id: 'S09', at: st2, cam: [540, 1100], zoom: 0.08, note: 'soldiers march in from the left, emus face them; SOLDIERS VS EMUS', draw(lt, d, t) {
      Z(1580, 1.4); sky(9, 1, '#E9D3A6'); ground(1250, '#C9A35A'); for (let k = 0; k < 20; k++) wheat(-20 + k * 58, 1300, 1, t, k);
      for (let i = 0; i < 3; i++) person(lerp(-200, 230 + i * 120, eo(seg(lt, 0, 1.2))), 1600, 420, i + 5, { role: 'guard', dir: 1, t, mood: 'calm', walk: lt < 1.2 ? lt * 9 + i : null });
      for (let k = 0; k < 3; k++) emu(640 + k * 110, 1560 - (k % 2) * 40, 0.85, -1, Math.sin(t * 3 + k) * 0.3, t, k);
      ctx.restore(); K.slip('SOLDIERS', 260, 330, eob(seg(lt, 0.05, 0.3)), -0.04, 54); if (lt > em - 0.3) { K.slip('VS', 540, 330, eob(seg(lt, em - 0.4, em - 0.2)), 0, 54); K.slip('EMUS', 800, 330, eob(seg(lt, em - 0.3, em)), 0.04, 54); }
    } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'pop', { gain: 0.5 }); cue(st2 + em - 0.3, 'pop'); }

  // 7 · ...and the emus won
  { const st = cut_(6), wn = Wd('won', 6) - st;
    add({ id: 'S10', at: st, cam: [540, 1100], zoom: 0.1, note: 'emus dance, a puzzled soldier scratches his head; EMUS 1, ARMY 0', draw(lt, d, t) {
      Z(1600, 1.45); sky(10, 1, '#E9D3A6'); ground(1250, '#C9A35A');
      for (let k = 0; k < 3; k++) emu(520 + k * 150, 1560 - Math.abs(Math.sin(t * 7 + k)) * 30, 0.85, k % 2 ? 1 : -1, t * 6 + k, t, k);
      person(270, 1620, 460, 5, { role: 'guard', dir: 1, t, mood: 'wow', arm: 150 });
      ctx.restore(); K.slip('EMUS 1, ARMY 0', 540, 330, eob(seg(lt, wn - 0.2, wn + 0.1)) * 1.1, -0.03, 72);
    } });
    cue(st, 'whoosh'); cue(st + wn - 0.2, 'boing', { gain: 0.6 }); }

  // 8 · CTA
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S11', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: outback sunset, a kangaroo + an emu + friends wave', draw(lt, d, t) {
      Z(1600, 1.45); outback(11, true); roo(830, 1560, 0.9, -1, Math.abs(Math.sin(t * 5)) * 0.4, t, 3); emu(280, 1580, 0.75, 1, Math.sin(t * 3) * 0.3, t, 2);
      for (let i = 0; i < 2; i++) person(400 + i * 200, 1620, 440, i + 1, { dir: i ? -1 : 1, t, mood: 'grin', arm: 70 + 25 * Math.sin(t * 6 + i) });
      ctx.restore(); ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
