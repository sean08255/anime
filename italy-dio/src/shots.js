// ITALY (Paper Diorama). Venice on millions of wooden posts → hammered into the mud → still holding it up →
// Colosseum 50,000 → the twist → Pisa leaned before it was finished → soft ground → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const LK = {
  worker: { body: '#8A6A48', pattern: 'apron', patCol: '#6A4A2C', hat: 'cap', hatCol: '#5A3A22', extra: ['mustache'] },
  gondolier: { body: '#F4EFE4', pattern: 'stripes', patCol: '#1F1C33', hat: 'boater', hatCol: '#E9C77A', band: '#D2312E', neck: 'scarf', neckCol: '#D2312E' },
  pax: (i) => ({ body: ['#D96C4A', '#3C6FB6', '#E58AA0', '#7A9A4A', '#F2C230'][i % 5], pattern: ['plain', 'check', 'plain', 'vest', 'stripes'][i % 5], patCol: '#F4EFE4', hat: ['none', 'boater', 'flower', 'cap', 'bun'][i % 5], hatCol: ['#3E2C1E', '#E9C77A', '#D2312E', '#2E4E3F', '#3E2C1E'][i % 5] }),
  builder: (i) => ({ body: ['#A8794E', '#7A6A5A', '#8A5A3A'][i % 3], pattern: 'apron', patCol: '#E9DCC0', hat: ['cap', 'beanie', 'cap'][i % 3], hatCol: '#5A3A22', extra: i === 1 ? ['mustache'] : [] }),
};
const MALLET = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -150, 12, 160); g.strokeRect(-6, -150, 12, 160); g.fillStyle = '#6A4028'; g.fillRect(-40, -190, 80, 50); g.strokeRect(-40, -190, 80, 50); g.restore(); };
const OAR = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(0.35); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-5, -120, 10, 400); g.strokeRect(-5, -120, 10, 400); g.beginPath(); g.ellipse(0, 290, 16, 46, 0, 0, 7); g.fill(); g.stroke(); g.restore(); };
const PIZZA = (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = '#E2B33C'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, -20); g.lineTo(60, -20); g.lineTo(0, 90); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#D2312E'; [[-20, 0], [20, 4], [0, 38]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 11, 0, 7); g.fill(); }); g.fillStyle = '#C9853F'; g.fillRect(-64, -32, 128, 16); g.strokeRect(-64, -32, 128, 16); g.restore(); };

// ── drawings ──
const palazzo = (col, seed) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, h * 0.06, w, h * 0.94); g.fillStyle = '#F4EFE4'; g.fillRect(0, h * 0.04, w, h * 0.04); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = w * (0.12 + c * 0.29), y = h * (0.16 + r * 0.26), ww = w * 0.17, hh = h * 0.17; g.fillStyle = '#F4EFE4'; g.beginPath(); g.moveTo(x - 6, y + hh + 6); g.lineTo(x - 6, y + ww / 2); g.arc(x + ww / 2, y + ww / 2, ww / 2 + 6, Math.PI, 0); g.lineTo(x + ww + 6, y + hh + 6); g.fill(); g.fillStyle = '#3E4A5A'; g.beginPath(); g.moveTo(x, y + hh); g.lineTo(x, y + ww / 2); g.arc(x + ww / 2, y + ww / 2, ww / 2, Math.PI, 0); g.lineTo(x + ww, y + hh); g.fill(); } if (seed % 2) { g.fillStyle = '#4E8A3C'; for (let c = 0; c < 3; c++) g.fillRect(w * (0.08 + c * 0.29), h * 0.45, w * 0.25, 10); } };
const mud = (g, w, h) => { g.fillStyle = '#7A5A3A'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 30); for (let x = 0; x <= w; x += 20) g.lineTo(x, 22 + Math.sin(x / 70) * 10); g.lineTo(w, h); g.fill(); g.fillStyle = 'rgba(40,25,10,0.25)'; for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = 0; x <= w; x += 20) g.lineTo(x, 90 + k * (h - 120) / 6 + Math.sin(x / 50 + k) * 8); g.lineTo(w, 96 + k * (h - 120) / 6); g.lineTo(0, 96 + k * (h - 120) / 6); g.fill(); } };
const water = (g, w, h) => { g.fillStyle = 'rgba(70,140,190,0.62)'; g.fillRect(0, 18, w, h - 18); g.fillStyle = '#5FA6D6'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 20); for (let x = 0; x <= w; x += 12) g.lineTo(x, 16 + Math.sin(x / 40) * 8); g.lineTo(w, 30); g.lineTo(w, 40); g.lineTo(0, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, 26 + Math.sin(x / 40) * 8); g.stroke(); };
const colosseum = (g, w, h) => { const top = (x) => h * (0.05 + (x > 0.62 ? (x - 0.62) * 0.9 : 0)); g.fillStyle = '#D9B98A'; g.beginPath(); g.moveTo(0, h); for (let k = 0; k <= 40; k++) { const x = k / 40; g.lineTo(x * w, top(x) * (1 + (k % 3 === 0 && x > 0.62 ? 0.15 : 0))); } g.lineTo(w, h); g.fill(); g.fillStyle = '#C9A878'; [0.32, 0.56, 0.8].forEach((y) => g.fillRect(0, h * y, w, 10)); };
const ARCH = []; for (let tier = 0; tier < 3; tier++) for (let c = 0; c < 9; c++) ARCH.push([0.06 + c * 0.1, 0.38 + tier * 0.24 - 0.24 * 0 + (tier === 0 ? 0 : 0)]);
const archesOver = (g, w, h) => { g.fillStyle = '#5A4A3A'; for (let tier = 0; tier < 3; tier++) for (let c = 0; c < 9; c++) { const x = w * (0.05 + c * 0.1), y = h * (0.36 + tier * 0.24), aw = w * 0.06, ah = h * 0.16; if (tier === 0 && c > 6) continue; g.beginPath(); g.moveTo(x, y + ah); g.lineTo(x, y + aw / 2); g.arc(x + aw / 2, y + aw / 2, aw / 2, Math.PI, 0); g.lineTo(x + aw, y + ah); g.fill(); } };
const face = (col) => (g, w, h) => { g.fillStyle = '#F4EFE4'; g.beginPath(); g.arc(w / 2, h * 0.42, w * 0.36, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.38, h * 0.38, 4, 0, 7); g.arc(w * 0.62, h * 0.38, 4, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(w / 2, h * 0.46, w * 0.14, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = col; g.fillRect(w * 0.2, h * 0.78, w * 0.6, h * 0.22); };
const soil = (g, w, h) => { g.fillStyle = '#8A6A48'; g.fillRect(0, 0, w, h); const cols = ['#A8865A', '#7A5A3A', '#B8966A', '#6A4A2C', '#9A7A50']; for (let k = 0; k < 5; k++) { g.fillStyle = cols[k]; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (0.12 + k * 0.17) + Math.sin(x / 90 + k) * 18 + (x > w * 0.5 ? (x - w * 0.5) / w * 60 * (k < 2 ? 1 : 0.3) : 0)); g.lineTo(w, h); g.fill(); } };
const flagBand = (col) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); };

function towerTex() { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#F4EFE4'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#C9BFA8'; for (let k = 0; k < 16; k++) { const x = k * 32 + 6; g.beginPath(); g.moveTo(x, 118); g.lineTo(x, 40); g.arc(x + 10, 40, 10, Math.PI, 0); g.lineTo(x + 20, 118); g.fill(); } g.fillStyle = '#D9CFB8'; g.fillRect(0, 0, 512, 10); g.fillRect(0, 118, 512, 10); g.fillStyle = g.createPattern(PA.fibre(), 'repeat'); g.fillRect(0, 0, 512, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); return t; }
function pisa() { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: towerTex(), roughness: 1 }); const floors = [];
  for (let k = 0; k < 8; k++) { const r = k === 7 ? 0.72 : 1.0, h = k === 0 ? 1.3 : 0.85; const f = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), m); f.castShadow = f.receiveShadow = true; f.position.y = (k === 0 ? 0 : 1.3 + (k - 1) * 0.85) + h / 2; g.add(f); floors.push(f); }
  return { g, floors }; }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: Venice cutaway (a paper stage with no floor: mud, posts, water, palazzi)
  const A = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#5FA6D6', hills: null, trees: null, bushes: 0 }); A.floor.visible = false;
  A.put(F(mud, 1200, 300, 12, { halo: 0.6, edge: 0, shadow: false }), 0, -3.2, 0);
  const posts = Array.from({ length: 22 }, (_, i) => { const c = cyl(0.07, 2.6, '#8A5A34', -4.5 + i * 0.43, 0, 0.25); c.rotation.z = (rnd(i) - 0.5) * 0.06; A.scene.add(c); return c; });
  const wat = A.put(F(water, 1200, 110, 12, { halo: 0, edge: 0, shadow: false, pad: 4 }), 0, -0.6, 0.45); wat.mesh.renderOrder = 5;
  const plat = box(10, 0.14, 1.4, '#9A7A5A', 0, 0.42, -0.2, A.scene);
  [['#E2A05A', 0], ['#D96C4A', 1], ['#F2D37A', 2], ['#E8B4A0', 3], ['#C9603F', 4]].forEach(([c, i]) => A.put(F(palazzo(c, i), 300, 460, 1.9, { halo: 1.2 }), -3.9 + i * 1.95, 0.49, -0.5 - (i % 2) * 0.25));
  const raft = new THREE.Group(); box(1.4, 0.12, 0.8, '#C9A35A', 0, 0, 0, raft); A.scene.add(raft);
  const worker = person(LK.worker); A.scene.add(worker.group);
  const gond = F((g, w, h) => { g.fillStyle = '#1F1C33'; g.beginPath(); g.moveTo(0, 10); g.quadraticCurveTo(w * 0.1, h, w * 0.5, h); g.quadraticCurveTo(w * 0.9, h, w, 0); g.lineTo(w * 0.92, h * 0.45); g.quadraticCurveTo(w * 0.5, h * 0.7, w * 0.06, h * 0.45); g.closePath(); g.fill(); g.fillStyle = '#C8C8D0'; g.fillRect(w * 0.94, 0, 14, h * 0.4); g.fillStyle = '#D2312E'; g.fillRect(w * 0.35, h * 0.4, w * 0.3, h * 0.12); }, 800, 110, 3.6, { halo: 0.8 }); A.scene.add(gond);
  const gondolier = person(LK.gondolier), gp = [person(LK.pax(0), { height: 1.4 }), person(LK.pax(2), { height: 1.4 })]; [gondolier, ...gp].forEach((p) => A.scene.add(p.group));
  // B: Rome, Colosseum
  const B = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#C9B48A', hills: ['#9CB86A', '#7E9A5A', null, '#8E9AB0'], trees: { n: 8, kind: 'cypress', cols: ['#3F6E3A'], z: [-12, -20] }, bushes: 4 });
  B.put(F((g, w, h) => { colosseum(g, w, h); archesOver(g, w, h); }, 1000, 560, 11, { halo: 1.8 }), 0, 0, -6);
  const faces = []; for (let tier = 0; tier < 3; tier++) for (let c = 0; c < 9; c++) { if (tier === 0 && c > 6) continue; const f = F(face(['#D2312E', '#3C6FB6', '#F2C230', '#2E9A5A'][(c + tier) % 4]), 60, 70, 0.4, { halo: 0, edge: 3, shadow: false }); f.position.set(-5.5 + 0.5 * 11 / 10 * 0 + (0.05 + c * 0.1 + 0.03) * 11 - 0.2 + 0.2, (1 - (0.36 + tier * 0.24 + 0.08)) * 6.16 - 0.25, -5.95); B.scene.add(f); faces.push(f); }
  const bPip = person(PIP); B.scene.add(bPip.group);
  // C: the twist — tricolore cards
  const C = room(E, { wall: '#FBF3E2', floor: '#E9DCC0' });
  const bands = ['#2E9A5A', '#F4EFE4', '#D2312E'].map((c, i) => C.put(F(flagBand(c), 200, 600, 2.2, { halo: 1.2, edge: 6 }), -2.2 + i * 2.2, 0, -3.5));
  const cPip = person(PIP); C.scene.add(cPip.group);
  // D: Pisa — on a raised earth block so we can cut away the soil
  const Dp = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#9CC46A', hills: ['#8CC063', '#6FA552', null, '#8E9AB0'], trees: { n: 8, kind: 'cypress', cols: ['#3F6E3A'], z: [-12, -24] }, bushes: 3 });
  const P = pisa(); Dp.scene.add(P.g); P.g.position.set(0, 0, -2);
  const block = box(16, 4, 10, '#8A6A48', 0, -2, -2); Dp.scene.add(block); const soilF = Dp.put(F(soil, 1600, 400, 16, { halo: 0, edge: 0, shadow: false, pad: 2 }), 0, -4, 3.02);
  const builders = [0, 1, 2].map((i) => { const p = person(LK.builder(i)); Dp.scene.add(p.group); return p; });
  const friend = person(LK.pax(1)), friend2 = person(LK.pax(2)), dPip = person(PIP); [friend, friend2, dPip].forEach((p) => Dp.scene.add(p.group));
  const all = [...builders, friend, friend2, dPip];

  // 1 · HOOK: Venice is built on millions of wooden posts
  { const mi = Wd('millions', 0), po = Wd('posts,', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Venice cutaway — colourful palazzi stand on a platform over the canal; below the water a forest of wooden posts shoots down into the mud', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      posts.forEach((c, i) => { const p = eob(seg(t, mi - 0.5 + i * 0.05, mi - 0.2 + i * 0.05)); c.scale.y = Math.max(0.01, p); c.position.y = 0.4 - 1.3 * p; c.visible = p > 0; });
      raft.visible = worker.group.visible = false; gond.visible = false; [gondolier, ...gp].forEach((p) => (p.group.visible = false));
      shoot(A.scene, [], V3(0, 1.6, 9.5), V3(0, 0.3, 8.8), V3(0, 0.9, 0), V3(0, -0.6, 0), k, LOOKS.field, 9);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > mi - 0.1) sticker('MILLIONS OF WOODEN POSTS', 1530, pop(t, mi - 0.1), '#8A5A34', 70, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 22; i += 2) cue(mi - 0.5 + i * 0.05, 'thud', { gain: 0.3 }); cue(po, 'ding', { gain: 0.5 }); }

  // 2 · hammered deep into the mud of a lagoon
  { const st = cut(1), ha = Wd('hammered', 1), mu = Wd('mud', 1);
    add({ id: 'S02', at: st, note: 'a worker on a raft swings a big mallet; one post sinks into the mud with every hit; INTO THE MUD', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), hits = Math.floor(clamp((t - ha + 0.1) / 0.5, 0, 5)), sw = (t * 2) % 1;
      posts.forEach((c, i) => { c.visible = true; c.scale.y = 1; c.position.y = i === 11 ? 0.6 - hits * 0.3 : -0.9; });
      raft.visible = worker.group.visible = true; raft.position.set(0.4, 0.42 + Math.sin(t * 2) * 0.03, 0.9); worker.at(0.55, 0.48, 0.9);
      worker.set({ mood: 'proud', armR: [sw < 0.5 ? 160 : 60, 20], armL: [sw < 0.5 ? 150 : 60, 20], holdR: MALLET, v: 'm', sweat: 1, blink: blink(t) });
      shoot(A.scene, [worker], V3(0.6, 1.5, 8.4), V3(0.4, 1.1, 7.8), V3(0.3, 0.5, 0), null, k, LOOKS.close, 7.5);
      blit();
      if (t > mu - 0.2) sticker('DEEP INTO THE MUD', 300, pop(t, mu - 0.2), '#8A5A34', 84, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(ha + i * 0.5, 'thud', { gain: 0.7 }); }

  // 3 · centuries later, most are still holding it up
  { const st = cut(2), ce = Wd('Centuries', 2), ho = Wd('holding', 2);
    add({ id: 'S03', at: st, note: 'Venice today: a gondolier rows two happy passengers past the palazzi; below them the posts still hold everything up; STILL HOLDING IT UP', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), x = lerp(4, -2, k);
      posts.forEach((c) => { c.visible = true; c.scale.y = 1; c.position.y = -0.9; }); raft.visible = worker.group.visible = false;
      gond.visible = true; gond.position.set(x + 0.2, 0.15 + Math.sin(t * 2) * 0.03, 1.15); gond.rotation.z = Math.sin(t * 1.5) * 0.03;
      gondolier.group.visible = true; gondolier.at(x + 1.2, 0.55, 1.2); gondolier.set({ mood: 'happy', talk: talk(t, 1) * 0.6, armR: [80, -40], armL: [60, -30], holdR: OAR, v: 'o', blink: blink(t) });
      gp.forEach((p, i) => { p.group.visible = true; p.at(x - 0.6 + i * 0.6, 0.5, 1.2); p.set({ mood: 'laugh', legs: 'sit', armR: i ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(A.scene, [gondolier, ...gp], V3(0.6, 1.2, 9.5), V3(0.2, 0.2, 9.0), V3(0.3, 1.1, 0), V3(0, -0.4, 0), k, LOOKS.field, 8.5);
      blit();
      badge('CENTURIES LATER', 540, 240, pop(t, ce - 0.1), 76);
      if (t > ho - 0.1) sticker('STILL HOLDING IT UP', 1530, pop(t, ho - 0.1), '#2E7D4A', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(ce - 0.1, 'ding', { gain: 0.5 }); cue(ho - 0.1, 'pop'); }

  // 4 · the Colosseum once held around 50,000 people
  { const st = cut(3), fi = Wd('fifty', 3), pe = Wd('people.', 3);
    add({ id: 'S04', at: st, note: 'ROME: the paper Colosseum among cypress trees; little cheering faces pop into every arch; counter to 50,000 PEOPLE', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      faces.forEach((f, i) => { const p = eob(seg(t, fi - 0.4 + (i * 0.37 % 1) * 1.0, fi - 0.2 + (i * 0.37 % 1) * 1.0)); f.scale.setScalar(Math.max(0.01, p)); f.position.z = -5.95 + Math.abs(Math.sin(t * 8 + i)) * 0.0; });
      bPip.at(0.7, 0, 1.4); bPip.set(pipSt(t, t > pe ? 'laugh' : 'happy', { armL: t > fi ? [150, 30] : [20, 0] }));
      shoot(B.scene, [bPip], V3(0.3, 1.8, 8.8), V3(0.1, 2.4, 7.6), V3(0, 2.2, -4), null, k);
      blit();
      badge('ROME', 540, 240, pop(lt, 0.05), 90);
      counter(t, fi - 0.3, pe + 0.3, 0, 50000, (n) => `${n.toLocaleString('en-US')} PEOPLE`, 400, '#B8322D', 84);
    } });
    cue(st, 'whoosh'); cue(fi - 0.3, 'slide', { dur: 1.2, gain: 0.4 }); for (let i = 0; i < 8; i++) cue(fi - 0.4 + i * 0.13, 'pop', { gain: 0.25 }); cue(pe, 'sparkle', { dur: 1 }); }

  // 5 · RE-HOOK: here's the twist
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: green, white and red card panels slide in behind Pip, who leans in slyly; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      bands.forEach((b, i) => { const p = eob(seg(lt, i * 0.1, 0.35 + i * 0.1)); b.position.y = lerp(-8, 0, p); });
      cPip.at(0, 0, 0.6); cPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(C.scene, [cPip], V3(0, 1.5, 6.4), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.4, gain: 0.5 }); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · the Leaning Tower of Pisa started leaning before it was even finished
  { const st = cut(5), le = Wd('leaning', 5), fi = Wd('finished,', 5);
    add({ id: 'S06', at: st, note: 'PISA: the white tower goes up floor by floor; after floor 3 it starts to tip; three builders gasp; LEANING… UNFINISHED!', draw(lt, d, t, blit) {
      Dp.tick(t); const k = eio(clamp(lt / d)), n = clamp(lt / (d * 0.85) * 8, 0, 8), tilt = clamp((n - 3) / 5) * 0.09;
      P.floors.forEach((f, i) => { f.visible = i < Math.floor(n) + 1; f.scale.y = i === Math.floor(n) ? Math.max(0.01, n % 1) : 1; });
      P.g.rotation.z = -tilt; soilF.visible = false;
      builders.forEach((p, i) => { p.group.visible = true; p.at(-1.7 + i * 1.6 + (i === 1 ? 0.2 : 0), 0, 0.4 + (i % 2) * 0.4); p.set({ mood: tilt > 0.02 ? 'shock' : 'proud', armL: tilt > 0.02 ? [150, 40] : [30, 0], armR: tilt > 0.02 ? [150, 40] : [30, 0], sweat: tilt > 0.02 ? 1 : 0, blink: blink(t, i) }); });
      [friend, friend2, dPip].forEach((p) => (p.group.visible = false));
      shoot(Dp.scene, all, V3(0.3, 2.4, 10.5), V3(0.1, 3.4, 9.6), V3(0, 2.6, -2), V3(0, 3.6, -2), k);
      blit();
      badge('PISA', 540, 240, pop(lt, 0.05), 90);
      if (t > le) sticker('IT STARTED LEANING…', 400, pop(t, le), '#B8322D', 80, 0.03);
      if (t > fi - 0.3) sticker('BEFORE IT WAS FINISHED!', 560, pop(t, fi - 0.3), INK, 70, -0.02);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + i * 0.36, 'tock', { gain: 0.35 }); cue(le, 'boing', { gain: 0.5 }); cue(fi - 0.3, 'pop'); }

  // 7 · because the ground underneath was too soft
  { const st = cut(6), so = Wd('soft.', 6);
    add({ id: 'S07', at: st, note: 'camera drops below ground level: a soil cutaway under the tower shows soft wavy layers squashing down on one side; SOFT GROUND', draw(lt, d, t, blit) {
      Dp.tick(t); const k = eio(clamp(lt / d));
      P.floors.forEach((f) => { f.visible = true; f.scale.y = 1; }); P.g.rotation.z = -0.09 - eio(seg(t, so - 0.6, so + 0.3)) * 0.03; soilF.visible = true; Dp.floor.visible = false;
      all.forEach((p) => (p.group.visible = false));
      shoot(Dp.scene, all, V3(0.2, 2.0, 15), V3(0, 0.4, 14), V3(0, 2.0, -2), V3(0, -0.8, -2), k, LOOKS.wide, 14);
      Dp.floor.visible = true;
      blit();
      if (t > so - 0.3) sticker('SOFT GROUND!', 1530, pop(t, so - 0.3), '#8A5A34', 96, 0.03);
    } });
    cue(st, 'whoosh'); cue(so - 0.6, 'slide', { dur: 0.8, gain: 0.5 }); cue(so - 0.3, 'thud', { gain: 0.7 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: a friend "holds up" the leaning tower, another offers pizza, Pip laughs; WHICH COUNTRY NEXT? COMMENT BELOW', draw(lt, d, t, blit) {
      Dp.tick(t); const k = eio(clamp(lt / d));
      P.floors.forEach((f) => { f.visible = true; f.scale.y = 1; }); P.g.rotation.z = -0.12; soilF.visible = false; builders.forEach((p) => (p.group.visible = false));
      friend.group.visible = friend2.group.visible = dPip.group.visible = true;
      friend.at(-0.9, 0, 3.0); friend.set({ mood: 'proud', armL: [120, 50], armR: [120, 50], lean: -8, blink: blink(t) });
      friend2.at(0.9, 0, 2.6); friend2.set({ mood: 'laugh', armR: [80, -40], holdR: PIZZA, v: 'p', blink: blink(t, 1) });
      dPip.at(0.05, 0, 3.6); dPip.set(pipSt(t, 'laugh', { armL: [150, 30], bob: Math.abs(Math.sin(t * 10)) * 6 }));
      shoot(Dp.scene, all, V3(0.2, 1.6, 9.5), V3(0, 1.9, 8.8), V3(0, 2.2, 0), null, k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
