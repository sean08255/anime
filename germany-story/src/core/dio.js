// PAPER DIORAMA STAGE KIT (shared by every Paper Passport diorama video).
//   const ST = stage(E, { sky, sunCol, moon, stars, ground, road, hills, peaks, clouds, trees, bushes, sea, light })
//   ST.scene · ST.sun · ST.tick(t) (bobs the sea, sways clouds) · ST.put(obj, x, y, z, ry)
//   F(draw, pxW, pxH, metresW, opts)  -> a standing card cut-out (base at y = 0) from any 2D drawing
//   D.*  ready-made drawings: tree palm pine cypress bush cloud fence house building tower peak wave boat flag sign heart star
//   person(look) / PIP  -> paper-puppet Toons (cream rim + fibre), redrawn only when the pose changes
//   rig(E) -> { cam, shoot(scene, actors, from, to, at, at2, k, look, focus), LOOKS }   (adds the stop-motion "boil")
//   overlays (2D, after blit): sticker · badge · bubble · counter · cta · pop
import * as THREE from 'three';
import { ctx, clamp, seg, eob } from './lib.js';
import { camera } from './engine.js';
import * as WD from './world.js';
import { Toon, INK } from './toon.js';
import * as PA from './paper.js';

export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const mix = (a, b, k) => a.clone().lerp(b, k);
export const talk = (t, on = 1) => (on ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0);
export const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
export const pop = (lt, a) => eob(seg(lt, a, a + 0.18));
export const F = (draw, pxW, pxH, mW, o) => PA.flat(draw, pxW, pxH, mW, o);
export { PA, INK };

// ── paper puppets ──
export class PToon extends Toon { set(st = {}) { const k = this.key; super.set(st); if (this.key !== k) { PA.paperize(this.canvas, { edge: 7 * this.res }); this.tex.needsUpdate = true; } return this; } }
export const PASSPORT = (g, x, y) => { g.save(); g.translate(x, y - 46); g.rotate(-0.2); g.fillStyle = '#B0282A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-38, -52, 76, 104, 8); g.fill(); g.stroke(); g.fillStyle = '#F2C14E'; g.beginPath(); g.arc(0, -8, 17, 0, 7); g.fill(); g.strokeStyle = '#F2C14E'; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, 28); g.lineTo(20, 28); g.stroke(); g.restore(); };
export const PIP = { body: '#E2C08A', pattern: 'vest', patCol: '#8A5A2B', hat: 'boater', hatCol: '#E9C77A', band: '#D2312E', neck: 'scarf', neckCol: '#D2312E', extra: ['freckles'] };
export const person = (look, opts) => new PToon({ ...look, extra: [...(look.extra || [])] }, opts);
/** Pip's default pose with the red passport (pass extra state to override) */
export const pipSt = (t, mood = 'happy', o = {}) => ({ mood, armR: [60, -60], holdR: PASSPORT, v: 'pp', armL: [20, 0], blink: blink(t, 2), ...o });

// ── drawings (2D, px). Each is a function (g, w, h) or a factory returning one. ──
const circ = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
export const D = {
  tree: (col = '#5E9A44') => (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(w / 2 - 12, h * 0.5, 24, h * 0.5); g.fillStyle = col; [[0.5, 0.32, 0.36], [0.3, 0.42, 0.24], [0.7, 0.42, 0.25]].forEach(([x, y, r]) => circ(g, w * x, h * y, w * r)); g.fillStyle = 'rgba(255,255,255,0.18)'; circ(g, w * 0.42, h * 0.24, w * 0.14); },
  palm: (col = '#4E9A3C') => (g, w, h) => { g.strokeStyle = '#8A5A2B'; g.lineWidth = 22; g.beginPath(); g.moveTo(w * 0.5, h); g.quadraticCurveTo(w * 0.42, h * 0.55, w * 0.55, h * 0.18); g.stroke(); g.fillStyle = col; for (let k = 0; k < 7; k++) { const a = -Math.PI + k / 6 * Math.PI; g.save(); g.translate(w * 0.55, h * 0.18); g.rotate(a); g.beginPath(); g.ellipse(w * 0.22, 0, w * 0.24, 22, 0.25, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#7A4A2C'; circ(g, w * 0.52, h * 0.22, 14); circ(g, w * 0.6, h * 0.23, 13); },
  pine: (col = '#3F7A44', snow = false) => (g, w, h) => { g.fillStyle = '#6A4028'; g.fillRect(w / 2 - 10, h * 0.85, 20, h * 0.15); for (let k = 0; k < 3; k++) { g.fillStyle = col; const y0 = h * (0.05 + k * 0.25), y1 = h * (0.45 + k * 0.2), hw = w * (0.25 + k * 0.12); g.beginPath(); g.moveTo(w / 2, y0); g.lineTo(w / 2 + hw, y1); g.lineTo(w / 2 - hw, y1); g.closePath(); g.fill(); if (snow) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(w / 2, y0); g.lineTo(w / 2 + hw * 0.35, y0 + (y1 - y0) * 0.35); g.lineTo(w / 2 - hw * 0.35, y0 + (y1 - y0) * 0.35); g.closePath(); g.fill(); } } },
  cypress: (col = '#3F6E3A') => (g, w, h) => { g.fillStyle = '#6A4028'; g.fillRect(w / 2 - 8, h * 0.9, 16, h * 0.1); g.fillStyle = col; g.beginPath(); g.ellipse(w / 2, h * 0.47, w * 0.3, h * 0.45, 0, 0, 7); g.fill(); },
  bush: (col = '#8E9A5A') => (g, w, h) => { g.fillStyle = col; [[0.3, 0.62, 0.28], [0.55, 0.45, 0.34], [0.78, 0.66, 0.24]].forEach(([x, y, r]) => circ(g, w * x, h * y, w * r)); g.fillRect(w * 0.08, h * 0.7, w * 0.84, h * 0.3); },
  cloud: (col = '#FFFFFF') => (g, w, h) => { g.fillStyle = col; [[0.22, 0.66, 0.2], [0.42, 0.45, 0.27], [0.66, 0.5, 0.22], [0.82, 0.7, 0.15]].forEach(([x, y, r]) => circ(g, w * x, h * y, w * r)); g.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.3); },
  fence: (col = '#F7F0E0') => (g, w, h) => { g.fillStyle = col; for (let x = 0; x <= w - 16; x += 150) { g.beginPath(); g.moveTo(x, h); g.lineTo(x, 14); g.lineTo(x + 8, 0); g.lineTo(x + 16, 14); g.lineTo(x + 16, h); g.fill(); } g.fillRect(0, h * 0.25, w, 14); g.fillRect(0, h * 0.6, w, 14); },
  /** simple cottage: { wall, roof, door, label } */
  house: ({ wall = '#F2E6CF', roof = '#B5553C', door = '#3C6FB6', label = '', chimney = true } = {}) => (g, w, h) => {
    if (chimney) { g.fillStyle = '#9E4A3A'; g.fillRect(w * 0.66, h * 0.08, w * 0.08, h * 0.23); }
    g.fillStyle = roof; g.beginPath(); g.moveTo(w * 0.02, h * 0.46); g.lineTo(w / 2, h * 0.04); g.lineTo(w * 0.98, h * 0.46); g.closePath(); g.fill();
    g.fillStyle = wall; g.fillRect(w * 0.08, h * 0.44, w * 0.84, h * 0.56); g.fillStyle = 'rgba(120,80,40,0.12)'; for (let y = h * 0.5; y < h; y += 26) g.fillRect(w * 0.08, y, w * 0.84, 5);
    g.fillStyle = door; g.fillRect(w / 2 - w * 0.075, h * 0.66, w * 0.15, h * 0.34);
    [w * 0.18, w * 0.65].forEach((x) => { g.fillStyle = '#FFFFFF'; g.fillRect(x, h * 0.58, w * 0.17, h * 0.2); g.fillStyle = '#7FB3D8'; g.fillRect(x + 8, h * 0.58 + 8, w * 0.17 - 16, h * 0.2 - 16); });
    if (label) { g.fillStyle = '#F7F0E0'; g.font = `700 ${Math.round(w * 0.06)}px Caladea`; g.textAlign = 'center'; g.fillText(label, w / 2, h * 0.38); }
  },
  /** a block building with window grid: { col, win, rows, cols, roof: 'flat'|'gable'|'step', trim } */
  building: ({ col = '#D9C7A8', win = '#3E5F7A', rows = 4, cols = 3, roof = 'flat', trim = '#F7F0E0', roofCol = '#8A4A3A' } = {}) => (g, w, h) => {
    const top = roof === 'flat' ? 0 : h * 0.16;
    if (roof === 'gable') { g.fillStyle = roofCol; g.beginPath(); g.moveTo(0, top); g.lineTo(w / 2, 0); g.lineTo(w, top); g.closePath(); g.fill(); }
    if (roof === 'step') { g.fillStyle = col; const n = 4; for (let k = 0; k < n; k++) { const sw = w * (1 - k / n) , sx = (w - sw) / 2; g.fillRect(sx, top - (k + 1) * top / n, sw, top / n + 1); } }
    g.fillStyle = col; g.fillRect(0, top, w, h - top); g.fillStyle = trim; g.fillRect(0, top, w, 10);
    const cw = w / cols, rh = (h - top - 20) / rows; g.fillStyle = win;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) g.fillRect(c * cw + cw * 0.25, top + 22 + r * rh + rh * 0.15, cw * 0.5, rh * 0.6);
  },
  /** a mountain / volcano: { col, snow, w } (snow cap fraction 0..1) */
  peak: ({ col = '#7C8AA8', snow = 0.3, snowCol = '#FFFFFF' } = {}) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.42, h * 0.04); g.lineTo(w * 0.58, h * 0.04); g.lineTo(w, h); g.closePath(); g.fill(); if (snow) { g.fillStyle = snowCol; g.beginPath(); g.moveTo(w * 0.42 - w * 0.42 * snow, h * 0.04 + h * snow); for (let k = 0; k <= 6; k++) g.lineTo(w * (0.42 - 0.42 * snow) + k / 6 * w * (0.16 + 0.84 * snow), h * 0.04 + h * snow * (k % 2 ? 0.7 : 1)); g.lineTo(w * 0.58, h * 0.04); g.lineTo(w * 0.42, h * 0.04); g.closePath(); g.fill(); } },
  /** a strip of sea with wavy top */
  wave: (col = '#4F93C8', seed = 0) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, h * 0.3 + Math.sin(x / 60 + seed) * h * 0.18); g.lineTo(w, h); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 6; g.beginPath(); for (let x = 0; x <= w; x += 10) g.lineTo(x, h * 0.42 + Math.sin(x / 60 + seed) * h * 0.18); g.stroke(); },
  boat: ({ hull = '#8A4A2C', sail = '#F7F0E0', sail2 = null } = {}) => (g, w, h) => { g.fillStyle = hull; g.beginPath(); g.moveTo(0, h * 0.72); g.lineTo(w, h * 0.72); g.lineTo(w * 0.82, h); g.lineTo(w * 0.18, h); g.closePath(); g.fill(); g.fillStyle = '#5A3A22'; g.fillRect(w * 0.48, h * 0.05, 10, h * 0.67); g.fillStyle = sail; g.beginPath(); g.moveTo(w * 0.5, h * 0.06); g.lineTo(w * 0.86, h * 0.64); g.lineTo(w * 0.5, h * 0.64); g.closePath(); g.fill(); if (sail2) { g.fillStyle = sail2; g.beginPath(); g.moveTo(w * 0.47, h * 0.16); g.lineTo(w * 0.18, h * 0.64); g.lineTo(w * 0.47, h * 0.64); g.closePath(); g.fill(); } },
  /** a flag on a pole. cols = stripe colours; vertical stripes if vert. draw(g, x, y, w, h) adds an emblem */
  flag: (cols, { vert = false, emblem = null } = {}) => (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(0, 0, 12, h); const fw = w - 14, fh = h * 0.42; cols.forEach((c, i) => { g.fillStyle = c; if (vert) g.fillRect(14 + i * fw / cols.length, 6, fw / cols.length + 1, fh); else g.fillRect(14, 6 + i * fh / cols.length, fw, fh / cols.length + 1); }); if (emblem) emblem(g, 14, 6, fw, fh); },
  sign: (text, { bg = '#2E4E3F', fg = '#F2D37A', post = true } = {}) => (g, w, h) => { if (post) { g.fillStyle = '#7A4A2C'; g.fillRect(w / 2 - 10, h * 0.5, 20, h * 0.5); } g.fillStyle = bg; g.fillRect(0, 0, w, h * 0.5); g.fillStyle = fg; g.font = `700 ${Math.round(h * 0.26)}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.26); },
  heart: (col = '#D2312E') => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(w / 2, h); g.bezierCurveTo(-w * 0.1, h * 0.55, w * 0.1, -h * 0.1, w / 2, h * 0.28); g.bezierCurveTo(w * 0.9, -h * 0.1, w * 1.1, h * 0.55, w / 2, h); g.fill(); },
  star: (col = '#F2C14E') => (g, w, h) => { g.fillStyle = col; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? w * 0.22 : w * 0.5; g.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } g.closePath(); g.fill(); },
  hill: (col, seed, bumps) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); PA.ridge(w, h, seed, bumps).forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill(); },
  /** any filled polygon (px points) in one colour; extra(g) draws details on top */
  shape: (pts, col, extra) => (g) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); if (extra) extra(g); },
};

// ── the stage ──
const LIGHT = {
  day: { col: '#FFF1DA', i: 2.4, pos: [8, 12, 8], hemi: 1.35, sky: '#CFE6FF' },
  sunset: { col: '#FFC49A', i: 2.2, pos: [-10, 8, 10], hemi: 1.3, sky: '#D8B8E8' },
  night: { col: '#AFC4FF', i: 1.3, pos: [-6, 10, 8], hemi: 0.9, sky: '#5A6AA8' },
  indoor: { col: '#FFE2B8', i: 2.0, pos: [3, 8, 8], hemi: 1.4, sky: '#FFF0D8' },
};
export function stage(E, o = {}) {
  const { sky = ['#7DB5E0', '#F6E2BE'], sunCol = '#FFE07A', moon = false, stars = false, ground = '#9CC46A', road = null, hills = ['#8CC063', '#6FA552', '#5A8C4A', '#7E8FA8'],
    peaks = null, clouds = '#FFFFFF', trees = { n: 8, kind: 'tree', cols: ['#5E9A44', '#4E8A3C'] }, bushes = 8, sea = null, light = 'day', backdropZ = -150 } = o;
  const scene = new THREE.Scene(); const L = LIGHT[light] || LIGHT.day; const ticks = [];
  WD.sky(scene, { top: sky[0], horizon: sky[1], ground: sky[1] });
  const sun = WD.sunlight(scene, E, { col: L.col, i: L.i, pos: L.pos, sky: L.sky, ground: ground, hemi: L.hemi, box: 16, env: 0.1 });
  sun.key.target.position.set(0, 0, -3); Object.assign(sun.key.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sun.key.shadow.camera.updateProjectionMatrix();
  // painted card backdrop (gradient + fibre + paper sun / moon / stars)
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); g.fillStyle = g.createPattern(PA.fibre(), 'repeat'); g.fillRect(0, 0, 1024, 512);
  if (stars) for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(255,244,200,${0.5 + rnd(k) * 0.5})`; D.star('#FFF4C8'); const x = rnd(k * 3.1) * 1024, y = rnd(k * 7.7) * 300, r = 3 + rnd(k) * 5; g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }
  if (moon) { g.fillStyle = '#FFF1C8'; circ(g, 760, 150, 46); g.fillStyle = sky[0]; circ(g, 780, 138, 40); }
  else if (sunCol) { g.fillStyle = sunCol; circ(g, 740, 215, 46); g.strokeStyle = sunCol; g.lineWidth = 10; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(740 + Math.cos(a) * 62, 215 + Math.sin(a) * 62); g.lineTo(740 + Math.cos(a) * 84, 215 + Math.sin(a) * 84); g.stroke(); } }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(520, 260), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false })); bd.position.set(0, 100, backdropZ); scene.add(bd);
  if (clouds) [[-30, 20, -95, 14], [22, 27, -105, 18], [58, 17, -85, 11], [-6, 14, -72, 8], [-55, 25, -110, 13]].forEach(([x, y, z, sz], i) => { const cl = F(D.cloud(clouds), 400, 200, sz * 2, { halo: 1.4 }); cl.position.set(x, y, z); scene.add(cl); ticks.push((t) => (cl.position.x = x + Math.sin(t * 0.3 + i) * 1.5));
    const th = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 40, 4), new THREE.MeshBasicMaterial({ color: '#EADFC8', transparent: true, opacity: 0.45 })); th.position.set(x, y + sz * 0.55 + 20, z - 0.05); scene.add(th); ticks.push(() => (th.position.x = cl.position.x)); });
  // card floor (+ optional road strip)
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), PA.cardMat(ground, [60, 60])); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  if (road) { const rd = new THREE.Mesh(new THREE.PlaneGeometry(road.w || 3.4, 200), PA.cardMat(road.col || '#D9C7A8', [2, 60])); rd.rotation.x = -Math.PI / 2; rd.rotation.z = road.rot || 0; rd.position.set(road.x ?? -4, 0.012, road.z ?? -40); rd.receiveShadow = true; scene.add(rd); }
  // layered card hills / mountain peaks
  if (hills) [[-42, 9, 1.2, 3], [-62, 15, 2.6, 2], [-88, 24, 4.1, 3], [-120, 34, 0.7, 2]].forEach(([z, h, seed, bumps], i) => { if (!hills[i]) return; const f = F(D.hill(hills[i], seed + (o.seed || 0), bumps), 2400, 2400 * h / 230, 230, { halo: 2.2, edge: 10, shadow: false }); f.position.set(0, -1.5, z); scene.add(f); });
  if (peaks) peaks.forEach(([x, z, w, h, col, snow], i) => { const f = F(D.peak({ col, snow }), 800, 800 * h / w, w, { halo: 2, edge: 10, shadow: false }); f.position.set(x, -1, z); scene.add(f); });
  // sea: card wave strips that bob
  if (sea) { const cols = sea.cols || ['#3F86C2', '#4F93C8', '#62A3D2', '#76B3DB']; for (let k = 0; k < (sea.rows || 7); k++) { const w = F(D.wave(cols[k % cols.length], k * 1.7), 2400, 50, sea.w || 60, { halo: 0.8, edge: 6, shadow: false, pad: 12 }); const z = (sea.z0 ?? -6) - k * (sea.gap || 2.2), x = sea.x ?? 0; w.position.set(x, -0.3, z); scene.add(w); ticks.push((t) => { w.position.y = -0.3 + Math.sin(t * 2.2 + k * 0.9) * 0.08; w.position.x = x + Math.sin(t * 1.3 + k) * 0.25; }); } }
  // card trees and bushes
  if (trees && trees.n) { const kind = trees.kind || 'tree', cols = trees.cols || ['#5E9A44']; const xr = trees.x || [-34, 36], zr = trees.z || [-20, -36]; for (let i = 0; i < trees.n; i++) { const dr = D[kind](cols[i % cols.length], trees.snow); const t = F(dr, 300, kind === 'cypress' || kind === 'pine' ? 600 : 420, (kind === 'palm' ? 3.2 : 2.4) + rnd(i) * 1.2); t.position.set(xr[0] + rnd(i * 4.1) * (xr[1] - xr[0]), 0, zr[0] + rnd(i * 2.3) * (zr[1] - zr[0])); scene.add(t); } }
  for (let i = 0; i < (bushes || 0); i++) { const b = F(D.bush(o.bushCol || '#7E9A4A'), 300, 160, 0.9 + rnd(i) * 0.6); b.position.set(-14 + rnd(i * 7) * 28, 0, -6 - rnd(i * 5) * 20); scene.add(b); }
  const put = (obj, x = 0, y = 0, z = 0, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; scene.add(obj); return obj; };
  return { scene, sun, put, floor: fl, tick: (t) => ticks.forEach((f) => f(t)) };
}

// ── camera rig ──
export function rig(E) {
  const cam = camera(36);
  const LOOKS = { field: { bloom: 0.1, aperture: 0.0022, maxblur: 0.011 }, close: { bloom: 0.1, aperture: 0.003, maxblur: 0.012 }, wide: { bloom: 0.1, aperture: 0.0011, maxblur: 0.008, fov: 44 } };
  const shoot = (scene, actors, from, to, at, at2, k, look = LOOKS.field, focus) => {
    if (cam.fov !== (look.fov || 36)) { cam.fov = look.fov || 36; cam.updateProjectionMatrix(); }
    // calm camera: every move is shortened to 40 % of its length around its middle (steady, motivated motion — no drifting)
    const C = 0.4, half = (a2, b2) => [mix(a2, b2, 0.5 - C / 2), mix(a2, b2, 0.5 + C / 2)];
    const [f2, t2] = half(from, to); cam.position.copy(mix(f2, t2, k));
    let tgt = at; if (at2) { const [a3, b3] = half(at, at2); tgt = mix(a3, b3, k); } cam.lookAt(tgt);
    // characters face the MIDDLE of the move (fixed for the whole shot) and do not sway, so cut-outs never slide or swivel
    const mid = mix(from, to, 0.5), cp = cam.position.clone(); cam.position.copy(mid);
    actors.forEach((p) => { if (!p.group.visible) return; p.face(cam); p.pivot.rotation.z = 0; p.pivot.rotation.x = 0; p.pivot.scale.y = 1; });
    cam.position.copy(cp);
    E.render(scene, cam, { ...look, focus: focus ?? cam.position.distanceTo(tgt) });
  };
  return { cam, shoot, LOOKS };
}

// ── 2D paper overlays (draw after blit) ──
const slipPath = (w, h, seed) => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); for (let x = -w / 2; x <= w / 2; x += 18) ctx.lineTo(x, -h / 2 + (rnd(x * 0.37 + seed) - 0.5) * 7); for (let yy = -h / 2; yy <= h / 2; yy += 16) ctx.lineTo(w / 2 + (rnd(yy * 0.53 + w) - 0.5) * 7, yy); for (let x = w / 2; x >= -w / 2; x -= 18) ctx.lineTo(x, h / 2 + (rnd(x * 0.71 + h) - 0.5) * 7); ctx.closePath(); };
/** torn cream paper slip with a coloured edge tab and a gold pin. s = scale (0..1+), x defaults to centre */
export function sticker(text, y, s, col = '#B8322D', size = 96, rot = -0.04, x = 540) { if (window.NO_OVERLAY) return;
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); size *= 1.05; ctx.font = `700 ${size}px Caladea`; ctx.letterSpacing = '0px';
  const fit = Math.min(1, 960 / (ctx.measureText(text).width + 90)); ctx.scale(fit, fit);
  const w = ctx.measureText(text).width + 90, h = size * 1.45;
  ctx.save(); ctx.shadowColor = 'rgba(50,25,8,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 9; ctx.shadowOffsetY = 14; slipPath(w, h, size); ctx.fillStyle = PA.CREAM; ctx.fill(); ctx.restore();
  slipPath(w, h, size); ctx.save(); ctx.clip(); ctx.fillStyle = ctx.createPattern(PA.fibre(), 'repeat'); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = col; ctx.globalAlpha = 0.9; ctx.fillRect(-w / 2, -h / 2, 22, h); ctx.restore();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 8, 6);
  ctx.fillStyle = '#C8952F'; ctx.beginPath(); ctx.arc(w / 2 - 26, -h / 2 + 4, 13, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(w / 2 - 30, -h / 2, 5, 0, 7); ctx.fill();
  ctx.restore();
}
/** gold card ribbon (dates, numbers) */
export function badge(text, x, y, s, size = 100, col = '#E2B33C', fg = '#3E2C1E') { if (window.NO_OVERLAY) return;
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 ${size}px Caladea`; const w = ctx.measureText(text).width + 90, h = size * 1.4;
  ctx.save(); ctx.shadowColor = 'rgba(50,25,8,0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetX = 7; ctx.shadowOffsetY = 11; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w / 2 - 40, -h / 2); ctx.lineTo(w / 2 + 40, -h / 2); ctx.lineTo(w / 2 + 10, 0); ctx.lineTo(w / 2 + 40, h / 2); ctx.lineTo(-w / 2 - 40, h / 2); ctx.lineTo(-w / 2 - 10, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.clip(); ctx.fillStyle = ctx.createPattern(PA.fibre(), 'repeat'); ctx.fillRect(-w, -h, w * 2, h * 2); ctx.restore();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6); ctx.restore();
}
/** speech bubble with 1–2 lines (second line red). tail points to (tx, ty) relative offset */
export function bubble(l1, l2, x, y, s, tail = [-150, 190], size = 58) { if (window.NO_OVERLAY) return;
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 ${size}px Caladea`; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0) + 100, h = l2 ? size * 2.9 : size * 1.8;
  ctx.save(); ctx.shadowColor = 'rgba(50,25,8,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 40); ctx.moveTo(tail[0] * 0.5, h / 2 - 2); ctx.lineTo(tail[0], tail[1]); ctx.lineTo(tail[0] * 0.5 + 90, h / 2 - 2); ctx.fill(); ctx.restore();
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (l2) { ctx.fillText(l1, 0, -size * 0.62); ctx.fillStyle = '#B8322D'; ctx.fillText(l2, 0, size * 0.66); } else ctx.fillText(l1, 0, 4); ctx.restore();
}
/** number that counts up from a to b between t0 and t1, shown as a sticker. fmt(n) -> text */
export function counter(t, t0, t1, a, b, fmt, y, col, size = 84, rot = 0.03) { if (t < t0) return; const n = a + (b - a) * (1 - (1 - seg(t, t0, t1)) ** 3); sticker(fmt(Math.round(n)), y, pop(t, t0), col, size, rot); }
/** end card: comment prompt */
export function cta(t, t0, y = 520) { if (t > t0) sticker('Which country next? Comment!', y, pop(t, t0) * 0.8, INK, 52, 0.02); }
export { clamp };

// ── papercraft boxes & an indoor room set ──
export function box(w, h, d, col, x = 0, y = 0, z = 0, parent = null) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), PA.cardMat(col)); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (parent) parent.add(b); return b; }
export function cyl(r, h, col, x = 0, y = 0, z = 0, parent = null, seg = 16) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), PA.cardMat(col)); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; if (parent) parent.add(c); return c; }
/** a shoebox room: card back wall at z = -4 (with optional timber beams), card floor. Things go at z > -4. */
export function room(E, { wall = '#E9D8B8', floor = '#B98A5A', beams = null, light = 'indoor', back = -4 } = {}) {
  const scene = new THREE.Scene(); const L = LIGHT[light] || LIGHT.indoor; scene.background = new THREE.Color(wall);
  const sun = WD.sunlight(scene, E, { col: L.col, i: L.i, pos: [3, 8, 8], sky: L.sky, ground: floor, hemi: L.hemi, box: 9, env: 0.1 }); sun.key.target.position.set(0, 0, -2);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), PA.cardMat(wall, [8, 4])); bw.position.set(0, 8, back); bw.receiveShadow = true; scene.add(bw);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), PA.cardMat(floor, [10, 6])); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  if (beams) { for (let x = -15; x <= 15; x += 2.6) box(0.22, 16, 0.08, beams, x, 8, back + 0.05, scene); [0.9, 3.2, 5.6].forEach((y) => box(40, 0.22, 0.08, beams, 0, y, back + 0.06, scene)); for (let x = -15; x <= 15; x += 2.6) { const d = box(0.16, 2.4, 0.07, beams, x + 1.3, 2.05, back + 0.07, scene); d.rotation.z = 0.75; } }
  const put = (obj, x = 0, y = 0, z = 0, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; scene.add(obj); return obj; };
  return { scene, sun, put, tick: () => {} };
}

// ── the "Want more? Like & subscribe!" ending: giant paper buttons Pip slaps ──
const thumbD = (on) => (g, w, h) => { g.fillStyle = on ? '#3C6FB6' : '#FBF3E2'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.2); g.fill(); g.fillStyle = on ? '#FBF3E2' : INK; g.beginPath(); g.roundRect(w * 0.22, h * 0.45, w * 0.14, h * 0.38, 6); g.fill(); g.beginPath(); g.moveTo(w * 0.4, h * 0.82); g.lineTo(w * 0.4, h * 0.45); g.lineTo(w * 0.52, h * 0.16); g.quadraticCurveTo(w * 0.62, h * 0.14, w * 0.6, h * 0.3); g.lineTo(w * 0.57, h * 0.42); g.lineTo(w * 0.76, h * 0.42); g.quadraticCurveTo(w * 0.84, h * 0.46, w * 0.78, h * 0.56); g.lineTo(w * 0.72, h * 0.8); g.quadraticCurveTo(w * 0.7, h * 0.84, w * 0.64, h * 0.84); g.closePath(); g.fill(); };
const subD = (on) => (g, w, h) => { g.fillStyle = on ? '#9AA0A8' : '#D2312E'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.25); g.fill(); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.42}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(on ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', w / 2, h * 0.54); };
const bellD = (g, w, h) => { g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(w * 0.2, h * 0.78); g.quadraticCurveTo(w * 0.22, h * 0.2, w / 2, h * 0.16); g.quadraticCurveTo(w * 0.78, h * 0.2, w * 0.8, h * 0.78); g.closePath(); g.fill(); g.fillRect(w * 0.1, h * 0.74, w * 0.8, h * 0.08); g.beginPath(); g.arc(w / 2, h * 0.88, w * 0.08, 0, 7); g.fill(); };
/** add the buttons to a scene. ctaUpdate(t, mo, li, su) animates them (mo = "more", li = "Like", su = "subscribe!" word times).
 *  Placement: buttons float above a character standing at (px, py, pz); the camera should look at about (px+0.4, py+2.2). */
export function likeSub(scene, px = -0.5, py = 0, pz = 1.8) {
  const c = (f) => { f.mesh.geometry.center(); scene.add(f); f.visible = false; return f; };
  const likeOff = c(F(thumbD(false), 300, 300, 0.8, { halo: 1 })), likeOn = c(F(thumbD(true), 300, 300, 0.8, { halo: 1 }));
  const subOff = c(F(subD(false), 600, 180, 1.4, { halo: 1 })), subOn = c(F(subD(true), 600, 180, 1.4, { halo: 1 })), bl = c(F(bellD, 200, 200, 0.6, { halo: 0.8 }));
  const all = [likeOff, likeOn, subOff, subOn, bl], bx = px + 0.85, by = py + 2.1, bz = pz - 1.4;
  return {
    hide: () => all.forEach((f) => (f.visible = false)),
    update(t, mo, li, su) {
      const lk = t > li + 0.15, sb = t > su + 0.25;
      likeOff.visible = !lk; likeOn.visible = lk; subOff.visible = !sb; subOn.visible = sb; bl.visible = t > su;
      const lp = eob(seg(t, mo - 0.3, mo)); [likeOff, likeOn].forEach((f) => { f.position.set(bx - 0.65, by + 0.85, bz); f.scale.setScalar(Math.max(0.01, lp * (lk && t < li + 0.4 ? 1.2 : 1))); });
      const sp = eob(seg(t, li - 0.1, li + 0.2)); [subOff, subOn].forEach((f) => { f.position.set(bx, by, bz); f.scale.setScalar(Math.max(0.01, sp * (sb && t < su + 0.5 ? 1.12 : 1))); });
      bl.position.set(bx + 0.4, by + 0.85, bz + 0.05); bl.rotation.z = Math.sin(t * 30) * 0.3 * Math.max(0, 1 - (t - su) * 1.2);
    },
    /** Pip's pose for the ending */
    pip: (t, li, su) => pipSt(t, 'laugh', { armL: t > li - 0.1 && t < li + 0.4 ? [160, 10] : t > su && t < su + 0.6 ? [100, 10] : [40, 0], bob: Math.abs(Math.sin(t * 10)) * 6 }),
    cam: (scene2, shoot, k) => shoot(scene2, [], V3(px + 0.65, py + 2.7, pz + 6.4), V3(px + 0.6, py + 2.7, pz + 5.8), V3(px + 0.65, py + 2.6, pz - 2.3), null, k),
  };
}
