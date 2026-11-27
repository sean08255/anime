// CHINA RUNS ON ONE CLOCK : Paper Passport (VIDEO_RULES.md: hook, re-hook, CTA; people with faces)
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { P, cut, P_rr, P_poly, P_circ, people, sky, nightSky, ground, hills, heart, seaPage, proj, counterSlip, twistBG, ctaOverlay } from './common.js';

const SKIN = ['#F0CBA4', '#EAC29C', '#E3B98F', '#D8A877'];
const { person, head } = people(SKIN, ['merchant', 'sailor', 'scholar', 'worker']);
const CRED = '#C8202E', CGOLD = '#E8B23A', JADE = '#5E9A7A', WALLC = '#B5A58A', WALLC2 = '#9E8E72';
const Z = (cy, k) => { ctx.save(); ctx.translate(540, cy); ctx.scale(k, k); ctx.translate(-540, -cy); };

const CN = proj(70, 73, 15.2, 380, 54, 20);
const CHN = [[73.5, 39.5], [75, 37.3], [78.5, 35.5], [79.5, 32.5], [81.5, 30.3], [86, 28], [89, 27.5], [92, 27.8], [97, 28.3], [98.5, 24.5], [101, 21.7], [104, 22.7], [107.5, 21.6], [110, 20.2], [111, 21.5], [117, 23.3], [119.5, 25.7], [121.8, 29.5], [121, 32], [120.3, 34.5], [119.2, 35], [122.5, 37.3], [121, 37.8], [118, 38.5], [121.2, 39.6], [121.6, 40.9], [124.3, 40], [128.3, 41.4], [131, 42.9], [130.6, 45], [133.5, 45], [135, 48.4], [132.5, 47.7], [130.7, 48.7], [127.5, 49.8], [125.6, 53], [123, 53.4], [120, 52.6], [117.5, 49.6], [116, 48], [119.5, 47], [115, 45.3], [111.8, 43.7], [105, 41.6], [100, 42.5], [96.3, 42.7], [90.8, 45.3], [87.8, 49], [85.5, 47], [82.5, 45.5], [80.2, 44.5], [79.9, 42.5], [76.5, 40.6]].map(([a, b]) => CN(a, b));
const BANDS = [[67.5, 82.5], [82.5, 97.5], [97.5, 112.5], [112.5, 127.5], [127.5, 142.5]].map(([a, b]) => [CN(a, 0)[0], CN(b, 0)[0]]);
const BCOL = ['#E8C9A0', '#D9B07E', '#E8C9A0', '#D9B07E', '#E8C9A0'];
function clock(x, y, r, hour, min = 0, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, r), P.edge, { shadow: 0.5, edge: 4 }); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.strokeStyle = P.ink; ctx.lineWidth = r * 0.1; ctx.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([[Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75], [Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88]], P.ink, r * 0.06); } const ha = ((hour % 12) + min / 60) / 12 * TAU - Math.PI / 2, ma = min / 60 * TAU - Math.PI / 2; line([[0, 0], [Math.cos(ha) * r * 0.5, Math.sin(ha) * r * 0.5]], P.ink, r * 0.11); line([[0, 0], [Math.cos(ma) * r * 0.75, Math.sin(ma) * r * 0.75]], CRED, r * 0.07); circle(0, 0, r * 0.08, CRED); ctx.restore(); }
function wallPath(x0, y0, t, n = 14) { const pts = []; for (let k = 0; k <= n; k++) { const x = x0 + k * 100, y = y0 + Math.sin(k * 0.8) * 120 + Math.sin(k * 0.3) * 60; pts.push([x, y]); } return pts; }
function greatWall(pts, p, s = 1) { const m = p * (pts.length - 1); for (let k = 1; k <= Math.ceil(m); k++) { const a = pts[k - 1], b = pts[k], q = Math.min(1, m - (k - 1)), bx = lerp(a[0], b[0], q), by = lerp(a[1], b[1], q); cut(P_poly([[a[0], a[1] - 30 * s], [bx, by - 30 * s], [bx, by + 10 * s], [a[0], a[1] + 10 * s]]), WALLC, { shadow: 0.4, edge: 3 }); for (let j = 0; j < 4; j++) { const u = j / 4; if (u > q) break; const cx = lerp(a[0], b[0], u), cy = lerp(a[1], b[1], u); cut(P_rr(cx - 8 * s, cy - 44 * s, 16 * s, 16 * s, 2), WALLC2, { shadow: 0, edge: 2 }); } if (k % 3 === 0 && q >= 1) { cut(P_rr(b[0] - 30 * s, b[1] - 90 * s, 60 * s, 90 * s, 4), WALLC, { shadow: 0.5, edge: 3 }); cut(P_poly([[b[0] - 40 * s, b[1] - 90 * s], [b[0] + 40 * s, b[1] - 90 * s], [b[0], b[1] - 130 * s]]), CRED, { shadow: 0.3, edge: 3 }); } } }
function lantern(x, y, s, t, k) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + k) * 6); ctx.scale(s, s); line([[0, -80], [0, -40]], P.ink, 4); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 50, 44, 0, 0, TAU); }, CRED, { shadow: 0.4, edge: 3 }); cut(P_rr(-24, -50, 48, 12, 3), CGOLD, { shadow: 0, edge: 2 }); cut(P_rr(-24, 38, 48, 12, 3), CGOLD, { shadow: 0, edge: 2 }); line([[0, 50], [0, 90]], CGOLD, 5); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: five time-zone bands with five clocks — then every clock snaps to the same time
  { const fv = Wd('five', 0), on = Wd('one', 0);
    add({ id: 'S01', at: 0, cam: [540, 860], zoom: 0.05, note: 'HOOK: China split into 5 time-zone bands, clocks show 5,6,7,8,9 — on "one clock" they all spin to 8:00', draw(lt, d, t) {
      seaPage(1); Z(800, 1.15);
      ctx.save(); P_poly(CHN)(); ctx.clip(); BANDS.forEach(([x0, x1], i) => { const q = eo(seg(lt, 0.1 + i * 0.15, 0.5 + i * 0.15)); ctx.fillStyle = BCOL[i]; ctx.fillRect(x0, 300, (x1 - x0) * q, 900); }); ctx.restore();
      P_poly(CHN)(); ctx.strokeStyle = P.edge; ctx.lineWidth = 6; ctx.stroke();
      const snap = eio(seg(lt, on - 0.4, on + 0.3));
      BANDS.forEach(([x0, x1], i) => { const cx = clamp((x0 + x1) / 2, 215, 865); const hr = lerp(5 + i, 8, snap) + (snap > 0 && snap < 1 ? snap * 12 : 0); clock(cx, 520 + (i % 2) * 120, 62, Math.floor(hr), (hr % 1) * 60, eob(seg(lt, 0.15 + i * 0.15, 0.45 + i * 0.15))); });
      const B = CN(116.4, 39.9); circle(B[0], B[1], 12, CRED); K.label('BEIJING', B[0] - 20, B[1] + 40, 28); ctx.restore();
      K.slip('CHINA', 540, 220, eob(seg(lt, 0.05, 0.3)), -0.03, 76);
      if (lt > fv - 0.1) K.slip('5 TIME ZONES WIDE', 540, 1300, eob(seg(lt, fv - 0.1, fv + 0.2)), 0.03, 54);
      if (lt > on - 0.1) K.slip('…BUT ONE CLOCK', 540, 1440, eob(seg(lt, on - 0.1, on + 0.2)), -0.03, 60);
    } });
    cue(0.05, 'whoosh'); for (let i = 0; i < 5; i++) cue(0.15 + i * 0.15, 'pop', { gain: 0.35 }); cue(on - 0.4, 'zip', { gain: 0.6 }); cue(on + 0.3, 'tock', { gain: 0.9 }); }

  // 2 · the far west: sunrise near 10 a.m.
  { const st = cut_(1), we = Wd('west', 1) - st, te = Wd('ten', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1150], zoom: 0.08, note: 'far west, still dark at 9:50; a sleepy local yawns at a clock, the sun peeks over the mountains; SUNRISE ~10 AM', draw(lt, d, t) {
      const dawn = eio(seg(lt, te - 0.6, d)); K.parchment(2); ctx.fillStyle = `rgb(${Math.round(lerp(47, 240, dawn))},${Math.round(lerp(53, 200, dawn))},${Math.round(lerp(80, 150, dawn))})`; ctx.fillRect(-300, -300, W + 600, H + 600);
      if (dawn < 0.6) for (let i = 0; i < 30; i++) circle(rnd(i) * W, rnd(i + 40) * 1000, 2 + rnd(i) * 2, `rgba(233,220,188,${1 - dawn * 1.6})`);
      cut(P_circ(800, lerp(1080, 840, dawn), 80), '#F2C14E', { shadow: 0.3, edge: 5 });
      cut(P_poly([[-300, 1300], [-300, 1000], [150, 900], [420, 1040], [760, 880], [1100, 1020], [1380, 940], [1380, 1300]]), '#7A6A5A', { shadow: 0.5, edge: 5 }); ground(1300, '#C9A36A');
      Z(1500, 1.3); clock(250, 760, 120, 9, lerp(48, 59, seg(lt, 0, d)));
      person(560, 1640, 480, 1, { dir: 1, t, mood: dawn > 0.5 ? 'smile' : 'calm', arm: 0 }); if (dawn < 0.5) ell(608, 1640 - 480 * 0.78, 14, 18 * (0.6 + 0.4 * Math.abs(Math.sin(t * 3))), '#6B2A2A');
      ctx.restore(); K.slip('THE FAR WEST', 540, 240, eob(seg(lt, we - 0.1, we + 0.2)), -0.03, 64);
      if (lt > te - 0.2) K.slip('SUNRISE ≈ 10 A.M.', 640, 420, eob(seg(lt, te - 0.2, te + 0.1)), 0.03, 58);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 6; k++) cue(st + k * 0.5, 'tock', { gain: 0.3 }); cue(st + te - 0.2, 'sparkle', { dur: 1.2 }); }

  // 3 · the Great Wall: 20,000+ km
  { const st = cut_(2), gw = Wd('great', 2) - st, tw = Wd('twenty', 2) - st;
    const PTS = wallPath(-100, 1020, 0);
    add({ id: 'S03', at: st, cam: [540, 1100], zoom: 0.06, note: 'the Great Wall builds itself over green hills with red-roofed towers; counter to 20,000+ KM; two hikers wave', draw(lt, d, t) {
      sky(3, 1, '#DCE6E0'); hills(950, '#6E8B6A', 70, 0.006); hills(1150, '#8EAE7A', 60, 0.008, 2);
      greatWall(PTS, eio(seg(lt, 0.1, d * 0.9)), 1.7);
      person(150, 1660, 400, 0, { dir: 1, t, mood: 'grin', arm: 90 }); person(930, 1660, 380, 2, { dir: -1, t, mood: 'wow', arm: 60 });
      K.slip('THE GREAT WALL', 540, 240, eob(seg(lt, gw - 0.1, gw + 0.2)), -0.03, 66);
      if (lt > tw - 0.2) counterSlip('', 20000 * eo(seg(lt, tw - 0.2, d)), '+ KM', 540, 420, eob(seg(lt, tw - 0.2, tw + 0.1)), 66);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 3, gain: 0.35 }); cue(st + gw - 0.1, 'pop'); cue(st + tw - 0.2, 'sparkle', { dur: 1 }); }

  // 4 · paper, printing and the compass were invented here
  { const st = cut_(3), pa = Wd('paper', 3) - st, pr = Wd('printing', 3) - st, co = Wd('compass', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1100], zoom: 0.08, note: 'a scholar at a desk: a paper scroll unrolls, a carved block stamps a print, a spoon compass spins to point south; MADE IN CHINA', draw(lt, d, t) {
      K.parchment(4); cut(P_rr(-300, -300, W + 600, 1760, 0), '#E9DCBC', { shadow: 0, edge: 0 }); ground(1450, '#7A4A2C');
      cut(P_rr(120, 1180, 840, 40, 8), '#5E3A22'); for (const x of [160, 900]) cut(P_rr(x, 1220, 30, 230, 4), '#5E3A22');
      const sp = eo(seg(lt, pa - 0.2, pa + 0.5)); if (sp > 0) { cut(P_rr(160, 760, 260 * sp + 20, 380, 4), '#F7F3EA', { shadow: 0.5, edge: 3 }); cut(P_rr(150, 750, 30, 400, 10), '#7A4A2C', { shadow: 0.3, edge: 2 }); for (let k = 0; k < 5; k++) if (sp > k / 5) line([[230 + k * 40, 800], [230 + k * 40, 1100]], 'rgba(62,44,30,0.35)', 6); }
      const pq = seg(lt, pr - 0.3, pr + 0.3); if (pq > 0) { const up = Math.abs(Math.sin(pq * Math.PI)) * 80; cut(P_rr(480, 1000, 180, 150, 4), '#F7F3EA', { shadow: 0.4, edge: 3 }); if (pq > 0.5) for (let k = 0; k < 6; k++) cut(P_rr(500 + (k % 3) * 55, 1030 + Math.floor(k / 3) * 55, 30, 30, 2), CRED, { shadow: 0, edge: 0 }); cut(P_rr(470, 900 - up, 200, 90, 6), '#9C6B48', { shadow: 0.5, edge: 3 }); }
      const cq = eob(seg(lt, co - 0.3, co)); if (cq > 0) { ctx.save(); ctx.translate(800, 1110); ctx.scale(cq, cq); cut(P_rr(-110, -60, 220, 120, 10), '#C9A36A', { shadow: 0.5, edge: 3 }); cut(P_circ(0, 0, 50), '#8A6A42', { shadow: 0.2, edge: 3 }); ctx.rotate(Math.PI / 2 + Math.sin((lt - co) * 6) * Math.exp(-(lt - co) * 2) * 1.5); cut(() => { ctx.beginPath(); ctx.ellipse(-10, 0, 26, 18, 0, 0, TAU); ctx.moveTo(10, -6); ctx.lineTo(60, -3); ctx.lineTo(60, 3); ctx.lineTo(10, 6); }, '#3E3A3A', { shadow: 0.4, edge: 2 }); ctx.restore(); }
      person(110, 1660, 420, 2, { role: 'scholar', dir: 1, t, mood: 'grin', arm: 70 });
      [['PAPER', 280, 300, pa], ['PRINTING', 560, 450, pr], ['COMPASS', 800, 600, co]].forEach(([w, x, y, at], i) => { if (lt > at - 0.1) K.slip(w, x, y, eob(seg(lt, at - 0.1, at + 0.2)), (i - 1) * 0.04, 54); });
    } });
    cue(st, 'whoosh'); cue(st + pa - 0.1, 'pop'); cue(st + pr, 'thud', { gain: 0.7 }); cue(st + co - 0.1, 'pop'); cue(st + co, 'slide', { dur: 0.6, gain: 0.4 }); }

  // 5 · RE-HOOK (red + gold stripes)
  { const st = cut_(4), tw = Wd('twist', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.25, note: 'RE-HOOK: sliding red/gold stripes, THE TWIST? slams in', draw(lt, d, t) {
      twistBG(t, 3, CRED); ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.5); for (let k = -12; k < 12; k++) cut(P_rr(k * 120 + 60 + ((t * 120) % 240), -1600, 26, 3200, 0), CGOLD, { shadow: 0, edge: 0 }); ctx.restore();
      K.slip('THE TWIST?', 540, 920, eob(seg(lt, tw - 0.3, tw)), -0.05, 110);
    } });
    cue(st, 'whoosh'); cue(st + tw - 0.3, 'slam', { gain: 0.7 }); }

  // 6 · you can't see it from space with your own eyes
  { const st = cut_(5), my = Wd('myth', 5) - st, ca = Wd('can', 5) - st, sp = Wd('space', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.1, note: 'from orbit: an astronaut at a window squints at Earth — no wall in sight; MYTH stamp, ONLY ~6 M WIDE', draw(lt, d, t) {
      K.parchment(6); ctx.fillStyle = '#1E2236'; ctx.fillRect(-300, -300, W + 600, H + 600); for (let i = 0; i < 50; i++) circle(rnd(i) * W, rnd(i + 40) * H, 1.5 + rnd(i) * 2.5, '#E9DCBC');
      cut(() => { ctx.beginPath(); ctx.arc(540, 2600, 1500, 0, TAU); }, '#5F92B8', { shadow: 0, edge: 6 }); cut(() => { ctx.beginPath(); ctx.ellipse(400, 1250, 380, 160, -0.1, 0, TAU); ctx.ellipse(900, 1300, 260, 120, 0.2, 0, TAU); }, '#8EAE7A', { shadow: 0, edge: 4 });
      cut(P_circ(540, 620, 300), '#3E4A5A', { shadow: 0.6, edge: 8 }); cut(P_circ(540, 620, 250), '#0E1424', { shadow: 0, edge: 3 });
      ctx.save(); ctx.beginPath(); ctx.arc(540, 620, 250, 0, TAU); ctx.clip(); ctx.save(); ctx.translate(540, 760); ctx.scale(0.5, 0.5); ctx.translate(-540, -540); ctx.fillStyle = '#F3EEE2'; cut(P_rr(380, 420, 320, 400, 120), '#F3EEE2'); cut(P_circ(540, 360, 150), '#F3EEE2'); cut(P_circ(540, 370, 110), '#E3B98F', { shadow: 0, edge: 0 }); ctx.restore(); ctx.restore();
      ctx.save(); ctx.translate(540, 675); ctx.scale(55 / 66, 55 / 66); ctx.translate(-14, 540); K.face(lt > ca ? 'wow' : 'calm', t, 2); ctx.restore();
      if (lt > my - 0.2) { const q = eob(seg(lt, my - 0.2, my + 0.1)); K.seal(870, 330, q * 1.3, ''); ctx.save(); ctx.translate(870, 330); ctx.scale(q * 1.3, q * 1.3); ctx.font = '700 30px Caladea'; ctx.fillStyle = '#F3E9D2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MYTH', 0, 4); ctx.restore(); }
      if (lt > ca - 0.1) K.slip("CAN'T SEE IT FROM SPACE", 480, 1060, eob(seg(lt, ca - 0.1, ca + 0.2)), -0.03, 48);
      if (lt > sp + 0.2) K.slip('ONLY ~6 M WIDE', 560, 1200, eob(seg(lt, sp + 0.2, sp + 0.5)), 0.03, 44);
    } });
    cue(st, 'whoosh'); cue(st + my - 0.2, 'thud'); cue(st + ca - 0.1, 'pop'); cue(st + sp + 0.2, 'pop', { gain: 0.5 }); }

  // 7 · CTA: lanterns + the wall + friends
  { const st = cut_(6), nx = Wd('next', 6) - st, cm = Wd('comments', 6) - st;
    const PTS = wallPath(-100, 1150, 0);
    add({ id: 'S07', at: st, cam: [540, 1150], zoom: 0.06, note: 'CTA: red lanterns over the Great Wall, three friends wave', draw(lt, d, t) {
      sky(7, 1, '#F3D6C2'); hills(1050, '#6E8B6A', 70, 0.006); greatWall(PTS, 1, 1); ground(1350, '#9C8C70');
      for (let k = 0; k < 6; k++) lantern(80 + k * 184, 780 + (k % 2) * 40, 0.9, t, k);
      Z(1600, 1.25); for (let i = 0; i < 3; i++) person(330 + i * 210, 1640, 440, i + 1, { dir: i === 2 ? -1 : 1, t, mood: 'grin', arm: 60 + 25 * Math.sin(t * 6 + i) }); ctx.restore();
      ctaOverlay(lt, t, nx, cm);
    } });
    cue(st, 'whoosh'); cue(st + nx - 0.15, 'pop'); cue(st + cm - 0.3, 'pop'); cue(st + cm, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
