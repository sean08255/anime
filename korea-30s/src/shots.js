// IN KOREA, BABIES WERE BORN ONE YEAR OLD : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, nightSky, ground, hills, heart, star, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#EAC29C', '#E3B98F', '#D8A877'];
const { person, head } = people(SKIN, ['merchant', 'sailor', 'scholar', 'worker']);
const KRED = '#C60C30', KBLUE = '#2B4C8C', PINK = '#F3D6DC', WALL = '#EDE6D6';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

function baby(x, y, s, t, mood = 'grin', i = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 40, 110, 70, 0, 0, TAU); }, '#F7F3EA', { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 40, 80, 48, 0, 0, TAU); }, PINK, { shadow: 0, edge: 0 }); ctx.restore(); head(x, y - 10 * s, 62 * s, i, t, mood, -1, '#1E1610'); }
function cake(x, y, s, num, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-130, -110, 260, 110, 14), '#F2EAD6'); cut(P_rr(-130, -110, 260, 26, 12), PINK, { shadow: 0, edge: 3 }); for (let k = 0; k < 5; k++) circle(-100 + k * 50, -60, 9, KRED); cut(P_rr(-12, -200, 24, 90, 6), KBLUE, { shadow: 0.3, edge: 3 }); ctx.save(); ctx.translate(0, -205); ctx.scale(1, 1 + 0.1 * Math.sin(t * 10)); cut(() => { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-14, -30, 0, -48); ctx.quadraticCurveTo(14, -30, 14, 0); ctx.closePath(); }, '#F2C14E', { shadow: 0.2, edge: 2 }); ctx.restore(); ctx.font = '700 110px Caladea'; ctx.fillStyle = KRED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(num), 0, -290); ctx.restore(); }
function badge(x, y, s, n) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 46), '#F2C14E', { shadow: 0.4, edge: 4 }); ctx.font = '700 48px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, 4); ctx.restore(); }
function calendar(x, y, s, mon, day, flip = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-150, -190, 300, 380, 12), '#F7F3EA', { shadow: 0.6, edge: 5 }); cut(P_rr(-150, -190, 300, 90, 12), KRED, { shadow: 0, edge: 3 }); ctx.font = '700 54px Caladea'; ctx.fillStyle = P.edge; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(mon, 0, -142); ctx.font = '700 170px Caladea'; ctx.fillStyle = P.ink; ctx.save(); ctx.scale(1, 1 - flip * 0.9); ctx.fillText(String(day), 0, 50); ctx.restore(); ctx.restore(); }
/** draw a Hangul consonant / vowel as thick paper strokes: kind 0 ㄱ 1 ㄴ 2 ㅁ 3 ㅇ 4 ㅅ 5 ㅏ 6 ㅗ */
function jamo(x, y, s, kind, c) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const L_ = (pts) => { line(pts, P.edge, 34); line(pts, c, 24); };
  if (kind === 0) L_([[-50, -55], [50, -55], [50, 60]]); if (kind === 1) L_([[-50, -60], [-50, 55], [55, 55]]); if (kind === 2) L_([[-50, -55], [50, -55], [50, 55], [-50, 55], [-50, -55]]);
  if (kind === 3) { ctx.beginPath(); ctx.arc(0, 0, 55, 0, TAU); ctx.strokeStyle = P.edge; ctx.lineWidth = 34; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 24; ctx.stroke(); } if (kind === 4) L_([[-55, 60], [0, -60], [55, 60]]); if (kind === 5) { L_([[-10, -65], [-10, 65]]); L_([[-10, 0], [45, 0]]); } if (kind === 6) { L_([[-60, 40], [60, 40]]); L_([[0, 40], [0, -30]]); }
  ctx.restore(); }
function seoul(seed) { sky(seed, 1, '#D6E4EC'); hills(1050, '#7E9B6A', 60, 0.004); cut(P_rr(780, 560, 20, 300, 4), '#B9B4A8', { shadow: 0.3, edge: 2 }); cut(() => { ctx.beginPath(); ctx.ellipse(790, 640, 40, 22, 0, 0, TAU); }, '#EDE6D6', { shadow: 0.3, edge: 3 }); line([[790, 560], [790, 470]], '#9C9488', 6); for (let k = 0; k < 8; k++) { const h = 200 + rnd(k + seed) * 260; cut(P_rr(-20 + k * 145, 1200 - h, 120, h, 4), k % 2 ? '#C9C2B0' : '#B3AC9A', { shadow: 0.4, edge: 3 }); } }
function hanok(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, -150, 400, 150, 4), '#E9DCBC'); for (const k of [-140, -40, 60, 160]) cut(P_rr(k - 10, -150, 20, 150, 2), '#7A4A2C', { shadow: 0, edge: 2 }); cut(() => { ctx.beginPath(); ctx.moveTo(-300, -120); ctx.quadraticCurveTo(-240, -150, -200, -240); ctx.lineTo(200, -240); ctx.quadraticCurveTo(240, -150, 300, -120); ctx.quadraticCurveTo(0, -170, -300, -120); ctx.closePath(); }, '#3E4A5A', { shadow: 0.6, edge: 4 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: a newborn gets a birthday cake with a "1"
  { const on = Wd('one', 0), bo = Wd('born', 0);
    add({ id: 'S01', at: 0, cam: [540, 1050], zoom: 0.06, note: 'HOOK: a hospital nursery, a newborn baby — a birthday cake with candle "1" slides in, parents cheer', draw(lt, d, t) {
      Z(1300, 1.4); K.parchment(1); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E3EBEA', { shadow: 0, edge: 0 }); ground(1450, '#C9C2B0');
      cut(P_rr(300, 1150, 480, 40, 10), '#B9B4A8', { shadow: 0.5, edge: 3 }); for (const x of [330, 750]) cut(P_rr(x - 10, 1190, 20, 260, 4), '#9C9488');
      baby(540, 1100, 1.25 * eob(seg(lt, 0.05, 0.35)), t, lt > on ? 'grin' : 'smile');
      if (lt > on - 0.3) cake(lerp(1300, 790, eo(seg(lt, on - 0.3, on + 0.2))), 1450, 0.8, 1, t);
      for (let i = 0; i < 2; i++) person(250 + i * 130, 1640, 440, i, { dir: 1, t, mood: lt > on ? 'wow' : 'smile', arm: lt > on ? 100 : 0 });
      ctx.restore(); K.slip('SOUTH KOREA', 540, 240, eob(seg(lt, 0.05, 0.35)), -0.03, 70);
      if (lt > on - 0.1) K.slip('1 YEAR OLD AT BIRTH!', 540, 420, eob(seg(lt, on - 0.1, on + 0.2)), 0.03, 54);
    } });
    cue(0.05, 'whoosh'); cue(0.1, 'pop', { gain: 0.5 }); cue(on - 0.3, 'slide', { dur: 0.5, gain: 0.5 }); cue(on, 'sparkle', { dur: 1 }); }

  // 2 · New Year's Day: everyone +1 together
  { const st = cut_(1), ev = Wd('everyone', 1) - st, ol = Wd('older', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1100], zoom: 0.08, note: 'New Year night: fireworks; a row of people of all ages, their age badges all flip +1 at once', draw(lt, d, t) {
      nightSky(2, '#2B3456'); for (let k = 0; k < 3; k++) { const p = ((lt - k * 0.5) / 1.4); if (p > 0 && p < 1) { ctx.save(); ctx.globalAlpha = 1 - p; for (let j = 0; j < 12; j++) { const a = j / 12 * TAU; circle(250 + k * 290 + Math.cos(a) * 120 * eo(p), 520 + k * 60 + Math.sin(a) * 120 * eo(p), 10, [KRED, '#F2C14E', '#F7EFDC'][k]); } ctx.restore(); } }
      ground(1450, '#3A3A4E'); const ages = [8, 25, 41, 67, 3];
      for (let i = 0; i < 5; i++) { const x = 130 + i * 205, h = i === 4 ? 260 : 380 + (i % 2) * 40; person(x, 1640, h, i, { dir: i % 2 ? -1 : 1, t, mood: lt > ol ? 'grin' : 'smile', arm: lt > ol ? 90 : 0 }); const f = lt > ev ? 1 : 0; badge(x, 1640 - h - 80, 1 + 0.25 * eob(seg(lt, ev, ev + 0.3)) * (1 - seg(lt, ev + 0.3, ev + 0.6)), ages[i] + f); }
      K.slip("NEW YEAR'S DAY", 540, 230, eob(seg(lt, 0.05, 0.35)), -0.03, 64);
      if (lt > ev - 0.1) K.slip('EVERYONE +1', 540, 400, eob(seg(lt, ev - 0.1, ev + 0.2)), 0.03, 70);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'thud', { gain: 0.4 }); cue(st + 0.6, 'thud', { gain: 0.4 }); cue(st + ev, 'pop'); cue(st + ev + 0.05, 'sparkle', { dur: 1 }); }

  // 3 · a December baby could be "two" days later
  { const st = cut_(2), de = Wd('december', 2) - st, tw = Wd('two', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.08, note: 'calendar flips DEC 31 → JAN 1, the baby gets a "2" cake and looks shocked; 2 YEARS OLD?!', draw(lt, d, t) {
      Z(1250, 1.2); K.parchment(3); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E3EBEA', { shadow: 0, edge: 0 }); ground(1450, '#C9C2B0');
      cut(P_rr(420, 1230, 440, 40, 10), '#B9B4A8', { shadow: 0.5, edge: 3 }); for (const x of [450, 830]) cut(P_rr(x - 10, 1270, 20, 180, 4), '#9C9488');
      const fl = seg(lt, tw - 0.7, tw - 0.3), jan = lt > tw - 0.5; calendar(300, 800, 1, jan ? 'JAN' : 'DEC', jan ? 1 : 31, jan ? 1 - fl : fl);
      baby(640, 1180, 1.3, t, lt > tw ? 'wow' : 'smile', 2);
      if (lt > tw - 0.3) cake(lerp(1300, 900, eo(seg(lt, tw - 0.3, tw + 0.1))), 1460, 0.8, 2, t);
      ctx.restore(); K.slip('BORN IN DECEMBER', 540, 240, eob(seg(lt, de - 0.1, de + 0.2)), -0.03, 58);
      if (lt > tw - 0.1) K.slip('2 YEARS OLD?!', 540, 410, eob(seg(lt, tw - 0.1, tw + 0.2)), 0.03, 70);
    } });
    cue(st, 'whoosh'); cue(st + de - 0.1, 'pop'); cue(st + tw - 0.7, 'zip', { gain: 0.5 }); cue(st + tw - 0.1, 'boing', { gain: 0.5 }); }

  // 4 · 2023: the switch to the international system
  { const st = cut_(3), sw = Wd('switched', 3) - st, yr = Wd('twenty', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1100], zoom: 0.08, note: 'an official document gets a red INTERNATIONAL AGE seal, people cheer "younger!"; 2023 ribbon', draw(lt, d, t) {
      K.parchment(4); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E7E0CF', { shadow: 0, edge: 0 }); ground(1450, '#9C8C70');
      cut(P_rr(330, 620, 420, 540, 8), '#F7F3EA', { shadow: 0.6, edge: 5 }); for (let k = 0; k < 8; k++) line([[380, 700 + k * 50], [700 - (k % 3) * 60, 700 + k * 50]], 'rgba(62,44,30,0.4)', 5);
      const sq = eob(seg(lt, sw - 0.2, sw + 0.1)); if (sq > 0) { K.seal(540, 1050, sq * 1.3, ''); ctx.save(); ctx.translate(540, 1050); ctx.scale(sq * 1.3, sq * 1.3); ctx.font = '700 22px Caladea'; ctx.fillStyle = '#F3E9D2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('INTL AGE', 0, 4); ctx.restore(); }
      for (let i = 0; i < 3; i++) person(150 + i * 390, 1650, 420, i + 1, { dir: i === 2 ? -1 : 1, t, mood: lt > sw ? 'grin' : 'smile', arm: lt > sw + 0.2 ? 110 : 0 });
      K.ribbon('2023', 540, 250, eob(seg(lt, yr - 0.3, yr + 0.1)));
      if (lt > sw - 0.1) K.slip('SWITCHED!', 540, 440, eob(seg(lt, sw - 0.1, sw + 0.2)), 0.03, 62);
    } });
    cue(st, 'whoosh'); cue(st + sw - 0.2, 'thud'); cue(st + sw, 'sparkle', { dur: 1 }); cue(st + yr - 0.3, 'pop'); }

  // 5 · RE-HOOK (Korean red + blue)
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: spinning red/blue rings, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 2, KRED); ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(540, 960, 230, 0, Math.PI); ctx.fillStyle = KBLUE; ctx.fill(); ctx.restore();
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6 · Hangul, invented by a king so everyone could read
  { const st = cut_(5), hg = Wd('hangul', 5) - st, kg = Wd('king', 5) - st, rd = Wd('read', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.08, note: 'King Sejong in red robes; paper Hangul letters pop up one by one, villagers learn to read; KING SEJONG, 1443', draw(lt, d, t) {
      K.parchment(6); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E9DCBC', { shadow: 0, edge: 0 }); ground(1450, '#9C7448');
      [0, 1, 2, 3, 4, 5, 6].forEach((k, i) => jamo(420 + (i % 4) * 160, 700 + Math.floor(i / 4) * 180, eob(seg(lt, hg - 0.2 + i * 0.15, hg + 0.1 + i * 0.15)), k, i % 2 ? KBLUE : KRED));
      person(180, 1640, 560, 0, { role: 'joseon', dir: 1, t, mood: 'grin', arm: lt > hg ? 80 : 20 });
      if (lt > rd - 0.6) for (let i = 0; i < 2; i++) { person(700 + i * 200, 1650, 380, i + 2, { dir: -1, t, mood: lt > rd ? 'grin' : 'wow', arm: 70 }); }
      K.slip('HANGUL', 540, 240, eob(seg(lt, hg - 0.1, hg + 0.2)), -0.03, 80);
      if (lt > kg - 0.1) K.slip('KING SEJONG · 1443', 540, 410, eob(seg(lt, kg - 0.1, kg + 0.2)), 0.03, 50);
      if (lt > rd - 0.1) K.slip('EVERYONE CAN READ!', 760, 1180, eob(seg(lt, rd - 0.1, rd + 0.2)), -0.03, 42);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 7; i++) cue(st + hg - 0.2 + i * 0.15, 'pop', { gain: 0.35 }); cue(st + kg - 0.1, 'thud', { gain: 0.5 }); cue(st + rd - 0.1, 'sparkle', { dur: 1 }); }

  // 7 · a national holiday just for the alphabet
  { const st = cut_(6), ho = Wd('holiday', 6) - st, ce = Wd('celebrate', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.08, note: 'calendar OCT 9 with confetti; people hold up giant paper letters and celebrate; HANGUL DAY', draw(lt, d, t) {
      sky(7, 1, '#D6E4EC'); ground(1450, '#C9B48A'); for (let k = 0; k < 40; k++) { const x = rnd(k) * W, y = ((t * 180 + rnd(k + 3) * 1500) % 1500); ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + k); cut(P_rr(-12, -7, 24, 14, 3), [KRED, KBLUE, '#F2C14E'][k % 3], { shadow: 0.2, edge: 1 }); ctx.restore(); }
      calendar(540, 760, eob(seg(lt, ho - 0.3, ho)) * 0.9, 'OCT', 9);
      for (let i = 0; i < 3; i++) { const x = 220 + i * 320; person(x, 1650, 430, i, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 150 }); jamo(x + (i === 2 ? -20 : 20), 1650 - 430 * 1.15 - 70 + Math.sin(t * 4 + i) * 8, 0.8, [3, 0, 5][i], i % 2 ? KBLUE : KRED); }
      K.slip('HANGUL DAY', 540, 240, eob(seg(lt, ho - 0.1, ho + 0.2)), -0.03, 76);
    } });
    cue(st, 'whoosh'); cue(st + ho - 0.3, 'pop'); cue(st + ce, 'sparkle', { dur: 1.2 }); }

  // 8 · CTA: Seoul skyline, N Seoul Tower, a hanok roof, friends wave
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: Seoul skyline + tower on the hill, a hanok roof in front, three friends wave', draw(lt, d, t) {
      seoul(8); hanok(540, 1380, 1.2); ground(1380, '#C9B48A');
      Z(1600, 1.25); for (let i = 0; i < 3; i++) person(330 + i * 210, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
