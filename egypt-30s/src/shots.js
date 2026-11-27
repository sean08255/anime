// CLEOPATRA IS CLOSER TO US THAN TO THE PYRAMIDS : the shot list (Paper Atlas, people WITH faces).
// Built to VIDEO_RULES.md: hook in the first second, setup, value beats, re-hook ("the twist") ~16 s, payoff + one CTA.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const SAND = '#D9B26A', SAND2 = '#C99A52', SANDL = '#E6C88A', NILE = '#5E93B8', GREEN = '#7E9B55';
const SKIN = ['#B97F4E', '#8D5A3A', '#C9935F', '#A9713F', '#D8A877', '#6E4630'], HAIR = '#1E1610';
const person = (x, y, h, i, o = {}) => K.figure({ x, y, h, role: o.role || ['worker', 'scholar', 'worker', 'merchant'][i % 4], dir: o.dir ?? (i % 2 ? 1 : -1), skin: o.skin || SKIN[i % 6], hair: o.hair === undefined ? HAIR : o.hair, mood: o.mood || 'smile', t: o.t || 0, seed: i, arm: o.arm || 0, walk: o.walk });
const cleo = (x, y, h, t, mood, arm = 0, dir = 1) => person(x, y, h, 0, { role: 'pharaoh', skin: '#C9935F', mood, t, arm, dir });
function sky(seed, sun = 1, col = P.sky) { K.parchment(seed); ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, 1500); if (sun) cut(P_circ(820, 360, 85 * sun), '#EFC66A', { shadow: 0.4, edge: 5 }); }
function dunes(y) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + 60); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.006) * 40); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); }, SANDL, { shadow: 0.5, edge: 5 }); }
/** a pyramid: x = centre, y = base, w = base width; p 0..1 = rows built (bottom first) */
function pyramid(x, y, w, p = 1, rows = 9) {
  const h = w * 0.64;
  for (let i = 0; i < rows; i++) {
    const q = clamp(p * rows - i); if (q <= 0) break;
    const y0 = y - i * h / rows, y1 = y - (i + 1) * h / rows, w0 = w * (1 - i / rows) / 2, w1 = w * (1 - (i + 1) / rows) / 2;
    ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - eo(q)) * -40);
    cut(P_poly([[x - w0, y0], [x + w0, y0], [x + w1, y1], [x - w1, y1]]), i % 2 ? SAND : SAND2, { shadow: i === 0 ? 0.8 : 0.3, edge: 3 });
    ctx.restore();
  }
}
function moonIcon(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 80), '#D8D4C8', { shadow: 0.5, edge: 5 }); for (const [a, b, r] of [[-25, -20, 16], [25, 15, 12], [-5, 35, 9]]) circle(a, b, r, '#B9B4A8');
  // a tiny astronaut with a face in the visor
  ctx.translate(10, -100); cut(P_rr(-26, -10, 52, 70, 18), '#F3EEE2', { shadow: 0.4, edge: 3 }); cut(P_circ(0, -36, 34), '#F3EEE2', { shadow: 0.4, edge: 3 }); circle(2, -36, 24, '#E3B98F');
  ctx.save(); ctx.translate(2, -36); ctx.scale(24 / 66, 24 / 66); ctx.translate(-10, 540); K.face('grin', t, 3); ctx.restore(); ctx.restore(); }
/** the year timeline. x(yr) maps 2600 BC..AD 2000 onto the page */
const X = (yr) => 140 + (yr + 2600) * 820 / 4600;
function bracket(x0, x1, y, text, s) { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); line([[x0, y - 20], [x0, y], [x1, y], [x1, y - 20]], P.crimson, 8); ctx.restore(); K.slip(text, (x0 + x1) / 2, y + 60, s, 0, 40); }
function timeline(lt, t, cl, mo, py, o = {}) {
  K.parchment(o.seed || 2);
  const LY = 1180; line([[90, LY], [1000, LY]], P.ink, 8);
  for (const [yr, lab] of [[-2560, '2560 BC'], [-30, '30 BC'], [1969, 'AD 1969']]) { circle(X(yr), LY, 16, P.ink); K.label(lab, X(yr), LY + 55, 36); }
  const sp = eob(seg(lt, py, py + 0.35)), sc = eob(seg(lt, cl, cl + 0.35)), sm = eob(seg(lt, mo, mo + 0.35));
  if (sp > 0) { ctx.save(); ctx.translate(X(-2560) + 20, LY - 20); ctx.scale(sp, sp); pyramid(0, 0, 300, 1, 7); ctx.restore(); }
  if (sc > 0) { ctx.save(); ctx.translate(X(-30), LY - 20); ctx.scale(sc, sc); cleo(0, 0, 680, t, o.mood || 'wow', o.arm || 0); ctx.restore(); }
  if (sm > 0) moonIcon(X(1969) - 40, LY - 170, sm * 1.25, t);
  if (o.brackets) { bracket(X(-2560), X(-30), 1330, '2,500+ YEARS', o.brackets[0]); bracket(X(-30), X(1969), 1450, '~2,000 YEARS', o.brackets[1]); }
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Cleopatra pops in, then the Moon, then the pyramid, on a to-scale timeline
  { const cl = Wd('cleopatra', 0) - 0.1, mo = Wd('moon', 0) - 0.1, py = Wd('pyramid', 0) - 0.1;
    add({ id: 'S01', at: 0, cam: [540, 1000], zoom: -0.06, note: 'HOOK: to-scale timeline, Cleopatra (wow face) + Moon + pyramid pop on their words', draw(lt, d, t) {
      timeline(lt, t, cl, mo, py, { mood: 'wow' });
      K.slip('CLEOPATRA', X(-30), 260, eob(seg(lt, cl, cl + 0.3)), -0.03, 64);
    } });
    cue(0.05, 'whoosh'); cue(cl, 'pop'); cue(mo, 'pop'); cue(py, 'pop'); }

  // 2 · setup: the gaps measured (payoff of the hook) + ANCIENT EGYPT
  { const st = cut_(1), ol = Wd('old', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1100], zoom: 0.08, note: 'timeline brackets: 2,500+ years vs ~2,000 years; ANCIENT EGYPT ribbon', draw(lt, d, t) {
      timeline(99, t, 0, 0, 0, { seed: 3, mood: 'grin', arm: 60, brackets: [eob(seg(lt, 0.05, 0.4)), eob(seg(lt, 0.4, 0.75))] });
      if (lt > ol - 0.2) K.ribbon('ANCIENT EGYPT', 540, 300, eob(seg(lt, ol - 0.2, ol + 0.15)), 70);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + 0.4, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + ol - 0.2, 'thud', { gain: 0.6 }); }

  // 3 · c. 2560 BC: the Great Pyramid goes up, workers haul a block
  { const st = cut_(2), yr = Wd('twenty', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1050], zoom: 0.08, note: 'desert: pyramid rows stack up, two workers drag a block on a sledge', draw(lt, d, t) {
      sky(4); dunes(1180); pyramid(560, 1250, 760, seg(lt, 0.1, d * 0.95));
      const bx = lerp(-150, 260, eo(seg(lt, 0, d)));
      cut(P_rr(bx + 120, 1380, 150, 100, 6), SAND2); line([[bx + 120, 1430], [bx + 60, 1420]], P.ink, 5);
      for (let i = 0; i < 2; i++) person(bx - 10 - i * 110, 1500, 360, i + 1, { dir: 1, t, mood: 'grin', arm: 70, walk: lt * 9 + i });
      K.ribbon('c. 2560 BC', 540, 300, lt > yr - 0.2 ? eob(seg(lt, yr - 0.2, yr + 0.2)) : 0, 80);
      K.slip('THE GREAT PYRAMID', 540, 480, eob(seg(lt, 0.05, 0.35)), -0.03, 50);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.5, 'thud', { gain: 0.35 }); cue(st + yr - 0.2, 'pop'); }

  // 4 · tallest thing people built for nearly 3,800 years
  { const st = cut_(3), fr = Wd('four', 3) - st, tl = Wd('taller', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1100], zoom: 0.1, note: 'finished pyramid towers over tiny houses, 146 m height bar, years counter', draw(lt, d, t) {
      sky(6); dunes(1300); pyramid(520, 1400, 900, 1);
      for (let k = 0; k < 4; k++) cut(P_rr(860 + k * 50, 1350, 40, 50, 4), '#B68A5C', { shadow: 0.4, edge: 3 });
      const hb = eo(seg(lt, 0.1, 0.8)); line([[970, 1400], [970, lerp(1400, 824, hb)]], P.crimson, 8); K.slip('146 m', 940, 780, eob(seg(lt, 0.6, 0.9)), 0.05, 40);
      const n = Math.round(3800 * eo(seg(lt, fr - 0.2, tl + 0.2)));
      if (lt > fr - 0.2) K.slip(`TALLEST FOR ${n.toLocaleString('en-US')} YEARS`, 540, 330, eob(seg(lt, fr - 0.2, fr + 0.1)), -0.02, 52);
      if (lt > tl) person(250, 1520, 380, 4, { dir: 1, t, mood: 'wow', arm: 100 });
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.7, gain: 0.5 }); cue(st + fr - 0.2, 'pop'); cue(st + tl, 'sparkle', { dur: 0.8, gain: 0.6 }); }

  // 5 · RE-HOOK: "But here's the twist."
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: crimson burst, big "THE TWIST?" slip slams in', draw(lt, d, t) {
      K.parchment(8); ctx.save(); ctx.translate(540, 960); ctx.rotate(t * 0.3);
      for (let k = 0; k < 16; k++) { ctx.rotate(TAU / 16); cut(P_poly([[0, 0], [-60, -1400], [60, -1400]]), k % 2 ? P.crimson : '#C04A3E', { shadow: 0, edge: 0 }); } ctx.restore();
      K.slip('THE TWIST?', 540, 900, eob(seg(lt, tw - 0.25, tw + 0.05)) * 1.3, -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.25, 'slam', { gain: 0.7 }); }

  // 6 · not slaves: paid workers in a town next to it
  { const st = cut_(5), sl = Wd('slaves', 5) - st, pd = Wd('paid', 5) - st, tn = Wd('town', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.08, note: 'workers town: mud-brick houses, smiling workers share bread, SLAVES? crossed out, PAID WORKERS', draw(lt, d, t) {
      sky(10); pyramid(760, 1150, 620, 1); dunes(1250);
      for (let k = 0; k < 4; k++) { const x = 80 + k * 140, h = 120 + (k % 2) * 40, q = eob(seg(lt, tn - 0.3 + k * 0.08, tn + k * 0.08)); if (q <= 0) continue; ctx.save(); ctx.translate(x, 1330); ctx.scale(q, q); cut(P_rr(-60, -h, 120, h, 6), '#B68A5C'); rr(-18, -60, 36, 60, 6); ctx.fillStyle = '#5E4428'; ctx.fill(); ctx.restore(); }
      for (let i = 0; i < 4; i++) { const happy = lt > pd; person(200 + i * 220, 1530, 430, i, { dir: i % 2 ? -1 : 1, t, mood: happy ? 'grin' : 'calm', arm: happy ? 55 + 15 * Math.sin(t * 6 + i) : 0 }); }
      if (lt > pd) for (let i = 0; i < 2; i++) cut(() => { ctx.beginPath(); ctx.ellipse(310 + i * 440, 1180, 34, 22, 0, 0, TAU); }, '#C98B4A', { shadow: 0.4, edge: 3 });
      if (lt > sl - 0.1) { const s = eob(seg(lt, sl - 0.1, sl + 0.2)); K.slip('SLAVES?', 300, 330, s, -0.05, 60); if (lt > sl + 0.35) { ctx.save(); ctx.translate(300, 330); ctx.rotate(-0.05); line([[-150, 10], [lerp(-150, 150, eo(seg(lt, sl + 0.35, sl + 0.6))), -10]], P.crimson, 14); ctx.restore(); } }
      if (lt > pd - 0.1) K.slip('PAID WORKERS', 690, 480, eob(seg(lt, pd - 0.1, pd + 0.2)), 0.04, 60);
      if (lt > tn - 0.1) K.slip("WORKERS' TOWN", 300, 1020, eob(seg(lt, tn - 0.1, tn + 0.2)), -0.03, 40);
    } });
    cue(st, 'whoosh'); cue(st + sl - 0.1, 'pop'); cue(st + sl + 0.35, 'zip', { gain: 0.5 }); cue(st + pd - 0.1, 'pop'); cue(st + tn - 0.3, 'thud', { gain: 0.4 }); }

  // 7 · almost everyone lives along the Nile (map)
  { const st = cut_(6), al = Wd('almost', 6) - st, nl = Wd('nile', 6) - st;
    const E = (lon, lat) => [90 + (lon - 24.5) * 72, 380 + (32 - lat) * 72];
    const EG = [[25, 31.6], [29, 30.9], [31.5, 31.6], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [33.6, 28], [35.5, 24.2], [36.9, 22], [25, 22]].map(([a, b]) => E(a, b));
    const RIV = [[31.5, 22], [32.9, 24.1], [32.6, 25.7], [32.7, 26.2], [31.2, 27.2], [30.9, 28.5], [31.2, 30.0], [31.0, 30.6]].map(([a, b]) => E(a, b));
    add({ id: 'S07', at: st, cam: [540, 860], zoom: 0.06, note: 'Egypt map: desert, the Nile draws in with a green strip, tiny smiling heads line the river', draw(lt, d, t) {
      K.parchment(12); ctx.fillStyle = P.sea; ctx.fillRect(-300, -300, W + 600, H + 600);
      cut(P_poly(EG), SANDL, { shadow: 0.8, edge: 6 }); K.label('SAHARA', 300, 900, 44, SAND2);
      const rp = eio(seg(lt, 0.1, nl + 0.2));
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const path = () => { ctx.beginPath(); const n = RIV.length - 1, m = rp * n; ctx.moveTo(...RIV[0]); for (let i = 1; i <= Math.ceil(m); i++) { const k = Math.min(1, m - (i - 1)); ctx.lineTo(lerp(RIV[i - 1][0], RIV[i][0], k), lerp(RIV[i - 1][1], RIV[i][1], k)); } };
      path(); ctx.strokeStyle = GREEN; ctx.lineWidth = 60; ctx.stroke(); path(); ctx.strokeStyle = NILE; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
      if (rp > 0.95) cut(P_poly([E(31.0, 30.6), E(29.8, 31.4), E(32.2, 31.4)]), GREEN, { shadow: 0.3, edge: 3 });
      for (let i = 0; i < 9; i++) { const k = (i + 0.5) / 9, idx = Math.min(RIV.length - 2, Math.floor(k * (RIV.length - 1))), f = k * (RIV.length - 1) - idx, x = lerp(RIV[idx][0], RIV[idx + 1][0], f) + (i % 2 ? 46 : -46), y = lerp(RIV[idx][1], RIV[idx + 1][1], f); const q = eob(seg(lt, al + i * 0.1, al + 0.3 + i * 0.1)); if (q <= 0 || k > rp) continue;
        ctx.save(); ctx.translate(x, y); ctx.scale(q * 22 / 66, q * 22 / 66); ctx.translate(0, 540); cut(P_circ(0, -540, 66), SKIN[i % 6], { shadow: 0.3, edge: 6 }); K.face('grin', t, i); ctx.restore(); }
      const C = E(31.2, 30.0); circle(C[0], C[1], 12, P.ink); K.slip('CAIRO', C[0] + 120, C[1] - 20, eob(seg(lt, 0.3, 0.6)), 0.03, 34);
      if (lt > nl - 0.15) K.slip('THE NILE', 760, 1100, eob(seg(lt, nl - 0.15, nl + 0.15)), -0.04, 64);
      K.label('MEDITERRANEAN SEA', 540, 330, 30);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.6, gain: 0.5 }); for (let i = 0; i < 5; i++) cue(st + al + i * 0.2, 'pop', { gain: 0.3 }); cue(st + nl - 0.15, 'pop'); }

  // 8 · PAYOFF + ONE CTA: which wonder next? comment below
  { const st = cut_(7), wn = Wd('wonder', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1050], zoom: 0.08, note: 'CTA: Cleopatra + friends at the pyramids ask the viewer; COMMENT BELOW with bouncing arrow', draw(lt, d, t) {
      sky(14, 1, '#E9C98F'); pyramid(300, 1180, 520, 1); pyramid(760, 1180, 380, 1); dunes(1240);
      cleo(540, 1500, 560, t, lt > wn ? 'grin' : 'smile', lt > wn ? 60 : 0, -1);
      person(230, 1500, 440, 1, { dir: 1, t, mood: 'grin', arm: lt > cm ? 100 : 0 }); person(860, 1500, 440, 3, { dir: -1, t, mood: 'grin', arm: lt > cm ? 100 : 0 });
      if (lt > wn - 0.15) K.slip('WHICH WONDER NEXT?', 540, 300, eob(seg(lt, wn - 0.15, wn + 0.15)), -0.03, 62);
      if (lt > cm - 0.3) { const q = eob(seg(lt, cm - 0.3, cm)); K.slip('COMMENT BELOW', 540, 480, q, 0.03, 54); const by = 600 + Math.abs(Math.sin(t * 6)) * 24; ctx.save(); ctx.globalAlpha = clamp(q); cut(P_poly([[500, by], [580, by], [580, by + 50], [620, by + 50], [540, by + 120], [460, by + 50], [500, by + 50]]), P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
    } });
    cue(st, 'whoosh'); cue(st + wn - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
