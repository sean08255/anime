// MACHU PICCHU WAS BUILT WITHOUT MORTAR : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#B97F4E', '#A9713F', '#C9935F', '#8D5A3A', '#D8A877'];
const { person, head } = people(SKIN, ['worker', 'merchant', 'sailor', 'scholar']);
const PRED = '#C8102E', GRANITE = '#B5ADA0', GRANITE2 = '#9E9689', MTN = '#5E7A5A', MTN2 = '#7E9B6A', SAND = '#D9B07E';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

function machu(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(80, -620, 220, -700); ctx.quadraticCurveTo(330, -620, 430, 0); ctx.closePath(); }, MTN, { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-620, 0); ctx.lineTo(-560, -260); ctx.lineTo(60, -280); ctx.lineTo(120, 0); ctx.closePath(); }, MTN2, { shadow: 0.5, edge: 5 });
  for (let r = 0; r < 4; r++) cut(P_rr(-560 + r * 30, -270 + r * 50, 600 - r * 40, 18, 2), '#9CB06A', { shadow: 0.2, edge: 2 });
  for (let k = 0; k < 7; k++) { const bx = -480 + k * 80, by = -250 + (k % 3) * 20; cut(P_rr(bx, by - 50, 60, 50, 2), GRANITE, { shadow: 0.3, edge: 2 }); cut(P_poly([[bx - 6, by - 50], [bx + 30, by - 80], [bx + 66, by - 50]]), '#8A7A5A', { shadow: 0.2, edge: 2 }); }
  ctx.restore(); }
/** close-up wall of interlocking polygon stones */
function wall(t) { K.parchment(2); ctx.fillStyle = '#6E665C'; ctx.fillRect(-300, -300, W + 600, H + 600);
  const ST = [[[0, 300], [380, 280], [420, 620], [0, 650]], [[380, 280], [760, 300], [720, 640], [420, 620]], [[760, 300], [1080, 290], [1080, 610], [720, 640]], [[0, 650], [420, 620], [470, 980], [0, 1000]], [[420, 620], [720, 640], [760, 960], [470, 980]], [[720, 640], [1080, 610], [1080, 950], [760, 960]], [[0, 1000], [470, 980], [430, 1320], [0, 1330]], [[470, 980], [760, 960], [800, 1300], [430, 1320]], [[760, 960], [1080, 950], [1080, 1310], [800, 1300]]];
  ST.forEach((p, i) => cut(() => { ctx.beginPath(); const c = p.reduce((a, b) => [a[0] + b[0] / 4, a[1] + b[1] / 4], [0, 0]); p.forEach(([x, y], j) => { const X = lerp(x, c[0], 0.015), Y = lerp(y, c[1], 0.015); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); }, i % 2 ? GRANITE : GRANITE2, { shadow: 0.35, edge: 3 })); }
function knife(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_poly([[0, -8], [260, -14], [300, 0], [260, 14], [0, 8]]), '#D6D9DC', { shadow: 0.5, edge: 3 }); cut(P_rr(-150, -18, 150, 36, 12), '#6E4630', { shadow: 0.5, edge: 3 }); ctx.restore(); }
function llama(x, y, s, dir = 1, t = 0, i = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); for (const k of [-50, -25, 35, 60]) cut(P_rr(k - 8, -90, 16, 90, 6), '#E9DCBC', { shadow: 0.2, edge: 2 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -120, 90, 50, 0, 0, TAU); }, '#F2EAD6'); cut(P_rr(55, -270, 34, 160, 16), '#F2EAD6'); cut(() => { ctx.beginPath(); ctx.ellipse(85, -270, 40, 26, 0.2, 0, TAU); }, '#F2EAD6', { shadow: 0.3, edge: 3 }); for (const k of [0, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(62 + k * 18, -310, 7, 18, -0.2 + k * 0.4, 0, TAU); }, '#F2EAD6', { shadow: 0.2, edge: 2 }); cut(P_rr(-60, -150, 110, 26, 6), PRED, { shadow: 0, edge: 2 }); const bl = ((t + i) % 3) < 0.12; if (bl) line([[84, -278], [96, -278]], P.ink, 4); else circle(90, -278, 6, P.ink); ctx.restore(); }
const POT = ['#7A4A6E', '#D9B26A', '#B9704E', '#8A6A48', '#C98B5A', '#5E3A5A', '#E2C08A'];
function potato(x, y, s, c, k) { cut(() => { ctx.beginPath(); ctx.ellipse(x, y, 46 * s * (0.8 + (k % 3) * 0.15), 32 * s, (k % 5) * 0.4, 0, TAU); }, c, { shadow: 0.4, edge: 3 }); for (let j = 0; j < 3; j++) circle(x - 14 * s + j * 14 * s, y - 6 * s + (j % 2) * 10 * s, 3 * s, 'rgba(62,44,30,0.4)'); }
// hummingbird geoglyph path (one continuous line), in a 600x700 box centred at 0,0
const HB = [[0, -360], [8, -150], [30, -130], [40, -100], [60, -80], [300, -210], [315, -180], [90, -50], [300, -110], [305, -80], [80, -20], [50, 60], [110, 270], [65, 275], [40, 190], [20, 290], [-20, 290], [-40, 190], [-65, 275], [-110, 270], [-50, 60], [-80, -20], [-305, -80], [-300, -110], [-90, -50], [-315, -180], [-300, -210], [-60, -80], [-40, -100], [-30, -130], [-8, -150], [0, -360]];
function geoglyph(x, y, s, p, col = '#F2E6CC') { const n = HB.length - 1, m = p * n; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...HB[0]); for (let i = 1; i <= Math.ceil(m); i++) { const k = Math.min(1, m - (i - 1)); ctx.lineTo(lerp(HB[i - 1][0], HB[i][0], k), lerp(HB[i - 1][1], HB[i][1], k)); } ctx.strokeStyle = col; ctx.lineWidth = 16 / s * 0.6; ctx.stroke(); ctx.restore(); }
function desert(seed) { K.parchment(seed); ctx.fillStyle = SAND; ctx.fillRect(-300, -300, W + 600, H + 600); for (let k = 0; k < 60; k++) circle(rnd(k + seed) * W, rnd(k + 9) * H, 4 + rnd(k) * 6, 'rgba(150,100,60,0.25)'); }
function plane(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, -40, 400, 80, 40), '#F7F3EA'); cut(P_poly([[-40, -30], [60, -30], [-20, -180], [-90, -180]]), '#D6D9DC', { shadow: 0.4, edge: 3 }); cut(P_poly([[-40, 30], [60, 30], [-20, 180], [-90, 180]]), '#D6D9DC', { shadow: 0.4, edge: 3 }); cut(P_poly([[-200, -10], [-160, -10], [-210, -80], [-240, -80]]), PRED, { shadow: 0.3, edge: 3 }); for (let k = 0; k < 4; k++) { cut(P_circ(-90 + k * 60, 0, 22), '#BFE3F2', { shadow: 0, edge: 2 }); head(-90 + k * 60, 6, 16, k, t + k, 'wow', 1); } ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Machu Picchu in the clouds, NO MORTAR stamp
  { const mo = Wd('mortar', 0);
    add({ id: 'S01', at: 0, cam: [540, 1050], zoom: 0.08, note: 'HOOK: Machu Picchu ridge + peak in drifting clouds; NO MORTAR stamp slams on', draw(lt, d, t) {
      sky(1, 1, '#D6E4EC'); hills(1250, '#4F6D4A', 40, 0.005); machu(560, 1300, 1.15, t);
      for (let k = 0; k < 4; k++) { const cx = ((t * 40 + k * 330) % 1500) - 200; cut(() => { ctx.beginPath(); for (const [dx, r] of [[-60, 50], [0, 70], [60, 50]]) { ctx.moveTo(cx + dx + r, 900 + k * 60); ctx.arc(cx + dx, 900 + k * 60, r, 0, TAU); } }, 'rgba(247,243,234,0.85)', { shadow: 0.2, edge: 0 }); }
      K.slip('MACHU PICCHU', 540, 240, eob(seg(lt, 0.05, 0.3)), -0.03, 70);
      const sq = eob(seg(lt, mo - 0.3, mo)); if (sq > 0) { K.seal(540, 520, sq * 1.6, ''); ctx.save(); ctx.translate(540, 520); ctx.scale(sq * 1.6, sq * 1.6); ctx.font = '700 22px Caladea'; ctx.fillStyle = '#F3E9D2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NO MORTAR', 0, 4); ctx.restore(); }
    } });
    cue(0.05, 'whoosh'); cue(0.1, 'pop', { gain: 0.5 }); cue(mo - 0.3, 'thud'); }

  // 2 · stones so tight a knife can't slip in
  { const st = cut_(1), ti = Wd('tightly', 1) - st, kn = Wd('knife', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 860], zoom: 0.08, note: 'close-up of the interlocking stones; a knife tries the joint and bounces off; NOT EVEN A KNIFE', draw(lt, d, t) {
      wall(t); const p = seg(lt, kn - 0.7, kn), bounce = lt > kn ? Math.sin((lt - kn) * 18) * Math.exp(-(lt - kn) * 4) * 30 : 0;
      knife(lerp(1500, 1030, eo(p)) + bounce, 625, 1.4, Math.PI + 0.04); if (lt > kn) K.slip('BONK!', 830, 520, eob(seg(lt, kn, kn + 0.2)), 0.1, 48);
      if (lt > ti - 0.1) K.slip('SO TIGHT…', 540, 200, eob(seg(lt, ti - 0.1, ti + 0.2)), -0.03, 64);
      if (lt > kn + 0.3) K.slip('NOT EVEN A KNIFE FITS', 540, 1460, eob(seg(lt, kn + 0.3, kn + 0.6)), 0.02, 46);
    } });
    cue(st, 'whoosh'); cue(st + kn - 0.7, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + kn, 'tock', { gain: 0.9 }); cue(st + kn + 0.05, 'boing', { gain: 0.5 }); }

  // 3 · built by the Inca around 1450, high in the Andes
  { const st = cut_(2), in_ = Wd('inca', 2) - st, yr = Wd('fourteen', 2) - st, an = Wd('andes', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.08, note: 'Inca builders lever a big stone into place beside a llama, snowy Andes behind; c. 1450 ribbon', draw(lt, d, t) {
      Z(1450, 1.15); sky(3, 1, '#D6E4EC'); cut(P_poly([[-300, 1150], [100, 560], [380, 900], [700, 520], [1100, 900], [1380, 700], [1380, 1150]]), '#8E9AAE', { shadow: 0.5, edge: 5 }); for (const [x, y] of [[100, 560], [700, 520]]) cut(P_poly([[x - 80, y + 80], [x, y], [x + 80, y + 80]]), P.edge, { shadow: 0, edge: 3 });
      ground(1250, '#9CB06A'); for (let k = 0; k < 3; k++) cut(P_rr(560 + k * 140, 1180 - (k % 2) * 30, 130, 90, 6), GRANITE, { shadow: 0.4, edge: 3 });
      const lift = Math.abs(Math.sin(t * 2)) * 20; cut(P_rr(330, 1170 - lift, 150, 100, 8), GRANITE2, { shadow: 0.5, edge: 3 }); line([[250, 1300], [480, 1200 - lift]], '#6E4630', 12);
      person(200, 1620, 440, 0, { dir: 1, t, mood: 'grin', arm: 70 }); person(470, 1620, 420, 3, { dir: 1, t, mood: 'smile', arm: 90 }); llama(870, 1600, 1, -1, t, 1); ctx.restore();
      K.slip('THE INCA', 540, 240, eob(seg(lt, in_ - 0.1, in_ + 0.2)), -0.03, 70);
      if (lt > yr - 0.2) K.ribbon('c. 1450', 540, 420, eob(seg(lt, yr - 0.2, yr + 0.2)), 80);
      if (lt > an - 0.1) K.slip('HIGH IN THE ANDES', 760, 580, eob(seg(lt, an - 0.1, an + 0.2)), 0.04, 40);
    } });
    cue(st, 'whoosh'); cue(st + in_ - 0.1, 'pop'); cue(st + yr - 0.2, 'thud', { gain: 0.6 }); cue(st + an - 0.1, 'pop', { gain: 0.5 }); }

  // 4 · 3,000+ kinds of potatoes
  { const st = cut_(3), th = Wd('three', 3) - st, po = Wd('potatoes', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1050], zoom: 0.08, note: 'a market table fills with dozens of potatoes in every colour, a vendor grins, counter to 3,000+', draw(lt, d, t) {
      K.parchment(4); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E9D3A6', { shadow: 0, edge: 0 }); ground(1450, '#9C7448');
      cut(P_rr(60, 1080, 960, 40, 8), '#7A5A34'); for (const x of [100, 960]) cut(P_rr(x, 1120, 30, 330, 4), '#7A5A34');
      let n = 0; for (let r = 0; r < 5; r++) for (let k = 0; k < 11; k++) { const q = eob(seg(lt, 0.1 + n * 0.03, 0.3 + n * 0.03)); n++; if (q > 0) potato(110 + k * 86 + (r % 2) * 40, 1050 - r * 56, q, POT[(k + r * 3) % POT.length], n); }
      person(540, 1660, 440, 1, { role: 'merchant', dir: 1, t, mood: 'grin', arm: lt > po ? 110 : 40 });
      if (lt > th - 0.2) counterSlip('', 3000 * eo(seg(lt, th - 0.2, po + 0.5)), '+ KINDS', 540, 280, eob(seg(lt, th - 0.2, th + 0.1)), 68);
      if (lt > po - 0.1) K.slip('OF POTATOES', 540, 450, eob(seg(lt, po - 0.1, po + 0.2)), 0.03, 60);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 8; k++) cue(st + 0.1 + k * 0.2, 'pop', { gain: 0.3 }); cue(st + po - 0.1, 'sparkle', { dur: 0.8 }); }

  // 5 · first farmed in these very mountains
  { const st = cut_(4), fi = Wd('first', 4) - st, mt = Wd('mountains', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], zoom: 0.08, note: 'mountain terraces with potato plants, an ancient farmer digs up the first potato; FIRST FARMED HERE', draw(lt, d, t) {
      sky(5, 1, '#D6E4EC'); cut(P_poly([[-300, 1300], [-300, 700], [300, 540], [700, 640], [1380, 520], [1380, 1300]]), MTN, { shadow: 0.5, edge: 5 });
      for (let r = 0; r < 6; r++) { const y = 760 + r * 110; cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + 110); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.007 + r) * 26); ctx.lineTo(W + 300, y + 110); ctx.closePath(); }, r % 2 ? '#9CB06A' : '#7E9B55', { shadow: 0.6, edge: 4 }); for (let k = 0; k < 9; k++) { const px = 40 + k * 125 + (r % 2) * 60; cut(P_circ(px, y + 20 + Math.sin(px * 0.007 + r) * 26, 18), '#4F6D4A', { shadow: 0.2, edge: 2 }); } }
      person(560, 1640, 480, 2, { dir: 1, t, mood: lt > fi ? 'grin' : 'smile', arm: lt > fi ? 120 : 30 }); if (lt > fi) potato(640, 1060 - (lt - fi) * 30, 1.2 * eob(seg(lt, fi, fi + 0.3)), POT[0], 2);
      K.slip('FIRST FARMED', 540, 250, eob(seg(lt, fi - 0.1, fi + 0.2)), -0.03, 64);
      if (lt > mt - 0.1) K.slip('IN THESE MOUNTAINS', 540, 420, eob(seg(lt, mt - 0.1, mt + 0.2)), 0.03, 54);
    } });
    cue(st, 'whoosh'); cue(st + fi - 0.1, 'pop'); cue(st + fi, 'sparkle', { dur: 0.8, gain: 0.5 }); }

  // 6 · RE-HOOK (Peru red + white)
  { const st = cut_(5), tw = Wd('twist', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: red/white rays, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 0, PRED, '#E05A6A'); K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 7a · in the desert, a giant hummingbird drawn in the ground
  { const st = cut_(6), de = Wd('desert', 6) - st, hu = Wd('hummingbird', 6) - st, re = Wd('really', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.1, note: 'top-down desert: the hummingbird geoglyph draws itself line by line; a tiny person stands at its beak for scale', draw(lt, d, t) {
      desert(7); geoglyph(540, 900, 1.45, eio(seg(lt, de - 0.2, hu + 0.6)));
      ctx.save(); ctx.translate(510, 430); ctx.scale(0.12, 0.12); person(0, 0, 640, 1, { dir: 1, t, mood: 'wow', arm: 90 }); ctx.restore();
      K.slip('THE DESERT', 540, 200, eob(seg(lt, de - 0.1, de + 0.2)), -0.03, 60);
      if (lt > hu - 0.1) K.slip('A GIANT HUMMINGBIRD', 540, 1440, eob(seg(lt, hu - 0.1, hu + 0.2)), 0.03, 50);
    } });
    cue(st, 'whoosh'); cue(st + de - 0.2, 'slide', { dur: 2, gain: 0.4 }); cue(st + hu - 0.1, 'pop');
  // 7b · …you can only really see it from the sky
    const st2 = st + re - 0.3, sk = Wd('sky', 6) - st - (re - 0.3);
    add({ id: 'S08', at: st2, cam: [540, 950], zoom: -0.08, note: 'a small plane flies over the glyph; passengers at the windows gasp; SEEN FROM THE SKY', draw(lt, d, t) {
      desert(8); geoglyph(540, 1050, 1.1, 1);
      plane(lerp(-300, 1300, lt / (d + 0.4)), 560 + Math.sin(t * 2) * 10, 1.1, t);
      K.slip('ONLY SEEN FROM THE SKY', 540, 220, eob(seg(lt, sk - 0.4, sk - 0.1)), -0.03, 50);
    } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'slide', { dur: 2, gain: 0.5 }); cue(st2 + sk - 0.4, 'sparkle', { dur: 1 }); }

  // 8 · CTA: Machu Picchu, a llama, friends wave
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: Machu Picchu behind, a llama + three friends wave', draw(lt, d, t) {
      sky(9, 1, '#D6E4EC'); hills(1250, '#4F6D4A', 40, 0.005); machu(660, 1300, 1.1, t); ground(1300, '#9CB06A');
      Z(1600, 1.25); llama(170, 1640, 0.8, 1, t, 2); for (let i = 0; i < 3; i++) person(420 + i * 190, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
