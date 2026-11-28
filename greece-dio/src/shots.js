// GREECE (Paper Diorama). ~6,000 islands, only ~200 inhabited → first Olympics ~3,000 years ago → marathon named after a
// town → the twist → the Parthenon has almost no straight lines → columns lean and bulge so they look straight → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const GR = (i) => ({ body: ['#3C6FB6', '#F4EFE4', '#D96C4A', '#7A9A4A', '#E58AA0', '#F2C230'][i % 6], pattern: ['plain', 'stripes', 'plain', 'vest', 'plain', 'check'][i % 6], patCol: ['#F4EFE4', '#3C6FB6', '#F4EFE4', '#F4EFE4', '#F4EFE4', '#F4EFE4'][i % 6], hat: ['none', 'cap', 'bun', 'none', 'flower', 'boater'][i % 6], hatCol: ['#3E2C1E', '#3C6FB6', '#3E2C1E', '#3E2C1E', '#3C6FB6', '#E9C77A'][i % 6] });
const RUN = (i) => ({ body: ['#F4EFE4', '#E9DCC0', '#F2E6CF'][i % 3], pattern: 'plain', hat: 'none', neck: 'scarf', neckCol: ['#3C6FB6', '#D2312E', '#2E9A5A'][i % 3] });
const WREATH = (g, x, y) => { g.save(); g.translate(x, y - 20); g.strokeStyle = '#5E8A3C'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 40, 0.3, Math.PI - 0.3, true); g.stroke(); g.fillStyle = '#6FA552'; for (let k = 0; k < 10; k++) { const a = Math.PI + 0.3 + k / 9 * (Math.PI - 0.6); g.beginPath(); g.ellipse(Math.cos(a) * 40, Math.sin(a) * 40, 12, 6, a + 1, 0, 7); g.fill(); } g.restore(); };

// ── drawings ──
const islet = (seed, lived) => (g, w, h) => { g.fillStyle = '#C9B48A'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * (0.2 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.3), w * 0.55, h * 0.35); g.quadraticCurveTo(w * 0.85, h * 0.45, w, h); g.fill(); g.fillStyle = '#9AAE6A'; g.beginPath(); g.ellipse(w * 0.5, h * 0.62, w * 0.3, h * 0.1, 0, 0, 7); g.fill();
  if (lived) { for (let k = 0; k < 6; k++) { const x = w * (0.22 + k * 0.1), y = h * (0.45 + (k % 2) * 0.12); g.fillStyle = '#FFFFFF'; g.fillRect(x, y, 34, 28); if (k % 3 === 1) { g.fillStyle = '#2E5FB0'; g.beginPath(); g.arc(x + 17, y, 15, Math.PI, 0); g.fill(); } else { g.fillStyle = '#5FA6D6'; g.fillRect(x + 10, y + 10, 12, 18); } } } };
const track = (g, w, h) => { g.fillStyle = '#D9B88A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FBF3E2'; g.lineWidth = 6; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(0, k * h / 4); g.lineTo(w, k * h / 4); g.stroke(); } };
const stoa = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(0, h * 0.1, w, h * 0.1); for (let k = 0; k < 12; k++) g.fillRect(k * w / 11.6, h * 0.2, w * 0.03, h * 0.72); g.fillRect(0, h * 0.9, w, h * 0.1); g.fillStyle = '#C9603F'; g.beginPath(); g.moveTo(0, h * 0.1); g.lineTo(w / 2, 0); g.lineTo(w, h * 0.1); g.fill(); };
const olive = (g, w, h) => { g.strokeStyle = '#7A5A3A'; g.lineWidth = 22; g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w * 0.35, h * 0.6, w * 0.5, h * 0.4); g.stroke(); g.fillStyle = '#8EA06A'; [[0.5, 0.3, 0.32], [0.28, 0.38, 0.2], [0.72, 0.36, 0.22]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); };
const parthenon = (lean) => (g, w, h) => { // lean 0..1 exaggerates the real curves
  const base = (x) => h * 0.92 - Math.sin(x / w * Math.PI) * h * 0.04 * lean;
  g.fillStyle = '#E9DCC0'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, base(0)); for (let x = 0; x <= w; x += 10) g.lineTo(x, base(x)); g.lineTo(w, h); g.fill();
  const n = 8; for (let k = 0; k < n; k++) { const cx = w * (0.08 + k * 0.84 / (n - 1)), tilt = (cx - w / 2) / w * -0.3 * lean, bw = w * 0.05, bulge = 1 + 0.7 * lean; g.save(); g.translate(cx, base(cx)); g.rotate(tilt); g.fillStyle = '#F2E8D4'; g.beginPath(); g.moveTo(-bw / 2, 0); g.quadraticCurveTo(-bw / 2 * bulge * 1.1, -h * 0.3, -bw * 0.42, -h * 0.6); g.lineTo(bw * 0.42, -h * 0.6); g.quadraticCurveTo(bw / 2 * bulge * 1.1, -h * 0.3, bw / 2, 0); g.fill(); g.fillStyle = 'rgba(150,130,100,0.25)'; g.fillRect(-2, -h * 0.6, 4, h * 0.6); g.restore(); }
  g.fillStyle = '#E9DCC0'; g.fillRect(w * 0.02, h * 0.2, w * 0.96, h * 0.14); g.fillStyle = '#D9CFB8'; for (let k = 0; k < 16; k++) g.fillRect(w * (0.03 + k * 0.06), h * 0.22, w * 0.03, h * 0.08);
  g.fillStyle = '#E9DCC0'; g.beginPath(); g.moveTo(0, h * 0.2); g.lineTo(w / 2, h * 0.03); g.lineTo(w, h * 0.2); g.fill(); };
const acropolis = (g, w, h) => { g.fillStyle = '#B8A88A'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.08, h * 0.2); g.lineTo(w * 0.92, h * 0.15); g.lineTo(w, h); g.fill(); g.fillStyle = '#9AAE6A'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * 0.1, h * 0.6, w * 0.2, h); g.fill(); g.beginPath(); g.moveTo(w * 0.8, h); g.quadraticCurveTo(w * 0.9, h * 0.6, w, h); g.fill(); };
const line = (g, w, h) => { g.fillStyle = '#D2312E'; g.fillRect(0, h * 0.3, w, h * 0.4); };
const cliffTown = (g, w, h) => { g.fillStyle = '#A8806A'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.3); g.quadraticCurveTo(w * 0.5, h * 0.1, w, h * 0.35); g.lineTo(w, h); g.fill(); for (let k = 0; k < 26; k++) { const x = (k * 97 % 100) / 100 * w * 0.94, y = h * (0.22 + ((k * 37) % 50) / 100); g.fillStyle = '#FFFFFF'; g.fillRect(x, y, 46, 36); if (k % 4 === 0) { g.fillStyle = '#2E5FB0'; g.beginPath(); g.arc(x + 23, y, 20, Math.PI, 0); g.fill(); } else { g.fillStyle = '#5FA6D6'; g.fillRect(x + 16, y + 14, 14, 22); } } };
const sign = (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(w * 0.1, h * 0.4, 16, h * 0.6); g.fillStyle = '#2E5FB0'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.86, 0); g.lineTo(w, h * 0.2); g.lineTo(w * 0.86, h * 0.4); g.lineTo(0, h * 0.4); g.fill(); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.2}px Caladea`; g.textBaseline = 'middle'; g.fillText('MARATHON', w * 0.06, h * 0.21); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the Aegean
  const A = stage(E, { sky: ['#6FB4E8', '#F4EAD0'], ground: '#2E6FB0', hills: null, trees: null, bushes: 0, sea: { rows: 10, z0: -0.8, gap: 2.2, w: 80, cols: ['#2E6FB0', '#3F86C2', '#4F93C8', '#62A3D2'] } });
  const isl = Array.from({ length: 20 }, (_, i) => { const lived = i % 6 === 2; const f = F(islet(i, lived), 400, 220, 2.4 + rnd(i) * 2.6, { halo: 0.8 }); f.userData = { p: [(rnd(i * 3.3) - 0.5) * (6 + i * 1.3), -1.9 - Math.floor(rnd(i * 1.7) * 9) * 2.2 - 1.1], lived }; A.scene.add(f); return f; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: ancient Olympia
  const B = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#C9B48A', hills: ['#9CB86A', '#7E9A5A', '#6A8A4A', '#8E9AB0'], trees: { n: 6, kind: 'cypress', cols: ['#3F6E3A'], z: [-12, -20] }, bushes: 0 });
  const tr = F(track, 1600, 300, 30, { halo: 0, edge: 0, shadow: false, pad: 2 }); tr.rotation.x = -Math.PI / 2; tr.position.set(0, 0.015, 0.6); B.scene.add(tr);
  B.put(F(stoa, 1200, 380, 12, { halo: 1.6 }), 0, 0, -7); [-4, 4.5].forEach((x) => B.put(F(olive, 300, 360, 2.4, { halo: 1 }), x, 0, -3.5));
  const runners = [0, 1, 2].map((i) => { const p = person(RUN(i)); B.scene.add(p.group); return p; });
  const judge = person({ body: '#F4EFE4', pattern: 'plain', hat: 'none', neck: 'scarf', neckCol: '#8A5AA8', extra: ['mustache'] }); B.scene.add(judge.group);
  const mSign = B.put(F(sign, 500, 300, 1.8, { halo: 0.8 }), 1.2, 0, -1.0);
  // C: re-hook
  const R = room(E, { wall: '#2E5FB0', floor: '#E9DCC0' }); const ray = centred(F(rays('#2E5FB0', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  // D: the Parthenon on the Acropolis
  const P = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#9AAE6A', hills: ['#8CB06A', '#7E9A5A', null, '#8E9AB0'], trees: null, bushes: 5 });
  [-9, -7.5, 7.5, 9.5].forEach((x, i) => P.put(F(D.cypress('#3F6E3A'), 300, 600, 1.6, { halo: 1 }), x, 0, -10 - i));
  P.put(F(acropolis, 1200, 300, 22, { halo: 1.6, shadow: false }), 0, 0, -16);
  const par = [P.put(F(parthenon(0), 900, 420, 12, { halo: 1.6 }), 0, 4.6, -15.6), P.put(F(parthenon(1), 900, 420, 12, { halo: 1.6 }), 0, 4.6, -15.6)];
  const ruler = F(line, 600, 40, 7, { halo: 0.6, edge: 4, shadow: false }); P.scene.add(ruler);
  const visitors = [0, 1].map((i) => { const p = person(GR(i + 2)); P.scene.add(p.group); return p; }); const pPip = person(PIP); P.scene.add(pPip.group);
  // E: CTA — Santorini
  const G = stage(E, { sky: ['#6FB4E8', '#F4EAD0'], ground: '#E9DCC0', hills: null, trees: null, bushes: 0, sea: { rows: 6, z0: -3, gap: 2.5, w: 80, cols: ['#2E6FB0', '#3F86C2', '#4F93C8'] } });
  G.put(F(cliffTown, 1200, 700, 20, { halo: 2, shadow: false }), -2, -1, -22);
  G.floor.visible = false; const terrace = box(30, 0.3, 4, '#FBF3E2', 0, -0.15, 0.5, G.scene);
  const friends = [0, 1, 4].map((i) => { const p = person(GR(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: ~6,000 islands …
  { const si = Wd('six', 0), on = Wd('only', 0), tw = Wd('hundred', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: the Aegean fills with paper islands, counter to 6,000; on "only" most fade to grey and a few light up with white houses and blue domes; ONLY ~200 LIVED ON', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), gr = seg(t, on - 0.2, on + 0.4);
      isl.forEach((f, i) => { const p = eob(seg(t, si - 0.5 + i * 0.07, si - 0.2 + i * 0.07)); const [x, z] = f.userData.p; f.position.set(x, lerp(-2.4, 0.3, p) + Math.sin(t * 2 + i) * 0.03, z); f.visible = p > 0; const c = f.userData.lived ? 1 : lerp(1, 0.45, gr); f.mesh.material.color.setRGB(c, c, c * (f.userData.lived ? 1 : 1.05)); });
      aPip.at(0.2, 0, 2.2); aPip.set(pipSt(t, t > on ? 'shock' : 'happy', { armL: t > si ? [150, 30] : [20, 0] }));
      shoot(A.scene, [aPip], V3(0.3, 2.0, 8.0), V3(0.1, 3.4, 7.2), V3(0, 1.0, -3), V3(0, 0.4, -7), k, LOOKS.wide, 12);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t < on) counter(t, si - 0.3, on - 0.4, 0, 6000, (n) => `~${n.toLocaleString('en-US')} ISLANDS`, 400, '#2E5FB0', 84);
      else sticker('ONLY ~200 HAVE PEOPLE', 400, pop(t, on), '#B8322D', 76, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 20; i += 3) cue(si - 0.5 + i * 0.07, 'pop', { gain: 0.3 }); cue(si - 0.3, 'slide', { dur: 1.2, gain: 0.4 }); cue(on, 'zip', { gain: 0.5 }); cue(tw, 'ding', { gain: 0.6 }); }

  // 2 · the first Olympic Games, nearly 3,000 years ago
  { const st = cut(1), ol = Wd('Olympic', 1), th = Wd('three', 1);
    add({ id: 'S02', at: st, note: 'OLYMPIA: three runners race along the sand track past a colonnade and olive trees; the winner gets an olive wreath; 776 BC; FIRST OLYMPIC GAMES', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)), fin = t > th + 0.4; mSign.visible = false;
      runners.forEach((p, i) => { p.group.visible = true; const x = fin ? 1.0 - i * 0.9 : lerp(-5, 1.0 - i * 0.9, eio(seg(lt, 0, th + 0.4 - st))); p.at(x, 0, 0.2 + i * 0.5); p.set({ mood: fin && i === 0 ? 'laugh' : 'happy', legs: fin ? 'stand' : 'run', phase: t * 12 + i, armL: fin && i === 0 ? [150, 20] : [60, 50], armR: fin && i === 0 ? [150, 20] : [60, 50], holdL: fin && i === 0 ? WREATH : null, v: fin && i === 0 ? 'w' : 'n', sweat: 1, blink: blink(t, i) }); });
      judge.group.visible = true; judge.at(2.0, 0, -0.4); judge.set({ mood: 'proud', armR: fin ? [140, 0] : [20, 0], blink: blink(t, 1) });
      shoot(B.scene, [...runners, judge], V3(0.4, 1.6, 8.0), V3(0.6, 1.7, 7.0), V3(0, 1.2, -0.5), null, k);
      blit();
      badge('776 BC', 540, 240, pop(t, th - 0.1), 92);
      if (t > ol - 0.1) sticker('FIRST OLYMPIC GAMES', 400, pop(t, ol - 0.1), '#2E5FB0', 80, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.25, 'tock', { gain: 0.35 }); cue(th + 0.4, 'sparkle', { dur: 1 }); }

  // 3 · the marathon race is named after a Greek town
  { const st = cut(2), ma = Wd('marathon', 2), to = Wd('town.', 2);
    add({ id: 'S03', at: st, note: 'a blue road sign MARATHON → points down the road; a runner jogs past it; NAMED AFTER A TOWN', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)); mSign.visible = true; judge.group.visible = false;
      runners.forEach((p, i) => { p.group.visible = i === 0; }); const r = runners[0]; r.at(lerp(-2.4, 2.6, k), 0, 0.4); r.set({ mood: 'happy', legs: 'run', phase: t * 10, armL: [60, 50], armR: [60, 50], holdL: null, v: 'n', sweat: 1, blink: blink(t) });
      shoot(B.scene, runners, V3(0.4, 1.5, 6.4), V3(0.8, 1.5, 5.8), V3(0.6, 1.1, -0.6), null, k);
      blit();
      if (t > ma - 0.1) sticker('MARATHON = A TOWN', 300, pop(t, ma - 0.1), '#2E5FB0', 88, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.3, 'tock', { gain: 0.3 }); cue(ma - 0.1, 'pop'); cue(to, 'ding', { gain: 0.5 }); }

  // 4 · RE-HOOK
  { const st = cut(3), tw = Wd('twist.', 3);
    add({ id: 'S04', at: st, note: 'RE-HOOK: spinning blue and white paper rays; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 5 · the Parthenon has almost no straight lines
  { const st = cut(4), pa = Wd('Parthenon', 4), li = Wd('lines.', 4);
    add({ id: 'S05', at: st, note: 'the Parthenon on the Acropolis; a red ruler line slides along its base, then curls and drops away; NO STRAIGHT LINES', draw(lt, d, t, blit) {
      P.tick(t); const k = eio(clamp(lt / d)), rl = seg(t, pa, li - 0.2), drop = seg(t, li - 0.2, li + 0.6);
      par[0].visible = true; par[1].visible = false; visitors.forEach((p) => (p.group.visible = false)); pPip.group.visible = false;
      ruler.visible = rl > 0; ruler.position.set(lerp(-9, 0, eo(rl)), 4.6 + 0.25 - drop * 3, -15.3); ruler.rotation.z = drop * 0.9;
      shoot(P.scene, [], V3(0, 4.2, 10), V3(0, 5.0, 4), V3(0, 6.6, -16), null, k, LOOKS.wide, 20);
      blit();
      badge('PARTHENON', 540, 240, pop(t, pa - 0.1), 84);
      if (t > li - 0.3) sticker('ALMOST NO STRAIGHT LINES!', 400, pop(t, li - 0.3), '#B8322D', 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(pa, 'slide', { dur: 1, gain: 0.5 }); cue(li - 0.2, 'boing', { gain: 0.6 }); }

  // 6 · columns lean and bulge, so from far away they look straight
  { const st = cut(5), le = Wd('lean', 5), bu = Wd('bulge', 5), fa = Wd('far', 5);
    add({ id: 'S06', at: st, note: 'close-up, exaggerated: the columns swell and tilt inward, the base curves up (LEAN · BULGE); then the camera pulls far back — from there the temple looks perfectly straight; visitors admire it', draw(lt, d, t, blit) {
      P.tick(t); const ex = seg(t, le - 0.2, bu + 0.3), back = eio(seg(t, fa - 0.4, fa + 1.2));
      par[1].visible = ex > 0 && back < 0.6; par[0].visible = !par[1].visible; par[1].mesh.material.opacity = 1;
      ruler.visible = false;
      visitors.forEach((p, i) => { p.group.visible = back > 0.3; p.at(-0.6 + i * 1.2, 0, 1.4); p.set({ mood: 'happy', armR: i ? [120, -40] : [20, 0], blink: blink(t, i) }); });
      pPip.group.visible = back > 0.3; pPip.at(0.1, 0, 2.6); pPip.set(pipSt(t, 'laugh'));
      shoot(P.scene, [...visitors, pPip], V3(0, 6.2, -4), V3(0.1, 2.2, 7.4), V3(0, 7.0, -16), V3(0, 3.2, -10), back, LOOKS.wide, 14);
      blit();
      if (t > le - 0.1 && back < 0.5) sticker('THEY LEAN…', 300, pop(t, le - 0.1), '#B8322D', 88, -0.04);
      if (t > bu - 0.1 && back < 0.5) sticker('…AND BULGE', 440, pop(t, bu - 0.1), '#B8322D', 88, 0.04);
      if (back > 0.5) sticker('SO THEY LOOK STRAIGHT!', 300, pop(t, fa + 0.3), '#2E7D4A', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(le - 0.2, 'slide', { dur: 0.5, gain: 0.5 }); cue(bu, 'boing', { gain: 0.5 }); cue(fa - 0.4, 'whoosh'); cue(fa + 0.6, 'ding', { gain: 0.5 }); }

  // 7 · CTA
  { const st = cut(6), co = Wd('country', 6), cm = Wd('comments.', 6);
    add({ id: 'S07', at: st, note: 'CTA: white cliff houses with blue domes over the sea; three friends and Pip wave from a white terrace', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.2 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 1.2); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.0, 6.6), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
