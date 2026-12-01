// GERMANY (Paper Diorama). 16 states → Gutenberg's press → books everywhere → 3,000 breads → Oktoberfest 1810 →
// Neuschwanstein → the Wall falls (1989) → families hug → together again.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const DE = ['#1F1C1C', '#D2312E', '#F2C230'];
const LK = {
  gutenberg: { body: '#5A3A5A', pattern: 'apron', patCol: '#8A6A48', hat: 'beanie', hatCol: '#3E2C1E', extra: ['mustache'] },
  baker: { body: '#F4EFE4', pattern: 'apron', patCol: '#FFFFFF', hat: 'beanie', hatCol: '#FFFFFF', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache', 'blush'] },
  king: { body: '#3C5FA8', pattern: 'vest', patCol: '#E2B33C', hat: 'tophat', hatCol: '#2E2E44', neck: 'bowtie', neckCol: '#E2B33C' },
  queen: { body: '#E58AA0', pattern: 'plain', hat: 'flower', hatCol: '#F2C230' },
  bav: (i) => ({ body: ['#2E7D4A', '#F4EFE4', '#3C6FB6', '#D96C4A'][i % 4], pattern: 'overalls', patCol: '#6A4028', hat: i % 2 ? 'boater' : 'cap', hatCol: i % 2 ? '#E9C77A' : '#2E5E3A', band: '#3C6FB6' }),
  city: (i) => ({ body: ['#D96C4A', '#3C6FB6', '#7A9A4A', '#B5553C', '#8A5AA8', '#E2B33C'][i % 6], pattern: ['plain', 'stripes', 'check', 'vest'][i % 4], patCol: '#F4EFE4', hat: ['none', 'beanie', 'cap', 'none', 'bun', 'none'][i % 6], hatCol: ['#3E2C1E', '#D2312E', '#2E4E3F'][i % 3], kid: i === 4 }),
};

// ── drawings ──
const gate = (g, w, h) => { // Brandenburg Gate (cream card): base, 6 columns, attic, quadriga
  g.fillStyle = '#E9DCC0'; g.fillRect(0, h * 0.3, w, h * 0.08); g.fillRect(w * 0.06, h * 0.22, w * 0.88, h * 0.1); g.fillRect(w * 0.34, h * 0.12, w * 0.32, h * 0.12);
  for (let k = 0; k < 6; k++) { const x = w * 0.04 + k * w * 0.18; g.fillRect(x, h * 0.38, w * 0.07, h * 0.56); } g.fillRect(0, h * 0.92, w, h * 0.08);
  g.fillStyle = '#7E8F6A'; g.beginPath(); g.ellipse(w / 2, h * 0.08, w * 0.12, h * 0.06, 0, 0, 7); g.fill(); g.fillRect(w * 0.44, h * 0.03, w * 0.12, h * 0.09);
};
const castle = (g, w, h) => { // a white fairy-tale castle with slate towers
  const tower = (x, y, tw, th) => { g.fillStyle = '#F4EFE4'; g.fillRect(x, y, tw, th); g.fillStyle = '#4E5E7A'; g.beginPath(); g.moveTo(x - tw * 0.12, y); g.lineTo(x + tw / 2, y - tw * 1.5); g.lineTo(x + tw * 1.12, y); g.closePath(); g.fill(); g.fillStyle = '#5E7FA8'; for (let r = 0; r < 3; r++) g.fillRect(x + tw * 0.38, y + 30 + r * th / 4, tw * 0.24, th * 0.1); };
  g.fillStyle = '#9A8A70'; g.fillRect(0, h * 0.82, w, h * 0.18);
  tower(w * 0.08, h * 0.38, w * 0.12, h * 0.46); tower(w * 0.68, h * 0.28, w * 0.13, h * 0.56); tower(w * 0.36, h * 0.12, w * 0.15, h * 0.72);
  g.fillStyle = '#F4EFE4'; g.fillRect(w * 0.18, h * 0.5, w * 0.52, h * 0.34); g.fillStyle = '#4E5E7A'; g.beginPath(); g.moveTo(w * 0.16, h * 0.5); g.lineTo(w * 0.44, h * 0.36); g.lineTo(w * 0.72, h * 0.5); g.fill();
  g.fillStyle = '#5E7FA8'; for (let k = 0; k < 6; k++) g.fillRect(w * 0.22 + k * w * 0.08, h * 0.58, w * 0.04, h * 0.08);
  g.fillStyle = '#D2312E'; g.fillRect(w * 0.43, h * -0.03 + 2, 4, h * 0.05); g.beginPath(); g.moveTo(w * 0.43 + 4, h * -0.02 + 2); g.lineTo(w * 0.43 + 40, h * 0.0 + 2); g.lineTo(w * 0.43 + 4, h * 0.02 + 2); g.fill();
};
const timber = (col, seed) => (g, w, h) => { // half-timbered house
  g.fillStyle = '#8A4A3A'; g.beginPath(); g.moveTo(0, h * 0.4); g.lineTo(w / 2, 0); g.lineTo(w, h * 0.4); g.fill();
  g.fillStyle = col; g.fillRect(w * 0.05, h * 0.38, w * 0.9, h * 0.62);
  g.strokeStyle = '#5A3420'; g.lineWidth = 14; g.strokeRect(w * 0.05, h * 0.38, w * 0.9, h * 0.62); g.beginPath(); g.moveTo(w * 0.05, h * 0.68); g.lineTo(w * 0.95, h * 0.68); for (let k = 1; k < 4; k++) { g.moveTo(w * (0.05 + k * 0.225), h * 0.38); g.lineTo(w * (0.05 + k * 0.225), h); } g.moveTo(w * 0.05, h * 0.38); g.lineTo(w * 0.275, h * 0.68); g.moveTo(w * 0.95, h * 0.38); g.lineTo(w * 0.725, h * 0.68); g.stroke();
  g.fillStyle = '#7FB3D8'; [[0.12, 0.44], [0.58, 0.44], [0.12, 0.76], [0.8, 0.76]].forEach(([x, y]) => g.fillRect(w * x, h * y, w * 0.12, h * 0.14)); g.fillStyle = '#6A4028'; g.fillRect(w * 0.42, h * 0.76, w * 0.14, h * 0.24);
  g.fillStyle = '#E58AA0'; g.fillRect(w * 0.1, h * 0.58, w * 0.18, h * 0.04);
};
const tent = (g, w, h) => { // blue-white Bavarian beer tent
  g.fillStyle = '#F7F0E0'; g.fillRect(0, h * 0.35, w, h * 0.65); const s = 46; g.fillStyle = '#5D8FD0';
  for (let y = h * 0.35; y < h * 0.62; y += s) for (let x = ((y / s) % 2) * s / 2; x < w; x += s) { g.beginPath(); g.moveTo(x, y + s / 2); g.lineTo(x + s / 2, y); g.lineTo(x + s, y + s / 2); g.lineTo(x + s / 2, y + s); g.fill(); }
  g.fillStyle = '#5D8FD0'; g.beginPath(); g.moveTo(0, h * 0.36); g.lineTo(w * 0.5, 0); g.lineTo(w, h * 0.36); g.fill(); g.fillStyle = '#F7F0E0'; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(w * 0.5, 0); g.lineTo(k / 8 * w, h * 0.36); g.lineTo((k + 0.5) / 8 * w, h * 0.36); g.fill(); }
  g.fillStyle = '#3A2A20'; g.fillRect(w * 0.4, h * 0.7, w * 0.2, h * 0.3); g.fillStyle = '#D2312E'; g.font = `700 ${w * 0.07}px Caladea`; g.textAlign = 'center'; g.fillText('OKTOBERFEST', w / 2, h * 0.68);
};
const bread = (k) => (g, w, h) => { const c = ['#C9853F', '#B8722F', '#D9A04A', '#A8622A'][k % 4]; g.fillStyle = c; if (k % 3 === 2) { g.lineWidth = 26; g.strokeStyle = c; g.beginPath(); g.moveTo(w * 0.2, h * 0.8); g.bezierCurveTo(-w * 0.1, 0, w * 0.6, 0, w * 0.5, h * 0.55); g.bezierCurveTo(w * 0.4, 0, w * 1.1, 0, w * 0.8, h * 0.8); g.stroke(); return; } g.beginPath(); g.ellipse(w / 2, h * 0.6, w * 0.45, h * 0.36, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,240,210,0.7)'; g.lineWidth = 7; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(w * (0.3 + j * 0.18), h * 0.38); g.lineTo(w * (0.2 + j * 0.18), h * 0.7); g.stroke(); } };
const page = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#9B8A70'; for (let k = 0; k < 7; k++) g.fillRect(w * 0.12, h * 0.12 + k * h * 0.11, w * (k === 0 ? 0.5 : 0.76), 6); g.fillStyle = '#B8322D'; g.fillRect(w * 0.12, h * 0.12, 18, 24); };
const book = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h * 0.2); g.lineTo(w / 2, h * 0.32); g.lineTo(w, h * 0.2); g.lineTo(w, h * 0.9); g.lineTo(w / 2, h); g.lineTo(0, h * 0.9); g.fill(); g.fillStyle = '#FBF6EA'; g.beginPath(); g.moveTo(w * 0.06, h * 0.22); g.lineTo(w / 2, h * 0.32); g.lineTo(w * 0.94, h * 0.22); g.lineTo(w * 0.94, h * 0.84); g.lineTo(w / 2, h * 0.94); g.lineTo(w * 0.06, h * 0.84); g.fill(); };
const slab = (g, w, h) => { g.fillStyle = '#B9B4A8'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, 0, w, 18); };
const PRETZEL = (g, x, y) => { g.save(); g.translate(x - 50, y - 130); g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; const p = () => { g.beginPath(); g.moveTo(20, 100); g.bezierCurveTo(-30, 0, 60, -20, 50, 60); g.bezierCurveTo(40, -20, 130, 0, 80, 100); g.stroke(); }; p(); g.strokeStyle = '#B8722F'; g.lineWidth = 22; p(); g.restore(); };
const graffiti = ['#D2312E', '#3C6FB6', '#F2C230', '#2E9A5A'];

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const pip = () => person(PIP);
  // G: Berlin, night of 9 November 1989
  const G = stage(E, { sky: ['#2A2E5A', '#5A4A7A'], sunCol: null, moon: true, stars: true, light: 'night', ground: '#7A7A84', hills: null, clouds: null, trees: null, bushes: 0 });
  // ── real 3D Brandenburg Gate: steps, 6 columns, entablature, attic, quadriga ──
  const gate3 = new THREE.Group(); const sand = '#E6D6B4';
  box(13.5, 0.5, 4.0, '#CFC2A2', 0, 0.25, 0, gate3); box(12.6, 0.4, 3.4, sand, 0, 0.7, 0, gate3);
  for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) { const col = cyl(0.36, 6.0, sand, -5.5 + c * 2.2, 3.9, -1.1 + r * 2.2, gate3, 20); col.castShadow = col.receiveShadow = true; }
  box(13.0, 0.9, 3.6, sand, 0, 7.35, 0, gate3); box(13.2, 0.25, 3.8, '#D6C6A2', 0, 7.92, 0, gate3); box(6.4, 1.6, 3.0, sand, 0, 8.85, 0, gate3);
  const quad = box(2.6, 1.3, 1.2, '#6E8A6A', 0, 10.3, 0, gate3); box(0.25, 1.8, 0.25, '#6E8A6A', 0, 11.4, 0, gate3);
  G.scene.add(gate3); gate3.position.set(0, 0, -16);
  // 3D apartment blocks with lit windows on both sides of the gate
  const winTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#8E8A94'; g.fillRect(0, 0, 128, 256); for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { g.fillStyle = rnd(r * 7 + k) > 0.55 ? '#FFD98A' : '#3A3A55'; g.fillRect(10 + k * 30, 10 + r * 31, 18, 20); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  [[-14, -20, 6, 14], [-21, -24, 7, 18], [14, -21, 6, 12], [21, -25, 8, 20], [-9, -27, 5, 10], [9, -28, 5, 11]].forEach(([x, z, w, h], i) => { const tx = winTex.clone(); tx.repeat.set(w / 4, h / 8); tx.needsUpdate = true; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), new THREE.MeshStandardMaterial({ map: tx, emissive: '#FFFFFF', emissiveMap: tx, emissiveIntensity: 0.35, roughness: 1 })); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; G.scene.add(b); });
  // a warm floodlight that throws long shadows across the square
  const flood = new THREE.SpotLight('#FFD9A8', 60, 40, 0.6, 0.5, 1.4); flood.position.set(7, 7, 6); flood.target.position.set(0, 0, -2); flood.castShadow = true; flood.shadow.mapSize.set(1024, 1024); flood.shadow.bias = -0.0005; G.scene.add(flood, flood.target);
  const graffTex = (k) => { const c = document.createElement('canvas'); c.width = 220; c.height = 720; const g = c.getContext('2d'); g.fillStyle = '#BDB8AC'; g.fillRect(0, 0, 220, 720); g.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 40; i++) g.fillRect(rnd(i + k * 9) * 220, rnd(i * 3 + k) * 720, 3, 3); g.lineCap = 'round'; for (let j = 0; j < 3; j++) { g.strokeStyle = graffiti[(k + j) % 4]; g.lineWidth = 14 + j * 4; g.beginPath(); let x = 20 + rnd(k * 5 + j) * 60, y = 220 + j * 120 + rnd(k + j) * 60; g.moveTo(x, y); for (let q = 0; q < 6; q++) { x += 25 + rnd(k + j + q) * 10; y += (rnd(k * 3 + q + j) - 0.5) * 90; g.lineTo(x, y); } g.stroke(); } if (k % 3 === 0) { g.fillStyle = graffiti[(k + 1) % 4]; g.font = '700 60px Caladea'; g.fillText(['FREI', 'LOVE', 'HOPE'][k / 3 % 3], 20, 640); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const wall = Array.from({ length: 9 }, (_, k) => { const s = new THREE.Group(); const side = PA.cardMat('#B9B4A8'), front = new THREE.MeshStandardMaterial({ map: graffTex(k), roughness: 1 }); const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 0.28), [side, side, side, side, front, side]); b.position.y = 1.8; b.castShadow = b.receiveShadow = true; s.add(b); cyl(0.22, 1.12, '#C9C4B8', 0, 3.6, 0, s, 16).rotation.z = Math.PI / 2; s.position.set(-4.6 + k * 1.15, 0, -3); G.scene.add(s); return s; });
  const crowd = Array.from({ length: 7 }, (_, i) => { const p = person(LK.city(i)); G.scene.add(p.group); return p; });
  const hug = [person(LK.city(1)), person(LK.city(3))]; hug.forEach((p) => G.scene.add(p.group));
  const heart = F(D.heart('#D2312E'), 200, 180, 0.7, { halo: 0.8 }); G.scene.add(heart);
  const OFF = { body: '#7A7A84', pattern: 'plain', hat: 'none', neck: 'tie', neckCol: '#3E2C1E', extra: ['glasses'] };
  const REP = (i) => ({ body: ['#5A6A7A', '#8A5A3A', '#3C6FB6', '#6A7A4A'][i % 4], pattern: ['plain', 'check', 'vest', 'plain'][i % 4], patCol: '#F4EFE4', hat: ['none', 'beanie', 'none', 'cap'][i % 4], hatCol: '#3E2C1E', neck: i % 2 ? 'tie' : 'none', neckCol: '#D2312E', extra: i === 2 ? ['mustache'] : [] });
  const GUARD = { body: '#6A7650', pattern: 'vest', patCol: '#4E5636', hat: 'cap', hatCol: '#4E5636', band: '#D2312E', neck: 'collar', neckCol: '#4E5636' };
  const NOTE = PROPS.paper('NOTE'), PAD = PROPS.paper('PRESS');
  // P: the press room (live TV)
  const P = room(E, { wall: '#9A7A5A', floor: '#5A4A44', beams: '#6A4E36' });
  [-1, 1].forEach((sd) => box(0.3, 6, 8, '#8A6A4A', sd * 4.2, 3, -0.5, P.scene)); box(9, 0.3, 8, '#4A3A30', 0, 6, -0.5, P.scene); box(4.6, 2.6, 0.1, '#7A2A2A', 0, 2.5, -3.85, P.scene);
  [-0.95, 0.95].forEach((x) => { cyl(0.025, 0.35, '#2A2A33', x, 1.1, -2.25, P.scene, 10); const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), PA.cardMat('#2A2A33')); head.position.set(x, 1.3, -2.22); head.castShadow = true; P.scene.add(head); cyl(0.06, 0.18, '#BFE0F0', x + 0.35, 1.0, -2.0, P.scene, 12); });
  [-2, 0, 2].forEach((x) => { const sh = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.4, 16, 1, true), PA.cardMat('#D8C8A0')); sh.position.set(x, 4.6, -1.5); P.scene.add(sh); const pl = new THREE.PointLight('#FFE2B0', 6, 8, 1.6); pl.position.set(x, 4.3, -1.5); P.scene.add(pl); });
  const spotP = new THREE.SpotLight('#FFF0D8', 40, 14, 0.5, 0.6, 1.2); spotP.position.set(1.5, 4.8, 3.5); spotP.target.position.set(0, 1.4, -2.6); spotP.castShadow = true; spotP.shadow.mapSize.set(1024, 1024); P.scene.add(spotP, spotP.target);
  P.put(F(D.sign('PRESS CONFERENCE · 9 NOV 1989', { bg: '#3E4A5A', fg: '#FBF3E2', post: false }), 1100, 200, 4.4, { halo: 1 }), 0, 3.4, -3.9);
  box(3.6, 0.9, 1.0, '#5A3A28', 0, 0.45, -2.2, P.scene); box(3.7, 0.06, 1.1, '#7A5238', 0, 0.92, -2.2, P.scene);
  const official = person(OFF); P.scene.add(official.group);
  const reps = [0, 1, 2, 3].map((i) => { const p = person(REP(i), { height: 1.3 }); P.scene.add(p.group); return p; });
  const tvcam = new THREE.Group(); box(0.5, 0.45, 0.8, '#2A2A33', 0, 1.5, 0, tvcam); box(0.06, 1.3, 0.06, '#2A2A33', 0, 0.65, 0, tvcam); const lamp = box(0.1, 0.1, 0.05, '#D2312E', 0.18, 1.78, 0.38, tvcam); P.scene.add(tvcam); tvcam.position.set(2.2, 0, 0.6); tvcam.rotation.y = -0.6;
  const onair = P.put(F(D.sign('● LIVE', { bg: '#D2312E', fg: '#FBF3E2', post: false }), 300, 160, 1.1, { halo: 0.8 }), -2.0, 2.5, -3.85);
  const sheets = Array.from({ length: 6 }, () => { const f = F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#9B8A70'; for (let k = 0; k < 6; k++) g.fillRect(w * 0.1, h * (0.12 + k * 0.13), w * 0.8, 6); }, 140, 190, 0.32, { halo: 0.4, edge: 3, shadow: false }); P.scene.add(f); return f; });
  const stamp = F((g, w, h) => { g.strokeStyle = '#D2312E'; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#D2312E'; g.font = `700 ${h * 0.26}px Caladea`; g.textAlign = 'center'; g.fillText('FROM', w / 2, h * 0.44); g.fillText('10 NOV', w / 2, h * 0.76); }, 300, 200, 0.8, { halo: 0, edge: 0, shadow: false }); P.scene.add(stamp);
  // the checkpoint (gap in the wall) with a boom barrier and a booth
  wall[4].visible = false; const booth = box(0.9, 2.2, 0.9, '#C9BFA8', 1.0, 1.1, -2.2, G.scene); const boomG = new THREE.Group(); boomG.position.set(-0.55, 1.0, -2.6); G.scene.add(boomG); for (let k = 0; k < 6; k++) box(0.2, 0.12, 0.12, k % 2 ? '#FBF3E2' : '#D2312E', 0.1 + k * 0.2, 0, 0, boomG);
  const guards = [person(GUARD), person(GUARD)]; guards.forEach((p) => G.scene.add(p.group));
  const more = Array.from({ length: 8 }, (_, i) => { const p = person(LK.city(i + 2)); G.scene.add(p.group); return p; });
  const gPip = person(PIP); G.scene.add(gPip.group); const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const fws = ['#F2C230', '#E58AA0', '#6FC4E8'].map((c, i) => { const f = F((g, w, h) => { g.strokeStyle = c; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.15, h / 2 + Math.sin(a) * h * 0.15); g.lineTo(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45); g.stroke(); } }, 300, 300, 2.6, { halo: 0, edge: 4, shadow: false }); f.mesh.geometry.center(); f.mesh.material.transparent = true; G.scene.add(f); return f; });
  const gAll = [...crowd, ...hug, ...guards, ...more, gPip];
  const gReset = () => { gAll.forEach((p) => (p.group.visible = false)); heart.visible = false; LS.hide(); fws.forEach((f) => (f.visible = false)); wall.forEach((s, k) => { s.visible = k !== 4; s.rotation.x = 0; }); boomG.rotation.z = 0; };

  // ── beat(): several camera angles inside one shot (a cut every ~2–3 s, each with its own move) ──
  // list = [[startTime, from, to, at, at2?, look?, focus?], ...]; returns { k, i } and drives the punch-in at every inner cut
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);

  // 1 · COLD OPEN + HOOK: flash of the payoff (Wall open, party), REWIND, then Pip at the closed Wall
  { const ma = Wd('mistake?', 0), rw = Wd('because', 0) - 0.15;
    add({ id: 'S01', at: 0, note: 'COLD OPEN: for a split second we see the payoff — fireworks, people dancing on the open Wall; then a VHS REWIND smear; then Pip walks up to the closed Wall, looks up, and jumps when he hears "mistake"', draw(lt, d, t, blit) {
      G.tick(t); gReset();
      if (t < rw) { // the payoff flash
        boomG.rotation.z = 1.4; fws.forEach((f, i) => { f.visible = true; const a = ((t * 0.9 + i * 0.37) % 1); f.position.set(-2.5 + i * 2.5, 6 + i * 0.4, -6); f.scale.setScalar(Math.max(0.01, eo(a))); f.mesh.material.opacity = 1 - a; });
        crowd.forEach((p, i) => { p.group.visible = true; p.at(-3.4 + i * 1.15 + (i > 3 ? 1.15 : 0), 3.0, -3.0); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 9 + i) * 15, 20], armR: [150, 20], legs: (Math.floor(t * 6) + i) % 2 ? 'jump' : 'stand', blink: 0 }); });
        const b = beat(t, rw, [[0, V3(0.1, 3.4, 10.5), V3(0, 3.6, 9.4), V3(0, 3.2, -2)]]); run(G.scene, gAll, b); window.SHAKE = 4;
        blit(); BIG('NOV 9, 1989', pop(t, 0.05), INK, 280, 120);
        // REWIND smear in the last 0.35 s of the flash
        const rr = seg(t, rw - 0.35, rw); if (rr > 0) { ctx.save(); ctx.globalAlpha = 0.5 * rr; for (let y = 0; y < 1920; y += 24) { ctx.fillStyle = (y / 24) % 2 ? '#FFFFFF' : '#000000'; ctx.fillRect(Math.sin(y * 0.3 + t * 40) * 60 * rr, y, 1080, 6); } ctx.restore(); BIG('◀◀ REWIND', pop(t, rw - 0.35), '#2E5FB0', 1560, 110, 0); }
        return;
      }
      const walk = clamp((t - rw) / 1.0), jumped = t > ma - 0.15;
      gPip.group.visible = true; gPip.at(lerp(-2.2, -0.3, eo(walk)), 0, 0.6);
      gPip.set(pipSt(t, jumped ? 'shock' : walk < 1 ? 'happy' : 'neutral', { legs: walk < 1 ? 'walk' : jumped && t < ma + 0.4 ? 'jump' : 'stand', phase: t * 7, look: jumped ? [0, 0] : [0.4, -0.8], armL: jumped ? [160, 40] : [20, 0], armR: jumped ? [160, 40] : [60, -60], sweat: jumped ? 1 : 0 }));
      const b = beat(t, d, [[rw, V3(-1.0, 1.4, 6.6), V3(-0.4, 1.6, 6.2), V3(-0.6, 1.6, -1)], [ma - 0.15, V3(0.1, 1.5, 4.2), V3(0.0, 1.5, 3.9), V3(-0.3, 1.5, 0.6), null, LOOKS.close]]);
      run(G.scene, gAll, b); if (jumped) window.SHAKE = 6 * (1 - clamp((t - ma + 0.15) / 0.4));
      blit();
      if (t < ma - 0.15) BIG('HOW?', pop(t, rw + 0.1), INK, 280, 140); else BIG('A MISTAKE?!', pop(t, ma - 0.15), '#B8322D', 280, 130);
    } });
    cue(0, 'flash', { gain: 0.8 }); cue(0.05, 'cheer', { dur: 1.8, gain: 0.9 }); cue(0.4, 'sparkle', { dur: 1 }); cue(Wd('because', 0) - 0.5, 'slide', { dur: 0.4, gain: 0.7 }); for (let i = 0; i < 4; i++) cue(Wd('because', 0) - 0.1 + i * 0.25, 'tock', { gain: 0.3 }); cue(Wd('mistake?', 0) - 0.15, 'boing', { gain: 0.7 }); }

  // 2 · the new travel rule, meant to start the NEXT DAY — the official strolls in whistling
  { const st = cut(1), ni = Wd('nineteen', 1), tr = Wd('travel', 1), ne = Wd('next', 1);
    add({ id: 'S02', at: st, note: 'beat 1: close on the desk, the travel rule is set down; beat 2: the official strolls in, whistling, and sits; beat 3: close, the red stamp slams FROM 10 NOV', draw(lt, d, t, blit) {
      onair.visible = false; lamp.visible = false; reps.forEach((p) => (p.group.visible = false));
      const walkIn = clamp((t - tr + 0.4) / 1.4); official.group.visible = t > tr - 0.4; official.at(lerp(2.6, 0, eo(walkIn)), 0, -2.75);
      official.set({ mood: 'happy', legs: walkIn < 1 ? 'walk' : 'stand', phase: t * 6, armR: [70, -60], holdR: NOTE, v: 'n', talk: 0, bob: walkIn >= 1 ? Math.abs(Math.sin(t * 4)) * 4 : 0, blink: blink(t) });
      sheets.forEach((s, i) => { s.visible = i === 0; s.rotation.set(-Math.PI / 2 + 0.05, 0, 0); s.position.set(0, 0.975, -2.0); s.scale.setScalar(2.4); });
      const sp = seg(t, ne - 0.5, ne - 0.2); stamp.visible = t > ne - 0.35; stamp.rotation.set(-Math.PI / 2 + 0.05, 0, -0.2); stamp.position.set(0.1, lerp(1.6, 0.985, eio(sp)), -1.95); stamp.scale.setScalar(1);
      const b = beat(t, st + d, [[st, V3(0.4, 2.6, 0.9), V3(-0.3, 2.4, 0.4), V3(0, 0.95, -2.0), null, LOOKS.close, 2.6], [tr - 0.4, V3(1.6, 1.8, 5.2), V3(0.9, 1.8, 4.6), V3(0.6, 1.4, -2.2)], [ne - 0.55, V3(0, 2.4, 0.2), V3(0, 2.2, -0.1), V3(0, 0.95, -1.98), null, LOOKS.close, 2.2]]);
      run(P.scene, [official], b); if (t > ne - 0.2 && t < ne + 0.1) window.SHAKE = 8;
      blit();
      if (b.i === 0) BIG('1989', pop(t, ni - 0.1), INK, 280, 150); else if (b.i === 1) BIG('NEW RULE', pop(t, tr - 0.3), '#2E5FB0', 280, 130); else BIG('FROM TOMORROW', pop(t, ne - 0.3), '#B8322D', 280, 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'typewriter', { dur: 1.4 }); cue(tr - 0.3, 'whoosh', { gain: 0.6 }); cue(tr + 0.2, 'chirp', { dur: 1, gain: 0.4 }); cue(ne - 0.2, 'stamp', { gain: 1.0 }); }

  // 3 · LIVE TV: the official, smiling, hasn't been told the details
  { const st = cut(2), li = Wd('live', 2), de = Wd('details.', 2);
    add({ id: 'S03', at: st, note: 'beat 1: wide press room, reporters turn their heads to the desk, flashes pop, LIVE sign blinks; beat 2: close on the smiling, clueless official; a giant "?" pops over his head', draw(lt, d, t, blit) {
      stamp.visible = false; sheets.forEach((s) => (s.visible = false)); onair.visible = Math.floor(t * 3) % 2 === 0; lamp.visible = Math.floor(t * 3) % 2 === 0;
      official.group.visible = true; official.at(0, 0, -2.75); official.set({ mood: t > de - 0.4 ? 'worried' : 'happy', armR: [70, -60], holdR: NOTE, v: 'n', look: t > de - 0.4 ? [0.6, -0.2] : [0, 0], blink: blink(t) });
      reps.forEach((p, i) => { p.group.visible = true; p.at([-1.3, -0.75, 0.75, 1.3][i], 0, 0.4 + (i % 2) * 0.3); const turned = t > st + 0.3 + i * 0.12; p.set({ mood: 'neutral', armR: [70, -70], holdR: PAD, v: 'pad', flip: turned ? i < 2 : i >= 2, look: turned ? [i < 2 ? 0.6 : -0.6, -0.3] : [0, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.6, 2.1, 6.6), V3(0.2, 2.0, 5.6), V3(0, 1.6, -2)], [li + 0.6, V3(0.1, 1.85, 1.4), V3(0.0, 1.85, 1.0), V3(0, 1.7, -2.75), null, LOOKS.close, 3.7]]);
      run(P.scene, [official, ...reps], b);
      blit();
      if (b.i === 0) { BIG('● LIVE TV', pop(t, li - 0.2), '#D2312E', 280, 120); const f = (t * 2.3) % 1; if (f < 0.08) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - f / 0.08); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); } }
      else { BIG('NO DETAILS!', pop(t, de - 0.6), '#B8322D', 280, 120); const q = pop(t, de - 0.3); if (q > 0) { ctx.save(); ctx.translate(780, 560); ctx.scale(q, q); ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill(); ctx.fillStyle = '#B8322D'; ctx.font = '700 130px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 10); ctx.restore(); } }
    } });
    cue(st, 'whoosh'); cue(st, 'crowd', { dur: 4.2, gain: 0.7 }); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.43, 'flash', { gain: 0.5 }); cue(de - 0.3, 'pop'); }

  // 4 · a reporter jumps up: "When does it start?"
  { const st = cut(3), wh = Wd('when', 3);
    add({ id: 'S04', at: st, note: 'beat 1: a reporter leaps up, hand high; the others whip round to look at him; beat 2: close on the official, frozen, a bead of sweat', draw(lt, d, t, blit) {
      lamp.visible = Math.floor(t * 3) % 2 === 0; onair.visible = false; official.group.visible = true; official.at(0, 0, -2.75); stamp.visible = false; sheets.forEach((s) => (s.visible = false)); reps.forEach((p, i) => { p.group.visible = true; p.at([-1.3, -0.75, 0.75, 1.3][i], 0, 0.4 + (i % 2) * 0.3); });
      official.set({ mood: t > wh + 0.3 ? 'worried' : 'neutral', armR: [70, -60], holdR: NOTE, v: 'n', sweat: t > wh + 0.4 ? 1 : 0, look: [0, 0], blink: 0 });
      reps.forEach((p, i) => p.set({ mood: i === 1 ? 'sly' : 'shock', armR: i === 1 ? [168, 8] : [70, -70], holdR: i === 1 ? null : PAD, v: 'r' + (i === 1), legs: i === 1 && t < wh + 0.3 ? 'jump' : 'stand', flip: i === 1 ? false : true, look: i === 1 ? [0.2, -0.4] : [-0.7, -0.2], blink: blink(t, i) }));
      const b = beat(t, st + d, [[st, V3(-1.2, 1.6, 3.6), V3(-1.0, 1.7, 3.2), V3(-0.75, 1.5, 0.6), null, LOOKS.close], [wh + 0.5, V3(0.15, 1.85, 1.3), V3(0.05, 1.85, 1.1), V3(0, 1.75, -2.75), null, LOOKS.close, 3.9]]);
      run(P.scene, [official, ...reps], b);
      blit();
      if (b.i === 0) bubble('When does', 'it start?!', 640, 520, pop(t, wh - 0.1), [-120, 200], 72); else BIG('UH-OH…', pop(t, wh + 0.5), INK, 280, 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'boing', { gain: 0.5 }); cue(wh - 0.1, 'pop'); cue(wh + 0.5, 'heartbeat', { gain: 0.6 }); }

  // 5 · he shuffles his papers — "Immediately, without delay!" — the reporters sprint out
  { const st = cut(4), sh = Wd('shuffled', 4), im = Wd('immediately,', 4), wd = Wd('without', 4);
    add({ id: 'S05', at: st, note: 'beat 1: papers fly as he panics; beat 2: extreme close-up, screen shake: "IMMEDIATELY!"; beat 3: the reporters sprint out of the room to spread the news', draw(lt, d, t, blit) {
      lamp.visible = true; stamp.visible = false; official.group.visible = true; official.at(0, 0, -2.75); reps.forEach((p, i) => p.at([-1.3, -0.75, 0.75, 1.3][i], 0, 0.4 + (i % 2) * 0.3));
      official.set({ mood: t > im ? 'shock' : 'worried', armR: [90 + Math.sin(t * 14) * 30, -40], armL: [90 + Math.cos(t * 14) * 30, -40], holdR: NOTE, v: 'n', sweat: 1, talk: t > im && t < wd + 0.6 ? talk(t) : 0, blink: 0 });
      sheets.forEach((s, i) => { const a = seg(t, sh - 0.1 + i * 0.12, sh + 1.2 + i * 0.12); s.visible = a > 0 && a < 1; s.rotation.set(0, 0, a * 8 + i); s.position.set(Math.sin(i * 2) * a * 1.4, 1.4 + Math.sin(a * Math.PI) * 1.2, -2.3 + a); s.scale.setScalar(1); });
      const out = clamp((t - wd - 0.3) / 2.0); reps.forEach((p, i) => { p.group.visible = t > wd; p.at([-0.6, -0.25, 0.25, 0.6][i] + (i < 2 ? -1 : 1) * out * 2, 0, 0.4 + (i % 2) * 0.3); p.set({ mood: 'shock', legs: out > 0 ? 'run' : 'stand', phase: t * 12 + i, armL: [150, 40], armR: [150, 40], flip: i < 2, blink: 0 }); });
      const b = beat(t, st + d, [[st, V3(0.1, 2.1, 2.6), V3(0, 2.0, 1.8), V3(0, 1.7, -2.6), null, LOOKS.close, 4.4], [im - 0.1, V3(0.16, 1.85, 0.6), V3(0.13, 1.85, 0.3), V3(0.13, 1.65, -2.75), null, LOOKS.close, 3.2], [wd + 0.3, V3(0.3, 2.2, 6.0), V3(0.1, 2.2, 5.4), V3(0, 1.4, -1)]]);
      run(P.scene, [official, ...reps], b); if (b.i === 1) window.SHAKE = 10;
      blit();
      if (b.i === 1) BIG('IMMEDIATELY!', pop(t, im - 0.1), '#B8322D', 280, 120); else if (b.i === 2) BIG('BREAKING NEWS!', pop(t, wd + 0.3), INK, 280, 110);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(sh + i * 0.12, 'slide', { dur: 0.2, gain: 0.3 }); cue(im - 0.1, 'slam', { gain: 0.8 }); cue(wd + 0.3, 'crowd', { dur: 1.6, gain: 0.9 }); for (let i = 0; i < 6; i++) cue(wd + 0.4 + i * 0.15, 'tock', { gain: 0.35 }); }

  // 6 · that night thousands rushed to the Wall
  { const st = cut(5), th = Wd('thousands', 5);
    add({ id: 'S06', at: st, note: 'beat 1: wide, crowds stream in from both sides; beat 2: low angle as runners race past the camera; beat 3: two guards gulp at the growing crowd', draw(lt, d, t, blit) {
      G.tick(t); gReset();
      [...crowd, ...more].forEach((p, i) => { p.group.visible = true; const x0 = (i % 2 ? 1 : -1) * (5 + (i % 4)); p.at(lerp(x0, -2.2 + (i % 8) * 0.6, eo(clamp((t - st - i * 0.08) / 2))), 0, -1.0 - (i % 3) * 0.5); const arrived = t - st - i * 0.08 > 2; p.set({ mood: 'happy', legs: arrived ? 'stand' : 'run', phase: t * 10 + i, armL: arrived ? [150, 20] : [60, 50], armR: [60, 50], blink: blink(t, i) }); });
      guards.forEach((p, i) => { p.group.visible = true; p.at(-0.3 + i * 0.6, 0, -2.4); p.set({ mood: 'worried', sweat: 1, look: [i ? -0.5 : 0.5, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.2, 2.8, 9.4), V3(0, 2.6, 8.6), V3(0, 1.6, -2)], [st + 1.1, V3(-3.0, 0.9, 5.2), V3(-2.0, 1.0, 4.8), V3(0, 1.3, -1.5), null, LOOKS.field], [th + 0.6, V3(0.15, 1.9, 0.6), V3(0.1, 1.9, 0.3), V3(0, 1.8, -2.4), null, LOOKS.close, 2.8]]);
      if (b.i === 2) [...crowd, ...more].forEach((p) => (p.group.visible = false));
      run(G.scene, gAll, b);
      blit();
      if (b.i < 2) BIG('THOUSANDS!', pop(t, th - 0.1), '#B8322D', 280, 130); else BIG('GULP.', pop(t, th + 0.6), INK, 280, 130);
    } });
    cue(st, 'whoosh'); cue(st, 'crowd', { dur: 2.9, gain: 1.0 }); for (let i = 0; i < 10; i++) cue(st + 0.1 + i * 0.22, 'tock', { gain: 0.3 }); cue(Wd('thousands', 5) + 0.7, 'gulp', { gain: 0.8 }); }

  // 7 · no orders → they opened the gates
  { const st = cut(6), or = Wd('orders,', 6), op = Wd('opened', 6);
    add({ id: 'S07', at: st, note: 'beat 1: the two guards turn to each other and shrug; beat 2: one pulls the rope — the red-and-white boom swings up; beat 3: the crowd pours through, cheering', draw(lt, d, t, blit) {
      G.tick(t); gReset(); const up = eob(seg(t, op - 0.2, op + 0.4)); boomG.rotation.z = up * 1.4;
      guards.forEach((p, i) => { p.group.visible = true; p.at(-0.6 + i * 1.6, 0, -1.6); p.set({ mood: t > op ? 'happy' : t > or ? 'worried' : 'neutral', flip: t < op ? i === 1 : false, look: t < op ? [i ? -0.7 : 0.7, 0] : [0, 0], armL: t > or && t < op ? [60, 90] : [20, 0], armR: t > or && t < op ? [60, 90] : (i === 0 && t > op - 0.3 ? [150, 0] : [20, 0]), blink: blink(t, i) }); });
      [...crowd, ...more].forEach((p, i) => { p.group.visible = true; const thr = up > 0.5 ? clamp((t - op - 0.2 - i * 0.12) / 1.2) : 0; p.at(-0.5 + (i % 3) * 0.5, 0, lerp(-1.5 + (i % 4) * 0.25, -6, thr)); p.set({ mood: up > 0.5 ? 'laugh' : 'worried', legs: thr > 0 && thr < 1 ? 'run' : 'stand', phase: t * 10 + i, armL: up > 0.5 ? [160, 20] : [30, 0], armR: up > 0.5 ? [160, 20] : [30, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.5, 1.9, 2.6), V3(0.3, 1.9, 2.2), V3(0.2, 1.7, -1.6), null, LOOKS.close, 4], [op - 0.4, V3(1.8, 1.5, 3.4), V3(1.4, 1.6, 3.0), V3(-0.2, 1.2, -2.6), null, LOOKS.close], [op + 0.5, V3(0.6, 2.6, 7.6), V3(0.2, 2.8, 6.6), V3(0, 1.4, -2.5)]]);
      if (b.i === 0) [...crowd, ...more].forEach((p) => (p.group.visible = false));
      run(G.scene, gAll, b);
      blit();
      if (b.i === 0) { if (t > or - 0.1) BIG('NO ORDERS…', pop(t, or - 0.1), INK, 280, 120); } else BIG('OPEN!', pop(t, op - 0.2), '#2E7D4A', 280, 160);
    } });
    cue(st, 'whoosh'); cue(or, 'boing', { gain: 0.4 }); cue(op - 0.2, 'slide', { dur: 0.6, gain: 0.7 }); cue(op + 0.2, 'cheer', { dur: 2.4, gain: 1.0 }); cue(op + 0.3, 'sparkle', { dur: 1.4 }); }

  // 8 · strangers hugged and danced on the Wall
  { const st = cut(7), hu = Wd('hugged', 7), da = Wd('danced', 7);
    add({ id: 'S08', at: st, note: 'beat 1: close on two strangers running into a hug, a paper heart pops; beat 2: wide, fireworks, everyone dancing on top of the Wall', draw(lt, d, t, blit) {
      G.tick(t); gReset(); boomG.rotation.z = 1.4;
      fws.forEach((f, i) => { f.visible = true; const a = ((t * 0.7 + i * 0.37) % 1); f.position.set(-2.5 + i * 2.5, 6 + i * 0.4, -6); f.scale.setScalar(Math.max(0.01, eo(a))); f.mesh.material.opacity = 1 - a; });
      crowd.forEach((p, i) => { p.group.visible = true; p.at(-3.4 + i * 1.15 + (i > 3 ? 1.15 : 0), 3.0, -3.0); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 9 + i) * 15, 20], armR: [150 - Math.sin(t * 9 + i) * 15, 20], legs: (Math.floor(t * 6) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
      const m = eio(clamp((t - st) / 0.9)); hug.forEach((p, i) => { p.group.visible = true; p.at((i ? 1 : -1) * lerp(1.3, 0.32, m), 0, 0.6); p.set({ mood: 'laugh', legs: m < 1 ? 'run' : 'stand', phase: t * 9, armL: m >= 1 ? [100, 70] : [60, 40], armR: m >= 1 ? [100, 70] : [60, 40], tears: m >= 1 ? 1 : 0, flip: i === 1 }); });
      heart.visible = t > hu; heart.position.set(0, 2.0 + seg(t, hu, hu + 1.5) * 0.7, 0.7); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - hu) * 3))));
      const b = beat(t, st + d, [[st, V3(0.1, 1.6, 4.6), V3(0, 1.7, 4.0), V3(0, 1.5, 0.6), null, LOOKS.close], [da - 0.2, V3(0.1, 3.0, 10.0), V3(0, 3.4, 9.0), V3(0, 3.0, -1.5)]]);
      run(G.scene, gAll, b);
      blit();
      if (b.i === 0) BIG('STRANGERS HUGGED', pop(t, hu - 0.1), '#B8322D', 280, 100); else BIG('FREEDOM!', pop(t, da - 0.2), '#2E7D4A', 280, 150);
    } });
    cue(st, 'whoosh'); cue(st, 'cheer', { dur: 3.0, gain: 0.8 }); cue(hu, 'pop'); cue(Wd('danced', 7) - 0.2, 'sparkle', { dur: 2 }); }

  // 9 · CTA
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe!', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip in front of the open wall; giant paper LIKE and SUBSCRIBE buttons pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gReset(); boomG.rotation.z = 1.4;
      gPip.group.visible = true; gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
