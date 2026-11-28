// ITALY (Paper Diorama). Venice on millions of wooden posts → hammered into the mud → still holding it up →
// Colosseum 50,000 → the twist → Pisa leaned before it was finished → soft ground → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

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
  const salute = (g, w, h) => { g.fillStyle = '#F2E8D4'; g.fillRect(w * 0.15, h * 0.5, w * 0.7, h * 0.5); g.beginPath(); g.moveTo(w * 0.22, h * 0.52); g.bezierCurveTo(w * 0.22, h * 0.12, w * 0.78, h * 0.12, w * 0.78, h * 0.52); g.fill(); g.fillRect(w * 0.47, h * 0.04, w * 0.06, h * 0.12); g.beginPath(); g.arc(w / 2, h * 0.04, w * 0.04, 0, 7); g.fill(); g.fillStyle = '#C9BCA4'; for (let k = 0; k < 5; k++) g.fillRect(w * (0.2 + k * 0.13), h * 0.6, w * 0.05, h * 0.36); g.beginPath(); g.moveTo(w * 0.42, h); g.lineTo(w * 0.42, h * 0.76); g.arc(w / 2, h * 0.76, w * 0.08, Math.PI, 0); g.lineTo(w * 0.58, h); g.fill(); };
  const islet = (g, w, h) => { g.fillStyle = '#8A6A48'; g.beginPath(); g.ellipse(w / 2, h * 0.8, w * 0.48, h * 0.25, 0, Math.PI, 0); g.fill(); g.fillStyle = '#9AAE6A'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(w * (0.2 + k * 0.15), h * 0.6, 18, 30, 0, 0, 7); g.fill(); } };
  const boatD = (g, w, h) => { g.fillStyle = '#8A5A34'; g.beginPath(); g.moveTo(0, h * 0.3); g.quadraticCurveTo(w / 2, h * 1.3, w, h * 0.3); g.closePath(); g.fill(); };
  const fungus = (g, w, h) => { g.fillStyle = '#7EA040'; g.beginPath(); g.ellipse(w / 2, h * 0.6, w * 0.45, h * 0.38, 0, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; [[0.36, 0.5], [0.64, 0.5]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, w * 0.1, 0, 7); g.fill(); }); g.fillStyle = INK; [[0.36, 0.52], [0.64, 0.52]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, w * 0.05, 0, 7); g.fill(); }); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, h * 0.86, w * 0.14, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); };
  const flips = posts.filter((_, i) => i % 3 === 1).map((p, i) => { const f = F(D.tree('#5E9A44'), 300, 420, 1.0, { halo: 0.6 }); f.rotation.z = Math.PI; A.scene.add(f); return f; });
  const house = F(palazzo('#D96C4A', 1), 300, 460, 1.6, { halo: 1 }); A.scene.add(house);
  const fung = F(fungus, 200, 160, 0.5, { halo: 0.6 }); A.scene.add(fung);
  const church = F(salute, 500, 460, 3.6, { halo: 1.4 }); A.scene.add(church);
  const dense = Array.from({ length: 40 }, (_, i) => { const c = cyl(0.05, 2.4, '#8A5A34', -2.0 + (i % 20) * 0.21, -1.0, 0.3 + Math.floor(i / 20) * 0.05); A.scene.add(c); return c; });
  // the lagoon long ago + the forest
  const Lg = stage(E, { sky: ['#C8A8B8', '#F4E2C8'], light: 'sunset', ground: '#6FAED8', hills: [null, '#8A9A7A', null, '#9A9AB0'], trees: null, bushes: 0, sea: { rows: 6, z0: 1, gap: 2.4, w: 60, cols: ['#5F9AC8', '#6FAED8', '#7FB8D8'] } }); Lg.floor.visible = false;
  const islets = [[-2.0, -3.6], [2.0, -5.0], [0, -7.5]].map(([x, z]) => Lg.put(F(islet, 500, 200, 3.4, { halo: 1 }), x, 0.15, z));
  const boats = [0, 1].map((i) => { const g = new THREE.Group(); g.add(F(boatD, 500, 90, 2.2, { halo: 0.6 })); const ps = [0, 1].map((j) => { const p = person(LK.pax(i * 2 + j), { height: 1.2 }); p.group.position.set(-0.4 + j * 0.8, 0.05, 0.03); g.add(p.group); return p; }); Lg.scene.add(g); return { g, ps }; });
  const Fo = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#6FA552', hills: ['#5E9A44', '#4E8A3C', null, '#8E9AB0'], trees: { n: 16, kind: 'tree', cols: ['#3E7A34', '#4E8A3C'], x: [-10, 10], z: [-8, -18] }, bushes: 0 });
  const fall = [-1.8, -0.6, 0.6, 1.8].map((x, i) => Fo.put(F(D.pine('#2E6A3A'), 300, 600, 1.4, { halo: 0.8 }), x, 0, -1.5 - (i % 2) * 0.8));
  const cutters = [0, 1].map((i) => { const p = person(LK.worker); Fo.scene.add(p.group); return p; });
  const AXE = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.5); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 200); g.strokeRect(-6, -40, 12, 200); g.fillStyle = '#9AA4B0'; g.beginPath(); g.moveTo(6, 140); g.lineTo(60, 120); g.lineTo(60, 190); g.lineTo(6, 170); g.closePath(); g.fill(); g.stroke(); g.restore(); };
  // CTA canal-side
  const Vc = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#D9C7A8', hills: null, trees: null, bushes: 0, sea: { rows: 3, z0: -2.0, gap: 1.6, w: 40 } });
  [['#E2A05A', 0], ['#D96C4A', 1], ['#F2D37A', 2], ['#E8B4A0', 3]].forEach(([c, i]) => Vc.put(F(palazzo(c, i), 300, 460, 3.0, { halo: 1.2 }), -4.5 + i * 3.0, 0, -7));
  const vPip = person(PIP); Vc.scene.add(vPip.group); const LS = likeSub(Vc.scene, -0.5, 0, 1.8);
  const aReset = () => { flips.forEach((f) => (f.visible = false)); house.visible = false; fung.visible = false; church.visible = false; dense.forEach((c) => (c.visible = false)); raft.visible = false; worker.group.visible = false; gond.visible = false; [gondolier, ...gp].forEach((p) => (p.group.visible = false)); posts.forEach((c) => { c.visible = true; c.scale.y = 1; c.position.y = -0.9; }); };

  // 1 · HOOK: Venice stands on an upside-down forest
  { const fo = Wd('forest?', 0), up = Wd('upside-down', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Venice cut-away — palazzi above the canal; the camera tilts down past the water into the mud where hundreds of wooden posts stand; on "upside-down forest" little upside-down trees sprout from the post tips', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset();
      flips.forEach((f, i) => { const p = posts[i * 3 + 1]; const q = eob(seg(t, up - 0.1 + i * 0.05, up + 0.2 + i * 0.05)); f.visible = q > 0; f.position.set(p.position.x, -2.05 - 0.0, 0.3); f.scale.setScalar(Math.max(0.01, q)); });
      shoot(A.scene, [], V3(0, 1.6, 9.5), V3(0, -0.4, 8.8), V3(0, 0.9, 0), V3(0, -1.2, 0), k, LOOKS.field, 9);
      blit();
      if (t < up - 0.2) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('AN UPSIDE-DOWN FOREST?!', 260, pop(t, up - 0.2), '#2E7D4A', 82, 0.03);
    } });
    cue(0, 'whoosh'); cue(up - 0.1, 'pop'); for (let i = 0; i < 7; i++) cue(up + i * 0.05, 'pop', { gain: 0.2 }); cue(fo, 'boing', { gain: 0.5 }); }

  // 2 · over 1,000 years ago, people fleeing invaders built homes on muddy islands
  { const st = cut(1), fl = Wd('fleeing', 1), mu = Wd('muddy', 1);
    add({ id: 'S02', at: st, note: 'long ago at dusk: two little boats of families row across the lagoon towards bare muddy islands; FLEEING INVADERS → MUDDY ISLANDS', draw(lt, d, t, blit) {
      Lg.tick(t); const k = eio(clamp(lt / d));
      boats.forEach(({ g, ps }, i) => { g.position.set(lerp(i ? 3.5 : -3.5, i ? 1.2 : -1.0, k), -0.15 + Math.sin(t * 2 + i) * 0.04, 0.6 - i * 2.0); ps.forEach((p, j) => p.set({ mood: t > mu ? 'happy' : 'worried', legs: 'sit', armR: [100 + Math.sin(t * 5 + j) * 30, -20], blink: blink(t, j) })); });
      shoot(Lg.scene, boats.flatMap((b) => b.ps), V3(0.1, 1.8, 6.8), V3(0, 2.2, 6.0), V3(0, 0.6, -3), null, k, LOOKS.wide, 8);
      blit();
      if (t < fl - 0.2) badge('OVER 1,000 YEARS AGO', 540, 260, pop(lt, 0.1), 72);
      else if (t < mu - 0.2) sticker('FLEEING INVADERS', 260, pop(t, fl - 0.2), '#B8322D', 86, -0.03);
      else sticker('…TO MUDDY ISLANDS', 260, pop(t, mu - 0.2), '#8A5A34', 86, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.9, 'plop', { gain: 0.3 }); }

  // 3 · mud is too soft to hold up stone buildings
  { const st = cut(2), so = Wd('soft', 2);
    add({ id: 'S03', at: st, note: 'cut-away without posts: a stone house is set down on bare mud and slowly sinks and tilts — glug; MUD IS TOO SOFT!', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); posts.forEach((c) => (c.visible = false));
      house.visible = true; const s = eio(seg(t, so - 0.6, st + d)); house.position.set(0, lerp(0.5, -1.6, s), 0.6); house.rotation.z = s * 0.25;
      shoot(A.scene, [], V3(0, 0.2, 9.5), V3(0, -0.2, 8.8), V3(0, -0.4, 0), null, k, LOOKS.close, 9);
      blit();
      if (t > so - 0.2) sticker('MUD IS TOO SOFT!', 260, pop(t, so - 0.2), '#8A5A34', 92, -0.03);
    } });
    cue(st, 'whoosh'); cue(so - 0.6, 'bubbles', { dur: 2, gain: 0.6 }); cue(so + 0.6, 'gulp', { gain: 0.7 }); }

  // 4 · they cut down trees and hammered the logs straight down into the mud
  { const st = cut(3), cu = Wd('cut', 3), ha = Wd('hammered', 3);
    add({ id: 'S04', at: st, note: 'a forest: woodcutters chop and trees topple one by one (TIMBER!); then back in the cut-away a worker on a raft hammers a log down into the mud, hit by hit', draw(lt, d, t, blit) {
      if (t < ha - 0.3) {
        Fo.tick(t); const k = eio(clamp(lt / (ha - 0.3 - st)));
        fall.forEach((f, i) => { const p = eio(seg(t, cu + 0.2 + i * 0.4, cu + 0.7 + i * 0.4)); f.rotation.z = p * (i % 2 ? -1.45 : 1.45); });
        cutters.forEach((p, i) => { const sw = (t * 2.2 + i * 0.5) % 1; p.at(i ? 1.0 : -1.0, 0, 0.4); p.set({ mood: 'proud', armR: [sw < 0.5 ? 160 : 60, 20], armL: [sw < 0.5 ? 150 : 60, 20], holdR: AXE, v: 'axe', blink: blink(t, i) }); });
        shoot(Fo.scene, cutters, V3(0.1, 1.8, 7.0), V3(0, 1.8, 6.2), V3(0, 1.4, -1), null, k);
        blit();
        if (t > cu) sticker('TIMBER!', 260, pop(t, cu + 0.6), '#2E7D4A', 110, -0.05);
      } else {
        A.tick(t); const k = eio(clamp((t - ha + 0.3) / (st + d - ha + 0.3))); aReset(); const hits = Math.floor(clamp((t - ha) / 0.45, 0, 5)), sw = (t * 2.2) % 1;
        posts.forEach((c, i) => { c.position.y = i === 11 ? 0.6 - hits * 0.3 : -0.9; });
        raft.visible = worker.group.visible = true; raft.position.set(0.4, 0.42 + Math.sin(t * 2) * 0.03, 0.9); worker.at(0.55, 0.48, 0.9);
        worker.set({ mood: 'proud', armR: [sw < 0.5 ? 160 : 60, 20], armL: [sw < 0.5 ? 150 : 60, 20], holdR: MALLET, v: 'm', sweat: 1, blink: blink(t) });
        shoot(A.scene, [worker], V3(0.6, 1.5, 8.4), V3(0.4, 1.1, 7.8), V3(0.3, 0.5, 0), null, k, LOOKS.close, 7.5);
        blit();
        sticker('…AND HAMMERED THEM DOWN', 260, pop(t, ha - 0.3), '#8A5A34', 74, 0.03);
      }
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(cu + 0.7 + i * 0.4, 'thud', { gain: 0.5 }); for (let i = 0; i < 5; i++) cue(ha + i * 0.45, 'thud', { gain: 0.7 }); }

  // 5 · one church alone stands on more than a million posts
  { const st = cut(4), ch = Wd('church', 4), mi = Wd('million', 4);
    add({ id: 'S05', at: st, note: 'a great white domed church on the canal; beneath it the posts multiply into a dense forest of wood; counter 1,000,000+ POSTS', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); church.visible = true; church.position.set(0, 0.48, -0.3);
      dense.forEach((c, i) => { const q = eob(seg(t, mi - 0.8 + i * 0.02, mi - 0.6 + i * 0.02)); c.visible = q > 0; c.scale.y = Math.max(0.01, q); c.position.y = 0.4 - 1.2 * q; });
      shoot(A.scene, [], V3(0, 2.2, 9.5), V3(0, 0.0, 8.6), V3(0, 1.8, -0.3), V3(0, -0.8, 0), k, LOOKS.field, 9);
      blit();
      if (t > ch - 0.1) counter(t, mi - 0.8, mi + 0.6, 0, 1100000, (n) => `${n.toLocaleString('en-US')} POSTS`, 260, '#8A5A34', 76);
    } });
    cue(st, 'whoosh'); cue(ch, 'sparkle', { dur: 1 }); cue(mi - 0.8, 'slide', { dur: 1.2, gain: 0.4 }); }

  // 6 · no oxygen deep in the mud, so the wood doesn't rot
  { const st = cut(5), cl = Wd('clever', 5), ox = Wd('oxygen,', 5), ro = Wd('rot.', 5);
    add({ id: 'S06', at: st, note: 'deep in the mud: little O₂ bubbles drift down from the water but stop dead at the mud line; a green rot-fungus creeps towards a post, finds no air, and gives up sadly; NO OXYGEN = NO ROT', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset();
      fung.visible = true; const fp = seg(t, ox, ro); fung.position.set(lerp(-2.4, -0.55, eo(fp)), -2.1 - fp * 0.1, 0.4); fung.rotation.z = t > ro ? 0.3 : Math.sin(t * 8) * 0.1;
      shoot(A.scene, [], V3(-0.6, -1.2, 5.6), V3(-0.4, -1.5, 5.0), V3(-0.6, -1.6, 0), null, k, LOOKS.close, 5);
      blit();
      for (let i = 0; i < 9; i++) { const a = ((t * 0.4 + i / 9) % 1), x = 120 + i * 100, y = lerp(300, 820, Math.min(a * 1.4, 1)); ctx.save(); ctx.globalAlpha = 1 - Math.max(0, a * 1.4 - 1) * 2.5; ctx.strokeStyle = '#3C86C8'; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(200,230,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2E5FB0'; ctx.font = '700 24px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('O₂', x, y + 2); ctx.restore(); }
      if (t < ox - 0.2) sticker("HERE'S THE CLEVER PART", 260, pop(t, cl - 0.2), '#2E7D4A', 76, -0.03);
      else sticker('NO OXYGEN = NO ROT', 260, pop(t, ox - 0.2), '#B8322D', 86, 0.03);
    } });
    cue(st, 'whoosh'); cue(ox - 0.2, 'bubbles', { dur: 2, gain: 0.4 }); cue(ro, 'boing', { gain: 0.5 }); }

  // 7 · centuries later, most posts are still holding Venice up
  { const st = cut(6), ce = Wd('Centuries', 6), ho = Wd('holding', 6);
    add({ id: 'S07', at: st, note: 'Venice today: a gondolier rows two happy passengers past the palazzi; below the water the posts still stand firm; STILL HOLDING VENICE UP', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), x = lerp(4, -2, k); aReset();
      gond.visible = true; gond.position.set(x + 0.2, 0.15 + Math.sin(t * 2) * 0.03, 1.15);
      gondolier.group.visible = true; gondolier.at(x + 1.2, 0.55, 1.2); gondolier.set({ mood: 'happy', talk: talk(t, 1) * 0.6, armR: [80, -40], armL: [60, -30], holdR: OAR, v: 'o', blink: blink(t) });
      gp.forEach((p, i) => { p.group.visible = true; p.at(x - 0.6 + i * 0.6, 0.5, 1.2); p.set({ mood: 'laugh', legs: 'sit', armR: i ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(A.scene, [gondolier, ...gp], V3(0.6, 1.2, 9.5), V3(0.2, 0.2, 9.0), V3(0.3, 1.1, 0), V3(0, -0.4, 0), k, LOOKS.field, 8.5);
      blit();
      if (t < ho - 0.3) badge('CENTURIES LATER', 540, 260, pop(t, ce - 0.1), 80);
      else sticker('STILL HOLDING VENICE UP!', 260, pop(t, ho - 0.3), '#2E7D4A', 76, 0.03);
    } });
    cue(st, 'whoosh'); cue(ce - 0.1, 'ding', { gain: 0.5 }); cue(ho - 0.3, 'sparkle', { dur: 1 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip on a Venice canal-side; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      Vc.tick(t); const k = eio(clamp(lt / d));
      vPip.at(-0.5, 0, 1.8); vPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(Vc.scene, [vPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
