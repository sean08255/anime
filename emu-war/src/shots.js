// THE GREAT EMU WAR : Paper Passport — single-story test (v2 engine)
// New: ONE story (hook → build → twist → payoff), mascot PIP in every scene, surprise visible at 0 s with the
// DID YOU KNOW? stamp on top (no separate title screen), loop ending. No violence shown: nobody is hurt.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, star, counterSlip } from './common.js';

const SKIN = ['#E3B98F', '#F0CBA4', '#D8A877', '#B97F4E'];
const { person, head } = people(SKIN, ['guard', 'guard', 'guard', 'worker']);
const RED = '#D2312E', OLIVE = '#6E7A45', OUT = '#E8A35E', RED2 = '#B8502E', EMU = '#6E5F52', WHEAT = '#E2B95A';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };
function big(text, y, s, rot = -0.03, size = 96, col = P.ink) { if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(rot); ctx.scale(s, s); ctx.font = `700 ${size}px Caladea`; const w = ctx.measureText(text).width + 90; cut(P_rr(-w / 2, -size * 0.85, w, size * 1.7, 6), '#FFF8E8', { shadow: 1.2, edge: 0 }); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6); ctx.restore(); }
function stamp(t0, lt, y = 230) { const s = eob(seg(lt, t0, t0 + 0.14)); big('DID YOU KNOW?', y, s * 0.9, -0.05, 96, RED); }

/** PIP, the Paper Passport mascot: explorer hat, red scarf, red passport in hand */
function pip(x, y, h, t, mood = 'grin', arm = 30, dir = 1) {
  K.figure({ x, y, h, role: 'explorer', dir, skin: '#E3B98F', hair: '#5A3A22', mood, t, seed: 9, arm });
  const s = h / 640, a = (arm + 10) * Math.PI / 180, hx = x + dir * s * (30 + 200 * Math.sin(a)), hy = y + s * (-440 + 200 * Math.cos(a));
  cut(P_rr(x - 60 * s * dir - 10, y - 470 * s, 70 * s + 20, 26 * s, 8), RED, { shadow: 0, edge: 2 });
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.2 * dir); cut(P_rr(-34 * s, -46 * s, 68 * s, 92 * s, 6), '#B0282A', { shadow: 0.5, edge: 3 }); circle(0, -6 * s, 14 * s, '#F2C14E'); ctx.restore();
}
function emu(x, y, s, dir = 1, run = 0, t = 0, seed = 0, helmet = false) {
  ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(run)) * 14 * s); ctx.scale(s * dir, s);
  for (const k of [-1, 1]) { const a = Math.sin(run + (k > 0 ? 0 : Math.PI)) * 0.5; ctx.save(); ctx.translate(k * 10, -150); ctx.rotate(a); cut(P_rr(-7, 0, 14, 150, 7), '#8A7A66', { shadow: 0.3, edge: 2 }); cut(P_rr(-4, 140, 40, 12, 6), '#8A7A66', { shadow: 0, edge: 2 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(-10, -200, 110, 75, -0.1, 0, TAU); }, EMU);
  ctx.strokeStyle = 'rgba(40,30,24,0.4)'; ctx.lineWidth = 4; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-90 + k * 30, -230); ctx.lineTo(-100 + k * 30, -170); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(60, -230); ctx.quadraticCurveTo(110, -300, 95, -380); ctx.lineTo(120, -385); ctx.quadraticCurveTo(140, -300, 90, -210); ctx.closePath(); }, '#7E8FA0', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(112, -395, 32, 26, 0, 0, TAU); }, EMU, { shadow: 0.3, edge: 3 }); cut(P_poly([[136, -402], [178, -392], [136, -384]]), '#3E2C1E', { shadow: 0, edge: 2 });
  const bl = ((t + seed * 1.1) % 2.7) < 0.12; if (bl) line([[110, -402], [126, -402]], P.ink, 4); else { circle(120, -402, 7, P.ink); circle(122, -405, 2.5, P.edge); }
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(128, -388, 9, 0.3, 1.6); ctx.stroke();
  if (helmet) cut(() => { ctx.beginPath(); ctx.arc(112, -412, 40, Math.PI, TAU); ctx.lineTo(160, -408); ctx.lineTo(64, -408); ctx.closePath(); }, OLIVE, { shadow: 0.4, edge: 3 });
  ctx.restore();
}
function wheat(x, y, s, t, k, fall = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + k) * 0.05 + fall * 1.3 * (k % 2 ? 1 : -1)); ctx.scale(s, s); line([[0, 0], [0, -150]], '#C9A35A', 6); for (let j = 0; j < 5; j++) { ell(-9, -125 - j * 14, 8, 14, WHEAT, -0.5); ell(9, -125 - j * 14, 8, 14, WHEAT, 0.5); } ctx.restore(); }
function outback(seed, col = '#FFD9A0') { K.parchment(seed); ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, H + 800); cut(P_circ(840, 360, 80), '#FFC94A', { shadow: 0.3, edge: 5 }); hills(1120, RED2, 25, 0.005); ground(1250, OUT); }
function truck(x, y, s, t, bump = 0) { ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 9)) * 18 * bump); ctx.rotate(Math.sin(t * 7) * 0.04 * bump); ctx.scale(s, s); cut(P_rr(-260, -230, 330, 170, 12), OLIVE); cut(P_rr(70, -190, 190, 130, 16), '#5E6A3A'); cut(P_rr(150, -175, 80, 60, 8), '#BFE3F2', { shadow: 0, edge: 3 }); for (let k = 0; k < 3; k++) head(-210 + k * 90, -240, 34, k, t + k, bump > 0.5 ? 'wow' : 'smile', -1); for (const wx of [-170, 170]) { cut(P_circ(wx, -50, 56), '#2A2420', { shadow: 0.4, edge: 4 }); circle(wx, -50, 18, '#9C9488'); } ctx.restore(); }
function dust(x, y, t, k) { for (let j = 0; j < 4; j++) { const p = ((t * 1.5 + j / 4 + k) % 1); ctx.save(); ctx.globalAlpha = (1 - p) * 0.7; circle(x - p * 160, y - p * 60 - j * 6, 26 + p * 40, '#E9C9A0'); ctx.restore(); } }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK at 0 s: emus charge straight through a line of soldiers — DID YOU KNOW? stamped on top
  { const bi = Wd('birds', 0), lo = Wd('lost', 0);
    add({ id: 'S01', at: 0, cam: [540, 1150], zoom: 0.12, shake: [[lo - 0.05, 26]], note: 'HOOK: soldiers vs charging emus already on screen at 0 s; emus burst through, soldiers spin; ...AND LOST?!', draw(lt, d, t) {
      Z(1480, 1.45); outback(1);
      const burst = eio(seg(lt, lo - 0.5, lo + 0.3));
      for (let i = 0; i < 3; i++) { ctx.save(); const x = 230 + i * 120, y = 1580; ctx.translate(x, y - 200); ctx.rotate(burst * (i % 2 ? 2.5 : -2.2)); ctx.translate(-x, -(y - 200)); person(x, y, 380, i, { role: 'guard', dir: 1, t, mood: lt > bi ? 'wow' : 'calm', arm: lt > lo - 0.4 ? 130 : 0 }); ctx.restore(); }
      for (let k = 0; k < 4; k++) emu(lerp(1150 + k * 140, -400 + k * 200, eio(seg(lt, 0, lo + 0.6))) , 1560 - (k % 2) * 60, 0.9, -1, t * 12 + k, t, k);
      ctx.restore();
      pip(900, 1780, 460, t, lt > lo ? 'wow' : 'grin', lt > lo ? 120 : 40, -1);
      stamp(0, lt);
      if (lt > bi - 0.1) big('ARMY vs BIRDS', 420, eob(seg(lt, bi - 0.1, bi + 0.1)), 0.03, 84, P.ink);
      if (lt > lo - 0.1) big('…AND LOST?!', 600, eob(seg(lt, lo - 0.1, lo + 0.1)), -0.04, 100, RED);
    } });
    cue(0, 'slam', { gain: 0.8 }); cue(0.05, 'slide', { dur: 3, gain: 0.4 }); cue(bi - 0.1, 'pop'); cue(lo - 0.1, 'slam'); cue(lo, 'boing', { gain: 0.5 }); }

  // 2 · 1932: 20,000 emus pour over the hills
  { const st = cut_(1), tw = Wd('twenty', 1) - st, sto = Wd('stormed', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1100], zoom: 0.14, shake: [[sto, 12]], note: '1932: a flood of tiny emus pours over the red hills toward the farms; counter to 20,000 EMUS; Pip gasps', draw(lt, d, t) {
      Z(1480, 1.45); outback(2, '#FFE2B0'); for (let k = 0; k < 22; k++) cut(P_rr(-20 + (k % 11) * 100, 1330 + Math.floor(k / 11) * 70, 70, 40, 4), WHEAT, { shadow: 0.2, edge: 2 });
      for (let k = 0; k < 60; k++) { const p = seg(lt, rnd(k) * 1.8, rnd(k) * 1.8 + 3); if (p <= 0) continue; const x = lerp(1250 + rnd(k + 3) * 300, 60 + rnd(k + 7) * 900, p), y = lerp(1100, 1180 + rnd(k + 9) * 240, p); emu(x, y, 0.22 + p * 0.18, -1, t * 14 + k, t, k); }
      ctx.restore(); pip(180, 1780, 460, t, 'wow', 110, 1);
      K.ribbon('1932', 540, 240, eob(seg(lt, 0.05, 0.35)), 100);
      if (lt > tw - 0.2) counterSlip('', 20000 * eo(seg(lt, tw - 0.2, sto + 0.6)), ' EMUS', 540, 440, eob(seg(lt, tw - 0.2, tw + 0.05)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'thud', { gain: 0.5 }); cue(st + tw - 0.2, 'slide', { dur: 2, gain: 0.5 }); cue(st + sto, 'thud'); }

  // 3 · eating and trampling the farmers' wheat
  { const st = cut_(2), ea = Wd('eating', 2) - st, tr = Wd('trampling', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1150], zoom: 0.1, note: 'close: emus peck and stomp, wheat stalks topple one by one; the farmer throws up his arms', draw(lt, d, t) {
      Z(1480, 1.45); outback(3, '#FFE2B0'); for (let k = 0; k < 18; k++) wheat(-30 + k * 64, 1380 + (k % 2) * 40, 1.1, t, k, eio(seg(lt, tr - 0.2 + k * 0.05, tr + 0.2 + k * 0.05)));
      for (let k = 0; k < 3; k++) { const peck = Math.max(0, Math.sin(t * 10 + k * 2)); ctx.save(); ctx.translate(0, peck * 20); emu(300 + k * 210, 1520, 0.8, k % 2 ? 1 : -1, lt > tr ? t * 10 + k : 0, t, k); ctx.restore(); }
      person(850, 1680, 400, 3, { role: 'worker', dir: -1, t, mood: 'wow', arm: 140 + 15 * Math.sin(t * 8) }); ctx.restore();
      if (lt > ea - 0.1) big('CHOMP!', 300, eob(seg(lt, ea - 0.1, ea + 0.1)), -0.06, 100, RED2);
      if (lt > tr - 0.1) big('STOMP!', 470, eob(seg(lt, tr - 0.1, tr + 0.1)), 0.05, 100, RED);
    } });
    cue(st, 'whoosh'); cue(st + ea - 0.1, 'pop'); cue(st + tr - 0.1, 'thud'); for (let k = 0; k < 4; k++) cue(st + tr + k * 0.2, 'tock', { gain: 0.5 }); }

  // 4 · so the army was called in
  { const st = cut_(3), ar = Wd('army', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.12, note: 'an army truck full of soldiers roars in; Pip salutes; CALL THE ARMY!', draw(lt, d, t) {
      Z(1480, 1.45); outback(4); truck(lerp(1400, 600, eo(seg(lt, 0, 0.8))), 1560, 0.95, t, 1 - seg(lt, 0.6, 0.9)); dust(lerp(1400, 600, eo(seg(lt, 0, 0.8))) + 260, 1500, t, 0); ctx.restore();
      pip(180, 1780, 460, t, 'grin', 150, 1);
      big('CALL THE ARMY!', 330, eob(seg(lt, ar - 0.15, ar + 0.05)), -0.04, 90, OLIVE);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 0.8, gain: 0.6 }); cue(st + 0.8, 'thud'); }

  // 5 · TWIST: the emus split up and ran at 50 km/h
  { const st = cut_(4), sp = Wd('split', 4) - st, fi = Wd('fifty', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], zoom: 0.15, shake: [[sp, 18], [fi, 18]], note: 'TWIST: the flock bursts apart into small groups racing every direction with speed lines; a speedometer swings to 50 KM/H', draw(lt, d, t) {
      Z(1480, 1.45); outback(5); const sx = eio(seg(lt, sp - 0.2, sp + 0.5));
      for (let g = 0; g < 4; g++) { const ang = [-2.7, -0.4, 2.6, 0.5][g], gx = 540 + Math.cos(ang) * 340 * sx + Math.sin(t * 2 + g) * 10, gy = 1450 + Math.sin(ang) * 150 * sx; for (let k = 0; k < 3; k++) { const x = gx + (k - 1) * 90, y = gy + (k % 2) * 40; emu(x, y, 0.55, Math.cos(ang) > 0 ? 1 : -1, t * 18 + k + g, t, k + g * 3); if (sx > 0.5) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x - Math.cos(ang) * 80, y - 120 + j * 30); ctx.lineTo(x - Math.cos(ang) * 200, y - 120 + j * 30); ctx.stroke(); } } } }
      ctx.restore(); const gq = eob(seg(lt, fi - 0.6, fi - 0.3)); if (gq > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(gq, gq); cut(() => { ctx.beginPath(); ctx.arc(0, 0, 200, Math.PI, TAU); ctx.closePath(); }, '#FFF8E8', { shadow: 0.8, edge: 6 }); for (let k = 0; k <= 10; k++) { const a = Math.PI + k / 10 * Math.PI; line([[Math.cos(a) * 160, Math.sin(a) * 160], [Math.cos(a) * 190, Math.sin(a) * 190]], P.ink, 6); } const na = Math.PI + eob(seg(lt, fi - 0.3, fi + 0.2)) * Math.PI * 0.82; line([[0, 0], [Math.cos(na) * 170, Math.sin(na) * 170]], RED, 12); circle(0, 0, 18, RED); ctx.restore(); }
      big('THEY SPLIT UP!', 300, eob(seg(lt, sp - 0.15, sp + 0.05)), -0.04, 90, RED);
      if (lt > fi - 0.1) big('50 KM/H', 940, eob(seg(lt, fi - 0.1, fi + 0.1)), 0.04, 90, P.ink);
    } });
    cue(st, 'whoosh'); cue(st + sp - 0.1, 'slam'); for (let k = 0; k < 6; k++) cue(st + sp + 0.1 + k * 0.15, 'pop', { gain: 0.3 }); cue(st + fi - 0.3, 'zip', { gain: 0.6 }); }

  // 6 · the trucks couldn't keep up
  { const st = cut_(5), ke = Wd('keep', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1150], zoom: 0.1, pan: [-80, 0], note: 'the truck bounces wildly over bumpy ground in a dust cloud; emus far ahead look back and grin', draw(lt, d, t) {
      Z(1480, 1.45); outback(6); cut(() => { ctx.beginPath(); ctx.moveTo(-400, H + 300); ctx.lineTo(-400, 1480); for (let x = -400; x <= W + 400; x += 60) ctx.lineTo(x, 1480 + Math.sin(x * 0.03 + lt * 6) * 18); ctx.lineTo(W + 400, H + 300); ctx.closePath(); }, '#D98E4E', { shadow: 0.3, edge: 4 });
      truck(300, 1560, 0.8, t, 1); dust(480, 1500, t, 0.3);
      for (let k = 0; k < 3; k++) emu(660 + k * 100, 1460 - (k % 2) * 30, 0.5, -1, Math.sin(t * 3 + k) * 0.4, t, k); ctx.restore();
      pip(900, 1780, 440, t, 'grin', 100, -1);
      big("CAN'T KEEP UP!", 330, eob(seg(lt, ke - 0.15, ke + 0.05)), 0.04, 88, OLIVE);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 6; k++) cue(st + k * 0.25, 'thud', { gain: 0.3 }); }

  // 7 · after a month, the soldiers went home
  { const st = cut_(6), mo = Wd('month', 6) - st, ho = Wd('home', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1150], zoom: 0.1, note: 'calendar flips NOV → DEC; the soldiers trudge away; the emus wave goodbye with their wings', draw(lt, d, t) {
      Z(1480, 1.45); outback(7, '#FFD0A0'); const fl = seg(lt, mo - 0.4, mo); ctx.save(); ctx.translate(780, 900); ctx.scale(0.7, 0.7); ctx.scale(0.9, 0.9); cut(P_rr(-150, -190, 300, 380, 12), '#F7F3EA', { shadow: 0.6, edge: 5 }); cut(P_rr(-150, -190, 300, 90, 12), RED, { shadow: 0, edge: 3 }); ctx.font = '700 54px Caladea'; ctx.fillStyle = '#FFF8E8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(fl < 1 ? 'NOV' : 'DEC', 0, -142); ctx.font = '700 150px Caladea'; ctx.fillStyle = P.ink; ctx.save(); ctx.scale(1, fl < 1 ? 1 - fl * 0.9 : 1); ctx.fillText(fl < 1 ? '2' : '10', 0, 50); ctx.restore(); ctx.restore();
      for (let i = 0; i < 3; i++) person(lerp(360 - i * 120, -260 - i * 120, eio(seg(lt, ho - 0.8, d))), 1640, 380, i, { role: 'guard', dir: -1, t, mood: 'calm', walk: lt * 7 + i });
      for (let k = 0; k < 3; k++) { ctx.save(); emu(560 + k * 130, 1620, 0.7, -1, 0, t, k); ctx.restore(); cut(() => { ctx.beginPath(); ctx.ellipse(560 + k * 130 + 20, 1450 - Math.abs(Math.sin(t * 8 + k)) * 40, 26, 60, 0.6, 0, TAU); }, EMU, { shadow: 0.3, edge: 3 }); }
      ctx.restore(); big('BYE, ARMY!', 330, eob(seg(lt, ho - 0.15, ho + 0.05)), -0.04, 96, RED);
    } });
    cue(st, 'whoosh'); cue(st + mo - 0.4, 'zip', { gain: 0.5 }); cue(st + ho, 'boing', { gain: 0.5 }); }

  // 8 · the commander said the emus would make great soldiers — emus in helmets march past
  { const st = cut_(7), co = Wd('commander', 7) - st, gr = Wd('great', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.1, note: 'the commander at a podium; at "great soldiers" a row of emus in army helmets marches past saluting; Pip laughs', draw(lt, d, t) {
      Z(1480, 1.45); outback(8); cut(P_rr(220, 1250, 220, 300, 8), '#7A4A2C'); person(330, 1300, 420, 0, { role: 'guard', dir: 1, t, mood: lt > gr ? 'wow' : 'smile', arm: 90 });
      if (lt > gr - 0.4) for (let k = 0; k < 4; k++) emu(lerp(1400 + k * 150, 470 + k * 140, eo(seg(lt, gr - 0.4, d))), 1660, 0.62, -1, t * 9 + k, t, k, true); ctx.restore();
      cut(() => { ctx.beginPath(); ctx.roundRect(330, 520, 680, 220, 30); ctx.moveTo(380, 730); ctx.lineTo(330, 820); ctx.lineTo(460, 735); }, '#FFF8E8', { shadow: 0.8, edge: 0 }); ctx.font = '700 58px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText("They'd make", 670, 590); ctx.fillStyle = RED; ctx.fillText('GREAT SOLDIERS!', 670, 670);
      pip(900, 1780, 440, t, 'grin', 140 + 10 * Math.sin(t * 9), -1);
      if (lt > co - 0.1) big('THE COMMANDER', 330, eob(seg(lt, co - 0.1, co + 0.1)), -0.03, 76, OLIVE);
    } });
    cue(st, 'whoosh'); cue(st + co - 0.1, 'pop'); for (let k = 0; k < 6; k++) cue(st + gr - 0.3 + k * 0.25, 'tock', { gain: 0.5 }); }

  // 9 · PAYOFF: the Great Emu War (loops back to the hook)
  { const st = cut_(8), ge = Wd('great', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 1100], zoom: 0.12, shake: [[ge, 20]], note: 'PAYOFF: THE GREAT EMU WAR ribbon slams; emus celebrate around a little flag; Pip laughs; small COMMENT the next country slip', draw(lt, d, t) {
      Z(1480, 1.45); outback(9, '#FFE2B0'); cut(P_rr(530, 1180, 14, 300, 4), '#7A4A2C'); cut(P_poly([[544, 1180], [700, 1220], [544, 1260]]), RED, { shadow: 0.4, edge: 3 });
      for (let k = 0; k < 5; k++) emu(250 + k * 135, 1600 - Math.abs(Math.sin(t * 7 + k)) * 50, 0.6, k % 2 ? 1 : -1, t * 6 + k, t, k, k % 2 === 0); ctx.restore();
      pip(900, 1780, 440, t, 'grin', 150, -1);
      big('THE GREAT EMU WAR', 380, eob(seg(lt, ge - 0.2, ge + 0.05)), -0.03, 82, RED);
      if (lt > ge + 0.6) K.slip('WHICH COUNTRY NEXT? COMMENT!', 540, 590, eob(seg(lt, ge + 0.6, ge + 0.9)), 0.02, 40);
    } });
    cue(st, 'whoosh'); cue(st + ge - 0.2, 'slam'); cue(st + ge, 'sparkle', { dur: 1.4 }); }

  return { shots: S, cues: CUES };
}
