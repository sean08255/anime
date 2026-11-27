// Shared Paper Passport helpers: people with faces, backgrounds, maps, the re-hook shot and the CTA shot.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import * as K from './core/kit.js';
export const { P, cut, P_rr, P_poly, P_circ } = K;

export const HAIR = '#1E1610';
export function people(SKIN, ROLES = ['worker', 'sailor', 'scholar', 'merchant']) {
  const person = (x, y, h, i, o = {}) => K.figure({ x, y, h, role: o.role || ROLES[i % ROLES.length], dir: o.dir ?? (i % 2 ? 1 : -1), skin: o.skin || SKIN[i % SKIN.length], hair: o.hair === undefined ? (o.hairs ? o.hairs[i % o.hairs.length] : HAIR) : o.hair, mood: o.mood || 'smile', t: o.t || 0, seed: i, arm: o.arm || 0, walk: o.walk });
  const head = (x, y, r, i, t, mood = 'smile', dir = -1, hair = HAIR) => { ctx.save(); ctx.translate(x, y); ctx.scale(dir * r / 66, r / 66); ctx.translate(0, 540); cut(P_circ(0, -540, 66), SKIN[i % SKIN.length], { shadow: 0.4, edge: 5 }); if (hair) cut(() => { ctx.beginPath(); ctx.arc(0, -548, 68, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(30, -590, -66, -548); ctx.closePath(); }, hair, { shadow: 0.2, edge: 3 }); K.face(mood, t, i); ctx.restore(); };
  return { person, head };
}
export function sky(seed, sun = 1, col = P.sky) { K.parchment(seed); ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, 1500); if (sun) cut(P_circ(830, 360, 85 * sun), '#EFC66A', { shadow: 0.4, edge: 5 }); }
export function nightSky(seed, col = '#2F3550') { K.parchment(seed); ctx.save(); ctx.globalAlpha = 0.88; ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); for (let i = 0; i < 40; i++) circle(rnd(i + seed) * W, rnd(i + 40 + seed) * 1100, 2 + rnd(i) * 3, '#E9DCBC'); }
export function ground(y, c = P.sepia) { cut(P_rr(-300, y, W + 600, 900, 0), c, { shadow: 0, edge: 0 }); }
export function hills(y, c, amp = 40, f = 0.006, ph = 0) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + amp); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * f + ph) * amp); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); }, c, { shadow: 0.5, edge: 5 }); }
export function star(x, y, r, c) { cut(() => { ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }, c, { shadow: 0.3, edge: 2 }); }
export function heart(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -20, -40, -80, 0, -40); ctx.bezierCurveTo(40, -80, 70, -20, 0, 30); ctx.closePath(); }, P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** sea page with a faint grid, then the land polygons (already projected) */
export function seaPage(seed = 3) {
  K.parchment(seed); ctx.fillStyle = P.sea; ctx.fillRect(-400, -400, W + 800, H + 800);
  ctx.strokeStyle = 'rgba(62,44,30,0.14)'; ctx.lineWidth = 2;
  for (let x = -360; x <= W + 360; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, H + 400); ctx.stroke(); }
  for (let y = -360; y <= H + 360; y += 130) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
}
export const proj = (x0, lon0, sx, y0, lat0, sy) => (lon, lat) => [x0 + (lon - lon0) * sx, y0 + (lat0 - lat) * sy];
export function counterSlip(prefix, n, suffix, x, y, s, size = 64, rot = 0.02) { K.slip(`${prefix}${Math.round(n).toLocaleString('en-US')}${suffix}`, x, y, s, rot, size); }

// ── the RE-HOOK shot: a strong visual reset with one big slip. style 0 rays, 1 confetti, 2 spiral, 3 stripes ──
export function twistBG(t, style, c1 = P.crimson, c2 = '#C04A3E') {
  K.parchment(8);
  if (style === 0) { ctx.save(); ctx.translate(540, 960); ctx.rotate(t * 0.3); for (let k = 0; k < 16; k++) { ctx.rotate(TAU / 16); cut(P_poly([[0, 0], [-60, -1400], [60, -1400]]), k % 2 ? c1 : c2, { shadow: 0, edge: 0 }); } ctx.restore(); }
  if (style === 1) { for (let k = 0; k < 70; k++) { const x = rnd(k) * W, y = ((rnd(k + 9) * H + t * (200 + rnd(k + 3) * 200)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + k); cut(P_rr(-16, -9, 32, 18, 3), [c1, P.gold, P.royal, P.green][k % 4], { shadow: 0.3, edge: 2 }); ctx.restore(); } }
  if (style === 2) { ctx.save(); ctx.translate(540, 960); ctx.rotate(-t * 0.8); for (let k = 0; k < 9; k++) { cut(P_circ(0, 0, 1400 - k * 150), k % 2 ? c1 : P.edge, { shadow: 0.5, edge: 4 }); } ctx.restore(); }
  if (style === 3) { ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.5); for (let k = -12; k < 12; k++) cut(P_rr(k * 120 + ((t * 120) % 240), -1600, 60, 3200, 0), c1, { shadow: 0.3, edge: 0 }); ctx.restore(); }
}

// ── CTA end card: scene() draws the place, then the question + COMMENT BELOW + bouncing arrow ──
export function ctaOverlay(lt, t, wn, cm, q = 'WHICH COUNTRY NEXT?') {
  if (lt > wn - 0.15) K.slip(q, 540, 280, eob(seg(lt, wn - 0.15, wn + 0.15)), -0.03, 62);
  if (lt > cm - 0.3) { const s = eob(seg(lt, cm - 0.3, cm)); K.slip('COMMENT BELOW', 540, 450, s, 0.03, 54); const by = 560 + Math.abs(Math.sin(t * 6)) * 24; ctx.save(); ctx.globalAlpha = clamp(s); cut(P_poly([[500, by], [580, by], [580, by + 50], [620, by + 50], [540, by + 120], [460, by + 50], [500, by + 50]]), P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
}
