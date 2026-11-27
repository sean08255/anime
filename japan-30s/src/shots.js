// JAPAN'S TRAIN LEFT 20 SECONDS EARLY : Paper Passport (built to VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, nightSky, ground, hills, star, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#E3B98F', '#EAC29C', '#D8A877'];
const { person, head } = people(SKIN, ['merchant', 'scholar', 'worker', 'sailor']);
const BLOSSOM = '#F2B8C6', TRAIN = '#EDEAE2';

/** a person bowing: legs stay, the upper body tips forward by ang (radians) around the hips */
function bow(x, y, h, i, ang, o = {}) {
  const hip = y - h * 250 / 640;
  ctx.save(); ctx.beginPath(); ctx.rect(-300, hip, W + 600, H); ctx.clip(); person(x, y, h, i, o); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, hip + 300); ctx.clip(); ctx.translate(x, hip); ctx.rotate(ang * (o.dir ?? 1)); ctx.translate(-x, -hip); person(x, y, h, i, o); ctx.restore();
}
/** a commuter / bullet train going left; nose = front x */
function train(x, y, s, bullet = false, cars = 3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let c = 0; c < cars; c++) {
    const x0 = c * 520;
    if (c === 0 && bullet) cut(() => { ctx.beginPath(); ctx.moveTo(500, -230); ctx.lineTo(160, -230); ctx.quadraticCurveTo(-60, -200, -120, -40); ctx.lineTo(500, -40); ctx.closePath(); }, TRAIN);
    else cut(P_rr(x0, -240, 500, 200, 26), TRAIN);
    rr(x0 + (c === 0 && bullet ? 120 : 0), -110, c === 0 && bullet ? 380 : 500, 20, 4); ctx.fillStyle = P.royal; ctx.fill();
    for (let k = 0; k < 4; k++) { if (c === 0 && bullet && k === 0) continue; rr(x0 + 40 + k * 115, -200, 80, 60, 10); ctx.fillStyle = '#6E8FA8'; ctx.fill(); }
    if (c === 0) { rr(bullet ? -20 : 10, -200, bullet ? 120 : 60, 60, 14); ctx.fillStyle = '#4A5E70'; ctx.fill(); }
    for (const wx of [x0 + 90, x0 + 410]) circle(wx, -30, 26, P.ink);
  }
  ctx.restore();
}
function platform() { cut(P_rr(-300, 1380, W + 600, 900, 0), '#B9B4A8', { shadow: 0.5, edge: 0 }); rr(-300, 1380, W + 600, 18, 0); ctx.fillStyle = '#F2C14E'; ctx.fill(); }
function board(x, y, rows, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-260, -90, 520, 180, 12), '#2A2E3A', { shadow: 0.6, edge: 4 });
  ctx.font = '700 46px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  rows.forEach(([txt, col], i) => { ctx.fillStyle = col; ctx.fillText(txt, 0, -38 + i * 76); }); ctx.restore();
}
function fuji(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-520, 0], [-120, -420], [120, -420], [520, 0]]), '#7C8DA6', { shadow: 0.5, edge: 5 }); cut(P_poly([[-120, -420], [120, -420], [190, -330], [120, -300], [60, -340], [0, -295], [-60, -340], [-130, -300], [-190, -330]]), P.edge, { shadow: 0, edge: 3 }); ctx.restore(); }
function blossomTree(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-20, 0], [20, 0], [14, -220], [-14, -220]]), '#6E4630'); for (let k = 0; k < 9; k++) cut(P_circ(Math.cos(k * 0.8) * 120, -260 - Math.sin(k * 1.3) * 70, 70 + (k % 3) * 10), k % 2 ? BLOSSOM : '#F6CAD5', { shadow: 0.3, edge: 3 }); ctx.restore(); for (let k = 0; k < 6; k++) { const px = x + (rnd(k) - 0.5) * 300 + Math.sin(t + k) * 30, py = y - 200 + ((t * 80 + k * 60) % 260); ell(px, py, 9, 6, BLOSSOM, t + k); } }
function wallet(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-50, -34, 100, 68, 10), '#7A4A2C', { shadow: 0.5, edge: 3 }); rr(10, -12, 40, 24, 8); ctx.fillStyle = '#5E3A22'; ctx.fill(); ctx.restore(); }
function yen(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-60, -30, 120, 60, 4), '#D9E2C8', { shadow: 0.4, edge: 3 }); ctx.font = '700 40px Caladea'; ctx.fillStyle = P.green; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¥', 0, 2); ctx.restore(); }
function koban(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, -320, 400, 320, 8), '#EDE6D6'); cut(P_poly([[-230, -310], [0, -400], [230, -310]]), '#5A6B7E'); circle(0, -350, 24, P.crimson); cut(P_rr(-70, -220, 140, 220, 6), '#7A9AB8', { shadow: 0, edge: 3 }); ctx.restore(); K.slip('POLICE BOX', x, y - 300 * s - 140, 1, 0.03, 38); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: the board says 9:44:40, the clock says 9:44:20, and the train is already leaving
  { const tw = Wd('twenty', 0) - 0.1, ea = Wd('early', 0);
    add({ id: 'S01', at: 0, cam: [540, 1000], zoom: 0.06, note: 'HOOK: platform, board 9:44:40 vs clock 9:44:20, train pulls out early, passengers gasp', draw(lt, d, t) {
      sky(1, 0, '#CFE0E8'); for (let k = 0; k < 6; k++) cut(P_rr(-60 + k * 200, 700 - (k % 3) * 120, 160, 700, 4), k % 2 ? P.stone : P.stoneDark, { shadow: 0.4, edge: 3 });
      platform(); train(lerp(120, -1200, eio(seg(lt, ea - 0.6, d + 0.4))), 1360, 1.1);
      board(540, 330, [['DEPARTS  9:44:40', P.edge], [`NOW  9:44:${String(20 + Math.floor(lt * 0.3)).padStart(2, '0')}`, '#F2C14E']], 1.35);
      for (let i = 0; i < 3; i++) person(620 + i * 170, 1560, 420, i, { dir: -1, t, mood: lt > ea - 0.4 ? 'wow' : 'smile', arm: lt > ea ? 70 : 0 });
      if (lt > tw) K.slip('20 SECONDS EARLY', 540, 560, eob(seg(lt, tw, tw + 0.3)), -0.03, 60);
    } });
    cue(0.05, 'whoosh'); cue(tw, 'pop'); cue(ea - 0.6, 'slide', { dur: 1.6, gain: 0.6 }); }

  // 2 · ...and the company said sorry: staff bow deeply
  { const st = cut_(1), so = Wd('sorry', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1100], zoom: 0.1, note: 'three station staff bow deeply, SORRY! note', draw(lt, d, t) {
      sky(2, 0, '#CFE0E8'); for (let k = 0; k < 6; k++) cut(P_rr(-60 + k * 200, 700 - (k % 3) * 120, 160, 700, 4), k % 2 ? P.stone : P.stoneDark, { shadow: 0.4, edge: 3 }); platform();
      const a = 0.75 * eio(seg(lt, so - 0.5, so + 0.1));
      for (let i = 0; i < 3; i++) bow(260 + i * 280, 1500, 560, i + 4, a, { role: 'guard', dir: -1, t, mood: 'calm' });
      K.slip('WE ARE SORRY!', 540, 330, eob(seg(lt, so - 0.2, so + 0.1)), -0.03, 70);
    } });
    cue(st, 'whoosh'); cue(st + so - 0.2, 'pop'); }

  // 3 · that's how seriously Japan takes being on time
  { const st = cut_(2), tm = Wd('time', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.1, note: 'giant station clock ticks, ON TIME seal stamps, a smiling commuter checks a watch', draw(lt, d, t) {
      sky(3, 0, '#CFE0E8'); platform();
      cut(P_circ(540, 760, 330), P.edge, { shadow: 0.8, edge: 6 }); ctx.strokeStyle = P.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540, 760, 330, 0, TAU); ctx.stroke();
      for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([[540 + Math.cos(a) * 280, 760 + Math.sin(a) * 280], [540 + Math.cos(a) * 310, 760 + Math.sin(a) * 310]], P.ink, 10); }
      const sa = -Math.PI / 2 + Math.floor(lt * 4) / 60 * TAU; line([[540, 760], [540 + Math.cos(-Math.PI / 2 + 0.77) * 200, 760 + Math.sin(-Math.PI / 2 + 0.77) * 200]], P.ink, 16); line([[540, 760], [540 + Math.cos(-Math.PI / 2 + 4.9) * 250, 760 + Math.sin(-Math.PI / 2 + 4.9) * 250]], P.ink, 10); line([[540, 760], [540 + Math.cos(sa) * 290, 760 + Math.sin(sa) * 290]], P.crimson, 5); circle(540, 760, 16, P.crimson);
      person(860, 1560, 440, 1, { dir: -1, t, mood: 'smile', arm: 60 });
      if (lt > tm - 0.2) { const q = eob(seg(lt, tm - 0.2, tm + 0.1)); K.seal(330, 1180, q * 1.4, ''); ctx.save(); ctx.translate(330, 1180); ctx.scale(q * 1.4, q * 1.4); ctx.font = '700 30px Caladea'; ctx.fillStyle = '#F3E9D2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ON TIME', 0, 4); ctx.restore(); }
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 10; k++) cue(st + k * 0.25, 'tock', { gain: 0.5 }); cue(st + tm - 0.2, 'thud'); }

  // 4 · bullet trains at 320 km/h, Mt Fuji behind
  { const st = cut_(3), th = Wd('three', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.06, note: 'bullet train races past Mt Fuji with speed lines, speed counter to 320 km/h', draw(lt, d, t) {
      sky(4, 1, '#D6E4E2'); fuji(560, 1180, 1.2); hills(1180, P.forest, 30, 0.004);
      const x = lerp(1300, -1500, (lt / d)); train(x, 1300, 0.9, true, 4);
      ctx.strokeStyle = 'rgba(247,239,220,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let k = 0; k < 6; k++) { const yy = 1110 + k * 30, xx = ((-lt * 2600 + k * 300) % 1400) + 1300; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 160, yy); ctx.stroke(); }
      ground(1320, '#9C8A5E');
      if (lt > th - 0.2) counterSlip('', 320 * eo(seg(lt, th - 0.2, th + 1.4)), ' KM/H', 540, 330, eob(seg(lt, th - 0.2, th + 0.1)), 80, -0.02);
      K.slip('BULLET TRAIN', 540, 500, eob(seg(lt, 0.05, 0.35)), 0.03, 46);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 2.5, gain: 0.7 }); cue(st + th - 0.2, 'pop'); }

  // 5 · 14,000+ islands: map of Japan
  { const st = cut_(4), fo = Wd('fourteen', 4) - st, isl = Wd('islands', 4) - st;
    const px = proj(40, 128.5, 56, 300, 45.8, 64);
    const ISL = [
      [[141.0, 45.4], [142.0, 45.5], [143.3, 44.3], [145.3, 44.3], [145.8, 43.4], [144.3, 43.0], [143.3, 42.0], [141.5, 42.6], [140.4, 41.5], [139.9, 42.6], [140.4, 43.3], [141.4, 43.8]],
      [[140.0, 41.2], [141.5, 41.4], [141.5, 40.3], [142.0, 39.4], [141.0, 38.3], [140.9, 36.9], [140.6, 35.7], [139.8, 34.9], [139.0, 34.6], [137.0, 34.6], [136.0, 33.5], [135.1, 34.3], [133.0, 34.4], [131.0, 34.0], [131.5, 34.7], [133.2, 35.6], [135.5, 35.6], [136.8, 37.3], [138.5, 37.6], [139.5, 38.5], [140.0, 40.0]],
      [[129.8, 33.5], [131.0, 33.9], [132.0, 33.0], [131.3, 31.4], [130.5, 31.0], [130.1, 31.8], [129.6, 33.0]],
      [[132.5, 34.0], [134.5, 34.2], [134.7, 33.8], [133.0, 32.8], [132.5, 33.2]]].map((p) => p.map(([a, b]) => px(a, b)));
    const DOTS = [[129.5, 28.4], [130.5, 30.4], [139.4, 34.1], [139.6, 33.1], [138.4, 38.0], [129.3, 34.4], [133.2, 36.2], [140.8, 45.2], [141.2, 41.5]].map(([a, b]) => px(a, b));
    for (let k = 0; DOTS.length < 60 && k < 900; k++) { const [x, y] = px(129 + rnd(k * 3) * 17, 30.5 + rnd(k * 7) * 15); if (ISL.some((p) => p.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < 50)) && y < 1400 && x > 20 && x < 1060) DOTS.push([x, y]); }
    add({ id: 'S05', at: st, cam: [540, 860], zoom: 0.05, note: 'map of Japan: the four main islands, then dozens of tiny ones pop, counter to 14,125', draw(lt, d, t) {
      seaPage(5); ISL.forEach((p, i) => cut(P_poly(p), P.land, { shadow: 0.8, edge: 5 }));
      DOTS.forEach(([x, y], i) => { const q = eob(seg(lt, fo - 0.2 + rnd(i) * 1.6, fo + 0.1 + rnd(i) * 1.6)); if (q > 0) cut(P_circ(x, y, (4 + rnd(i + 3) * 6) * q), P.land, { shadow: 0.3, edge: 2 }); });
      const T = px(139.7, 35.7); circle(T[0], T[1], 14, P.crimson); K.label('TOKYO', T[0] + 70, T[1] + 40, 30);
      if (lt > fo - 0.2) counterSlip('', 14125 * eo(seg(lt, fo - 0.2, isl + 0.6)), ' ISLANDS', 540, 200, eob(seg(lt, fo - 0.2, fo + 0.1)), 70);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 8; k++) cue(st + fo + k * 0.18, 'pop', { gain: 0.3 }); }

  // 6 · RE-HOOK: "But here's the wild part."
  { const st = cut_(5), wl = Wd('wild', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: blossom-pink confetti, THE WILD PART? slams in', draw(lt, d, t) {
      twistBG(t, 1, BLOSSOM); K.slip('THE WILD PART?', 540, 920, eob(seg(lt, wl - 0.3, wl)), -0.05, 96);
    } });
    cue(st, 'whoosh'); cue(st + wl - 0.3, 'slam', { gain: 0.7 }); }

  // 7 · Tokyo: people hand in billions of yen of lost cash
  { const st = cut_(6), bi = Wd('billions', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.08, note: 'a smiling girl hands a lost wallet to an officer at a police box, yen notes pile up', draw(lt, d, t) {
      sky(6, 1, '#E0E6DA'); for (let k = 0; k < 6; k++) cut(P_rr(-60 + k * 200, 760 - (k % 3) * 110, 170, 700, 4), k % 2 ? '#C9C2B0' : '#B3AC9A', { shadow: 0.4, edge: 3 });
      ground(1400, '#8E8A80'); koban(780, 1400, 1);
      const g = eio(seg(lt, 0.1, 1.4)); person(lerp(120, 470, g), 1560, 470, 3, { dir: 1, t, mood: 'grin', arm: lt > 1.3 ? 80 : 20, walk: lt < 1.4 ? lt * 9 : null });
      person(820, 1560, 470, 6, { role: 'guard', dir: -1, t, mood: lt > 1.4 ? 'grin' : 'smile', arm: lt > 1.6 ? 60 : 0 });
      wallet(lerp(250, 640, g), 1170, 1.1, Math.sin(t * 3) * 0.1);
      if (lt > bi - 0.2) { for (let k = 0; k < 10; k++) { const q = eob(seg(lt, bi - 0.2 + k * 0.1, bi + 0.1 + k * 0.1)); if (q > 0) yen(160 + (k % 5) * 190, 560 + Math.floor(k / 5) * 110 + Math.sin(t * 2 + k) * 8, q * 1.1, (rnd(k) - 0.5) * 0.4); } K.slip('BILLIONS OF YEN', 540, 300, eob(seg(lt, bi - 0.2, bi + 0.1)), -0.03, 64); }
      K.slip('TOKYO', 200, 420, eob(seg(lt, 0.05, 0.3)), 0.04, 44);
    } });
    cue(st, 'whoosh'); cue(st + 1.4, 'pop', { gain: 0.5 }); cue(st + bi - 0.2, 'sparkle', { dur: 1.2 }); }

  // 8 · ...and most of it comes back to its owner
  { const st = cut_(7), bk = Wd('back', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.1, note: 'the officer returns the wallet, the owner grins, a heart pops, RETURNED! slip', draw(lt, d, t) {
      sky(7, 1, '#E0E6DA'); ground(1400, '#8E8A80'); koban(820, 1400, 0.9);
      person(700, 1560, 520, 6, { role: 'guard', dir: -1, t, mood: 'grin', arm: 70 });
      person(330, 1560, 520, 2, { dir: 1, t, mood: lt > bk ? 'grin' : 'wow', arm: lt > bk ? 75 : 0 });
      wallet(lerp(600, 470, eio(seg(lt, 0.2, bk))), 1180, 1.3, 0);
      if (lt > bk) heart(520, 900 - (lt - bk) * 40, eob(seg(lt, bk, bk + 0.3)) * 1.3);
      K.slip('RETURNED!', 540, 330, eob(seg(lt, bk - 0.2, bk + 0.1)), -0.03, 80);
    } });
    cue(st, 'whoosh'); cue(st + bk - 0.2, 'pop'); cue(st + bk, 'sparkle', { dur: 1 }); }

  // 9 · CTA: which country next? comment below
  { const st = cut_(8), wn = Wd('next', 8) - st, cm = Wd('comments', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 1100], zoom: 0.06, note: 'CTA: cherry blossoms + Fuji, three friends wave; WHICH COUNTRY NEXT? COMMENT BELOW', draw(lt, d, t) {
      sky(9, 1, '#F3DCE0'); fuji(540, 1250, 1); hills(1250, P.forest, 30, 0.004); blossomTree(160, 1330, 1.1, t); blossomTree(930, 1330, 0.9, t + 2);
      ground(1420, '#9C8A5E');
      for (let i = 0; i < 3; i++) person(290 + i * 250, 1580, 470, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) });
      ctaOverlay(lt, t, wn, cm);
    } });
    cue(st, 'whoosh'); cue(st + wn - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
