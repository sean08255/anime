// PERU (Paper Diorama). Machu Picchu has no mortar → not even a knife fits → built by the Inca ~1450 in the Andes →
// 3,000+ kinds of potatoes → first farmed here → the twist → the Nazca hummingbird, seen only from the sky → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const PE = (i) => ({ body: ['#D2312E', '#F28A2E', '#3C6FB6', '#E58AA0', '#2E9A5A', '#F2C230'][i % 6], pattern: ['stripes', 'check', 'stripes', 'plain', 'vest', 'stripes'][i % 6], patCol: ['#F2C230', '#3C6FB6', '#D2312E', '#F4EFE4', '#F2C230', '#8A5AA8'][i % 6], hat: ['bowler', 'beanie', 'boater', 'bowler', 'beanie', 'none'][i % 6], hatCol: ['#3E2C1E', '#D2312E', '#E9C77A', '#5A3A22', '#F28A2E', '#3E2C1E'][i % 6] });
const INCA = (i) => ({ body: ['#C8722A', '#8A5A34', '#D9A04A'][i % 3], pattern: 'stripes', patCol: ['#D2312E', '#F2C230', '#2E9A5A'][i % 3], hat: 'beanie', hatCol: ['#D2312E', '#F2C230', '#3C6FB6'][i % 3] });
const POTATO = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#B88A5A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 44, 32, 0.3, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#8A6A3A'; [[-14, -6], [12, 8], [6, -14]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 4, 0, 7); g.fill(); }); g.restore(); };
const SPADE = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 220); g.strokeRect(-6, -40, 12, 220); g.fillStyle = '#9AA4B0'; g.beginPath(); g.roundRect(-24, 170, 48, 60, 8); g.fill(); g.stroke(); g.restore(); };

// ── drawings ──
const huayna = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w * 0.2, h * 0.5, w * 0.35, 0, w * 0.5, 0); g.bezierCurveTo(w * 0.62, 0, w * 0.75, h * 0.45, w, h); g.fill(); g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(w * 0.4, h * 0.3, w * 0.06, h * 0.2, 0.2, 0, 7); g.fill(); };
const ruins = (g, w, h) => { g.fillStyle = '#7EB04A'; for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#7EB04A' : '#6FA552'; g.fillRect(0, h * (0.5 + k * 0.08), w, h * 0.08); } g.fillStyle = '#B8B0A0'; for (let k = 0; k < 9; k++) { const x = w * (0.04 + k * 0.105), y = h * (0.2 + (k % 3) * 0.08); g.fillRect(x, y, w * 0.08, h * 0.24); g.fillStyle = '#5A5048'; g.fillRect(x + w * 0.025, y + h * 0.06, w * 0.03, h * 0.07); g.fillStyle = '#B8B0A0'; } };
const stones = (g, w, h) => { g.fillStyle = '#3E3A36'; g.fillRect(0, 0, w, h); const P = [[0, 0], [0.34, 0], [0.62, 0], [1, 0], [0, 0.32], [0.3, 0.38], [0.55, 0.3], [0.8, 0.36], [1, 0.3], [0, 0.7], [0.22, 0.66], [0.48, 0.72], [0.74, 0.64], [1, 0.7], [0, 1], [0.36, 1], [0.66, 1], [1, 1]];
  const cells = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 8, 7, 6], [4, 5, 10, 9], [5, 6, 11, 10], [6, 7, 12, 11], [7, 8, 13, 12], [9, 10, 15, 14], [10, 11, 16, 15], [11, 12, 13, 17, 16]];
  cells.forEach((c, i) => { g.fillStyle = ['#B8B0A0', '#A8A090', '#C4BCAC', '#ACA494'][i % 4]; g.beginPath(); c.forEach((j, n) => { const [x, y] = P[j]; const cx = c.reduce((a, q) => a + P[q][0], 0) / c.length, cy = c.reduce((a, q) => a + P[q][1], 0) / c.length; const X = (x + (cx - x) * 0.015) * w, Y = (y + (cy - y) * 0.015) * h; n ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); }); };
const knife = (g, w, h) => { g.fillStyle = '#3E2C1E'; g.fillRect(0, h * 0.3, w * 0.36, h * 0.4); g.fillStyle = '#C8CDD4'; g.beginPath(); g.moveTo(w * 0.36, h * 0.25); g.lineTo(w, h * 0.5); g.lineTo(w * 0.36, h * 0.75); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(w * 0.4, h * 0.32, w * 0.4, 6); };
const llama = (g, w, h) => { g.fillStyle = '#F4EFE4'; g.beginPath(); g.ellipse(w * 0.45, h * 0.55, w * 0.3, h * 0.16, 0, 0, 7); g.fill(); g.fillRect(w * 0.64, h * 0.12, w * 0.1, h * 0.45); g.beginPath(); g.ellipse(w * 0.74, h * 0.12, w * 0.1, h * 0.07, 0, 0, 7); g.fill(); g.fillRect(w * 0.68, h * 0.0, 8, h * 0.08); g.fillRect(w * 0.72, h * 0.0, 8, h * 0.08); [0.22, 0.32, 0.56, 0.66].forEach((x) => g.fillRect(w * x, h * 0.62, w * 0.05, h * 0.38)); g.fillStyle = '#D2312E'; g.fillRect(w * 0.3, h * 0.42, w * 0.3, h * 0.08); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.78, h * 0.1, 5, 0, 7); g.fill(); };
const tater = (seed) => (g, w, h) => { g.fillStyle = ['#B88A5A', '#8A3A6A', '#E2B33C', '#D2312E', '#5A3A6A', '#C9A06A', '#E8D29A', '#6A4A8A'][seed % 8]; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.44, h * 0.38, rnd(seed) * 2, 0, 7); g.fill(); g.fillStyle = 'rgba(40,20,10,0.25)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(w * (0.3 + rnd(seed + k) * 0.4), h * (0.3 + rnd(seed * 2 + k) * 0.4), 4, 0, 7); g.fill(); } };
const plant = (g, w, h) => { g.fillStyle = '#4E9A3C'; for (let k = 0; k < 7; k++) { g.save(); g.translate(w / 2, h); g.rotate(-0.9 + k * 0.3); g.beginPath(); g.ellipse(0, -h * 0.4, w * 0.1, h * 0.4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#F4EFE4'; [[0.35, 0.25], [0.6, 0.2]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, 10, 0, 7); g.fill(); }); };
const terraceStrip = (g, w, h) => { g.fillStyle = '#8A6A48'; g.fillRect(0, h * 0.4, w, h * 0.6); g.fillStyle = '#9A9080'; g.fillRect(0, h * 0.35, w, h * 0.12); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const plane = (g, w, h) => { g.fillStyle = '#FBF3E2'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.1, h * 0.46, 0, 0, 7); g.fill(); g.fillRect(w * 0.05, h * 0.38, w * 0.9, h * 0.1); g.fillRect(w * 0.32, h * 0.86, w * 0.36, h * 0.06); g.fillStyle = '#D2312E'; g.fillRect(w * 0.05, h * 0.38, w * 0.08, h * 0.1); g.fillRect(w * 0.87, h * 0.38, w * 0.08, h * 0.1); g.fillStyle = '#5FA6D6'; g.beginPath(); g.ellipse(w / 2, h * 0.14, w * 0.05, h * 0.05, 0, 0, 7); g.fill(); };
const BIRD = [[0, -1], [0.05, -0.55], [0.12, -0.45], [0.15, -0.3], [0.9, -0.55], [0.95, -0.45], [0.2, -0.15], [0.85, -0.2], [0.9, -0.1], [0.18, 0.05], [0.12, 0.35], [0.3, 0.7], [0.2, 0.75], [0.06, 0.45], [0, 0.8], [-0.06, 0.45], [-0.2, 0.75], [-0.3, 0.7], [-0.12, 0.35], [-0.18, 0.05], [-0.9, -0.1], [-0.85, -0.2], [-0.2, -0.15], [-0.95, -0.45], [-0.9, -0.55], [-0.15, -0.3], [-0.12, -0.45], [-0.05, -0.55], [0, -1]];
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: Machu Picchu
  const A = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#6FA552', hills: [null, '#4E8A3C', '#3E7A34', '#7E8FA8'], peaks: [[-26, -80, 40, 30, '#8A9AB8', 0.3], [30, -85, 46, 34, '#7C8AA8', 0.3]], trees: null, bushes: 0, clouds: '#FFFFFF' });
  A.put(F(huayna('#3E7A34'), 600, 800, 14, { halo: 2, shadow: false }), 2, -1, -30);
  A.put(F(ruins, 1200, 500, 16, { halo: 1.6 }), 0, 0, -14);
  const mist = [0, 1, 2].map((i) => { const c = F(D.cloud('#FFFFFF'), 400, 200, 3 + i, { halo: 1.2, shadow: false }); A.scene.add(c); return c; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: the stone wall close-up
  const B = room(E, { wall: '#9A9080', floor: '#8A7A6A' });
  B.put(F(stones, 900, 700, 6, { halo: 0, edge: 0, shadow: false, pad: 2 }), 0, 0, -3.9);
  const kn = F(knife, 400, 100, 2.0, { halo: 0.6 }); B.scene.add(kn);
  // C: Inca builders + llama in the Andes
  const C = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#9AA46A', hills: ['#8CA060', '#6A8A4A', null, null], peaks: [[-14, -60, 36, 30, '#8A9AB8', 0.4], [14, -66, 44, 36, '#7C8AA8', 0.45], [36, -56, 30, 22, '#96A4BE', 0.4]], trees: null, bushes: 3 });
  const stone = box(1.3, 0.9, 0.9, '#B8B0A0', 0, 0.45, -1.2, C.scene); box(5, 0.9, 0.9, '#A8A090', -3.1, 0.45, -1.2, C.scene);
  const lever = box(2.4, 0.08, 0.08, '#8A5A2B', 0.9, 0.3, -0.6, C.scene);
  const builders = [0, 1].map((i) => { const p = person(INCA(i)); C.scene.add(p.group); return p; });
  const lla = C.put(F(llama, 300, 300, 1.4, { halo: 0.8 }), 2.0, 0, -0.4);
  // D: the potato market
  const M = room(E, { wall: '#F2D9B0', floor: '#C9A27A', beams: '#8A5A34' }); box(4.4, 0.9, 1.2, '#8A5A34', 0, 0.45, -1.4, M.scene);
  const taters = Array.from({ length: 36 }, (_, i) => { const f = F(tater(i), 120, 90, 0.3, { halo: 0.3, edge: 4 }); f.rotation.x = -0.5; f.position.set(-1.9 + (i % 12) * 0.35, 0.92, -1.85 + Math.floor(i / 12) * 0.35); M.scene.add(f); return f; });
  const vendor = person(PE(3)); M.scene.add(vendor.group);
  // E: terraces + first farmer
  const Tz = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#8A6A48', hills: ['#6FA552', '#5A8C4A', null, null], peaks: [[-12, -60, 36, 30, '#8A9AB8', 0.4], [16, -66, 44, 36, '#7C8AA8', 0.45]], trees: null, bushes: 0 });
  for (let k = 0; k < 6; k++) Tz.put(F(terraceStrip, 1600, 120, 18 - k, { halo: 1, edge: 6 }), 0, k * 0.55, -2.4 - k * 1.4);
  for (let k = 0; k < 6; k++) for (let j = 0; j < 8; j++) Tz.put(F(plant, 120, 140, 0.5, { halo: 0.4, edge: 4 }), -4 + j * 1.1 + (k % 2) * 0.5, k * 0.55 + (k ? 0.55 : 0), -1.9 - k * 1.4);
  const farmer = person(INCA(2)); Tz.scene.add(farmer.group);
  // F: re-hook
  const R = room(E, { wall: '#D2312E', floor: '#E9DCC0' }); const ray = centred(F(rays('#D2312E', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  // G: the Nazca desert
  const N = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#C9946A', hills: ['#B8845A', '#A8744A', null, '#9AA4B8'], trees: null, bushes: 0 });
  const SC = 7, glyph = BIRD.slice(0, -1).map(([x, y], k) => { const [x2, y2] = BIRD[k + 1]; const a = [x * SC, -6 + y * SC], b = [x2 * SC, -6 + y2 * SC], len = Math.hypot(b[0] - a[0], b[1] - a[1]); const s = box(len + 0.12, 0.03, 0.14, '#F2DCB8', (a[0] + b[0]) / 2, 0.02, (a[1] + b[1]) / 2, N.scene); s.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); s.castShadow = false; return s; });
  const tiny = person(PE(0), { height: 1.0 }); N.scene.add(tiny.group);
  const pl = centred(F(plane, 300, 300, 2.6, { halo: 0.8 })); pl.rotation.x = -Math.PI / 2; N.scene.add(pl);
  // H: CTA
  const G = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#6FA552', hills: [null, '#4E8A3C', '#3E7A34', '#7E8FA8'], peaks: [[-26, -80, 40, 30, '#8A9AB8', 0.3], [30, -85, 46, 34, '#7C8AA8', 0.3]], trees: null, bushes: 0 });
  G.put(F(huayna('#3E7A34'), 600, 800, 14, { halo: 2, shadow: false }), 2, -1, -30); G.put(F(ruins, 1200, 500, 16, { halo: 1.6 }), 0, 0, -14);
  const gL = G.put(F(llama, 300, 300, 1.4, { halo: 0.8 }), 1.9, 0, 0.2);
  const friends = [0, 1, 2].map((i) => { const p = person(PE(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: Machu Picchu was built without any mortar
  { const mp = Wd('Machu', 0), mo = Wd('mortar?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: the ruins of Machu Picchu on terraced green slopes, Huayna Picchu behind, clouds drifting through; Pip looks up; NO MORTAR!', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      mist.forEach((c, i) => c.position.set(-8 + ((t * 0.8 + i * 6) % 18), 6.5 + i * 1.5, -12 - i * 3));
      aPip.at(0.3, 0, 2.2); aPip.set(pipSt(t, t > mo ? 'shock' : 'happy', { look: [0.2, -0.8] }));
      shoot(A.scene, [aPip], V3(0.3, 1.6, 8.0), V3(0.1, 2.0, 7.6), V3(0, 2.4, -4), V3(0, 3.0, -8), k, LOOKS.wide, 15);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > mp) badge('MACHU PICCHU', 540, 400, pop(t, mp), 76);
      if (t > mo - 0.2) sticker('NO MORTAR!', 560, pop(t, mo - 0.2), '#B8322D', 100, 0.04);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(mp, 'ding', { gain: 0.5 }); cue(mo - 0.2, 'stamp', { gain: 0.9 }); }

  // 2 · not even a knife blade can slip between them
  { const st = cut(1), kn2 = Wd('knife', 1);
    add({ id: 'S02', at: st, note: 'close-up of the interlocking stones; a knife pokes at a joint and bounces off with a boing; NOT EVEN A KNIFE FITS', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), poke = seg(t, kn2 - 0.4, kn2 + 0.1), back = eob(seg(t, kn2 + 0.1, kn2 + 0.5));
      kn.position.set(lerp(3.5, 1.05, eio(poke)) + back * 0.5, 1.9, -3.7); kn.rotation.z = back * 0.5; kn.scale.x = -1;
      shoot(B.scene, [], V3(0.2, 2.1, 3.0), V3(0.1, 2.1, 2.3), V3(0.2, 2.0, -3.9), null, k, LOOKS.close, 6.5);
      blit();
      if (t > kn2 + 0.1) sticker('NOT EVEN A KNIFE FITS!', 300, pop(t, kn2 + 0.1), '#B8322D', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(kn2 - 0.4, 'slide', { dur: 0.4, gain: 0.5 }); cue(kn2 + 0.1, 'boing', { gain: 0.7 }); }

  // 3 · built by the Inca ~1450 high in the Andes
  { const st = cut(2), in2 = Wd('Inca,', 2), fo = Wd('fourteen', 2), an = Wd('Andes', 2);
    add({ id: 'S03', at: st, note: 'Inca builders lever a big stone into place beside a red-blanketed llama, snowy Andes peaks behind; c. 1450; HIGH IN THE ANDES', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)), pry = Math.abs(Math.sin(t * 3));
      stone.rotation.z = pry * 0.08; stone.position.y = 0.45 + pry * 0.06; lever.rotation.z = 0.2 - pry * 0.15;
      builders.forEach((p, i) => { p.at(1.0 + i * 0.7, 0, -0.3 + i * 0.4); p.set({ mood: 'proud', armL: [60 + pry * 30, 30], armR: [60 + pry * 30, 30], lean: -10, sweat: 1, blink: blink(t, i) }); });
      shoot(C.scene, builders, V3(0.6, 1.8, 7.0), V3(0.3, 2.4, 6.2), V3(0.6, 1.4, -1), V3(0.6, 2.4, -4), k);
      blit();
      if (t > in2 - 0.1) sticker('BUILT BY THE INCA', 260, pop(t, in2 - 0.1), '#C8722A', 84, -0.03);
      badge('c. 1450', 540, 420, pop(t, fo - 0.1), 88);
      if (t > an - 0.1) sticker('HIGH IN THE ANDES', 1530, pop(t, an - 0.1), '#3C5FA8', 76, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.3 + i * 1.05, 'thud', { gain: 0.4 }); cue(fo - 0.1, 'ding', { gain: 0.5 }); }

  // 4 · 3,000+ kinds of potatoes
  { const st = cut(3), th = Wd('three', 3), po = Wd('potatoes,', 3);
    add({ id: 'S04', at: st, note: 'a market table fills with dozens of potatoes in every colour; the vendor grins and holds one up; counter to 3,000+ KINDS', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      taters.forEach((f, i) => f.scale.setScalar(Math.max(0.01, eob(seg(t, st + 0.1 + i * 0.05, st + 0.3 + i * 0.05)))));
      vendor.at(0.2, 0, -2.4); vendor.set({ mood: t > po ? 'laugh' : 'happy', armR: [150, 10], holdR: POTATO, v: 'p', blink: blink(t) });
      shoot(M.scene, [vendor], V3(0.1, 2.2, 3.6), V3(0, 2.0, 2.8), V3(0, 1.2, -1.8), null, k, LOOKS.close);
      blit();
      counter(t, th - 0.2, po + 0.3, 1, 3000, (n) => `${n.toLocaleString('en-US')}+ KINDS`, 260, '#8A5A34', 90);
      if (t > po - 0.1) sticker('OF POTATOES!', 420, pop(t, po - 0.1), '#C8722A', 84, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 12; i++) cue(st + 0.1 + i * 0.15, 'plop', { gain: 0.25 }); cue(th - 0.2, 'slide', { dur: 1, gain: 0.4 }); }

  // 5 · potatoes were first farmed in these mountains
  { const st = cut(4), fi = Wd('first', 4);
    add({ id: 'S05', at: st, note: 'stone-walled mountain terraces full of potato plants; an ancient farmer digs and holds up the first potato; FIRST FARMED HERE', draw(lt, d, t, blit) {
      Tz.tick(t); const k = eio(clamp(lt / d)), up = t > fi;
      farmer.at(0.3, 0, 0.9); farmer.set({ mood: up ? 'laugh' : 'happy', armR: up ? [150, 10] : [70 + Math.abs(Math.sin(t * 5)) * 40, -20], holdR: up ? POTATO : SPADE, v: up ? 'p' : 's', lean: up ? 0 : 10, blink: blink(t) });
      shoot(Tz.scene, [farmer], V3(0.3, 1.8, 7.2), V3(0.1, 2.4, 6.2), V3(0, 1.6, -2), V3(0, 2.4, -4), k);
      blit();
      if (t > fi - 0.1) sticker('FIRST FARMED HERE', 300, pop(t, fi - 0.1), '#2E7D4A', 84, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + 0.3 + i * 0.6, 'tock', { gain: 0.4 }); cue(fi, 'ding', { gain: 0.6 }); }

  // 6 · RE-HOOK
  { const st = cut(5), tw = Wd('twist.', 5);
    add({ id: 'S06', at: st, note: 'RE-HOOK: spinning red and white rays; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 7 · giant ancient desert drawings, like a hummingbird, only really seen from the sky
  { const st = cut(6), dr = Wd('drawings,', 6), hu = Wd('hummingbird,', 6), sk = Wd('sky.', 6);
    add({ id: 'S07', at: st, note: 'NAZCA: at ground level the desert just shows a few pale lines and a tiny person; the camera rises straight up as the hummingbird drawing completes itself — huge — and a little plane flies over; ONLY FROM THE SKY', draw(lt, d, t, blit) {
      N.tick(t); const up = eio(seg(t, dr - 0.3, sk - 0.3)), n = Math.floor(clamp((t - st) / (hu + 0.8 - st)) * glyph.length);
      glyph.forEach((s, i) => (s.visible = i < n));
      tiny.at(0.4, 0, -6 - 1.0 * SC - 0.6); tiny.set({ mood: up > 0.8 ? 'laugh' : 'happy', armL: [150, 20], blink: blink(t) });
      pl.visible = t > sk - 1.2; pl.position.set(lerp(-9, 9, seg(t, sk - 1.2, sk + 1.2)), 6, -6 + lerp(3, -3, seg(t, sk - 1.2, sk + 1.2))); pl.rotation.z = -Math.PI / 2;
      shoot(N.scene, [tiny], V3(0.3, 1.4, 4.0), V3(0, 24, -5.9), V3(0.3, 1.0, -12), V3(0, 0, -6), up, LOOKS.wide, lerp(10, 24, up));
      blit();
      badge('NAZCA', 540, 240, pop(lt, 0.05), 90);
      if (t > hu - 0.1) sticker('A HUMMINGBIRD!', 400, pop(t, hu - 0.1), '#2E9A5A', 88, 0.03);
      if (t > sk - 0.4) sticker('ONLY SEEN FROM THE SKY', 1530, pop(t, sk - 0.4), '#3C5FA8', 72, -0.02);
    } });
    cue(st, 'whoosh'); cue(dr - 0.3, 'slide', { dur: 2.4, gain: 0.4 }); cue(hu - 0.1, 'pop'); cue(sk - 1.2, 'zip', { gain: 0.5 }); cue(sk, 'sparkle', { dur: 1.2 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: Machu Picchu behind; a llama and three friends in bright ponchos wave with Pip', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gL.position.y = Math.abs(Math.sin(t * 6)) * 0.05;
      friends.forEach((p, i) => { p.at(-1.3 + i * 0.8, 0, -0.6 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.85, 0, 1.0); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.0, 6.6), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
