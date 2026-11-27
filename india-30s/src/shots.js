// ONE IN SIX PEOPLE ON EARTH LIVES HERE : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#A9713F', '#8D5A3A', '#B97F4E', '#C9935F', '#6E4630', '#D8A877'];
const { person, head } = people(SKIN, ['worker', 'scholar', 'merchant', 'sailor']);
const WORLD = ['#F0CBA4', '#E3B98F', '#8D5A3A', '#D8A877', '#6E4630', '#A9713F'];
const SAFF = '#E68A2E', IGREEN = '#3F7D4E', MARBLE = '#F3EEE2', MARBLE2 = '#E2DACB';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

function taj(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { cut(P_rr(k * 380 - 16, -560, 32, 560, 6), MARBLE); cut(P_circ(k * 380, -575, 26), MARBLE); cut(P_poly([[k * 380 - 8, -600], [k * 380 + 8, -600], [k * 380, -640]]), MARBLE2, { shadow: 0, edge: 2 }); }
  cut(P_rr(-300, -320, 600, 320, 6), MARBLE); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(-80, -190); ctx.quadraticCurveTo(0, -290, 80, -190); ctx.lineTo(80, 0); ctx.closePath(); ctx.fillStyle = MARBLE2; ctx.fill();
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 200 - 50, -40); ctx.lineTo(k * 200 - 50, -170); ctx.quadraticCurveTo(k * 200, -230, k * 200 + 50, -170); ctx.lineTo(k * 200 + 50, -40); ctx.closePath(); ctx.fillStyle = MARBLE2; ctx.fill(); cut(() => { ctx.beginPath(); ctx.arc(k * 200, -340, 55, Math.PI, TAU); ctx.closePath(); }, MARBLE, { shadow: 0.4, edge: 3 }); }
  cut(P_rr(-130, -380, 260, 70, 6), MARBLE); cut(() => { ctx.beginPath(); ctx.moveTo(-150, -380); ctx.bezierCurveTo(-200, -560, -40, -620, 0, -680); ctx.bezierCurveTo(40, -620, 200, -560, 150, -380); ctx.closePath(); }, MARBLE, { shadow: 0.6, edge: 5 });
  line([[0, -680], [0, -740]], P.gold, 8); circle(0, -745, 10, P.gold); ctx.restore(); }
function train(x, y, s, t, cars = 3) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let c = 0; c < cars; c++) { const x0 = c * 500; cut(P_rr(x0, -260, 480, 220, 20), c === 0 ? '#3D5A80' : '#2F6E9A'); rr(x0, -80, 480, 20, 4); ctx.fillStyle = '#F2C14E'; ctx.fill();
    for (let k = 0; k < 4; k++) { cut(P_rr(x0 + 30 + k * 110, -220, 80, 80, 8), '#E9DCBC', { shadow: 0, edge: 3 }); head(x0 + 70 + k * 110, -180, 30, c * 4 + k, t + k, (c + k) % 3 ? 'grin' : 'smile', -1); }
    for (const wx of [x0 + 80, x0 + 400]) circle(wx, -30, 30, P.ink); }
  cut(P_rr(-60, -230, 70, 190, 20), '#3D5A80'); circle(-40, -150, 14, '#F2C14E'); ctx.restore(); }
function board(x, y, s, p, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-260, -260, 520, 520, 10), '#7A5A34'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { rr(-240 + c * 60, -240 + r * 60, 60, 60, 0); ctx.fillStyle = (r + c) % 2 ? '#5E4428' : '#E9DCBC'; ctx.fill(); }
  const PCS = [[1, 6, 0], [2, 6, 0], [5, 6, 0], [3, 7, 1], [4, 7, 2], [6, 1, 0], [2, 1, 0], [4, 0, 2], [3, 0, 1]]; PCS.forEach(([c, r, kind], i) => { const q = eob(seg(p, i * 0.08, i * 0.08 + 0.3)); if (q <= 0) return; const px = -210 + c * 60, py = -210 + r * 60, col = r > 3 ? '#F3EEE2' : '#2A2420'; ctx.save(); ctx.translate(px, py + 18); ctx.scale(q, q); cut(P_rr(-18, -6, 36, 12, 5), col, { shadow: 0.4, edge: 2 }); if (kind === 0) cut(P_circ(0, -22, 13), col, { shadow: 0.3, edge: 2 }); if (kind === 1) cut(P_poly([[-12, -6], [12, -6], [14, -40], [6, -32], [0, -48], [-6, -32], [-14, -40]]), col, { shadow: 0.3, edge: 2 }); if (kind === 2) { cut(P_rr(-10, -44, 20, 40, 4), col, { shadow: 0.3, edge: 2 }); line([[0, -56], [0, -44]], col, 4); line([[-6, -50], [6, -50]], col, 4); } ctx.restore(); }); ctx.restore(); }
function garland(y, t) { ctx.strokeStyle = 'rgba(62,44,30,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, y); ctx.quadraticCurveTo(540, y + 140, 1130, y); ctx.stroke(); for (let k = 0; k < 22; k++) { const u = k / 21, x = lerp(-50, 1130, u), yy = (1 - u) * (1 - u) * y + 2 * u * (1 - u) * (y + 140) + u * u * y; cut(P_circ(x, yy + Math.sin(t * 2 + k) * 3, 16), k % 2 ? SAFF : '#F2C14E', { shadow: 0.3, edge: 2 }); } }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: six people from around the world pop in; a saffron spotlight lands on one
  { const ea = Wd('earth', 0), ind = Wd('india', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], zoom: 0.06, note: 'HOOK: six people pop in a row, a spotlight picks one, 1 IN 6 slip', draw(lt, d, t) {
      K.parchment(1); ctx.fillStyle = '#2F3550'; ctx.globalAlpha = 0.85; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.globalAlpha = 1;
      Z(1500, 1.2); const sp = eob(seg(lt, ind - 0.3, ind)); if (sp > 0) { ctx.save(); ctx.globalAlpha = 0.5 * clamp(sp); cut(P_poly([[630, 600], [690, 600], [740, 1600], [530, 1600]]), '#F2C14E', { shadow: 0, edge: 0 }); ctx.restore(); }
      for (let i = 0; i < 6; i++) { const q = eob(seg(lt, 0.05 + i * 0.12, 0.35 + i * 0.12)); if (q <= 0) continue; const isI = i === 3; person(170 + i * 148, 1560, 420 * q, i, { skin: isI ? SKIN[0] : WORLD[i], dir: i < 3 ? 1 : -1, t, mood: isI && lt > ind ? 'grin' : 'smile', arm: isI && lt > ind ? 120 : 0, role: ['sailor', 'merchant', 'worker', 'scholar', 'sailor', 'merchant'][i] }); }
      ctx.restore(); K.slip('1 IN 6', 540, 300, eob(seg(lt, 0.1, 0.4)), -0.04, 110);
      if (lt > ind - 0.1) K.slip('LIVES IN INDIA', 540, 520, eob(seg(lt, ind - 0.1, ind + 0.2)), 0.03, 60);
    } });
    cue(0.05, 'whoosh'); for (let i = 0; i < 6; i++) cue(0.1 + i * 0.12, 'pop', { gain: 0.35 }); cue(ind - 0.3, 'sparkle', { dur: 1 }); }

  // 2 · more than any other country: bars India > China >> USA
  { const st = cut_(1), an = Wd('any', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.06, note: 'paper bar chart: INDIA tallest, CHINA just behind, USA far lower (UN 2024)', draw(lt, d, t) {
      K.parchment(2);
      [['INDIA', 1.44, SAFF], ['CHINA', 1.41, P.crimson], ['USA', 0.34, P.royal]].forEach(([n, v, c], i) => { const q = eo(seg(lt, 0.1 + i * 0.15, 0.9 + i * 0.15)); const h = 760 * v / 1.44 * q, x = 200 + i * 340; cut(P_rr(x - 100, 1380 - h, 200, h, 6), c, { shadow: 0.6, edge: 5 }); K.label(n, x, 1430, 40); if (q > 0.95) K.label(`${v.toFixed(2)} B`, x, 1380 - h - 40, 34); });
      line([[60, 1380], [1020, 1380]], P.ink, 8);
      if (lt > an - 0.2) K.slip('#1 IN THE WORLD', 540, 330, eob(seg(lt, an - 0.2, an + 0.1)), -0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1, gain: 0.5 }); cue(st + an - 0.2, 'pop'); }

  // 3 · trains carry millions every day
  { const st = cut_(2), mi = Wd('millions', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1150], zoom: 0.06, note: 'a packed blue train rolls past, every window full of smiling faces; MILLIONS EVERY DAY', draw(lt, d, t) {
      Z(1400, 1.25); sky(3, 1, '#F0D9B0'); hills(1150, '#B9A06A', 20, 0.004); ground(1300, '#C9A36A'); line([[-300, 1330], [W + 300, 1330]], '#5E4428', 8);
      train(lerp(1200, -900, lt / (d + 1)), 1330, 1, t, 4); ctx.restore();
      K.slip('INDIAN RAILWAYS', 540, 260, eob(seg(lt, 0.05, 0.35)), -0.03, 56);
      if (lt > mi - 0.1) K.slip('MILLIONS EVERY DAY', 540, 430, eob(seg(lt, mi - 0.1, mi + 0.2)), 0.03, 58);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 2.5, gain: 0.5 }); cue(st + mi - 0.1, 'pop'); }

  // 4 · the Taj Mahal, built by an emperor for his wife
  { const st = cut_(3), tj = Wd('taj', 3) - st, em = Wd('emperor', 3) - st, wf = Wd('wife', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1050], zoom: 0.08, note: 'the Taj Mahal glows at dawn over its long pool; the emperor appears, a heart floats up', draw(lt, d, t) {
      sky(4, 1, '#F3D6C2'); ground(1250, '#7EAE6A'); taj(540, 1250, 0.95 * eob(seg(lt, 0, 0.5)));
      cut(P_poly([[440, 1260], [640, 1260], [760, 1700], [320, 1700]]), '#8FB8C4', { shadow: 0.3, edge: 4 });
      if (lt > em - 0.2) person(170, 1620, 470, 0, { role: 'king', dir: 1, t, mood: 'calm', arm: 40 });
      if (lt > wf - 0.1) heart(170, 1060 - (lt - wf) * 40, eob(seg(lt, wf - 0.1, wf + 0.2)) * 1.3);
      K.slip('TAJ MAHAL', 540, 250, eob(seg(lt, tj - 0.1, tj + 0.2)), -0.03, 70);
      if (lt > wf - 0.1) K.slip('IN MEMORY OF HIS WIFE', 540, 410, eob(seg(lt, wf - 0.1, wf + 0.2)), 0.03, 46);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'sparkle', { dur: 1, gain: 0.4 }); cue(st + tj - 0.1, 'pop'); cue(st + wf - 0.1, 'pop'); }

  // 5 · RE-HOOK (saffron + green confetti)
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: saffron/green confetti, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 1, SAFF); K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6 · zero was developed in India
  { const st = cut_(5), ze = Wd('zero', 5) - st, ind = Wd('india', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1050], zoom: 0.08, note: 'a scholar draws numerals on a slate; a giant paper ZERO rolls in; INVENTED IN INDIA', draw(lt, d, t) {
      K.parchment(6); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E7D7AE', { shadow: 0, edge: 0 }); ground(1450, '#9C7448');
      cut(P_rr(560, 700, 420, 300, 12), '#3E4A44', { shadow: 0.6, edge: 6 }); ctx.font = '700 64px Caladea'; ctx.fillStyle = '#F3EEE2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const digs = '1 2 3 4 5 6 7 8 9'.split(' '); digs.forEach((g, i) => { if (lt > 0.1 + i * 0.12) ctx.fillText(g, 610 + (i % 5) * 80, 780 + Math.floor(i / 5) * 110); });
      const zq = eob(seg(lt, ze - 0.4, ze)); if (zq > 0) { ctx.save(); ctx.translate(lerp(1300, 360, eo(seg(lt, ze - 0.4, ze + 0.4))), 900); ctx.rotate(-(1 - eo(seg(lt, ze - 0.4, ze + 0.4))) * 6); ctx.scale(zq, zq); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 170, 230, 0, 0, TAU); ctx.moveTo(95, 0); ctx.ellipse(0, 0, 95, 155, 0, 0, TAU, true); }, SAFF, { shadow: 0.7, edge: 6 }); ctx.restore(); }
      person(780, 1620, 460, 1, { role: 'scholar', dir: -1, t, mood: lt > ze ? 'grin' : 'smile', arm: 100 });
      K.slip('ZERO', 360, 300, eob(seg(lt, ze - 0.1, ze + 0.2)), -0.04, 90);
      if (lt > ind - 0.2) K.slip('DEVELOPED IN INDIA', 600, 480, eob(seg(lt, ind - 0.2, ind + 0.1)), 0.03, 52);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 9; i++) cue(st + 0.1 + i * 0.12, 'tock', { gain: 0.3 }); cue(st + ze - 0.4, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + ze, 'thud'); cue(st + ind - 0.2, 'pop'); }

  // 7 · and so was the game that became chess
  { const st = cut_(6), ch = Wd('chess', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.08, note: 'two players at a chessboard, pieces pop on; one grins; CHESS, BORN IN INDIA', draw(lt, d, t) {
      Z(1350, 1.2); K.parchment(7); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E2C9A0', { shadow: 0, edge: 0 }); garland(560, t);
      person(160, 1600, 520, 2, { dir: 1, t, mood: lt > ch ? 'grin' : 'calm', arm: 50 }); person(920, 1600, 520, 4, { dir: -1, t, mood: lt > ch ? 'wow' : 'calm', arm: 50 });
      cut(P_rr(250, 1230, 580, 40, 8), '#7A5A34'); board(540, 1050, 0.62, seg(lt, 0.05, ch), t); ctx.restore();
      if (lt > ch - 0.15) { K.slip('CHESS', 540, 300, eob(seg(lt, ch - 0.15, ch + 0.15)), -0.03, 90); K.slip('BORN IN INDIA', 540, 470, eob(seg(lt, ch + 0.2, ch + 0.5)), 0.03, 50); }
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 9; i++) cue(st + 0.05 + i * 0.12, 'tock', { gain: 0.35 }); cue(st + ch - 0.15, 'pop'); }

  // 8 · CTA: marigold garlands, the Taj in the distance, friends wave
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: marigold garlands, the Taj far behind, three friends wave', draw(lt, d, t) {
      sky(8, 1, '#F3D6C2'); taj(540, 1250, 0.5); ground(1250, '#C9A36A'); garland(760, t);
      ctx.save(); Z(1600, 1.3); for (let i = 0; i < 3; i++) person(300 + i * 230, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore(); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
