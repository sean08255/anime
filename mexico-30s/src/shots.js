// MEXICO CITY IS SINKING : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#B97F4E', '#C9935F', '#A9713F', '#D8A877', '#8D5A3A'];
const { person, head } = people(SKIN, ['worker', 'sailor', 'merchant', 'scholar']);
const MXG = '#2F7A4E', MXR = '#C0392B', LAKE = '#6F9BA8', CLAY = '#8A6A48', STONE = '#C9B48A', STONE2 = '#B09A70';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };
const BCOL = ['#E2C08A', '#C98B5A', '#D9A877', '#B9704E', '#E8D3A6', '#A8503E'];

function bldg(x, y, w, h, c) { cut(P_rr(x - w / 2, y - h, w, h, 3), c, { shadow: 0.5, edge: 4 }); for (let r = 0; r < Math.floor(h / 80); r++) for (let j = 0; j < 2; j++) { rr(x - w / 4 + j * w / 2 - 14, y - h + 26 + r * 80, 28, 40, 3); ctx.fillStyle = 'rgba(62,44,30,0.5)'; ctx.fill(); } }
/** the Independence column: extra base steps appear as the ground sinks (drop 0..1) */
function angel(x, y, s, drop) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const steps = Math.round(drop * 8);
  for (let k = 0; k < steps; k++) cut(P_rr(-120 + k * 4, -k * 22 - 22, 240 - k * 8, 22, 2), k % 2 ? STONE : STONE2, { shadow: 0.3, edge: 2 });
  const b = -steps * 22; cut(P_rr(-90, b - 120, 180, 120, 4), STONE); cut(P_rr(-30, b - 640, 60, 520, 6), STONE); cut(P_rr(-50, b - 660, 100, 30, 4), STONE2);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, b - 740); ctx.lineTo(-22, b - 660); ctx.lineTo(22, b - 660); ctx.closePath(); ctx.moveTo(-10, b - 720); ctx.lineTo(-70, b - 760); ctx.lineTo(-14, b - 700); ctx.moveTo(10, b - 720); ctx.lineTo(70, b - 760); ctx.lineTo(14, b - 700); }, P.gold, { shadow: 0.4, edge: 3 }); circle(0, b - 750, 14, P.gold);
  ctx.restore(); }
function templo(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = 0; k < 4; k++) cut(P_rr(-200 + k * 30, -70 - k * 70, 400 - k * 60, 72, 2), k % 2 ? STONE : STONE2, { shadow: 0.4, edge: 3 }); cut(P_rr(-30, -280, 60, 280, 0), '#9C8C70', { shadow: 0, edge: 2 }); for (const k of [-1, 1]) { cut(P_rr(k * 60 - 40, -360, 80, 80, 3), k < 0 ? '#4F7FB8' : MXR, { shadow: 0.4, edge: 3 }); } ctx.restore(); }
function castillo(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = 0; k < 9; k++) cut(P_rr(-380 + k * 36, -60 - k * 60, 760 - k * 72, 62, 2), k % 2 ? STONE : STONE2, { shadow: 0.4, edge: 3 }); cut(P_poly([[-60, 0], [60, 0], [40, -560], [-40, -560]]), '#B9A47A', { shadow: 0.2, edge: 3 }); for (let k = 0; k < 18; k++) line([[-60 + k * 1.2, -k * 31], [60 - k * 1.2, -k * 31]], 'rgba(90,70,40,0.45)', 3); cut(P_rr(-80, -640, 160, 100, 4), STONE2); rr(-25, -620, 50, 80, 4); ctx.fillStyle = '#3E2C1E'; ctx.fill(); ctx.restore(); }
function quetzal(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3) * 0.05); for (let k = 0; k < 2; k++) cut(() => { ctx.beginPath(); ctx.moveTo(-20, 20); ctx.quadraticCurveTo(-160, 80 + k * 30, -320, 60 + k * 50); ctx.quadraticCurveTo(-170, 60 + k * 20, -10, 0); ctx.closePath(); }, k ? '#2F8F6A' : '#3FA77A', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 70, 50, -0.2, 0, TAU); }, '#3FA77A'); cut(() => { ctx.beginPath(); ctx.ellipse(10, 25, 50, 26, -0.2, 0, TAU); }, MXR, { shadow: 0, edge: 0 }); cut(P_circ(60, -40, 36), '#3FA77A'); cut(P_poly([[90, -42], [125, -34], [90, -26]]), P.gold, { shadow: 0, edge: 2 }); circle(70, -48, 7, P.ink); circle(72, -50, 2.5, P.edge); const fl = Math.sin(t * 14) * 0.6; ctx.save(); ctx.translate(-10, -20); ctx.rotate(-0.6 + fl); cut(() => { ctx.beginPath(); ctx.ellipse(-40, -20, 70, 26, 0.3, 0, TAU); }, '#2F8F6A', { shadow: 0.3, edge: 3 }); ctx.restore(); ctx.restore(); }
function corn(x, y, s, g, t, k) { if (g <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + k) * 0.04); ctx.scale(s, s * g); line([[0, 0], [0, -320]], '#6E8B4A', 12); for (let j = 0; j < 4; j++) { const d = j % 2 ? 1 : -1; cut(() => { ctx.beginPath(); ctx.moveTo(0, -60 - j * 60); ctx.quadraticCurveTo(d * 90, -100 - j * 60, d * 130, -60 - j * 60); ctx.quadraticCurveTo(d * 80, -80 - j * 60, 0, -50 - j * 60); ctx.closePath(); }, '#7E9B55', { shadow: 0.2, edge: 2 }); } if (g > 0.7) { cut(() => { ctx.beginPath(); ctx.ellipse(22, -170, 18, 46, 0.3, 0, TAU); }, P.gold, { shadow: 0.3, edge: 2 }); cut(() => { ctx.beginPath(); ctx.moveTo(10, -130); ctx.quadraticCurveTo(50, -170, 30, -220); ctx.quadraticCurveTo(15, -170, 10, -130); }, '#9CB06A', { shadow: 0, edge: 2 }); } ctx.restore(); }
function papel(y, t, n = 9) { ctx.strokeStyle = 'rgba(62,44,30,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(1120, y); ctx.stroke(); const C = [MXR, '#E0782E', '#F2C14E', MXG, '#4F7FB8', '#D9748C']; for (let k = 0; k < n; k++) { const x = 20 + k * (1040 / (n - 1)), sw = Math.sin(t * 2 + k) * 0.06; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); cut(() => { ctx.beginPath(); ctx.moveTo(-55, 0); ctx.lineTo(55, 0); ctx.lineTo(55, 120); for (let j = 0; j < 6; j++) ctx.lineTo(55 - (j + 0.5) * 18.3, 120 + (j % 2 ? 0 : 14)); ctx.lineTo(-55, 120); ctx.closePath(); ctx.moveTo(-20, 40); ctx.arc(-25, 40, 10, 0, TAU, true); ctx.moveTo(30, 60); ctx.arc(25, 60, 10, 0, TAU, true); ctx.moveTo(5, 90); ctx.arc(0, 90, 8, 0, TAU, true); }, C[k % C.length], { shadow: 0.3, edge: 2 }); ctx.restore(); } }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: the city sinks while the Independence column "grows" new steps
  { const sk = Wd('sinking', 0), hf = Wd('half', 0);
    add({ id: 'S01', at: 0, cam: [540, 1050], zoom: 0.05, note: 'HOOK: Mexico City skyline sinks into the ground, the Angel column gains steps, a ruler measures the drop', draw(lt, d, t) {
      sky(1, 1, '#E9D8B0'); const drop = eio(seg(lt, 0.2, d * 0.95));
      ctx.save(); ctx.translate(0, drop * 160); for (let k = 0; k < 7; k++) bldg(60 + k * 160, 1250, 140, 260 + (k % 3) * 110, BCOL[k % 6]); ctx.restore();
      cut(P_rr(-300, 1250, W + 600, 900, 0), CLAY, { shadow: 0.3, edge: 4 });
      angel(540, 1250 + drop * 160, 0.95, drop);
      ctx.save(); ctx.setLineDash([18, 12]); line([[-300, 1250], [W + 300, 1250]], P.crimson, 6); ctx.restore(); K.label('ORIGINAL STREET LEVEL', 760, 1222, 26, P.crimson);
      for (let i = 0; i < 2; i++) person(200 + i * 680, 1600, 380, i, { dir: i ? -1 : 1, t, mood: lt > sk ? 'wow' : 'smile', arm: lt > sk + 0.2 ? 90 : 0 });
      K.slip('MEXICO CITY', 540, 250, eob(seg(lt, 0.05, 0.35)), -0.03, 70);
      if (lt > hf - 0.1) K.slip('SINKING UP TO 50 CM A YEAR', 540, 420, eob(seg(lt, hf - 0.1, hf + 0.2)), 0.03, 44);
    } });
    cue(0.05, 'whoosh'); cue(0.2, 'slide', { dur: 4, gain: 0.4 }); cue(sk - 0.1, 'thud'); cue(hf - 0.1, 'pop'); }

  // 2 · built on an ancient lake (cutaway: the old lake bed under the streets)
  { const st = cut_(1), lk = Wd('lake', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1100], zoom: 0.08, note: 'cutaway: city on top, soft wet clay below; a ghost lake fades in over the city', draw(lt, d, t) {
      sky(2, 1, '#E9D8B0'); for (let k = 0; k < 7; k++) bldg(60 + k * 160, 1000, 140, 220 + (k % 3) * 90, BCOL[(k + 2) % 6]);
      cut(P_rr(-300, 1000, W + 600, 1000, 0), CLAY, { shadow: 0.3, edge: 4 }); for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-300, 1060 + k * 80); for (let x = -300; x <= W + 300; x += 50) ctx.lineTo(x, 1060 + k * 80 + Math.sin(x * 0.012 + k + t) * 10); ctx.strokeStyle = 'rgba(111,155,168,0.6)'; ctx.lineWidth = 6; ctx.stroke(); }
      const g = clamp(seg(lt, lk - 0.6, lk)); if (g > 0) { ctx.save(); ctx.globalAlpha = 0.55 * g; cut(() => { ctx.beginPath(); ctx.moveTo(-300, 1000); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, 640 + Math.sin(x * 0.02 + t * 2) * 10); ctx.lineTo(W + 300, 1000); ctx.closePath(); }, LAKE, { shadow: 0, edge: 4 }); ctx.restore(); }
      K.slip('BUILT ON', 540, 250, eob(seg(lt, 0.05, 0.35)), -0.03, 60);
      if (lt > lk - 0.2) K.slip('AN ANCIENT LAKE', 540, 410, eob(seg(lt, lk - 0.2, lk + 0.1)), 0.03, 66);
    } });
    cue(st, 'whoosh'); cue(st + lk - 0.6, 'bubbles', { dur: 1.2, gain: 0.5 }); cue(st + lk - 0.2, 'pop'); }

  // 3 · Tenochtitlan, an island city in the lake
  { const st = cut_(2), te = Wd('tenochtitlan', 2) - st, is = Wd('island', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1050], zoom: 0.08, note: 'Tenochtitlan: island city, twin-temple pyramid, causeways, canoes with smiling paddlers', draw(lt, d, t) {
      Z(1150, 1.35); sky(3, 1, '#D6E4E2'); hills(820, '#8E9A6A', 30, 0.006); cut(P_rr(-300, 880, W + 600, 1200, 0), LAKE, { shadow: 0.3, edge: 4 });
      cut(() => { ctx.beginPath(); ctx.ellipse(540, 1120, 360, 150, 0, 0, TAU); }, '#C9B48A', { shadow: 0.6, edge: 5 });
      for (const [a, b] of [[[180, 1120], [-300, 1120]], [[900, 1120], [1380, 1100]], [[540, 1270], [540, 1800]]]) line([a, b], '#B09A70', 22);
      for (let k = 0; k < 8; k++) cut(P_rr(260 + k * 70, 1080 + (k % 2) * 40, 50, 40, 3), '#E8D3A6', { shadow: 0.3, edge: 2 });
      templo(540, 1100, 0.9);
      for (let i = 0; i < 2; i++) { const cx = lerp(i ? 1300 : -200, i ? 760 : 320, eo(seg(lt, 0.1, 2))), cy = 1330 + i * 70; cut(P_rr(cx - 120, cy, 240, 34, 17), '#6E4630', { shadow: 0.4, edge: 3 }); head(cx - 40, cy - 10, 34, i + 1, t + i, 'grin', i ? -1 : 1); head(cx + 50, cy - 10, 34, i + 3, t + i + 1, 'smile', i ? -1 : 1); }
      ctx.restore(); K.slip('THE AZTECS', 540, 250, eob(seg(lt, 0.05, 0.35)), -0.03, 64);
      if (lt > te - 0.1) K.slip('TENOCHTITLAN', 540, 410, eob(seg(lt, te - 0.1, te + 0.2)), 0.03, 60);
      if (lt > is - 0.1) K.slip('AN ISLAND CITY', 820, 560, eob(seg(lt, is - 0.1, is + 0.2)), -0.04, 40);
    } });
    cue(st, 'whoosh'); cue(st + te - 0.1, 'pop'); cue(st + is - 0.1, 'pop', { gain: 0.6 }); }

  // 4 · corn was first grown here ~9,000 years ago
  { const st = cut_(3), co = Wd('corn', 3) - st, ni = Wd('nine', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1150], zoom: 0.08, note: 'corn stalks shoot up across a field, a farmer grins; ~9,000 YEARS AGO ribbon', draw(lt, d, t) {
      Z(1450, 1.2); sky(4, 1, '#E9D8B0'); hills(1150, '#9CB06A', 30, 0.005); ground(1300, '#8A6A48');
      for (let k = 0; k < 9; k++) corn(40 + k * 125, 1330 + (k % 2) * 30, 0.95, eob(seg(lt, co - 0.3 + k * 0.08, co + 0.4 + k * 0.08)), t, k);
      person(540, 1620, 420, 2, { dir: 1, t, mood: lt > co ? 'grin' : 'smile', arm: lt > co + 0.4 ? 110 : 20 }); ctx.restore();
      K.slip('CORN', 540, 250, eob(seg(lt, co - 0.1, co + 0.2)), -0.03, 80);
      if (lt > ni - 0.2) K.ribbon('9,000 YEARS AGO', 540, 430, eob(seg(lt, ni - 0.2, ni + 0.2)), 60);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 6; k++) cue(st + co - 0.3 + k * 0.12, 'pop', { gain: 0.3 }); cue(st + ni - 0.2, 'thud', { gain: 0.6 }); }

  // 5 · RE-HOOK (Mexican green/red)
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: green/white/red stripes, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 3, MXG); ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.5); for (let k = -12; k < 12; k++) cut(P_rr(k * 120 + 60 + ((t * 120) % 240), -1600, 30, 3200, 0), MXR, { shadow: 0, edge: 0 }); ctx.restore();
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6a · clap at the pyramid at Chichén Itzá
  { const st = cut_(5), cl = Wd('clap', 5) - st, py = Wd('pyramid', 5) - st, ec = Wd('echo', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], zoom: 0.06, note: 'El Castillo; a visitor at the foot of the stairs claps — sound rings ripple up the steps', draw(lt, d, t) {
      sky(6, 1, '#D6E4E2'); ground(1300, '#9CB06A'); castillo(540, 1300, 1.05);
      const clap = lt > cl ? Math.abs(Math.sin((lt - cl) * 8)) : 0;
      person(540, 1640, 460, 1, { dir: 1, t, mood: 'grin', arm: 60 + 50 * clap });
      for (let k = 0; k < 4; k++) { const p = ((lt - cl) * 0.9 - k * 0.25); if (lt < cl || p < 0 || p > 1) continue; ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = P.crimson; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 1320, 100 + p * 600, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); ctx.restore(); }
      K.slip('CHICHÉN ITZÁ', 540, 250, eob(seg(lt, py - 0.1, py + 0.2)), -0.03, 64);
      if (lt > cl - 0.1) K.slip('CLAP!', 250, 1200, eob(seg(lt, cl - 0.1, cl + 0.15)), -0.1, 70);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 3; k++) cue(st + cl + k * 0.4, 'tock', { gain: 0.9 }); cue(st + py - 0.1, 'pop', { gain: 0.5 });
  // 6b · the echo sounds like a bird's chirp: a quetzal flies out
    const st2 = st + ec - 0.3, br = Wd('bird', 5) - st - (ec - 0.3);
    add({ id: 'S07', at: st2, cam: [540, 1000], zoom: 0.1, note: 'a quetzal bird swoops out from the temple top, CHIRP! — the visitor gasps', draw(lt, d, t) {
      sky(7, 1, '#D6E4E2'); ground(1300, '#9CB06A'); castillo(540, 1300, 1.05);
      const q = eo(seg(lt, 0.1, 1.2)); quetzal(lerp(560, 760, q), lerp(700, 520, q), 1.1 * eob(seg(lt, 0.05, 0.4)), t);
      person(330, 1640, 460, 1, { dir: 1, t, mood: 'wow', arm: 110 });
      K.slip('THE ECHO…', 540, 250, eob(seg(lt, 0.05, 0.3)), -0.03, 60);
      if (lt > br - 0.1) K.slip('CHIRP!', 820, 400, eob(seg(lt, br - 0.1, br + 0.15)), 0.08, 80);
    } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'sparkle', { dur: 0.8 }); cue(st2 + br - 0.1, 'zip', { gain: 0.7 }); }

  // 7 · CTA: papel picado + friends
  { const st = cut_(6), nx = Wd('next', 6) - st, cm = Wd('comments', 6) - st;
    add({ id: 'S08', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: colourful papel picado banners, three friends wave', draw(lt, d, t) {
      sky(8, 1, '#F3D6C2'); for (let k = 0; k < 7; k++) bldg(60 + k * 160, 1300, 140, 300 + (k % 3) * 80, BCOL[(k + 3) % 6]); ground(1300, '#C9A36A'); papel(780, t);
      Z(1600, 1.25); for (let i = 0; i < 3; i++) person(330 + i * 210, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
