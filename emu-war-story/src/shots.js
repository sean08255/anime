// THE GREAT EMU WAR (Tall Tale 3D). People are 2D Toon cut-outs, emus are 2D cut-outs in the same ink style, the
// world is 3D (red outback, wheat field, farmhouse). Mascot PIP appears in the story. Camera moves in every shot.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as PR from './core/props.js';
import { Toon, PROPS, INK } from './core/toon.js';
import * as PA from './core/paper.js';
import { likeSub } from './core/dio.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const talk = (t, on = 1) => (on ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);

// ── the cast ──
const PASSPORT = (g, x, y) => { g.save(); g.translate(x, y - 46); g.rotate(-0.2); g.fillStyle = '#B0282A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-38, -52, 76, 104, 8); g.fill(); g.stroke(); g.fillStyle = '#F2C14E'; g.beginPath(); g.arc(0, -8, 17, 0, 7); g.fill(); g.strokeStyle = '#F2C14E'; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, 28); g.lineTo(20, 28); g.stroke(); g.restore(); };
const LOOK = {
  pip: { body: '#E2C08A', pattern: 'vest', patCol: '#8A5A2B', hat: 'boater', hatCol: '#E9C77A', band: '#B8322D', neck: 'scarf', neckCol: '#B8322D', extra: ['freckles'] },
  soldier: { body: '#7D8450', pattern: 'plain', hat: 'cap', hatCol: '#5E6638', neck: 'collar', neckCol: '#5E6638' },
  commander: { body: '#6E7646', pattern: 'vest', patCol: '#4E5530', hat: 'cap', hatCol: '#3E4428', band: '#B8322D', neck: 'tie', neckCol: '#3E4428', extra: ['mustache'] },
  farmer: { body: '#D96C4A', pattern: 'overalls', patCol: '#3E5FA8', hat: 'boater', hatCol: '#E8C77A', band: '#3E5FA8', extra: ['mustache'] },
};
// paper puppets: the Toon drawing gets a cream card rim + paper fibre every time it is redrawn
class PToon extends Toon { set(st = {}) { const k = this.key; super.set(st); if (this.key !== k) { PA.paperize(this.canvas, { edge: 7 * this.res }); this.tex.needsUpdate = true; } return this; } }
const person = (k, opts) => new PToon({ ...LOOK[k], extra: [...(LOOK[k].extra || [])] }, opts);

// ── emus: 2D ink cut-outs. Textures are drawn once per pose and shared (cheap to animate a whole flock) ──
const ETEX = {};
function drawEmu(g, o) {
  const run = o.mode === 'run' || o.mode === 'march', ph = (o.phase || 0) / 6 * Math.PI * 2, peck = o.mode === 'peck';
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
  const by = 560 + (run ? Math.abs(Math.sin(ph)) * -26 : 0);
  // legs (knee bends backwards like a real emu)
  [0, Math.PI].forEach((off, i) => { const a = run ? Math.sin(ph + off) * 0.55 : 0, hx = 235 + i * 34, hy = by + 70;
    const kx = hx + Math.sin(a) * 150 + 20, ky = hy + Math.cos(a) * 150 * 0.95, fx = kx + Math.sin(a - 0.6) * 160 - 30, fy = Math.min(995, ky + 170);
    g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = '#9A8670'; g.lineWidth = 16; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(fx - 30, fy + 2); g.lineTo(fx + 46, fy + 2); g.stroke(); });
  // body
  g.fillStyle = '#7A6656'; g.beginPath(); g.ellipse(230, by, 170, 118, -0.12, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  g.strokeStyle = 'rgba(31,28,51,0.35)'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(110 + k * 42, by - 70); g.quadraticCurveTo(100 + k * 42, by, 118 + k * 42, by + 60); g.stroke(); }
  // wing (flaps when waving)
  if (o.wing) { g.save(); g.translate(250, by - 40); g.rotate(-1.1 * o.wing); g.fillStyle = '#6A5848'; g.beginPath(); g.ellipse(0, -60, 44, 96, 0.2, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.restore(); }
  // neck + head
  const hx = peck ? 420 : 370, hy = peck ? 720 : 210;
  g.strokeStyle = INK; g.lineWidth = 64; g.beginPath(); g.moveTo(320, by - 50); g.quadraticCurveTo(peck ? 420 : 400, peck ? by + 40 : 380, hx, hy + 30); g.stroke(); g.strokeStyle = '#8FA6B8'; g.lineWidth = 46; g.stroke();
  g.fillStyle = '#6E5F52'; g.beginPath(); g.arc(hx, hy, 58, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  const open = o.eye === 'shock' || o.eye === 'laugh';
  g.fillStyle = '#3E2C1E'; g.beginPath(); g.moveTo(hx + 48, hy - 8); g.lineTo(hx + 128, hy + (open ? -14 : 6)); g.lineTo(hx + 50, hy + 16); g.closePath(); g.fill(); g.stroke();
  if (open) { g.beginPath(); g.moveTo(hx + 50, hy + 22); g.lineTo(hx + 118, hy + 40); g.lineTo(hx + 50, hy + 30); g.closePath(); g.fill(); g.stroke(); }
  if (o.eye === 'happy' || o.eye === 'laugh') { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(hx + 8, hy - 6, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  else { const r = o.eye === 'shock' ? 30 : 24; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx + 8, hy - 10, r, 0, 7); g.fill(); g.lineWidth = 7; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hx + 14, hy - 10, o.eye === 'shock' ? 9 : 12, 0, 7); g.fill(); }
  if (o.helmet) { g.fillStyle = '#6E7A45'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(hx, hy - 24, 66, Math.PI, 0); g.lineTo(hx + 84, hy - 20); g.lineTo(hx - 84, hy - 20); g.closePath(); g.fill(); g.stroke(); }
}
function emuMat(o) {
  const key = JSON.stringify(o); if (ETEX[key]) return ETEX[key];
  const c = document.createElement('canvas'); c.width = 512; c.height = 1024; const g = c.getContext('2d'); g.translate(0, -8); g.scale(0.97, 0.97); g.translate(8, 0); drawEmu(g, o); PA.paperize(c, { edge: 8 });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, toneMapped: false });
  const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  return (ETEX[key] = { m, dm });
}
let BLOB = null;
function blobTex() { if (BLOB) return BLOB; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,0.7)'); gr.addColorStop(1, 'rgba(30,20,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return (BLOB = new THREE.CanvasTexture(c)); }
class Emu {
  constructor(height = 1.75) {
    const H = height / 0.96, Wd = H / 2, geo = new THREE.PlaneGeometry(Wd, H); geo.translate(0, H / 2 - H * (24 / 1024), 0);
    const e = emuMat({ mode: 'stand' }); this.mesh = new THREE.Mesh(geo, e.m); this.mesh.castShadow = true; this.mesh.customDepthMaterial = e.dm;
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(Wd * 1.1, Wd * 0.4), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.5 })); this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.01;
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.group.add(this.pivot, this.blob); this.flip = 1;
  }
  set(o) { const e = emuMat(o); this.mesh.material = e.m; this.mesh.customDepthMaterial = e.dm; return this; }
  dir(d) { this.flip = d; return this; }                      // +1 faces screen-right, -1 faces screen-left
  face(cam) { const p = new THREE.Vector3(); this.group.getWorldPosition(p); this.pivot.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z); this.mesh.scale.x = this.flip; return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
}
const runPose = (t, k, o = {}) => ({ mode: 'run', phase: Math.floor((t * 14 + k * 1.7) % 6), eye: o.eye || 'normal', helmet: o.helmet || false });

// ── 3D builders ──
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
function armyTruck() {
  const g = new THREE.Group(), olive = PA.cardMat('#7A8650'), dark = PA.cardMat('#3A3430'), glass = PA.cardMat('#A9CFE6');
  box(1.9, 0.35, 4.2, PA.cardMat('#58603A'), 0, 0.75, 0, g); box(1.8, 1.0, 1.4, olive, 0, 1.4, 1.35, g); box(1.5, 0.5, 0.05, glass, 0, 1.6, 2.06, g);
  box(1.9, 0.5, 2.6, olive, 0, 1.15, -0.6, g); box(0.08, 0.5, 2.6, olive, -0.95, 1.6, -0.6, g); box(0.08, 0.5, 2.6, olive, 0.95, 1.6, -0.6, g);
  [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.3], [0.95, -1.3]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 16), dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.45, z); w.castShadow = true; g.add(w); });
  const star = box(0.5, 0.5, 0.02, PA.cardMat('#F4EFE4'), 0, 1.45, 2.06, g); star.scale.set(1, 1, 1);
  return g;
}
function flag(col = '#B8322D') { const g = new THREE.Group(); box(0.08, 2.6, 0.08, PA.cardMat('#7A4A2C'), 0, 1.3, 0, g); const f = box(1.0, 0.6, 0.04, PA.cardMat(col), 0.52, 2.25, 0, g); g.cloth = f; return g; }
function dustPuff() { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#F1CFA0'; [[80, 92, 42], [52, 98, 30], [108, 100, 32], [80, 66, 30]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); PA.paperize(c, { edge: 6 }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return () => new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); }
// ── paper drawings (2D, turned into standing card cut-outs by PA.flat) ──
const D = {
  hill: (col, seed, bumps) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); PA.ridge(w, h, seed, bumps).forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill(); },
  tree: (col) => (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(w / 2 - 12, h * 0.5, 24, h * 0.5); g.fillStyle = col; [[0.5, 0.32, 0.36], [0.3, 0.42, 0.24], [0.7, 0.42, 0.25]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(w * 0.42, h * 0.24, w * 0.14, 0, 7); g.fill(); },
  bush: (col) => (g, w, h) => { g.fillStyle = col; [[0.3, 0.62, 0.28], [0.55, 0.45, 0.34], [0.78, 0.66, 0.24]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillRect(w * 0.08, h * 0.7, w * 0.84, h * 0.3); },
  cloud: (col) => (g, w, h) => { g.fillStyle = col; [[0.22, 0.66, 0.2], [0.42, 0.45, 0.27], [0.66, 0.5, 0.22], [0.82, 0.7, 0.15]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.3); },
  fence: (g, w, h) => { g.fillStyle = '#F7F0E0'; for (let x = 0; x <= w - 16; x += 150) { g.beginPath(); g.moveTo(x, h); g.lineTo(x, 14); g.lineTo(x + 8, 0); g.lineTo(x + 16, 14); g.lineTo(x + 16, h); g.fill(); } g.fillRect(0, h * 0.25, w, 14); g.fillRect(0, h * 0.6, w, 14); },
  wheat: (col, seed) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 22) { const k = h * (0.15 + 0.25 * rnd(x + seed)); g.lineTo(x, k + 26); g.lineTo(x + 11, k); } g.lineTo(w, h); g.closePath(); g.fill(); g.fillStyle = 'rgba(120,70,20,0.28)'; for (let x = 8; x < w; x += 22) { const k = h * (0.15 + 0.25 * rnd(x - 8 + seed)); g.beginPath(); g.ellipse(x + 3, k + 18, 5, 12, 0, 0, 7); g.fill(); } },
  stalk: (g, w, h) => { g.strokeStyle = '#C9A35A'; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, h * 0.3); g.stroke(); g.fillStyle = '#E8BE5A'; for (let k = 0; k < 6; k++) { const y = h * 0.08 + k * 26; g.beginPath(); g.ellipse(w / 2 - 12, y + 10, 10, 18, -0.5, 0, 7); g.ellipse(w / 2 + 12, y + 10, 10, 18, 0.5, 0, 7); g.fill(); } },
  house: (g, w, h) => {
    g.fillStyle = '#9E4A3A'; g.fillRect(w * 0.66, h * 0.08, 48, 120);                                         // chimney
    g.fillStyle = '#B5553C'; g.beginPath(); g.moveTo(10, h * 0.46); g.lineTo(w / 2, h * 0.04); g.lineTo(w - 10, h * 0.46); g.closePath(); g.fill();
    g.fillStyle = '#F2E6CF'; g.fillRect(50, h * 0.44, w - 100, h * 0.56);
    g.fillStyle = 'rgba(120,80,40,0.12)'; for (let y = h * 0.5; y < h; y += 26) g.fillRect(50, y, w - 100, 5);   // siding
    g.fillStyle = '#3C6FB6'; g.fillRect(w / 2 - 45, h * 0.66, 90, h * 0.34); g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(w / 2 + 28, h * 0.84, 7, 0, 7); g.fill();
    [[110], [w - 210]].forEach(([x]) => { g.fillStyle = '#FFFFFF'; g.fillRect(x, h * 0.58, 100, 110); g.fillStyle = '#7FB3D8'; g.fillRect(x + 10, h * 0.58 + 10, 80, 90); g.fillStyle = '#FFFFFF'; g.fillRect(x + 46, h * 0.58, 8, 110); g.fillStyle = '#E58A9A'; g.fillRect(x - 4, h * 0.58 + 110, 108, 12); });
    g.fillStyle = '#F7F0E0'; g.font = '700 34px Caladea'; g.textAlign = 'center'; g.fillText('FARM', w / 2, h * 0.38);
  },
  backdrop: (top, hor, sunCol) => (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, hor); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = g.createPattern(PA.fibre(), 'repeat'); g.fillRect(0, 0, w, h); g.fillStyle = sunCol; g.beginPath(); g.arc(w * 0.72, h * 0.42, 46, 0, 7); g.fill(); g.strokeStyle = sunCol; g.lineWidth = 10; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w * 0.72 + Math.cos(a) * 62, h * 0.42 + Math.sin(a) * 62); g.lineTo(w * 0.72 + Math.cos(a) * 84, h * 0.42 + Math.sin(a) * 84); g.stroke(); } },
};
function outback(E, sunset = false) {
  const scene = new THREE.Scene();
  WD.sky(scene, sunset ? { top: '#6A5AA8', horizon: '#F6A07A', ground: '#F6A07A' } : { top: '#7DB5E0', horizon: '#F6E2BE', ground: '#F6E2BE' });
  const sun = WD.sunlight(scene, E, sunset ? { col: '#FFC49A', i: 2.2, pos: [-10, 8, 10], sky: '#D8B8E8', ground: '#7A5040', hemi: 1.3, box: 16, env: 0.1 } : { col: '#FFF1DA', i: 2.4, pos: [8, 12, 8], box: 16, ground: '#C97E4E', hemi: 1.35, env: 0.1 });
  // painted card backdrop with a paper sun
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(520, 260), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; D.backdrop(sunset ? '#6A5AA8' : '#7DB5E0', sunset ? '#F6A07A' : '#F6E2BE', sunset ? '#FFD27A' : '#FFE07A')(c.getContext('2d'), 1024, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), toneMapped: false, fog: false }));
  bd.position.set(0, 100, -150); scene.add(bd);
  // card clouds hung on threads
  [[-30, 20, -95, 14], [22, 27, -105, 18], [58, 17, -85, 11], [-6, 14, -72, 8], [-55, 25, -110, 13]].forEach(([x, y, z, sz], i) => { const c = PA.flat(D.cloud(sunset ? '#FFD0B8' : '#FFFFFF'), 400, 200, sz * 2, { halo: 1.4 }); c.position.set(x, y, z); scene.add(c);
    const th = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 40, 4), new THREE.MeshBasicMaterial({ color: '#EADFC8', transparent: true, opacity: 0.5 })); th.position.set(x, y + sz * 0.55 + 20, z - 0.05); scene.add(th); });
  // card floor
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), PA.cardMat(sunset ? '#D08450' : '#E39A5C', [60, 60])); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 200), PA.cardMat(sunset ? '#E2A274' : '#F0B98A', [2, 60])); road.rotation.x = -Math.PI / 2; road.position.set(-4, 0.012, -40); road.receiveShadow = true; scene.add(road);
  // layered card hills (each layer stands off the one behind it)
  const HL = sunset ? ['#C8644A', '#A84E4A', '#874257', '#6A3E66'] : ['#E07A45', '#CC6038', '#B04E36', '#8E5A6A'];
  [[-42, 9, 1.2, 3], [-62, 15, 2.6, 2], [-88, 24, 4.1, 3], [-120, 34, 0.7, 2]].forEach(([z, h, seed, bumps], i) => { const f = PA.flat(D.hill(HL[i], seed, bumps), 2400, 2400 * h / 230, 230, { halo: 2.2, edge: 10, shadow: false }); f.position.set(0, -1.5, z); scene.add(f); });
  // card trees & bushes
  for (let i = 0; i < 9; i++) { const t = PA.flat(D.tree(i % 2 ? '#5E9A44' : '#4E8A3C'), 300, 420, 2.4 + rnd(i) * 1.2); t.position.set(-34 + rnd(i * 4.1) * 70, 0, -20 - rnd(i * 2.3) * 16); scene.add(t); }
  for (let i = 0; i < 10; i++) { const b = PA.flat(D.bush('#8E9A5A'), 300, 160, 0.9 + rnd(i) * 0.6); b.position.set(-14 + rnd(i * 7) * 12, 0, -4 - rnd(i * 5) * 20); scene.add(b); }
  // the wheat field: rows of card strips
  for (let k = 0; k < 16; k++) { const col = sunset ? ['#D9A04A', '#C98E3E'][k % 2] : ['#EEC762', '#E2B44E'][k % 2]; const w = PA.flat(D.wheat(col, k * 13), 2200, 120, 22, { halo: 0.8, edge: 6 }); w.position.set(13 + (rnd(k) - 0.5) * 0.6, 0, -6.2 - k * 1.45); scene.add(w); }
  // pop-up farmhouse (hinged at its base) and a card fence
  const farm = PA.flat(D.house, 600, 520, 7.5, { halo: 1.6, edge: 12 }); farm.position.set(15, 0, -30); farm.rotation.y = -0.15; scene.add(farm);
  const f = PA.flat(D.fence, 1800, 100, 18, { halo: 0.8, edge: 6 }); f.position.set(10.4, 0, -5.4); scene.add(f);
  return { scene, sun, farm };
}

// ── 2D overlay helpers (drawn after blit) ──
function sticker(text, y, s, col = '#B8322D', size = 96, rot = -0.04) {
  if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(rot); ctx.scale(s, s); size *= 1.05; ctx.font = `700 ${size}px Caladea`; const w = ctx.measureText(text).width + 90, h = size * 1.45;
  const slip = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); for (let x = -w / 2; x <= w / 2; x += 18) ctx.lineTo(x, -h / 2 + (rnd(x * 0.37 + size) - 0.5) * 7); for (let yy = -h / 2; yy <= h / 2; yy += 16) ctx.lineTo(w / 2 + (rnd(yy * 0.53 + w) - 0.5) * 7, yy); for (let x = w / 2; x >= -w / 2; x -= 18) ctx.lineTo(x, h / 2 + (rnd(x * 0.71 + h) - 0.5) * 7); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(50,25,8,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 9; ctx.shadowOffsetY = 14; slip(); ctx.fillStyle = PA.CREAM; ctx.fill(); ctx.restore();
  slip(); ctx.save(); ctx.clip(); ctx.fillStyle = ctx.createPattern(PA.fibre(), 'repeat'); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = col; ctx.globalAlpha = 0.9; ctx.fillRect(-w / 2, -h / 2, 22, h); ctx.restore();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 8, 6);
  ctx.fillStyle = '#C8952F'; ctx.beginPath(); ctx.arc(w / 2 - 26, -h / 2 + 4, 13, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(w / 2 - 30, -h / 2, 5, 0, 7); ctx.fill();
  ctx.restore();
}
const pop = (lt, a) => eob(seg(lt, a, a + 0.18));

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const cam = camera(36);
  const LOOKS = { field: { bloom: 0.1, aperture: 0.0022, maxblur: 0.011 }, wide: { bloom: 0.1, aperture: 0.0011, maxblur: 0.008, fov: 44 } };
  const shoot = (scene, actors, from, to, at, at2, k, look, focus) => {
    if (cam.fov !== (look.fov || 36)) { cam.fov = look.fov || 36; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k)); const tgt = at2 ? mix(at, at2, k) : at; cam.lookAt(tgt);
    actors.forEach((p, i) => { p.face(cam); p.pivot.rotation.z = (rnd((window.STEP || 0) * 7.31 + i * 3.7) - 0.5) * 0.035; }); E.render(scene, cam, { ...look, focus: focus ?? cam.position.distanceTo(tgt) });
  };

  // ── sets ──
  const OB = outback(E); OB.sun.key.target.position.set(0, 0, -3); Object.assign(OB.sun.key.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); OB.sun.key.shadow.camera.updateProjectionMatrix();
  const soldiers = [0, 1, 2].map(() => person('soldier')), commander = person('commander'), farmer = person('farmer'), pip = person('pip');
  const emus = Array.from({ length: 30 }, () => new Emu(1.7));
  const truck = armyTruck(); const puff = dustPuff(); const puffs = Array.from({ length: 10 }, () => { const s = puff(); s.visible = false; OB.scene.add(s); return s; });
  const crateP = new THREE.Group(); box(0.9, 0.9, 0.9, PA.cardMat('#B9844E'), 0, 0.45, 0, crateP); box(0.92, 0.12, 0.92, PA.cardMat('#8E5E34'), 0, 0.7, 0, crateP); OB.scene.add(crateP, truck);
  [...soldiers, commander, farmer, pip, ...emus].forEach((p) => OB.scene.add(p.group));
  const obActors = [...soldiers, commander, farmer, pip, ...emus];
  const hideAll = () => { obActors.forEach((p) => (p.group.visible = false)); truck.visible = false; crateP.visible = false; stalks.forEach((s) => (s.visible = false)); };
  const stalks = []; for (let i = 0; i < 26; i++) { const st = PA.flat(D.stalk, 80, 300, 0.32, { halo: 0.6, edge: 5 }); st.position.set(-1.8 + (i % 9) * 0.45 + rnd(i) * 0.2, 0, -1.4 + Math.floor(i / 9) * 0.6 + rnd(i + 3) * 0.2); st.visible = false; OB.scene.add(st); stalks.push(st); }

  const SN = outback(E, true); SN.sun.key.target.position.set(0, 0, -3);
  const snSoldiers = [0, 1, 2].map(() => person('soldier')), snPip = person('pip'), snEmus = Array.from({ length: 8 }, () => new Emu(1.7));
  const flagP = flag(); flagP.position.set(0.3, 0, -2.4); SN.scene.add(flagP);
  [...snSoldiers, snPip, ...snEmus].forEach((p) => SN.scene.add(p.group));
  const snActors = [...snSoldiers, snPip, ...snEmus];

  // ── 1 · HOOK (0 s): emus charge straight through a line of soldiers; DID YOU KNOW? on top ──
  { const bi = Wd('birds', 0), lo = Wd('lost', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: three soldiers stand guard on the road; emus charge from behind and burst through; soldiers spin dizzy; Pip gasps', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d)), burst = eio(seg(lt, lo - 0.5, lo + 0.2));
      soldiers.forEach((s, i) => { s.group.visible = true; s.at(-4.9 + i * 0.95, 0, 0.2 + (i % 2) * 0.3); s.set({ mood: lt > lo ? 'dizzy' : lt > bi ? 'shock' : 'neutral', armL: lt > bi ? [120, 20] : [10, 0], armR: lt > bi ? [120, 20] : [10, 0], lean: burst * (i % 2 ? 28 : -28), legs: burst > 0.3 ? 'jump' : 'stand', sweat: lt > bi ? 1 : 0, blink: blink(t, i) }); });
      for (let j = 0; j < 7; j++) { const e = emus[j], p = seg(lt, j * 0.12, lo + 0.5 + j * 0.1); e.group.visible = true; e.dir(1).at(-4.6 + (j % 4) * 0.7 - 0.6, 0, lerp(-16 - j * 1.2, 7, p)).set(runPose(t, j, { eye: lt > lo - 0.3 ? 'laugh' : 'normal' })); }
      pip.group.visible = true; pip.at(-2.0, 0, 2.3); pip.set({ mood: lt > lo ? 'shock' : 'worried', armR: [60, -60], holdR: PASSPORT, v: 'pp', armL: lt > bi ? [140, 30] : [20, 0], blink: blink(t, 2) });
      shoot(OB.scene, obActors, V3(-3.6, 1.6, 7.2), V3(-3.7, 1.55, 5.6), V3(-4.3, 1.1, -1), null, k, LOOKS.field);
      blit();
      sticker('DID YOU KNOW?', 250, pop(lt, 0), '#B8322D', 92);
      if (lt > bi - 0.1) sticker('ARMY vs BIRDS', 430, pop(lt, bi - 0.1), INK, 76, 0.03);
      if (lt > lo - 0.1) sticker('…AND LOST?!', 600, pop(lt, lo - 0.1), '#B8322D', 96);
    } });
    cue(0, 'slam', { gain: 0.8 }); cue(0.05, 'slide', { dur: 3, gain: 0.35 }); cue(bi - 0.1, 'pop'); cue(lo - 0.15, 'slam', { gain: 0.8 }); cue(lo + 0.05, 'boing', { gain: 0.6 }); }

  // ── 2 · 1932: twenty thousand emus storm the farms (crane over the wheat toward the red hills) ──
  { const st = cut(1), tw = Wd('twenty', 1), sto = Wd('stormed', 1);
    add({ id: 'S02', at: st, note: '1932: crane up over the wheat field — a big flock of emus pours over the red hills toward the farms; counter 20,000 EMUS', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d)); OB.farm.rotation.x = -(1 - eob(seg(lt, 0.15, 0.75))) * Math.PI / 2;
      emus.forEach((e, j) => { const p = seg(t, st + rnd(j) * 1.4, st + rnd(j) * 1.4 + 3.4); e.group.visible = true; e.dir(-1).at(lerp(22 + rnd(j + 4) * 12, 2 + rnd(j + 9) * 18, eo(p)), 0, lerp(-40 - rnd(j) * 10, -8 - rnd(j + 2) * 14, eo(p))).set(runPose(t, j)); });
      shoot(OB.scene, obActors, V3(-2, 3.0, 8), V3(-1, 7.5, 6), V3(6, 2.5, -14), V3(10, 0.5, -18), k, LOOKS.wide);
      blit();
      ctx.save(); const rs = pop(lt, 0.05); if (rs > 0) { ctx.translate(540, 250); ctx.scale(rs, rs); ctx.fillStyle = '#E2B33C'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-170, -70, 340, 140, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.font = '700 100px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1932', 0, 8); } ctx.restore();
      if (t > tw - 0.2) sticker(`${Math.round(20000 * eo(seg(t, tw - 0.2, sto + 0.6))).toLocaleString('en-US')} EMUS`, 450, pop(t, tw - 0.2), '#B8322D', 84, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'ding', { gain: 0.6 }); cue(tw - 0.2, 'slide', { dur: 2, gain: 0.5 }); cue(sto, 'thud', { gain: 0.7 }); }

  // ── 3 · eating and trampling the farmers' wheat ──
  { const st = cut(2), ea = Wd('eating', 2), tr = Wd('trampling', 2);
    add({ id: 'S03', at: st, note: 'close in the wheat: emus peck and stomp, stalks fall over one by one; the farmer throws up his arms', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d));
      stalks.forEach((s, i) => { s.visible = true; const f = eio(clamp((t - tr + 0.1 - (i % 9) * 0.05) / 0.25)); s.rotation.z = f * 1.45 * (i % 2 ? 1 : -1); s.rotation.x = f * 0.3; });
      for (let j = 0; j < 3; j++) { const e = emus[j]; e.group.visible = true; const pk = Math.sin(t * 9 + j * 2) > 0.2; e.dir(j % 2 ? -1 : 1).at(-1.2 + j * 1.1, 0, -1.0 + (j % 2) * 0.5).set(t > tr ? runPose(t * 0.6, j, { eye: 'happy' }) : { mode: pk ? 'peck' : 'stand', eye: 'happy' }); }
      farmer.group.visible = true; farmer.at(0.55, 0, -3.0); farmer.set({ mood: t > tr ? 'angry' : 'shock', armL: [150 + Math.sin(t * 9) * 12, 20], armR: [150 - Math.sin(t * 9) * 12, 20], sweat: 1, legs: Math.sin(t * 8) > 0.6 ? 'jump' : 'stand' });
      shoot(OB.scene, obActors, V3(0.2, 1.3, 4.2), V3(0.4, 1.25, 3.3), V3(0.3, 0.9, -0.8), null, k, LOOKS.field);
      blit();
      if (t > ea - 0.1) sticker('CHOMP!', 300, pop(t, ea - 0.1), '#C9603F', 110, -0.08);
      if (t > tr - 0.1) sticker('STOMP!', 470, pop(t, tr - 0.1), '#B8322D', 110, 0.06);
    } });
    cue(st, 'whoosh'); cue(ea - 0.1, 'pop'); for (let k = 0; k < 3; k++) cue(ea + k * 0.22, 'plop', { gain: 0.6 }); cue(tr - 0.1, 'thud'); for (let k = 0; k < 4; k++) cue(tr + k * 0.15, 'tock', { gain: 0.6 }); }

  // ── 4 · so the army was called in ──
  { const st = cut(3), ar = Wd('army', 3);
    add({ id: 'S04', at: st, note: 'the army truck rumbles down the dirt road with three soldiers standing in the back; Pip salutes in front; CALL THE ARMY!', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d)), z = lerp(-26, -4, eo(clamp(lt / (d * 0.85))));
      truck.visible = true; truck.position.set(-4, 0, z); truck.rotation.set(0, 0, Math.sin(t * 12) * 0.015);
      soldiers.forEach((s, i) => { s.group.visible = true; s.at(-4.5 + i * 0.5, 1.4, z - 0.4 - i * 0.6); s.set({ mood: 'proud', armR: i === 1 ? [150, 0] : [20, 0], blink: blink(t, i) }); });
      pip.group.visible = true; pip.at(-1.5, 0, 1.4); pip.set({ mood: 'happy', armR: [150, -110], armL: [20, 0], holdL: PASSPORT, v: 'pp2' });
      puffs.forEach((p, i) => { p.visible = true; const a = ((t * 1.6 + i / puffs.length) % 1); p.position.set(-4 + (rnd(i) - 0.5) * 1.6, 0.4 + a * 0.8, z - 2.2 - a * 3); p.scale.setScalar(0.8 + a * 2.2); p.material.opacity = 1 - a; });
      shoot(OB.scene, obActors, V3(0.8, 1.5, 6.5), V3(0.2, 1.6, 5.4), V3(-3.6, 1.4, -6), V3(-3.4, 1.4, -3), k, LOOKS.field);
      puffs.forEach((p) => (p.visible = false));
      blit();
      sticker('CALL THE ARMY!', 320, pop(t, ar - 0.15), '#4E5530', 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 1.2, gain: 0.6 }); cue(ar, 'ding', { gain: 0.7 }); }

  // ── 5 · TWIST: the emus split into small groups and run at 50 km/h ──
  { const st = cut(4), sp = Wd('split', 4), fi = Wd('fifty', 4);
    add({ id: 'S05', at: st, note: 'TWIST, high wide shot: the flock bursts into four groups racing every direction; the soldiers in the middle spin around dizzy; a speedometer swings to 50 KM/H', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d)), sx = eio(seg(t, sp - 0.15, sp + 1.2));
      soldiers.forEach((s, i) => { s.group.visible = true; s.at(-1 + i * 1.0, 0, -2 + (i % 2) * 0.6); s.set({ mood: sx > 0.2 ? 'dizzy' : 'worried', armL: [90, 40], armR: [90, 40], lean: Math.sin(t * 6 + i) * 18 * sx, sweat: 1 }); });
      for (let j = 0; j < 16; j++) { const gi = j % 4, ang = [0.6, 2.2, 3.8, 5.3][gi] + (rnd(j) - 0.5) * 0.4, r = 1.8 + rnd(j + 1) * 1.6 + sx * 4.5; const e = emus[j]; e.group.visible = true; const x = Math.cos(ang) * r, z = -2 + Math.sin(ang) * r * 0.8; e.dir(Math.cos(ang) > 0 ? 1 : -1).at(x, 0, z).set(sx > 0 ? runPose(t, j, { eye: 'laugh' }) : { mode: 'stand', eye: 'normal' }); }
      shoot(OB.scene, obActors, V3(0.5, 7.5, 11), V3(0.2, 9.0, 12.5), V3(0, 0.5, -2), null, k, LOOKS.wide, 13);
      blit();
      sticker('THEY SPLIT UP!', 290, pop(t, sp - 0.15), '#B8322D', 92);
      const gq = pop(t, fi - 0.5); if (gq > 0) { ctx.save(); ctx.translate(540, 640); ctx.scale(gq * 0.75, gq * 0.75); ctx.fillStyle = '#FFFDF4'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 200, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let n = 0; n <= 10; n++) { const a = Math.PI + n / 10 * Math.PI; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 160, Math.sin(a) * 160); ctx.lineTo(Math.cos(a) * 188, Math.sin(a) * 188); ctx.stroke(); } const na = Math.PI + eob(seg(t, fi - 0.3, fi + 0.2)) * Math.PI * 0.82; ctx.strokeStyle = '#B8322D'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(na) * 165, Math.sin(na) * 165); ctx.stroke(); ctx.fillStyle = '#B8322D'; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill(); ctx.restore(); sticker('50 KM/H', 720, gq, INK, 70, 0.03); }
    } });
    cue(st, 'whoosh'); cue(sp - 0.1, 'slam', { gain: 0.7 }); for (let k = 0; k < 6; k++) cue(sp + 0.1 + k * 0.14, 'pop', { gain: 0.3 }); cue(fi - 0.3, 'zip', { gain: 0.6 }); }

  // ── 6 · the trucks couldn't keep up (tracking shot alongside) ──
  { const st = cut(5), ke = Wd('keep', 5);
    add({ id: 'S06', at: st, note: 'tracking shot beside the bouncing truck across rough ground; dizzy soldiers hang on; the emus pull further and further ahead', draw(lt, d, t, blit) {
      hideAll(); const z = 2 - lt * 6, bump = Math.abs(Math.sin(t * 11)) * 0.2;
      truck.visible = true; truck.position.set(-4, bump, z); truck.rotation.set(Math.sin(t * 9) * 0.04, Math.PI, Math.sin(t * 13) * 0.05);
      soldiers.forEach((s, i) => { s.group.visible = true; s.at(-4.55 + i * 0.55, 1.3 + bump, z + 1.2 + (i % 2) * 0.35); s.set({ mood: 'dizzy', armL: [150, 30], armR: [40, 0], lean: Math.sin(t * 10 + i) * 14, sweat: 1 }); });
      for (let j = 0; j < 4; j++) { const e = emus[j]; e.group.visible = true; e.dir(j % 2 ? 1 : -1).at(-4 + (j - 1.5) * 0.8, 0, z - 4 - lt * (3 + j * 0.6) - j * 0.7).set(runPose(t, j, { eye: 'happy' })); }
      shoot(OB.scene, obActors, V3(-3.4, 5.6, z + 11), V3(-3.6, 5.0, z + 10), V3(-4, 0.4, z - 7), null, clamp(lt / d), LOOKS.field);
      blit();
      sticker("CAN'T KEEP UP!", 330, pop(t, ke - 0.15), '#4E5530', 88, 0.04);
    } });
    cue(st, 'whoosh'); for (let k = 0; k < 7; k++) cue(st + k * 0.22, 'thud', { gain: 0.25 }); cue(ke, 'boing', { gain: 0.5 }); }

  // ── 7 · after about a month, the soldiers went home (sunset) ──
  { const st = cut(6), mo = Wd('month', 6), ho = Wd('home', 6);
    add({ id: 'S07', at: st, note: 'pink sunset: the soldiers trudge off down the road; in front, emus wave their wings goodbye; calendar NOV → DEC; BYE, ARMY!', draw(lt, d, t, blit) {
      snActors.forEach((p) => (p.group.visible = false)); snPip.group.visible = false; flagP.visible = false; const k = eio(clamp(lt / d)), wk = eio(seg(t, ho - 0.9, st + d));
      snSoldiers.forEach((s, i) => { s.group.visible = true; s.at(-0.6 + i * 0.6, 0, lerp(-3, -12, wk) - i * 0.5); s.set({ mood: 'sad', legs: wk > 0 ? 'walk' : 'stand', phase: t * 6 + i, armL: [10, 0], armR: [10, 0] }); });
      for (let j = 0; j < 3; j++) { const e = snEmus[j]; e.group.visible = true; e.dir(j === 1 ? 1 : -1).at([-0.95, 0.95, 0.15][j], 0, [1.6, 1.4, -0.6][j]).set({ mode: 'stand', eye: 'happy', wing: Math.sin(t * 9 + j) > 0 ? 1 : 0.3 }); }
      shoot(SN.scene, snActors, V3(0.3, 1.6, 8.2), V3(0.1, 1.7, 7.2), V3(0, 1.1, -2), null, k, LOOKS.field);
      blit();
      const fl = seg(t, mo - 0.35, mo); ctx.save(); ctx.translate(850, 600); const cs = pop(lt, 0.05) * 0.85; ctx.scale(cs, cs); ctx.fillStyle = '#FFFDF4'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-150, -190, 300, 380, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B8322D'; ctx.beginPath(); ctx.roundRect(-150, -190, 300, 90, [14, 14, 0, 0]); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFDF4'; ctx.font = '700 56px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(fl < 1 ? 'NOV' : 'DEC', 0, -142); ctx.fillStyle = INK; ctx.font = '700 150px Caladea'; ctx.save(); ctx.scale(1, fl < 1 ? 1 - fl * 0.9 : 1); ctx.fillText(fl < 1 ? '2' : '10', 0, 50); ctx.restore(); ctx.restore();
      if (t > ho - 0.15) sticker('BYE, ARMY!', 300, pop(t, ho - 0.15), '#B8322D', 96, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.35, 'zip', { gain: 0.5 }); cue(ho, 'boing', { gain: 0.5 }); }

  // ── 8 · the commander said they'd make great soldiers — emus in helmets march past ──
  { const st = cut(7), co = Wd('commander', 7), gr = Wd('great', 7);
    add({ id: 'S08', at: st, note: 'the commander on a crate gives a speech; on "great soldiers" a line of emus in army helmets marches past behind him; Pip laughs', draw(lt, d, t, blit) {
      hideAll(); const k = eio(clamp(lt / d));
      crateP.visible = true; crateP.position.set(-0.3, 0, -1.2); commander.group.visible = true; commander.at(-0.3, 0.9, -1.2); commander.set({ mood: t > gr ? 'shock' : 'proud', talk: talk(t, t < gr + 0.6), armR: [120 + Math.sin(t * 5) * 10, 10], armL: [20, 0], blink: blink(t) });
      if (t > gr - 0.5) for (let j = 0; j < 5; j++) { const e = emus[j]; e.group.visible = true; e.dir(-1).at(lerp(2.2 + j * 1.0, -3.2 + j * 1.0, clamp((t - gr + 0.5) / 2.2)), 0, 0.6).set({ mode: 'march', phase: Math.floor((t * 10 + j) % 6), eye: 'happy', helmet: true }); }
      pip.group.visible = true; pip.at(0.75, 0, 2.6); pip.set({ mood: t > gr ? 'laugh' : 'happy', armL: [40, -30], armR: [60, -80], holdR: PASSPORT, v: 'pp3', bob: t > gr ? Math.abs(Math.sin(t * 12)) * 8 : 0 });
      shoot(OB.scene, obActors, V3(0.4, 1.7, 9.0), V3(0.2, 1.8, 8.0), V3(0, 1.5, -1.5), null, k, LOOKS.field);
      blit();
      const bq = pop(t, co); if (bq > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(bq, bq); ctx.fillStyle = '#FFFDF4'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-330, -110, 660, 220, 40); ctx.moveTo(-140, 108); ctx.lineTo(-210, 200); ctx.lineTo(-40, 108); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.font = '700 58px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText("They'd make", 0, -40); ctx.fillStyle = '#B8322D'; ctx.fillText('GREAT SOLDIERS!', 0, 40); ctx.restore(); }
    } });
    cue(st, 'whoosh'); cue(co, 'pop'); for (let k = 0; k < 8; k++) cue(gr - 0.4 + k * 0.25, 'tock', { gain: 0.5 }); }

  // ── 9 · PAYOFF: the Great Emu War (sunset victory party; loops back to the hook) ──
  { const st = cut(8), ge = Wd('great', 8);
    add({ id: 'S09', at: st, note: 'PAYOFF: pink sunset, emus jump around a red victory flag; Pip laughs in front; THE GREAT EMU WAR slams; comment prompt', draw(lt, d, t, blit) {
      snActors.forEach((p) => (p.group.visible = false)); const k = eio(clamp(lt / d));
      flagP.visible = true; flagP.cloth.rotation.y = Math.sin(t * 6) * 0.25;
      snEmus.forEach((e, j) => { const a = j / snEmus.length * Math.PI * 2 + t * 0.6; e.group.visible = true; const hop = Math.abs(Math.sin(t * 7 + j)) * 0.35; e.dir(Math.sin(a) > 0 ? -1 : 1).at(0.3 + Math.cos(a) * 2.4, hop, -2.4 + Math.sin(a) * 1.4).set({ mode: 'stand', eye: 'laugh', wing: Math.sin(t * 10 + j) > 0 ? 1 : 0.4, helmet: j % 2 === 0 }); });
      snPip.group.visible = true; snPip.at(0.7, 0, 3.0); snPip.set({ mood: 'laugh', armL: [150, 20], armR: [70, -60], holdR: PASSPORT, v: 'pp4', bob: Math.abs(Math.sin(t * 12)) * 10 });
      shoot(SN.scene, snActors, V3(0.6, 1.6, 8.6), V3(0.5, 2.2, 7.8), V3(0.3, 1.2, -2), null, k, LOOKS.field);
      blit();
      sticker('THE GREAT EMU WAR', 330, pop(t, ge - 0.2), '#B8322D', 82, -0.03);
    } });
    cue(st, 'whoosh'); cue(ge - 0.2, 'slam', { gain: 0.8 }); cue(ge, 'sparkle', { dur: 1.4 }); }

  // ── 10 · CTA: want more? like & subscribe ──
  const LS = likeSub(SN.scene, -0.5, 0, 1.8);
  { const st = cut(9), mo = Wd('more', 9), li = Wd('Like', 9), su = Wd('subscribe!', 9);
    add({ id: 'S10', at: st, note: 'CTA: Pip at sunset by the victory flag; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      snActors.forEach((p) => (p.group.visible = false)); flagP.visible = true; flagP.cloth.rotation.y = Math.sin(t * 6) * 0.25; const k = eio(clamp(lt / d));
      snPip.group.visible = true; snPip.at(-0.5, 0, 1.8); snPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      cam.fov = 36; cam.updateProjectionMatrix(); cam.position.copy(mix(V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), k)); cam.lookAt(V3(0.15, 2.6, -0.5)); snPip.face(cam); E.render(SN.scene, cam, { bloom: 0.1, aperture: 0.0022, maxblur: 0.011, focus: 7.5 });
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
