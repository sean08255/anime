// THE PARTHENON HAS NO STRAIGHT LINES : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, seaPage, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#E3B98F', '#D8A877', '#C9935F', '#F0CBA4'];
const HAIRS = ['#2A1E16', '#3E2C1E', '#5A3A22', '#2A1E16'];
const { person } = people(SKIN, ['sailor', 'merchant', 'worker', 'scholar']);
const pp = (x, y, h, i, o = {}) => person(x, y, h, i, { hairs: HAIRS, ...o });
const GBLUE = '#2F5FA8', AEGEAN = '#5F92B8', MARB = '#EDE6D6', MARB2 = '#D9CFBC', OLIVE = '#7E8B4A';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

// islands: seeded specks over an Aegean-blue sea; every ~30th one is inhabited
const ISL = []; for (let k = 0; ISL.length < 170 && k < 3000; k++) { const x = 60 + rnd(k * 3) * 960, y = 380 + rnd(k * 7) * 1050; if (ISL.every(([a, b]) => Math.hypot(a - x, b - y) > 52)) ISL.push([x, y, 10 + rnd(k) * 16, k % 30 === 7]); }
const LIVED = ISL.filter((i) => i[3]);
function aegean(seed) { K.parchment(seed); ctx.fillStyle = AEGEAN; ctx.fillRect(-300, -300, W + 600, H + 600); for (let k = 0; k < 30; k++) { const y = 200 + k * 60; ctx.strokeStyle = 'rgba(247,239,220,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.02 + k) * 6); ctx.stroke(); } }
function cube(x, y, s, dome = false) { cut(P_rr(x - 14 * s, y - 22 * s, 28 * s, 22 * s, 2), '#F7F3EA', { shadow: 0.4, edge: 2 }); if (dome) cut(() => { ctx.beginPath(); ctx.arc(x, y - 22 * s, 11 * s, Math.PI, TAU); ctx.closePath(); }, GBLUE, { shadow: 0, edge: 2 }); }
/** temple facade. bend 0..1 exaggerates entasis + inward lean (for the explainer) */
function temple(x, y, s, bend = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-460, 0); ctx.quadraticCurveTo(0, -60 * bend, 460, 0); ctx.lineTo(460, 50); ctx.lineTo(-460, 50); ctx.closePath(); }, MARB2);
  for (let k = 0; k < 8; k++) { const cx = -385 + k * 110, lean = (cx / 385) * -0.12 * bend, sw = 10 + 55 * bend; ctx.save(); ctx.translate(cx, -10 - (1 - Math.pow(cx / 460, 2)) * 60 * bend); ctx.rotate(lean);
    cut(() => { ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-34 - sw, -230, -28, -460); ctx.lineTo(28, -460); ctx.quadraticCurveTo(34 + sw, -230, 34, 0); ctx.closePath(); }, MARB, { shadow: 0.4, edge: 3 }); for (const f of [-14, 0, 14]) line([[f, -10], [f * 0.8, -450]], 'rgba(150,135,110,0.5)', 3); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-470, -470); ctx.quadraticCurveTo(0, -470 - 50 * bend, 470, -470); ctx.lineTo(470, -560); ctx.quadraticCurveTo(0, -560 - 50 * bend, -470, -560); ctx.closePath(); }, MARB2);
  cut(P_poly([[-490, -560], [490, -560], [0, -720]]), MARB); ctx.restore(); }
function wreath(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = 0; k < 14; k++) { const a = Math.PI * 0.15 + k / 13 * Math.PI * 1.7; ctx.save(); ctx.translate(Math.cos(a) * 60, Math.sin(a) * 60); ctx.rotate(a + 0.6); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 22, 9, 0, 0, TAU); }, OLIVE, { shadow: 0.2, edge: 2 }); ctx.restore(); } ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1a · HOOK: thousands of islands pop up across the Aegean, counter to 6,000
  { const sx = Wd('six', 0), bt = Wd('but', 0) - 0.15;
    add({ id: 'S01', at: 0, cam: [540, 900], zoom: 0.06, note: 'HOOK: the Aegean fills with islands, counter to 6,000', draw(lt, d, t) {
      aegean(1); ISL.forEach(([x, y, r], i) => { const q = eob(seg(lt, 0.05 + rnd(i + 2) * 1.6, 0.3 + rnd(i + 2) * 1.6)); if (q > 0) cut(P_circ(x, y, r * q), '#D9C29A', { shadow: 0.4, edge: 3 }); });
      K.slip('GREECE', 540, 230, eob(seg(lt, 0.05, 0.3)), -0.03, 76);
      if (lt > sx - 0.2) counterSlip('', 6000 * eo(seg(lt, sx - 0.2, sx + 1.2)), ' ISLANDS', 540, 1380, eob(seg(lt, sx - 0.2, sx + 0.1)), 64);
    } });
    cue(0.05, 'whoosh'); for (let k = 0; k < 10; k++) cue(0.1 + k * 0.17, 'pop', { gain: 0.25 }); cue(sx - 0.2, 'sparkle', { dur: 1 });
  // 1b · …but only about 200 are inhabited: the rest fade, a few light up with white houses
    const pe = Wd('people', 0) - bt;
    add({ id: 'S02', at: bt, cam: [540, 900], zoom: 0.08, note: 'most islands fade to grey, ~1 in 30 light up with white houses + blue domes; ONLY ~200', draw(lt, d, t) {
      aegean(2); const f = eio(seg(lt, 0.1, 0.8));
      ISL.forEach(([x, y, r, lived]) => { if (!lived) cut(P_circ(x, y, r), `rgba(170,160,140,${1 - 0.6 * f})`, { shadow: 0.2, edge: 1 }); }); LIVED.forEach(([x, y, r]) => { const R = r * lerp(1, 1.8, f); cut(P_circ(x, y, R), '#D9C29A', { shadow: 0.6, edge: 3 }); ctx.beginPath(); ctx.arc(x, y, R + 12, 0, TAU); ctx.strokeStyle = `rgba(168,50,45,${f})`; ctx.lineWidth = 6; ctx.stroke(); });
      LIVED.forEach(([x, y, r], i) => { const q = eob(seg(lt, 0.4 + i * 0.06, 0.7 + i * 0.06)); if (q > 0) { cube(x - 10, y + 6, 1.9 * q, i % 2 === 0); cube(x + 16, y + 10, 1.5 * q, false); } });
      K.slip('ONLY ABOUT 200', 540, 230, eob(seg(lt, 0.15, 0.45)), -0.03, 64);
      if (lt > pe - 0.2) K.slip('HAVE PEOPLE!', 540, 1380, eob(seg(lt, pe - 0.2, pe + 0.1)), 0.03, 62);
    } });
    cue(bt, 'whoosh'); for (let k = 0; k < 6; k++) cue(bt + 0.4 + k * 0.12, 'pop', { gain: 0.4 }); }

  // 2 · the first Olympic Games, nearly 3,000 years ago
  { const st = cut_(1), ol = Wd('olympic', 1) - st, th = Wd('three', 1) - st;
    add({ id: 'S03', at: st, cam: [540, 1150], zoom: 0.08, note: 'ancient Olympia track: three runners race past, the winner gets an olive wreath; 776 BC ribbon', draw(lt, d, t) {
      Z(1450, 1.2); sky(3, 1, '#E9D8B0'); hills(1100, OLIVE, 40, 0.005); ground(1250, '#D9B26A'); for (let k = 0; k < 3; k++) line([[-300, 1330 + k * 90], [W + 300, 1330 + k * 90]], 'rgba(247,239,220,0.6)', 5);
      for (let i = 0; i < 3; i++) { const x = lerp(-200 - i * 140, 760 - i * 230, eo(seg(lt, 0.05, d * 0.8))); pp(x, 1600 - i * 20, 420, i, { role: 'worker', hair: HAIRS[i], dir: 1, t, mood: i === 0 ? 'grin' : 'smile', walk: lt * 14 + i, arm: 40 }); if (i === 0 && lt > th) wreath(x + 6, 1600 - 420 * 0.86, 0.8 * eob(seg(lt, th, th + 0.3))); }
      ctx.restore();
      K.slip('FIRST OLYMPICS', 540, 250, eob(seg(lt, ol - 0.1, ol + 0.2)), -0.03, 64);
      if (lt > th - 0.2) K.ribbon('776 BC', 540, 430, eob(seg(lt, th - 0.2, th + 0.2)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 2, gain: 0.4 }); cue(st + ol - 0.1, 'pop'); cue(st + th - 0.2, 'thud', { gain: 0.6 }); }

  // 3 · the marathon is named after a Greek town
  { const st = cut_(2), ma = Wd('marathon', 2) - st, tw = Wd('town', 2) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.08, note: 'a road sign MARATHON →, a runner jogs past it; NAMED AFTER A TOWN', draw(lt, d, t) {
      sky(4, 1, '#E9D8B0'); hills(1100, OLIVE, 40, 0.005); ground(1300, '#C9B48A'); cut(P_poly([[300, 1300], [780, 1300], [1100, 1950], [-20, 1950]]), '#9C9488', { shadow: 0.2, edge: 3 });
      cut(P_rr(830, 900, 26, 420, 6), '#7A6A5A'); const sq = eob(seg(lt, ma - 0.3, ma)); if (sq > 0) { ctx.save(); ctx.translate(843, 960); ctx.scale(sq, sq); cut(P_poly([[-200, -60], [170, -60], [230, 0], [170, 60], [-200, 60]]), '#2F7A4E', { shadow: 0.6, edge: 5 }); ctx.font = '700 64px Caladea'; ctx.fillStyle = '#F7F3EA'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MARATHON', 0, 4); ctx.restore(); }
      pp(lerp(-150, 520, eo(seg(lt, 0, d))), 1640, 480, 1, { role: 'sailor', dir: 1, t, mood: 'grin', walk: lt * 12, arm: 40 });
      if (lt > tw - 0.2) K.slip('NAMED AFTER A TOWN', 540, 300, eob(seg(lt, tw - 0.2, tw + 0.1)), -0.03, 54);
    } });
    cue(st, 'whoosh'); cue(st + ma - 0.3, 'pop'); for (let k = 0; k < 6; k++) cue(st + 0.2 + k * 0.4, 'tock', { gain: 0.3 }); cue(st + tw - 0.2, 'pop'); }

  // 4 · RE-HOOK (Greek blue rays)
  { const st = cut_(3), tw = Wd('twist', 3) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: spinning blue + white rays, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 0, GBLUE, '#6F92C8'); K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 5 · the Parthenon has almost no straight lines
  { const st = cut_(4), pa = Wd('parthenon', 4) - st, sl = Wd('straight', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.06, note: 'the Parthenon on its hill; a red ruler line appears, then curls away — NO STRAIGHT LINES', draw(lt, d, t) {
      sky(6, 1, '#D6E4E2'); hills(1250, '#B9A47A', 50, 0.004); temple(540, 1260, 0.95, 0);
      const r = eob(seg(lt, sl - 0.4, sl)); if (r > 0) { ctx.save(); ctx.globalAlpha = clamp(r); ctx.setLineDash([20, 14]); ctx.strokeStyle = P.crimson; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(80, 1240); ctx.quadraticCurveTo(540, 1240 - 60 * r, 1000, 1240); ctx.stroke(); ctx.restore(); }
      pp(170, 1660, 420, 3, { role: 'scholar', dir: 1, t, mood: lt > sl ? 'wow' : 'smile', arm: lt > sl ? 90 : 0 });
      K.slip('THE PARTHENON', 540, 250, eob(seg(lt, pa - 0.1, pa + 0.2)), -0.03, 64);
      if (lt > sl - 0.2) K.slip('NO STRAIGHT LINES?!', 540, 420, eob(seg(lt, sl - 0.2, sl + 0.1)), 0.03, 58);
    } });
    cue(st, 'whoosh'); cue(st + pa - 0.1, 'pop'); cue(st + sl - 0.4, 'zip', { gain: 0.5 }); }

  // 6a · columns lean and bulge (exaggerated explainer)
  { const st = cut_(5), le = Wd('lean', 5) - st, bu = Wd('bulge', 5) - st, fa = Wd('far', 5) - st;
    add({ id: 'S07', at: st, cam: [540, 1050], zoom: 0.04, note: 'close-up, exaggerated: columns swell and tilt inward, the base curves up; LEAN, BULGE', draw(lt, d, t) {
      sky(7, 0, '#D6E4E2'); const b = eio(seg(lt, le - 0.3, bu + 0.4)); Z(1050, 1.3); temple(540, 1400, 1.0, b); ctx.restore();
      if (lt > le - 0.1) K.slip('LEAN ↘↙', 300, 300, eob(seg(lt, le - 0.1, le + 0.2)), -0.04, 60);
      if (lt > bu - 0.1) K.slip('BULGE ( )', 780, 300, eob(seg(lt, bu - 0.1, bu + 0.2)), 0.04, 60);
      K.slip('(EXAGGERATED)', 540, 470, eob(seg(lt, le, le + 0.3)), 0, 34);
    } });
    cue(st, 'whoosh'); cue(st + le - 0.1, 'pop'); cue(st + bu - 0.1, 'boing', { gain: 0.4 });
  // 6b · …so from far away they look perfectly straight
    const st2 = st + fa - 0.3, ls = Wd('look', 5) - st - (fa - 0.3);
    add({ id: 'S08', at: st2, cam: [540, 1100], zoom: -0.06, note: 'zoom out: the temple on the Acropolis looks perfectly straight; visitors admire it', draw(lt, d, t) {
      sky(8, 1, '#D6E4E2'); hills(1150, '#B9A47A', 60, 0.004); cut(P_poly([[100, 1250], [260, 1020], [840, 1020], [1000, 1250]]), '#C9B48A', { shadow: 0.5, edge: 4 }); temple(540, 1030, 0.55, 0);
      for (let i = 0; i < 3; i++) pp(240 + i * 300, 1650, 400, i, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: i === 1 ? 100 : 30 });
      K.slip('FROM FAR AWAY…', 540, 250, eob(seg(lt, 0.05, 0.3)), -0.03, 58);
      if (lt > ls - 0.1) K.slip('PERFECTLY STRAIGHT', 540, 420, eob(seg(lt, ls - 0.1, ls + 0.2)), 0.03, 58);
    } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'slide', { dur: 0.8, gain: 0.4 }); cue(st2 + ls - 0.1, 'sparkle', { dur: 1 }); }

  // 7 · CTA: Santorini-style white houses + blue domes
  { const st = cut_(6), nx = Wd('next', 6) - st, cm = Wd('comments', 6) - st;
    add({ id: 'S09', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: white cliff houses with blue domes over the sea, three friends wave', draw(lt, d, t) {
      sky(9, 1, '#CFE3EC'); cut(P_rr(-300, 1000, W + 600, 1000, 0), AEGEAN, { shadow: 0, edge: 0 });
      cut(P_poly([[-300, 1500], [-300, 820], [700, 900], [1380, 1100], [1380, 1500]]), '#C9A36A', { shadow: 0.5, edge: 5 });
      for (let k = 0; k < 9; k++) { const x = 60 + k * 120, y = 900 + (k % 3) * 70 + k * 18; cut(P_rr(x - 55, y - 80, 110, 90, 6), '#F7F3EA', { shadow: 0.5, edge: 3 }); if (k % 3 === 0) cut(() => { ctx.beginPath(); ctx.arc(x, y - 80, 40, Math.PI, TAU); ctx.closePath(); }, GBLUE, { shadow: 0.3, edge: 3 }); rr(x - 14, y - 50, 28, 40, 4); ctx.fillStyle = GBLUE; ctx.fill(); }
      Z(1600, 1.25); for (let i = 0; i < 3; i++) pp(330 + i * 210, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
