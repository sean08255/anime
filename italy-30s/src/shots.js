// VENICE STANDS ON A HIDDEN FOREST : Paper Passport (built to VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#E3B98F', '#D8A877', '#F0CBA4', '#C9935F'];
const HAIRS = ['#2A1E16', '#5A3A22', '#2A1E16', '#8A5A2B'];
const { person, head } = people(SKIN, ['worker', 'merchant', 'sailor', 'scholar']);
const pp = (x, y, h, i, o = {}) => person(x, y, h, i, { hairs: HAIRS, ...o });
const LAG = '#6F9BA8', MUD = '#6B5238', POST = '#A7774A', WALLS = ['#D9A877', '#C98B5A', '#E2C08A', '#B9704E'];
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

function vHouse(x, y, w, h, c, k) { cut(P_rr(x - w / 2, y - h, w, h, 3), c, { shadow: 0.6, edge: 4 }); cut(P_rr(x - w / 2 - 10, y - h - 22, w + 20, 26, 4), '#9C5A3C', { shadow: 0.3, edge: 3 }); for (let r = 0; r < Math.floor(h / 110); r++) for (let j = 0; j < 2; j++) { ctx.beginPath(); const wx = x - w / 4 + j * w / 2 - 16, wy = y - h + 40 + r * 110; ctx.moveTo(wx, wy + 60); ctx.lineTo(wx, wy + 16); ctx.arc(wx + 16, wy + 16, 16, Math.PI, TAU); ctx.lineTo(wx + 32, wy + 60); ctx.closePath(); ctx.fillStyle = 'rgba(62,44,30,0.6)'; ctx.fill(); } }
function canal(y, t, a = 1) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 2) * 8); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, LAG, { shadow: 0.4, edge: 5 }); }
/** Venice cutaway: houses on a platform, lagoon water, and posts p 0..1 driven into the mud below */
function cutaway(t, p, seed = 1) {
  sky(seed, 1, '#E7D7AE');
  for (let k = 0; k < 5; k++) vHouse(110 + k * 215, 860, 190, 330 + (k % 3) * 70, WALLS[k % 4], k);
  cut(P_rr(-300, 860, W + 600, 40, 0), '#8A6A48', { shadow: 0.5, edge: 3 });
  canal(900, t); cut(P_rr(-300, 1080, W + 600, 900, 0), MUD, { shadow: 0.5, edge: 5 });
  ctx.strokeStyle = 'rgba(40,30,20,0.25)'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-300, 1150 + k * 60); for (let x = -300; x <= W + 300; x += 60) ctx.lineTo(x, 1150 + k * 60 + Math.sin(x * 0.01 + k) * 10); ctx.stroke(); }
  for (let k = 0; k < 18; k++) { const q = eo(seg(p, k / 22, k / 22 + 0.25)); if (q <= 0) continue; const x = 25 + k * 60, top = 900, len = 520 * q; cut(P_rr(x - 14, top, 28, len, 6), POST, { shadow: 0.4, edge: 3 }); cut(P_poly([[x - 14, top + len], [x + 14, top + len], [x, top + len + 26 * q]]), POST, { shadow: 0, edge: 2 }); }
}
function gondola(x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-300, -40); ctx.quadraticCurveTo(-200, 20, 0, 20); ctx.quadraticCurveTo(220, 20, 300, -70); ctx.lineTo(320, -110); ctx.lineTo(300, -40); ctx.quadraticCurveTo(220, -10, 0, -10); ctx.quadraticCurveTo(-200, -10, -300, -40); ctx.closePath(); }, '#2A2420', { shadow: 0.5, edge: 4 }); ctx.restore(); }
function colosseum(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const C = '#D9C29A', C2 = '#C4A97E';
  cut(() => { ctx.beginPath(); ctx.moveTo(-480, 0); ctx.lineTo(-480, -520); ctx.lineTo(200, -520); ctx.lineTo(260, -470); ctx.lineTo(300, -430); ctx.lineTo(330, -330); ctx.lineTo(400, -300); ctx.lineTo(480, -220); ctx.lineTo(480, 0); ctx.closePath(); }, C, { shadow: 0.7, edge: 6 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { const ax = -440 + k * 104, ay = -40 - r * 150; if (ax > 260 - r * 120) continue; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay - 70); ctx.arc(ax + 30, ay - 70, 30, Math.PI, TAU); ctx.lineTo(ax + 60, ay); ctx.closePath(); ctx.fillStyle = C2; ctx.fill(); ctx.strokeStyle = 'rgba(90,70,40,0.4)'; ctx.lineWidth = 3; ctx.stroke(); }
  for (let r = 0; r < 4; r++) { rr(-480, -150 * r - 10, r === 3 ? 680 : 960 - r * 120, 12, 2); ctx.fillStyle = 'rgba(120,95,60,0.45)'; ctx.fill(); }
  ctx.restore();
}
/** the Leaning Tower: floors 0..8 built (fractional), tilt in radians, pivot at base */
function tower(x, y, s, floors, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s); const C = '#EDE6D6', C2 = '#D6CDB8';
  for (let f = 0; f < 8; f++) { const q = clamp(floors - f); if (q <= 0) break; const h = f === 0 ? 150 : 90, y0 = f === 0 ? 0 : -150 - (f - 1) * 90, w = f === 7 ? 150 : 220;
    ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - eo(q)) * -40); cut(P_rr(-w / 2, y0 - h, w, h, 4), f % 2 ? C : C2, { shadow: 0.4, edge: 3 });
    for (let k = 0; k < (f === 7 ? 3 : 5); k++) { const ax = -w / 2 + 16 + k * ((w - 32) / (f === 7 ? 2.5 : 4.5)); ctx.beginPath(); ctx.moveTo(ax, y0 - 10); ctx.lineTo(ax, y0 - h + 30); ctx.arc(ax + 10, y0 - h + 30, 10, Math.PI, TAU); ctx.lineTo(ax + 20, y0 - 10); ctx.closePath(); ctx.fillStyle = 'rgba(90,80,60,0.45)'; ctx.fill(); }
    rr(-w / 2 - 8, y0 - h - 6, w + 16, 12, 4); ctx.fillStyle = '#C9BEA6'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Venice cutaway, wooden posts shoot down into the mud
  { const ve = Wd('venice', 0), wo = 0.3, wd = Wd('wooden', 0) - 0.4;
    add({ id: 'S01', at: 0, cam: [540, 1000], zoom: 0.05, note: 'HOOK: Venice cutaway — houses above water, a forest of wooden posts drives down into the mud', draw(lt, d, t) {
      cutaway(t, seg(lt, wo, d * 0.85));
      K.slip('VENICE', 540, 250, eob(seg(lt, ve - 0.1, ve + 0.2)), -0.04, 80);
      if (lt > wd) K.slip('MILLIONS OF WOODEN POSTS', 540, 1480, eob(seg(lt, wd, wd + 0.3)), 0.02, 46);
    } });
    cue(0.05, 'whoosh'); cue(ve - 0.1, 'pop'); for (let k = 0; k < 10; k++) cue(wo + k * 0.3, 'thud', { gain: 0.3 }); }

  // 2 · hammered deep into the mud of a lagoon
  { const st = cut_(1), md = Wd('mud', 1) - st, lg = Wd('lagoon', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1150], zoom: 0.08, note: 'a worker on a raft swings a mallet, a post sinks into the mud with each hit', draw(lt, d, t) {
      Z(1000, 1.35); sky(2, 1, '#E7D7AE'); hills(880, '#9C8C70', 20, 0.01); canal(950, t); cut(P_rr(-300, 1250, W + 600, 900, 0), MUD, { shadow: 0.5, edge: 5 });
      const hit = Math.max(0, Math.sin(lt * 7)); const sink = Math.min(1, lt / d);
      cut(P_rr(560, lerp(760, 1060, sink), 40, 520, 6), POST, { shadow: 0.5, edge: 4 });
      cut(P_rr(220, 930, 320, 40, 6), '#8A6A48', { shadow: 0.5, edge: 4 });
      pp(400, 940, 420, 0, { dir: 1, t, mood: 'grin', arm: 40 + 110 * hit }); ctx.restore();
      if (lt > md - 0.1) K.slip('INTO THE MUD', 330, 1450, eob(seg(lt, md - 0.1, md + 0.2)), -0.03, 50);
      if (lt > lg - 0.1) K.slip('A LAGOON', 540, 300, eob(seg(lt, lg - 0.1, lg + 0.2)), 0.03, 70);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 4; k++) cue(st + 0.2 + k * 0.9, 'thud', { gain: 0.6 }); cue(st + lg - 0.1, 'pop'); }

  // 3 · centuries later, still holding it up: a gondola glides past
  { const st = cut_(2), ce = Wd('centuries', 2) - st, ho = Wd('holding', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.06, note: 'Venice today: a gondolier sings, two happy passengers, STILL STANDING', draw(lt, d, t) {
      sky(3, 1, '#F0D9B0'); for (let k = 0; k < 6; k++) vHouse(80 + k * 190, 1100, 180, 380 + (k % 3) * 90, WALLS[(k + 1) % 4], k); canal(1100, t);
      const gx = lerp(1250, 520, eo(seg(lt, 0, d)));
      Z(1260, 1); pp(gx + 200, 1250, 400, 1, { role: 'sailor', dir: -1, t, mood: 'grin', arm: 60 }); for (let i = 0; i < 2; i++) head(gx - 120 + i * 110, 1180, 46, i + 2, t + i, 'grin', -1, HAIRS[i]); gondola(gx, 1270, 1, t); ctx.restore();
      if (lt > ce - 0.1) K.slip('CENTURIES LATER…', 540, 260, eob(seg(lt, ce - 0.1, ce + 0.2)), -0.03, 56);
      if (lt > ho - 0.1) K.slip('STILL STANDING', 540, 430, eob(seg(lt, ho - 0.1, ho + 0.2)), 0.03, 66);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 2, gain: 0.3 }); cue(st + ho - 0.1, 'sparkle', { dur: 1 }); }

  // 4 · Rome: the Colosseum held ~50,000 people
  { const st = cut_(3), co = Wd('colosseum', 3) - st, fi = Wd('fifty', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1050], zoom: 0.08, note: 'the Colosseum fills with tiny cheering faces in the arches, counter to 50,000', draw(lt, d, t) {
      sky(4, 1, '#E9D3A6'); ground(1380, '#C9B48A'); colosseum(540, 1380, 1);
      let n = 0; for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { const ax = 540 + (-440 + k * 104) + 30, ay = 1380 - 40 - r * 150 - 60; if (-440 + k * 104 > 260 - r * 120) continue; const q = eob(seg(lt, fi - 0.6 + n * 0.05, fi - 0.3 + n * 0.05)); n++; if (q > 0) head(ax, ay + 20, 22 * q, n, t + n, n % 3 ? 'grin' : 'wow', n % 2 ? 1 : -1, HAIRS[n % 4]); }
      K.slip('ROME', 220, 300, eob(seg(lt, 0.05, 0.3)), -0.05, 60);
      if (lt > co - 0.1) K.slip('THE COLOSSEUM', 640, 330, eob(seg(lt, co - 0.1, co + 0.2)), 0.03, 56);
      if (lt > fi - 0.6) counterSlip('', 50000 * eo(seg(lt, fi - 0.6, fi + 0.9)), ' PEOPLE', 540, 520, eob(seg(lt, fi - 0.6, fi - 0.3)), 60);
    } });
    cue(st, 'whoosh'); cue(st + co - 0.1, 'pop'); cue(st + fi - 0.6, 'sparkle', { dur: 1.4 }); }

  // 5 · RE-HOOK
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: green/white/red stripes slide, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 3, '#4F7A4A'); ctx.save(); ctx.globalAlpha = 0.9; ctx.translate(540, 960); ctx.rotate(-0.5); for (let k = -12; k < 12; k++) cut(P_rr(k * 120 + 60 + ((t * 120) % 240), -1600, 30, 3200, 0), P.crimson, { shadow: 0, edge: 0 }); ctx.restore();
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6 · Pisa: it started leaning before it was finished
  { const st = cut_(5), le = Wd('leaning', 5) - st, be = Wd('before', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1050], zoom: 0.06, note: 'the tower goes up floor by floor; after floor 3 it starts to tip while builders gasp', draw(lt, d, t) {
      sky(6, 1, '#D6E4E2'); ground(1400, '#9CB06A');
      const fl = 8 * eio(seg(lt, 0.1, d * 0.9)), tilt = 0.1 * eio(clamp((fl - 3) / 5));
      tower(540, 1400, 1.08, fl, tilt);
      pp(190, 1580, 380, 0, { dir: 1, t, mood: fl > 3.5 ? 'wow' : 'smile', arm: fl > 3.5 ? 100 : 0 }); pp(890, 1580, 380, 3, { dir: -1, t, mood: fl > 3.5 ? 'wow' : 'smile', arm: fl > 4 ? 90 : 0 });
      K.slip('PISA', 540, 230, eob(seg(lt, 0.05, 0.3)), -0.04, 70);
      if (lt > be - 0.1) K.slip('STILL UNFINISHED!', 540, 400, eob(seg(lt, be - 0.1, be + 0.2)), 0.03, 52);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 7; k++) cue(st + 0.3 + k * 0.45, 'thud', { gain: 0.3 }); cue(st + le, 'slide', { dur: 1.2, gain: 0.5 }); }

  // 7 · because the ground was too soft
  { const st = cut_(6), so = Wd('soft', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1150], zoom: 0.08, note: 'cutaway under the tower: soft wavy soil squashes on one side; SOFT GROUND', draw(lt, d, t) {
      sky(7, 1, '#D6E4E2');
      const w = eio(seg(lt, 0.2, so)); for (let k = 0; k < 5; k++) { const yy = 1100 + k * 90; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, yy); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, yy + Math.sin(x * 0.012 + k + t * 1.5) * (10 + 18 * w) + (x > 540 ? (x - 540) * 0.06 * w : 0)); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, ['#9CB06A', '#B5925E', '#9E7A4C', '#8A6A42', '#74583A'][k], { shadow: 0.4, edge: 4 }); }
      tower(540, 1160, 0.85, 8, 0.07 + 0.03 * w + Math.sin(t * 2) * 0.004);
      if (lt > so - 0.2) K.slip('SOFT GROUND', 540, 300, eob(seg(lt, so - 0.2, so + 0.1)), -0.03, 72);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + so - 0.2, 'boing', { gain: 0.5 }); }

  // 8 · CTA: piazza with the tower, friends + a pizza
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: a friend "holds up" the tower, another offers pizza; COMMENT BELOW', draw(lt, d, t) {
      sky(8, 1, '#D6E4E2'); ground(1400, '#9CB06A'); tower(840, 1400, 0.95, 8, 0.09);
      pp(260, 1600, 460, 1, { dir: 1, t, mood: 'grin', arm: 95 }); pp(560, 1600, 440, 2, { dir: -1, t, mood: 'grin', arm: 60 + 20 * Math.sin(t * 6) });
      ctx.save(); ctx.translate(400, 1330); ctx.rotate(-0.3); cut(P_poly([[0, 0], [90, -20], [60, 70]]), '#F2C14E', { shadow: 0.4, edge: 3 }); circle(40, 10, 9, P.crimson); circle(60, 35, 8, P.crimson); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
