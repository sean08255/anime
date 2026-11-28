// GERMANY (Paper Diorama). 16 states → Gutenberg's press → books everywhere → 3,000 breads → Oktoberfest 1810 →
// Neuschwanstein → the Wall falls (1989) → families hug → together again.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, sticker, badge, bubble, counter, cta } from './core/dio.js';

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

  // ── sets ──
  // A: green Germany countryside with a flag + 16 stars on sticks
  const A = stage(E, { ground: '#9CC46A', hills: ['#8CC063', '#6FA552', '#5A8C4A', '#7E8FA8'], trees: { n: 9, kind: 'pine', cols: ['#3F7A44', '#4E8A50'] } });
  const aPipO = person(PIP); A.scene.add(aPipO.group); aPipO.at(0, 0, 1.6);
  const aFlag = A.put(F(D.flag(DE), 300, 420, 1.9), -1.3, 0, -2.6);
  const aStars = Array.from({ length: 16 }, (_, i) => { const s = F(D.star('#F2C230'), 120, 120, 0.2, { halo: 0.6 }); const a = Math.PI * (0.05 + i / 15 * 0.9); s.userData.p = [Math.cos(a) * 0.95, 1.2 + Math.sin(a) * 1.25, 0.6]; A.scene.add(s); return s; });
  const aStick = aStars.map((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), PA.cardMat('#7A4A2C')); A.scene.add(st); return st; });
  // B: Gutenberg's workshop
  const B = room(E, { wall: '#E9D8B8', floor: '#A8794E', beams: '#6A4028' });
  const press = new THREE.Group(); box(0.18, 2.4, 0.18, '#7A4A2C', -0.6, 1.2, 0, press); box(0.18, 2.4, 0.18, '#7A4A2C', 0.6, 1.2, 0, press); box(1.5, 0.22, 0.4, '#6A4028', 0, 2.3, 0, press); box(1.4, 0.16, 0.9, '#8A5A34', 0, 0.85, 0.1, press); box(1.2, 0.1, 0.7, '#3E2C1E', 0, 0.95, 0.1, press);
  const plate = box(1.0, 0.12, 0.6, '#9A8A70', 0, 1.6, 0.1, press); const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 8), PA.cardMat('#C8952F')); screw.position.set(0, 1.95, 0.1); press.add(screw);
  const handle = box(1.1, 0.06, 0.06, '#7A4A2C', 0, 2.05, 0.1, press); B.put(press, 0.2, 0, -1.6);
  const gut = person(LK.gutenberg); B.scene.add(gut.group); gut.at(-0.75, 0, -0.5);
  const stackP = Array.from({ length: 12 }, () => { const p = F(page, 140, 190, 0.32, { halo: 0.4, edge: 4 }); p.rotation.x = -Math.PI / 2 + 0.04; B.scene.add(p); return p; });
  const flyP = Array.from({ length: 5 }, () => { const p = F(page, 140, 190, 0.32, { halo: 0.6, edge: 4 }); B.scene.add(p); return p; });
  box(0.7, 0.4, 0.5, '#8A5A34', 1.7, 0.2, -1.0, B.scene);
  B.put(F(D.sign('MAINZ · 1450', { bg: '#6A4028', fg: '#F2D37A', post: false }), 500, 200, 1.6, { halo: 1 }), 0.2, 3.0, -3.9);
  // C: a half-timbered town street
  const C = stage(E, { ground: '#B9A98C', road: { x: 0, col: '#D9C7A8', w: 5 }, hills: ['#8CC063', '#6FA552', null, '#7E8FA8'], trees: { n: 6, kind: 'tree', cols: ['#5E9A44'] }, bushes: 0 });
  ['#F2E6CF', '#F2D37A', '#E8B4A0', '#F4EFE4', '#CFE0C8', '#F2E6CF'].forEach((c, i) => { const side = i % 2 ? 1 : -1, z = -2 - Math.floor(i / 2) * 3.6; C.put(F(timber(c, i), 400, 520, 3.4, { halo: 1.4 }), side * 3.8, 0, z, -side * 0.25); });
  const readers = [0, 1, 2].map((i) => { const p = person(LK.city(i)); C.scene.add(p.group); return p; });
  const books = Array.from({ length: 14 }, (_, i) => { const b = F(book(['#B8322D', '#3C6FB6', '#2E7D4A', '#E2B33C', '#8A5AA8'][i % 5]), 160, 120, 0.42, { halo: 0.6, edge: 5 }); C.scene.add(b); return b; });
  // D: the bakery
  const Bk = room(E, { wall: '#F2D9B0', floor: '#C9A27A', beams: null });
  for (let r = 0; r < 3; r++) box(6.5, 0.1, 0.5, '#8A5A34', 0, 0.9 + r * 0.75, -3.6, Bk.scene); box(6.6, 1.0, 0.8, '#A8693E', 0, 0.5, -0.9, Bk.scene); box(6.7, 0.08, 0.9, '#E9DCC0', 0, 1.02, -0.9, Bk.scene);
  const loaves = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++) { const l = F(bread(k + r), 160, 110, 0.5, { halo: 0.5, edge: 5 }); l.position.set(-2.9 + k * 0.64, 0.95 + r * 0.75, -3.5); Bk.scene.add(l); loaves.push(l); }
  const front = Array.from({ length: 5 }, (_, k) => { const l = F(bread(k * 2 + 1), 160, 110, 0.55, { halo: 0.5, edge: 5 }); l.position.set(-1.6 + k * 0.8, 1.06, -0.75); Bk.scene.add(l); return l; });
  const baker = person(LK.baker); Bk.scene.add(baker.group); baker.at(0.3, 0, -2.0);
  Bk.put(F(D.sign('BÄCKEREI', { bg: '#B8322D', fg: '#FBF3E2', post: false }), 600, 200, 2.2, { halo: 1 }), 0, 3.4, -3.9);
  // E: Oktoberfest 1810
  const O = stage(E, { ground: '#9CC46A', hills: ['#8CC063', '#6FA552', '#5A8C4A', '#7E8FA8'], trees: { n: 6, kind: 'tree', cols: ['#5E9A44'] } });
  O.put(F(tent, 900, 600, 9, { halo: 1.6 }), 0, 0, -9);
  const bunt = new THREE.Group(); for (let k = 0; k < 24; k++) { const f = F(D.shape([[0, 0], [60, 0], [30, 70]], k % 2 ? '#5D8FD0' : '#F7F0E0'), 60, 70, 0.26, { halo: 0.3, edge: 3, shadow: false }); f.position.set(-5 + k * 0.43, 3.2 - Math.sin(k / 23 * Math.PI) * 0.6 - 0.2, -3); f.rotation.x = Math.PI; f.position.y += 0.3; bunt.add(f); } O.scene.add(bunt);
  const king = person(LK.king), queen = person(LK.queen); O.scene.add(king.group, queen.group); king.at(-0.38, 0, -0.6); queen.at(0.38, 0, -0.6);
  const guests = [0, 1, 2, 3].map((i) => { const p = person(LK.bav(i)); O.scene.add(p.group); return p; });
  // F: Neuschwanstein in the Bavarian Alps
  const N = stage(E, { ground: '#8CB45A', hills: ['#6FA552', null, null, null], peaks: [[-26, -70, 50, 34, '#8A9AB8', 0.32], [18, -80, 60, 42, '#7C8AA8', 0.3], [48, -66, 40, 26, '#96A4BE', 0.35], [-2, -95, 70, 50, '#A4B0C8', 0.28]], trees: { n: 14, kind: 'pine', cols: ['#3F7A44', '#2E6A3A'], x: [-20, 20], z: [-10, -26] } });
  const cliff = N.put(F(D.shape([[0, 400], [80, 120], [220, 60], [400, 90], [520, 260], [560, 400]], '#9A8A70'), 560, 400, 9, { halo: 1.6 }), 1.5, 0, -24);
  const castleF = N.put(F(castle, 600, 560, 7, { halo: 1.6 }), 1.6, 5.2, -23.7);
  const nPip = person(PIP); N.scene.add(nPip.group); nPip.at(-0.75, 0, 1.8);
  // G: Berlin, night of 9 November 1989
  const G = stage(E, { sky: ['#2A2E5A', '#5A4A7A'], sunCol: null, moon: true, stars: true, light: 'night', ground: '#7A7A84', hills: null, clouds: null, trees: null, bushes: 0 });
  G.put(F(gate, 700, 420, 12, { halo: 1.6 }), 0, 0, -16);
  const wall = Array.from({ length: 9 }, (_, k) => { const s = new THREE.Group(); const m = F(slab, 200, 520, 1.15, { halo: 0.4, edge: 4 }); s.add(m); const gc = graffiti[k % 4]; const tag = F(D.shape([[20, 40], [160, 20], [180, 140], [40, 160]], gc), 200, 200, 0.6, { halo: 0, edge: 3, shadow: false }); tag.position.set(0, 0.9, 0.02); s.add(tag); s.position.set(-4.6 + k * 1.15, 0, -3); G.scene.add(s); return s; });
  const crowd = Array.from({ length: 7 }, (_, i) => { const p = person(LK.city(i)); G.scene.add(p.group); return p; });
  const hug = [person(LK.city(1)), person(LK.city(3))]; hug.forEach((p) => G.scene.add(p.group));
  const heart = F(D.heart('#D2312E'), 200, 180, 0.7, { halo: 0.8 }); G.scene.add(heart);
  const rubble = Array.from({ length: 4 }, (_, k) => { const m = F(slab, 200, 520, 1.15, { halo: 0.4, edge: 4 }); m.rotation.x = -Math.PI / 2 + 0.1; m.position.set(-2.4 + k * 1.5, 0.05, -2.2 + (k % 2) * 0.6); m.rotation.z = (rnd(k) - 0.5); G.scene.add(m); return m; });
  // H: together again — Germany flags, crowd, Pip, the 16 stars
  const H = stage(E, { sky: ['#F4A27A', '#FBE0B8'], sunCol: '#FFE07A', light: 'sunset', ground: '#9CC46A', hills: ['#8CC063', '#6FA552', '#5A8C4A', '#8E7AA8'], trees: { n: 8, kind: 'pine', cols: ['#3F7A44'] } });
  const hFlags = [-2.2, 0, 2.2].map((x, i) => H.put(F(D.flag(DE), 300, 420, 1.8), x - 0.6, 0, -3.2 - (i % 2)));
  const hCrowd = Array.from({ length: 5 }, (_, i) => { const p = person(i % 2 ? LK.bav(i) : LK.city(i + 1)); H.scene.add(p.group); p.at(-1.4 + i * 0.7, 0, -1.4 - (i % 2) * 0.5); return p; });
  const hPip = person(PIP); H.scene.add(hPip.group); hPip.at(0.25, 0, 1.4);
  const hStars = Array.from({ length: 16 }, (_, i) => { const s = F(D.star('#F2C230'), 120, 120, 0.36, { halo: 0.6 }); H.scene.add(s); return s; });

  // ── 1 · HOOK: 16 states, heart of Europe ──
  { const si = Wd('sixteen', 0), he = Wd('heart', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Pip by a German flag in green hills; 16 gold stars pop up on sticks around him; 16 STATES; HEART OF EUROPE', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      aStars.forEach((s, i) => { const p = eob(seg(t, si - 0.2 + i * 0.07, si + i * 0.07)), [x, y, z] = s.userData.p; s.position.set(x, lerp(0, y, p), z); s.scale.setScalar(Math.max(0.01, p)); aStick[i].visible = false; s.position.y = lerp(0.6, y, p); });
      aPipO.set(pipSt(t, t > si ? 'laugh' : 'happy', { armL: t > he ? [150, 20] : [20, 0], bob: t > he ? Math.abs(Math.sin(t * 10)) * 6 : 0 }));
      shoot(A.scene, [aPipO], V3(0.3, 1.6, 7.2), V3(0.1, 1.8, 6.0), V3(0, 1.4, -0.5), null, k);
      blit();
      sticker('DID YOU KNOW?', 250, pop(lt, 0), '#B8322D', 92);
      counter(t, si - 0.2, si + 1.1, 1, 16, (n) => `${n} STATES`, 430, INK, 84);
      if (t > he - 0.1) sticker('HEART OF EUROPE', 600, pop(t, he - 0.1), '#B8322D', 80, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(si - 0.2, 'slide', { dur: 1.2, gain: 0.4 }); for (let i = 0; i < 16; i += 3) cue(si - 0.2 + i * 0.07, 'pop', { gain: 0.3 }); cue(he - 0.1, 'ding', { gain: 0.6 }); }

  // ── 2 · Gutenberg's printing press, Mainz, ~1450 ──
  { const st = cut(1), gu = Wd('Gutenberg', 1), pr = Wd('press', 1);
    add({ id: 'S02', at: st, note: 'workshop with timber beams: Gutenberg pulls the press handle, the plate presses down, printed pages stack up; 1450 ribbon', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), cyc = (t * 1.6) % 1, down = Math.sin(Math.min(cyc, 0.5) * 2 * Math.PI) * (t > pr - 0.4 ? 1 : 0);
      plate.position.y = 1.6 - Math.max(0, down) * 0.5; handle.rotation.y = Math.max(0, down) * 0.8;
      gut.set({ mood: t > gu ? 'proud' : 'happy', armR: [70 + Math.max(0, down) * 40, 30], armL: [40, 20], blink: blink(t), talk: 0 });
      const n = Math.floor(clamp((t - pr + 0.2) / 0.32, 0, 12)); stackP.forEach((p, i) => { p.visible = i < n; p.position.set(1.7, 0.4 + i * 0.03, -1.0); p.rotation.z = (rnd(i) - 0.5) * 0.3; });
      flyP.forEach((p, i) => { const a = ((t * 0.9 + i / 5) % 1); p.visible = t > pr; p.position.set(lerp(0.4, 1.7, a), 1.2 + Math.sin(a * Math.PI) * 0.9, lerp(-1.4, -1.0, a)); p.rotation.set(0, 0, a * 3); });
      shoot(B.scene, [gut], V3(0.5, 1.7, 7.2), V3(0.3, 1.6, 6.2), V3(0.1, 1.3, -1.2), null, k, LOOKS.close);
      blit();
      badge('1450', 540, 260, pop(lt, 0.05), 96);
      if (t > pr - 0.1) sticker('PRINTING PRESS', 440, pop(t, pr - 0.1), '#B8322D', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'ding', { gain: 0.5 }); for (let i = 0; i < 4; i++) cue(pr - 0.2 + i * 0.62, 'thud', { gain: 0.5 }); }

  // ── 3 · and soon books were everywhere ──
  { const st = cut(2), bo = Wd('books', 2), ev = Wd('everywhere.', 2);
    add({ id: 'S03', at: st, note: 'half-timbered town street: colourful books flutter down the street like birds; townspeople catch and read them', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      books.forEach((b, i) => { const a = seg(t, st + i * 0.09, st + i * 0.09 + 1.6); b.visible = a > 0; const flap = Math.sin(t * 16 + i) * 0.5; b.position.set(lerp(-3 + rnd(i) * 6, -1.5 + rnd(i + 3) * 3, a), lerp(4.5, 0.9 + rnd(i * 2) * 1.6, eo(a)), lerp(-12, -0.5 - rnd(i + 5) * 3, a)); b.rotation.set(0.3 + flap * 0.4, rnd(i) * 0.8 - 0.4, (rnd(i * 3) - 0.5) * 0.6); });
      readers.forEach((p, i) => { p.at(-1.1 + i * 1.1, 0, -0.8 - (i % 2) * 0.8); p.set({ mood: t > ev ? 'laugh' : 'happy', armR: [70, -70], holdR: PROPS.book('BOOK', 1), v: 'bk', armL: t > ev && i === 1 ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(C.scene, readers, V3(0.4, 1.7, 6.4), V3(0.2, 2.1, 5.4), V3(0, 1.4, -2), V3(0, 1.8, -3), k);
      blit();
      if (t > bo - 0.1) sticker('BOOKS EVERYWHERE!', 300, pop(t, bo - 0.1), '#B8322D', 84, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.2 + i * 0.15, 'pop', { gain: 0.25 }); cue(ev, 'sparkle', { dur: 1 }); }

  // ── 4 · 3,000+ kinds of bread ──
  { const st = cut(3), th = Wd('three', 3), br = Wd('bread.', 3);
    add({ id: 'S04', at: st, note: 'bakery: shelves fill with loaves and pretzels row by row; the baker proudly holds up a pretzel; counter 3,000+ KINDS', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      loaves.forEach((l, i) => { const p = eob(seg(t, st + 0.1 + i * 0.045, st + 0.3 + i * 0.045)); l.scale.setScalar(Math.max(0.01, p)); });
      front.forEach((l, i) => l.scale.setScalar(Math.max(0.01, eob(seg(t, st + i * 0.08, st + 0.2 + i * 0.08)))));
      baker.set({ mood: t > br ? 'laugh' : 'proud', armR: [140, 10], armL: [40, 20], holdR: PRETZEL, v: 'b', blink: blink(t), talk: 0 });
      shoot(Bk.scene, [baker], V3(0.6, 1.7, 4.6), V3(0.2, 1.6, 3.6), V3(0, 1.5, -2), null, k, LOOKS.close);
      blit();
      counter(t, th - 0.1, th + 1.0, 100, 3000, (n) => `${n.toLocaleString('en-US')}+ BREADS`, 300, '#B8322D', 84);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 10; i++) cue(st + 0.1 + i * 0.13, 'pop', { gain: 0.25 }); cue(th - 0.1, 'slide', { dur: 1, gain: 0.4 }); cue(br, 'ding', { gain: 0.6 }); }

  // ── 5 · Oktoberfest began in 1810 as a royal wedding party ──
  { const st = cut(4), ei = Wd('eighteen', 4), we = Wd('wedding', 4);
    add({ id: 'S05', at: st, note: 'blue-white tent and bunting; the royal couple in front, Bavarian guests cheer and raise mugs; 1810 ribbon; ROYAL WEDDING', draw(lt, d, t, blit) {
      O.tick(t); const k = eio(clamp(lt / d)), ch = t > we - 0.2;
      king.set({ mood: 'proud', armR: [30, 0], armL: [60, 40], blink: blink(t) }); queen.set({ mood: 'happy', armL: [30, 0], armR: [60, 40], blink: blink(t, 1) });
      guests.forEach((p, i) => { const side = i % 2 ? 1 : -1; p.at(side * (1.3 + Math.floor(i / 2) * 0.75), 0, -1.6 - Math.floor(i / 2) * 0.5); p.set({ mood: ch ? 'laugh' : 'happy', armR: ch ? [150 + Math.sin(t * 9 + i) * 10, 20] : [60, -40], holdR: PROPS.cup, v: 'c', bob: ch ? Math.abs(Math.sin(t * 9 + i)) * 8 : 0 }); });
      shoot(O.scene, [king, queen, ...guests], V3(0.3, 1.5, 7.0), V3(0.1, 1.7, 5.6), V3(0, 1.5, -2), null, k);
      blit();
      badge('1810', 540, 260, pop(t, ei - 0.1), 96);
      if (t > we - 0.1) sticker('ROYAL WEDDING PARTY', 440, pop(t, we - 0.1), '#B8322D', 76, 0.03);
    } });
    cue(st, 'whoosh'); cue(ei - 0.1, 'ding', { gain: 0.6 }); cue(we - 0.1, 'pop'); cue(we, 'sparkle', { dur: 1.2 }); }

  // ── 6 · Neuschwanstein looks like a fairy tale ──
  { const st = cut(5), ne = Wd('Neuschwanstein', 5), fa = Wd('fairy', 5);
    add({ id: 'S06', at: st, note: 'crane up past pine trees to the white castle on its cliff in front of snowy card mountains; Pip gasps; FAIRY TALE CASTLE', draw(lt, d, t, blit) {
      N.tick(t); const k = eio(clamp(lt / d));
      nPip.group.visible = false; nPip.set(pipSt(t, t > fa ? 'shock' : 'happy', { armL: t > fa ? [150, 40] : [20, 0], look: [0.3, -1] }));
      shoot(N.scene, [nPip], V3(-0.6, 1.2, 6.5), V3(-0.4, 3.4, 5.0), V3(0.5, 1.6, -4), V3(1.4, 6.0, -23), k, LOOKS.wide, 18);
      blit();
      if (t > fa - 0.1) sticker('FAIRY TALE CASTLE', 280, pop(t, fa - 0.1), '#3C5FA8', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(ne, 'sparkle', { dur: 1.4 }); cue(fa, 'ding', { gain: 0.6 }); }

  // ── 7 · 1989: the Berlin Wall fell ──
  { const st = cut(6), ni = Wd('nineteen', 6), fe = Wd('fell,', 6);
    add({ id: 'S07', at: st, note: 'night, the Brandenburg Gate behind a graffiti wall; on "fell" the slabs topple backwards one after another; the crowd cheers; 1989', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      wall.forEach((s, i) => { s.visible = true; const f = eio(seg(t, fe - 0.15 + Math.abs(i - 4) * 0.07, fe + 0.35 + Math.abs(i - 4) * 0.07)); s.rotation.x = -f * Math.PI / 2 * 0.98; });
      rubble.forEach((r) => (r.visible = false)); hug.forEach((p) => (p.group.visible = false)); heart.visible = false;
      crowd.forEach((p, i) => { p.group.visible = true; p.at(-2.2 + i * 0.75, 0, -1.2 - (i % 2) * 0.5); const ch = t > fe; p.set({ mood: ch ? 'laugh' : 'worried', armL: ch ? [150, 20] : [20, 0], armR: ch ? [150, 20] : [20, 0], legs: ch && (i + Math.floor(t * 6)) % 3 === 0 ? 'jump' : 'stand', blink: blink(t, i) }); });
      shoot(G.scene, crowd, V3(0.2, 1.6, 6.8), V3(0.0, 2.2, 5.6), V3(0, 1.4, -3), V3(0, 2.4, -8), k);
      blit();
      badge('1989', 540, 260, pop(t, ni - 0.1), 96);
      if (t > fe - 0.1) sticker('THE WALL FELL!', 440, pop(t, fe - 0.1), '#B8322D', 92, 0.03);
    } });
    cue(st, 'whoosh'); cue(ni - 0.1, 'ding', { gain: 0.5 }); for (let i = 0; i < 5; i++) cue(fe + i * 0.07, 'thud', { gain: 0.6 }); cue(fe + 0.1, 'slam', { gain: 0.7 }); }

  // ── 8 · families split for decades could hug again ──
  { const st = cut(7), hu = Wd('hug', 7);
    add({ id: 'S08', at: st, note: 'among fallen slabs two relatives run toward each other and hug; a paper heart floats up between them', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)), m = eio(seg(t, st + 0.1, hu));
      wall.forEach((s) => (s.visible = false)); crowd.forEach((p) => (p.group.visible = false)); rubble.forEach((r) => (r.visible = true));
      hug.forEach((p, i) => { p.group.visible = true; const side = i ? 1 : -1; p.at(side * lerp(1.6, 0.32, m), 0, 0); p.set({ mood: t > hu ? 'laugh' : 'happy', legs: m < 1 ? 'run' : 'stand', phase: t * 8, armL: m >= 1 ? [100, 70] : [40, 0], armR: m >= 1 ? [100, 70] : [40, 0], tears: t > hu ? 1 : 0, flip: i === 1 }); });
      heart.visible = t > hu; const hp = seg(t, hu, hu + 1.2); heart.position.set(0, 2.0 + hp * 0.8, 0.1); heart.scale.setScalar(eob(clamp(hp * 3)));
      shoot(G.scene, hug, V3(0.1, 1.5, 5.2), V3(0.0, 1.5, 4.3), V3(0, 1.3, -0.5), null, k, LOOKS.close);
      blit();
      if (t > hu - 0.1) sticker('TOGETHER!', 300, pop(t, hu - 0.1), '#B8322D', 92, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.2 + i * 0.2, 'tock', { gain: 0.4 }); cue(hu, 'sparkle', { dur: 1.2 }); cue(hu, 'pop'); }

  // ── 9 · One country, together again ──
  { const st = cut(8), on = Wd('One', 8), to = Wd('together', 8);
    add({ id: 'S09', at: st, note: 'sunset: three German flags, a waving crowd and Pip; 16 stars ring above; ONE COUNTRY; comment prompt', draw(lt, d, t, blit) {
      H.tick(t); const k = eio(clamp(lt / d));
      hFlags.forEach((f, i) => (f.rotation.y = Math.sin(t * 4 + i) * 0.15));
      hCrowd.forEach((p, i) => p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 12, 20], armR: [40, 0], blink: blink(t, i), bob: Math.abs(Math.sin(t * 8 + i)) * 6 }));
      hPip.set(pipSt(t, 'laugh', { armL: [150, 30], bob: Math.abs(Math.sin(t * 10)) * 8 }));
      hStars.forEach((s, i) => { const a = i / 16 * Math.PI * 2 + t * 0.6, p = eob(seg(t, on + i * 0.04, on + 0.3 + i * 0.04)); s.position.set(0.25 + Math.cos(a) * 1.5, 3.3 + Math.sin(a) * 0.35, -1 + Math.sin(a) * 0.5); s.scale.setScalar(Math.max(0.01, p)); });
      shoot(H.scene, [...hCrowd, hPip], V3(0.5, 1.7, 7.4), V3(0.3, 2.0, 6.6), V3(0.2, 1.7, -1), null, k);
      blit();
      if (t > on - 0.1) sticker('ONE COUNTRY', 280, pop(t, on - 0.1), INK, 88, -0.03);
      if (t > to - 0.1) sticker('TOGETHER AGAIN', 440, pop(t, to - 0.1), '#B8322D', 84, 0.03);
      cta(t, to + 0.9, 600);
    } });
    cue(st, 'whoosh'); cue(on - 0.1, 'slam', { gain: 0.6 }); cue(to - 0.1, 'pop'); cue(to, 'sparkle', { dur: 1.4 }); }

  return { shots: S, cues: CUES };
}
