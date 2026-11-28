// THE STATUE OF LIBERTY USED TO BE BROWN : Paper Passport v2 style
// v2 = "DID YOU KNOW?" opener in the first second, torn-paper wipes, punchier camera (pan/shake), transformations
// instead of pop-ins, one big text per shot, brighter colours. People with faces.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, ground, hills, heart, star, seaPage, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#B97F4E', '#8D5A3A', '#E3B98F', '#D8A877', '#6E4630'];
const { person, head } = people(SKIN, ['merchant', 'sailor', 'worker', 'scholar']);
const RED = '#D2312E', BLUE = '#2F5FB0', GOLD = '#F2B53A', SKY = '#9FD3F0', SEA = '#4F9CC8';
const COPPER = '#C0703A', COPPER2 = '#9C5428', VERD = '#5FB096', VERD2 = '#3F8C76';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
/** one BIG word/phrase on a torn strip that slams in (used instead of many small slips) */
function big(text, y, s, rot = -0.03, size = 96, col = P.ink) { if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(rot); ctx.scale(s, s); ctx.font = `700 ${size}px Caladea`; const w = ctx.measureText(text).width + 90; cut(P_rr(-w / 2, -size * 0.85, w, size * 1.7, 6), '#FFF8E8', { shadow: 1.2, edge: 0 }); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6); ctx.restore(); }
function brightSky(seed, col = SKY) { K.parchment(seed); ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, H + 800); for (let k = 0; k < 3; k++) { const cx = ((seed * 97 + k * 380) % 1300) - 100; cut(() => { ctx.beginPath(); for (const [dx, r] of [[-60, 46], [0, 64], [60, 46]]) { ctx.moveTo(cx + dx + r, 300 + k * 140); ctx.arc(cx + dx, 300 + k * 140, r, 0, TAU); } }, '#FFFFFF', { shadow: 0.3, edge: 0 }); } }

/** the Statue of Liberty, colour c / c2 (copper → verdigris), big and front-on */
function liberty(x, y, s, c, c2, t, shine = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-200, 0], [200, 0], [150, -340], [-150, -340]]), '#D9CBAA'); cut(P_rr(-175, -390, 350, 60, 6), '#C4B490');
  cut(P_poly([[-130, -390], [130, -390], [70, -900], [-70, -900]]), c);
  ctx.strokeStyle = c2; ctx.lineWidth = 8; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 36, -400); ctx.lineTo(k * 16, -880); ctx.stroke(); }
  cut(P_rr(-175, -720, 90, 130, 8), c2);
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(70, -880); ctx.rotate(0.32); ctx.roundRect(-30, -300, 60, 310, 30); ctx.restore(); }, c);
  const tx = 70 + Math.sin(0.32) * 290, ty = -880 - Math.cos(0.32) * 290; cut(P_rr(tx - 24, ty - 50, 48, 70, 6), GOLD);
  ctx.save(); ctx.translate(tx, ty - 50); ctx.scale(1, 1 + 0.1 * Math.sin(t * 10)); cut(() => { ctx.beginPath(); ctx.moveTo(-36, 0); ctx.quadraticCurveTo(-36, -70, 0, -120); ctx.quadraticCurveTo(36, -70, 36, 0); ctx.closePath(); }, '#F08A2E', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-16, -40, 0, -68); ctx.quadraticCurveTo(16, -40, 16, 0); ctx.closePath(); }, '#FFD45A', { shadow: 0, edge: 0 }); ctx.restore();
  for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(0, -990); ctx.rotate(-1.2 + k * 0.4); cut(P_poly([[-14, -70], [14, -70], [0, -150]]), c, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  ctx.save(); ctx.translate(0, -990); ctx.scale(82 / 66, 82 / 66); ctx.translate(-12, 540); cut(P_circ(12, -540, 66), c); K.face('calm', t, 7); ctx.restore();
  if (shine > 0) for (let k = 0; k < 4; k++) { const a = t * 3 + k * 1.7, px = -60 + k * 50, py = -500 - k * 120; ctx.save(); ctx.globalAlpha = shine * (0.5 + 0.5 * Math.sin(a)); star(px, py, 26, '#FFF6D8'); ctx.restore(); }
  ctx.restore();
}
// shapes for the Alaska comparison (equal-area-ish: lon scaled by cos(lat))
const K_ = 44;
const shape = (pts, lon0, lat0) => pts.map(([lo, la]) => [(lo - lon0) * Math.cos(lat0 * Math.PI / 180) * K_, -(la - lat0) * K_]);
const AK = shape([[-141, 69.6], [-141, 60.3], [-137, 59], [-135, 57.5], [-131, 55], [-133, 57], [-139.5, 59.9], [-146, 60.6], [-151, 59.2], [-154, 57.5], [-158, 56.5], [-163, 54.8], [-161, 58.6], [-165, 60.5], [-164.5, 63], [-161, 64.4], [-166, 65.3], [-162, 67], [-163.5, 68.8], [-156.5, 71.3], [-149, 70.4]], -152, 63);
const TX = shape([[-106.6, 32], [-103, 32], [-103, 36.5], [-100, 36.5], [-100, 34.6], [-96, 33.8], [-94, 33.6], [-94, 29.7], [-97.2, 27.7], [-97.2, 25.9], [-99.2, 26.5], [-101.4, 29.8], [-103, 29], [-104.5, 29.6]], -99.5, 31.5);
const CA = shape([[-124.2, 42], [-120, 42], [-120, 39], [-114.6, 35], [-114.7, 32.7], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.2], [-123.8, 39.8]], -119.5, 37.2);
const MT = shape([[-116, 49], [-104, 49], [-104, 45], [-111, 45], [-111.5, 44.5], [-113, 45.5], [-114.5, 45.5], [-116, 47.5]], -110, 47);
function poly(pts, x, y, s, rot, fill, label) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_poly(pts), fill, { shadow: 0.8, edge: 6 / s }); if (label) { ctx.font = `700 ${46 / s}px Caladea`; ctx.fillStyle = '#FFF8E8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 0); } ctx.restore(); }
/** Begich Towers: a 14-storey block; reveal 0..1 cuts away the front to show floors */
function tower(x, y, s, t, reveal = 0, lit = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = 420, fh = 52, n = 14;
  cut(P_rr(-w / 2, -n * fh - 20, w, n * fh + 20, 6), '#E9E2D2', { shadow: 0.8, edge: 5 });
  for (let f = 0; f < n; f++) for (let k = 0; k < 6; k++) { const wx = -w / 2 + 22 + k * 66, wy = -f * fh - 44; const on = rnd(f * 7 + k) < lit; rr(wx, wy, 44, 30, 4); ctx.fillStyle = on ? '#FFD45A' : '#7A8EA8'; ctx.fill(); if (on && rnd(f * 3 + k) < 0.45 && s > 0.6) head(wx + 22, wy + 28, 11, f + k, t + f, 'grin', 1); }
  cut(P_rr(-w / 2 - 10, -n * fh - 34, w + 20, 20, 4), '#C9C2B0', { shadow: 0.3, edge: 3 });
  ctx.restore();
}
function snowPeaks(seed) { cut(P_poly([[-300, 1250], [-300, 760], [120, 520], [380, 820], [640, 460], [980, 800], [1380, 600], [1380, 1250]]), '#7E8FA8', { shadow: 0.5, edge: 5 }); for (const [x, y] of [[120, 520], [640, 460]]) cut(P_poly([[x - 110, y + 110], [x, y], [x + 110, y + 110], [x + 40, y + 80], [x - 30, y + 100]]), '#FFFFFF', { shadow: 0, edge: 3 }); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK (0–1.4 s): DID YOU KNOW? slams in over spinning red/blue rays
  const stat = Wd('statue', 0) - 0.15;
  add({ id: 'S01', at: 0, cam: [540, 960], zoom: 0.15, shake: [[0.12, 26]], noWipe: true, note: 'HOOK: DID YOU KNOW? stamp slams in on spinning stars-and-stripes rays, question marks bounce', draw(lt, d, t) {
    K.parchment(1); ctx.save(); ctx.translate(540, 960); ctx.rotate(t * 0.6); for (let k = 0; k < 18; k++) { ctx.rotate(TAU / 18); cut(P_poly([[0, 0], [-70, -1500], [70, -1500]]), k % 2 ? RED : BLUE, { shadow: 0, edge: 0 }); } ctx.restore();
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + t, r = 520; ctx.save(); ctx.translate(540 + Math.cos(a) * r * 0.8, 960 + Math.sin(a) * r); ctx.rotate(Math.sin(t * 5 + k) * 0.3); ctx.font = '700 120px Caladea'; ctx.fillStyle = '#FFF8E8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 0); ctx.restore(); }
    big('DID YOU KNOW?', 920, eob(seg(lt, 0, 0.14)) * 0.95, -0.05, 104, RED);
  } });
  cue(0, 'slam', { gain: 0.8 }); cue(0.05, 'whoosh');

  // 2 · …the Statue of Liberty used to be shiny BROWN
  { const br = Wd('brown', 0) - stat;
    add({ id: 'S02', at: stat, cam: [540, 900], zoom: 0.14, pan: [0, 60], shake: [[br - 0.05, 22]], note: 'the Statue of Liberty, gleaming copper-brown with sparkles, rises into frame; BROWN?! slams', draw(lt, d, t) {
      brightSky(2); cut(P_rr(-400, 1350, W + 800, 900, 0), SEA, { shadow: 0.3, edge: 4 });
      liberty(540, lerp(2000, 1560, eo(seg(lt, 0, 0.45))), 0.85, COPPER, COPPER2, t, 1);
      if (lt > br - 0.1) big('BROWN?!', 300, eob(seg(lt, br - 0.1, br + 0.1)), -0.05, 120, COPPER2);
    } });
    cue(stat, 'whoosh'); cue(stat + 0.1, 'slide', { dur: 0.5, gain: 0.5 }); cue(stat + br - 0.1, 'thud'); cue(stat + br, 'sparkle', { dur: 1 }); }

  // 3 · copper + salty air turned her green: a time-lapse
  { const st = cut_(1), cp = Wd('copper', 1) - st, gr = Wd('green', 1) - st;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.12, note: 'time-lapse: years race 1886→1906, salty sea wind swirls, the statue turns from copper to green', draw(lt, d, t) {
      const g = eio(seg(lt, cp, gr + 0.2)); brightSky(3, mix('#9FD3F0', '#B6E0F2', g)); cut(P_rr(-400, 1350, W + 800, 900, 0), SEA, { shadow: 0.3, edge: 4 });
      for (let k = 0; k < 7; k++) { const p = ((lt * 0.9 + k / 7) % 1); ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI) * 0.8; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); const y = 700 + k * 90; ctx.moveTo(lerp(-100, 1180, p) - 160, y); ctx.bezierCurveTo(lerp(-100, 1180, p) - 80, y - 30, lerp(-100, 1180, p), y + 30, lerp(-100, 1180, p) + 60, y); ctx.stroke(); ctx.restore(); }
      liberty(540, 1560, 0.85, mix(COPPER, VERD, g), mix(COPPER2, VERD2, g), t, 1 - g);
      K.ribbon(String(Math.round(lerp(1886, 1906, g))), 540, 230, eob(seg(lt, 0.05, 0.35)), 100);
      if (lt > cp - 0.1 && lt < gr - 0.2) big('COPPER', 380, eob(seg(lt, cp - 0.1, cp + 0.1)), 0.03, 90, COPPER2);
      if (lt > gr - 0.2) big('→ GREEN', 380, eob(seg(lt, gr - 0.2, gr)), 0.03, 100, VERD2);
    } });
    cue(st, 'whoosh'); cue(st + cp, 'slide', { dur: 2.5, gain: 0.5 }); cue(st + gr - 0.2, 'sparkle', { dur: 1.2 }); }

  // 4 · America is full of surprises: gift boxes burst open across a bright map
  { const st = cut_(2), su = Wd('surprises', 2) - st;
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.1, shake: [[su, 14]], note: 'three paper gift boxes bounce in and burst open with stars and confetti', draw(lt, d, t) {
      K.parchment(4); ctx.fillStyle = '#FFE9B8'; ctx.fillRect(-400, -400, W + 800, H + 800);
      for (let i = 0; i < 3; i++) { const x = 220 + i * 320, y = 1250 - Math.abs(Math.sin(t * 6 + i)) * (lt < su ? 40 : 0), open = eob(seg(lt, su - 0.1 + i * 0.1, su + 0.2 + i * 0.1)); const c = [RED, BLUE, '#3FA77A'][i];
        cut(P_rr(x - 120, y - 220, 240, 220, 10), c, { shadow: 0.8, edge: 5 }); rr(x - 18, y - 220, 36, 220, 4); ctx.fillStyle = GOLD; ctx.fill();
        ctx.save(); ctx.translate(x, y - 220 - open * 160); ctx.rotate(-open * 0.6 * (i % 2 ? 1 : -1)); cut(P_rr(-140, -50, 280, 50, 8), c, { shadow: 0.6, edge: 5 }); ctx.restore();
        if (open > 0) for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k - 4.5) * 0.25, r = 380 * eo(seg(lt, su + i * 0.1, su + 0.8 + i * 0.1)); star(x + Math.cos(a) * r, y - 260 + Math.sin(a) * r, 22, [GOLD, '#FFFFFF', RED][k % 3]); } }
      big('SURPRISES!', 420, eob(seg(lt, su - 0.15, su + 0.05)), -0.04, 110, BLUE);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + su - 0.1 + i * 0.1, 'pop'); cue(st + su, 'sparkle', { dur: 1 }); }

  // 5 · Alaska vs Texas + California + Montana: the three states fly in and fit inside Alaska
  { const st = cut_(3), ak = Wd('alaska', 3) - st, tx = Wd('texas', 3) - st, ca = Wd('california', 3) - st, mt = Wd('montana', 3) - st, co = Wd('combined', 3) - st;
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.06, shake: [[tx + 0.35, 14], [ca + 0.35, 14], [mt + 0.35, 14]], note: 'giant Alaska; Texas, California and Montana fly in (spinning) and land inside it, with room to spare', draw(lt, d, t) {
      seaPage(5); ctx.fillStyle = 'rgba(79,156,200,0.35)'; ctx.fillRect(-400, -400, W + 800, H + 800);
      poly(AK, 540, 980, eob(seg(lt, ak - 0.2, ak + 0.2)), 0, '#E9D3A6', 'ALASKA');
      const fly = (pts, at, tx_, ty_, col, lab, from) => { const p = eo(seg(lt, at - 0.1, at + 0.35)); if (p <= 0) return; poly(pts, lerp(from[0], tx_, p), lerp(from[1], ty_, p), lerp(1.4, 0.92, p), (1 - p) * 2.4, col, lab); };
      fly(TX, tx, 610, 1080, RED, 'TEXAS', [1400, 1900]); fly(CA, ca, 330, 930, BLUE, 'CALIF.', [-400, 1900]); fly(MT, mt, 560, 720, '#3FA77A', 'MONTANA', [540, -300]);
      if (lt > co - 0.2) big('ALASKA WINS!', 300, eob(seg(lt, co - 0.2, co + 0.05)), -0.04, 100, RED);
    } });
    cue(st, 'whoosh'); cue(st + ak - 0.2, 'pop'); for (const w of [tx, ca, mt]) { cue(st + w - 0.1, 'zip', { gain: 0.5 }); cue(st + w + 0.35, 'thud', { gain: 0.8 }); } cue(st + co, 'sparkle', { dur: 1 }); }

  // 6 · RE-HOOK
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.3, shake: [[tw - 0.1, 30]], note: 'RE-HOOK: spinning red/white/blue rings, THE TWIST? slams with a shake', draw(lt, d, t) {
      twistBG(t * 2, 2, RED); ctx.save(); ctx.globalAlpha = 0.9; circle(540, 960, 200, BLUE); ctx.restore(); for (let k = 0; k < 5; k++) star(540 + Math.cos(k / 5 * TAU + t * 2) * 110, 960 + Math.sin(k / 5 * TAU + t * 2) * 110, 30, '#FFFFFF');
      big('THE TWIST?', 940, eob(seg(lt, tw - 0.3, tw - 0.1)) * 1.1, -0.05, 120, RED);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.8 }); }

  // 7a · Whittier, Alaska: one tall building in a snowy valley
  { const st = cut_(5), wh = Wd('whittier', 5) - st, ev = Wd('everyone', 5) - st;
    add({ id: 'S07', at: st, cam: [540, 1050], zoom: 0.22, note: 'snowy fjord town: one 14-storey tower; tiny people all walk toward it; WHITTIER, ALASKA', draw(lt, d, t) {
      brightSky(7, '#BFE3F2'); snowPeaks(7); cut(P_rr(-400, 1250, W + 800, 900, 0), '#F4F7FA', { shadow: 0.3, edge: 4 }); cut(P_rr(-400, 1500, W + 800, 600, 0), SEA, { shadow: 0.3, edge: 4 });
      tower(560, 1260, 0.75, t, 0, eo(seg(lt, 0.3, d)));
      for (let i = 0; i < 6; i++) { const x = lerp(i < 3 ? -60 - i * 90 : 1140 + (i - 3) * 90, i < 3 ? 380 : 740, eo(seg(lt, 0.1 + i * 0.12, d))); person(x, 1420, 150, i, { dir: i < 3 ? 1 : -1, t, mood: 'grin', walk: lt * 10 + i }); }
      big('WHITTIER, ALASKA', 300, eob(seg(lt, wh - 0.15, wh + 0.05)), -0.03, 84, BLUE);
    } });
    cue(st, 'whoosh'); cue(st + wh - 0.15, 'pop'); for (let k = 0; k < 4; k++) cue(st + 0.3 + k * 0.3, 'tock', { gain: 0.25 });
  // 7b · almost everyone lives in ONE building: windows light up with faces
    const st2 = st + ev - 0.25, on = Wd('single', 5) - st - (ev - 0.25);
    add({ id: 'S08', at: st2, cam: [540, 860], zoom: 0.12, pan: [0, -40], shake: [[on, 16]], note: 'close on the tower: every window lights up with a smiling face; ~270 PEOPLE, 1 BUILDING', draw(lt, d, t) {
      brightSky(8, '#BFE3F2'); snowPeaks(8); cut(P_rr(-400, 1450, W + 800, 900, 0), '#F4F7FA', { shadow: 0.3, edge: 4 });
      tower(540, 1660, 1.35, t, 0, eo(seg(lt, 0, on + 0.2)));
      big('1 BUILDING!', 270, eob(seg(lt, on - 0.15, on + 0.05)), -0.04, 96, RED);
      counterSlip('~', 270 * eo(seg(lt, 0, on)), ' PEOPLE', 540, 450, eob(seg(lt, 0.05, 0.3)), 60);
    } });
    cue(st2, 'whoosh'); for (let k = 0; k < 8; k++) cue(st2 + 0.1 + k * 0.15, 'pop', { gain: 0.25 }); cue(st2 + on, 'thud', { gain: 0.8 }); }

  // 8 · the post office, the police and a store — all under one roof (cutaway, camera pans down)
  { const st = cut_(6), po = Wd('post', 6) - st, pl = Wd('police', 6) - st, sto = Wd('store', 6) - st, ro = Wd('roof', 6) - st;
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.06, note: 'cutaway of the tower: floors slide open — POST OFFICE, POLICE, STORE — each with a waving worker; ONE ROOF', draw(lt, d, t) {
      K.parchment(9); ctx.fillStyle = '#BFE3F2'; ctx.fillRect(-400, -400, W + 800, H + 800);
      cut(P_rr(110, 360, 860, 1130, 8), '#E9E2D2', { shadow: 0.9, edge: 6 }); cut(() => { ctx.beginPath(); ctx.moveTo(80, 370); ctx.lineTo(540, 230); ctx.lineTo(1000, 370); ctx.closePath(); }, '#C9C2B0');
      const rooms = [['POST OFFICE', '#F2D79A', po, 3], ['POLICE', '#B9CCE8', pl, 6], ['STORE', '#F2B8B0', sto, 1]];
      rooms.forEach(([lab, c, at, i], k) => { const y = 520 + k * 320, q = eio(seg(lt, at - 0.25, at + 0.15)); cut(P_rr(150, y, 780 * q + 1, 280, 6), c, { shadow: 0.3, edge: 3 }); if (q > 0.6) { person(330, y + 270, 230, i, { role: i === 6 ? 'guard' : 'merchant', dir: 1, t, mood: 'grin', arm: 80 + 20 * Math.sin(t * 6 + k) }); ctx.font = '700 58px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lab, 430, y + 140); if (k === 0) { cut(P_rr(780, y + 120, 90, 60, 4), '#FFFFFF', { shadow: 0.3, edge: 2 }); line([[780, y + 120], [825, y + 150], [870, y + 120]], P.ink, 4); } if (k === 1) star(820, y + 140, 40, GOLD); if (k === 2) { cut(P_circ(800, y + 150, 30), RED, { shadow: 0.3, edge: 2 }); cut(P_circ(860, y + 160, 26), '#F2C14E', { shadow: 0.3, edge: 2 }); } } });
      if (lt > ro - 0.2) big('ALL UNDER ONE ROOF', 230, eob(seg(lt, ro - 0.2, ro)), -0.03, 76, BLUE);
    } });
    cue(st, 'whoosh'); for (const w of [po, pl, sto]) cue(st + w - 0.25, 'slide', { dur: 0.4, gain: 0.6 }); cue(st + ro - 0.2, 'thud', { gain: 0.6 }); cue(st + ro, 'sparkle', { dur: 1 }); }

  // 9 · CTA: fireworks over the (now green) statue, friends cheer
  { const st = cut_(7), nx = Wd('next', 7) - st, cm = Wd('comments', 7) - st;
    add({ id: 'S10', at: st, cam: [540, 1100], zoom: 0.08, note: 'CTA: night fireworks over the green statue, three friends wave; WHICH COUNTRY NEXT? COMMENT BELOW', draw(lt, d, t) {
      K.parchment(10); ctx.fillStyle = '#26305A'; ctx.fillRect(-400, -400, W + 800, H + 800);
      for (let b = 0; b < 4; b++) { const p = ((lt * 0.7 + b * 0.27) % 1), bx = 150 + b * 260, by = 700 - (b % 2) * 160; ctx.save(); ctx.globalAlpha = 1 - p; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; circle(bx + Math.cos(a) * 140 * eo(p), by + Math.sin(a) * 140 * eo(p), 10, [RED, '#FFFFFF', BLUE, GOLD][b]); } ctx.restore(); }
      liberty(860, 1500, 0.65, VERD, VERD2, t); cut(P_rr(-400, 1500, W + 800, 900, 0), '#3A4470', { shadow: 0, edge: 0 });
      Z(1600, 1.25); for (let i = 0; i < 3; i++) person(250 + i * 190, 1640, 440, i, { dir: 1, t, mood: 'grin', arm: 60 + 30 * Math.sin(t * 7 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 4; k++) cue(st + 0.3 + k * 0.4, 'thud', { gain: 0.3 }); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
