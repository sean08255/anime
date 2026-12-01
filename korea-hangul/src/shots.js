// KOREA (Paper Diorama, one story, built on the 5 cores of storytelling):
// CHARACTER King Sejong · SETTING Joseon Korea, 1440s · CONFLICT nobody but nobles can read + officials object ·
// CLIMAX 28 letters (1443) · RESOLUTION learnable in one morning → Hangul Day today.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, likeSub } from './core/dio.js';

const LK = {
  king: { body: '#B8322D', pattern: 'vest', patCol: '#E2B33C', hat: 'tophat', hatCol: '#1E1E26', neck: 'collar', neckCol: '#E2B33C', extra: ['mustache'] },
  noble: (i) => ({ body: ['#3C5FA8', '#2E7D6A', '#6A4E8A', '#5A7A9A'][i % 4], pattern: 'plain', hat: 'boater', hatCol: '#1E1E26', band: '#1E1E26', neck: 'collar', neckCol: '#F4EFE4', extra: i % 2 ? ['mustache'] : [] }),
  farmer: (i) => ({ body: ['#F4EFE4', '#E9DCC0', '#F7F0E0', '#D9CBB0'][i % 4], pattern: ['plain', 'overalls', 'plain', 'apron'][i % 4], patCol: '#B98A5A', hat: ['beanie', 'none', 'bun', 'none'][i % 4], hatCol: ['#F4EFE4', '#000', '#3E2C1E', '#000'][i % 4], kid: i === 3, extra: i === 1 ? ['mustache'] : ['freckles'] }),
  scholar: (i) => ({ body: ['#2E5E4A', '#4A6A8A'][i % 2], pattern: 'plain', hat: 'bowler', hatCol: '#1E1E26', neck: 'collar', neckCol: '#F4EFE4', extra: ['glasses'] }),
  kid: (i) => ({ body: ['#E58AA0', '#6FA0D8', '#F2C230', '#7AB87A', '#D96C4A', '#8A5AA8'][i % 6], pattern: ['plain', 'stripes', 'plain', 'check', 'vest', 'plain'][i % 6], patCol: '#FBF3E2', hat: ['bun', 'cap', 'none', 'beanie', 'none', 'flower'][i % 6], hatCol: ['#3E2C1E', '#3C6FB6', '#000', '#D2312E', '#000', '#F2C230'][i % 6], kid: i % 2 === 0, extra: ['blush'] }),
};

// ── Hangul drawn stroke by stroke (no Korean font needed) ──
const J = {
  'ㄱ': [[[0.15, 0.2], [0.85, 0.2], [0.85, 0.88]]], 'ㄴ': [[[0.15, 0.12], [0.15, 0.82], [0.88, 0.82]]], 'ㄷ': [[[0.85, 0.18], [0.15, 0.18], [0.15, 0.82], [0.88, 0.82]]],
  'ㄹ': [[[0.15, 0.14], [0.85, 0.14], [0.85, 0.5], [0.15, 0.5], [0.15, 0.86], [0.88, 0.86]]], 'ㅁ': [[[0.15, 0.15], [0.85, 0.15], [0.85, 0.85], [0.15, 0.85], [0.15, 0.15]]],
  'ㅂ': [[[0.2, 0.1], [0.2, 0.88], [0.8, 0.88], [0.8, 0.1]], [[0.2, 0.5], [0.8, 0.5]]], 'ㅅ': [[[0.5, 0.12], [0.12, 0.88]], [[0.5, 0.42], [0.88, 0.88]]],
  'ㅇ': 'O', 'ㅈ': [[[0.15, 0.15], [0.85, 0.15]], [[0.5, 0.15], [0.12, 0.88]], [[0.5, 0.45], [0.88, 0.88]]], 'ㅎ': [[[0.38, 0.06], [0.62, 0.06]], [[0.12, 0.26], [0.88, 0.26]]],
  'ㅏ': [[[0.4, 0.05], [0.4, 0.95]], [[0.4, 0.5], [0.78, 0.5]]], 'ㅗ': [[[0.5, 0.4], [0.5, 0.75]], [[0.08, 0.75], [0.92, 0.75]]], 'ㅣ': [[[0.5, 0.05], [0.5, 0.95]]], 'ㅡ': [[[0.06, 0.5], [0.94, 0.5]]],
  'ㅓ': [[[0.6, 0.05], [0.6, 0.95]], [[0.22, 0.5], [0.6, 0.5]]], 'ㅜ': [[[0.08, 0.3], [0.92, 0.3]], [[0.5, 0.3], [0.5, 0.7]]],
};
const jamo = (g, ch, x, y, w, h, prog = 1) => { const d = J[ch]; if (!d) return; g.beginPath();
  if (d === 'O' || ch === 'ㅎ') { const cy = ch === 'ㅎ' ? 0.64 : 0.5, r = ch === 'ㅎ' ? 0.24 : 0.36; g.moveTo(x + w * (0.5 + r), y + h * cy); g.arc(x + w * 0.5, y + h * cy, Math.min(w, h) * r, 0, 6.2832 * Math.min(1, prog)); }
  if (d !== 'O') d.forEach((pl) => pl.forEach(([px, py], i) => (i ? g.lineTo(x + px * w, y + py * h) : g.moveTo(x + px * w, y + py * h))));
  g.stroke(); };
const SYL = { '한': [['ㅎ', 0.02, 0, 0.55, 0.56], ['ㅏ', 0.5, 0, 0.45, 0.6], ['ㄴ', 0.12, 0.58, 0.78, 0.4]], '글': [['ㄱ', 0.12, 0, 0.76, 0.38], ['ㅡ', 0, 0.32, 1, 0.22], ['ㄹ', 0.14, 0.56, 0.74, 0.42]], '날': [['ㄴ', 0.02, 0, 0.55, 0.56], ['ㅏ', 0.5, 0, 0.45, 0.6], ['ㄹ', 0.12, 0.58, 0.78, 0.4]] };
const word = (g, text, x, y, s, col = INK, lw = 0.09) => { g.save(); g.strokeStyle = col; g.lineWidth = s * lw; g.lineCap = 'round'; g.lineJoin = 'round'; [...text].forEach((c, i) => (SYL[c] || [[c, 0, 0, 1, 1]]).forEach(([j, px, py, pw, ph]) => jamo(g, j, x + i * s * 1.08 + px * s, y + py * s, pw * s, ph * s))); g.restore(); };
const JAMO28 = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ', 'ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'];
// brush "Chinese characters" texture (abstract strokes, not real characters)
const brush = (g, w, h, cell, col = '#2A2420', seed = 0) => { g.strokeStyle = col; g.lineCap = 'round'; for (let y = cell * 0.2; y < h - cell * 0.8; y += cell * 1.15) for (let x = cell * 0.2; x < w - cell * 0.8; x += cell * 1.1) { const k = seed + x * 0.13 + y * 0.71; g.lineWidth = cell * 0.08; for (let s = 0; s < 4 + Math.floor(rnd(k) * 4); s++) { const a = rnd(k + s) , b = rnd(k * 2 + s); g.beginPath(); if (s % 3 === 0) { g.moveTo(x + cell * 0.1, y + cell * (0.15 + a * 0.7)); g.lineTo(x + cell * 0.9, y + cell * (0.15 + a * 0.7)); } else if (s % 3 === 1) { g.moveTo(x + cell * (0.15 + b * 0.7), y + cell * 0.08); g.lineTo(x + cell * (0.15 + b * 0.7), y + cell * 0.92); } else { g.moveTo(x + cell * a, y + cell * 0.2); g.lineTo(x + cell * (0.2 + b * 0.8), y + cell * 0.9); } g.stroke(); } } };
const scroll = (seed) => (g, w, h) => { g.fillStyle = '#F4E9CF'; g.fillRect(0, 0, w, h); brush(g, w, h, w / 4.6, '#2A2420', seed); g.fillStyle = '#6A4630'; g.fillRect(0, 0, w, h * 0.04); g.fillRect(0, h * 0.96, w, h * 0.04); };
const taeguk = (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(0, 0, 10, h); const fx = 12, fw = w - 12, fh = h * 0.5; g.fillStyle = '#FFFFFF'; g.fillRect(fx, 4, fw, fh); const cx = fx + fw / 2, cy = 4 + fh / 2, r = fh * 0.22;
  g.fillStyle = '#C60C30'; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.fill(); g.fillStyle = '#003478'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI); g.fill(); g.fillStyle = '#C60C30'; g.beginPath(); g.arc(cx - r / 2, cy, r / 2, 0, 7); g.fill(); g.fillStyle = '#003478'; g.beginPath(); g.arc(cx + r / 2, cy, r / 2, 0, 7); g.fill();
  g.fillStyle = '#111'; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.save(); g.translate(cx + sx * fw * 0.3, cy + sy * fh * 0.3); g.rotate(sx * sy * -0.6); for (let k = 0; k < 3; k++) g.fillRect(-fw * 0.06, -fh * 0.09 + k * fh * 0.065, fw * 0.12, fh * 0.04); g.restore(); }); };
const screenIrwol = (g, w, h) => { g.fillStyle = '#2E4E8A'; g.fillRect(0, 0, w, h); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w * 0.25, h * 0.2, w * 0.07, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; g.beginPath(); g.arc(w * 0.75, h * 0.2, w * 0.07, 0, 7); g.fill();
  g.fillStyle = '#3E8A4A'; [[0.1, 0.42, 0.28], [0.3, 0.32, 0.25], [0.5, 0.25, 0.3], [0.7, 0.32, 0.25], [0.9, 0.42, 0.28]].forEach(([x, y, r]) => { g.beginPath(); g.moveTo(w * (x - r * 0.6), h * 0.8); g.lineTo(w * x, h * y); g.lineTo(w * (x + r * 0.6), h * 0.8); g.fill(); }); g.fillStyle = '#6FC4E8'; g.fillRect(0, h * 0.8, w, h * 0.2); g.strokeStyle = '#E2B33C'; g.lineWidth = 16; g.strokeRect(0, 0, w, h); };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const sph = (r, col, x, y, z, parent, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), PA.cardMat(col)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);
  const letterCard = (ch, col = '#B8322D', size = 0.9) => { const f = F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.beginPath(); g.roundRect(0, 0, w, h, 30); g.fill(); g.strokeStyle = col; g.lineWidth = w * 0.1; g.lineCap = 'round'; g.lineJoin = 'round'; jamo(g, ch, w * 0.14, h * 0.14, w * 0.72, h * 0.72); }, 300, 300, size, { halo: 0.8 }); f.mesh.geometry.center(); return f; };
  // 3D hanok roof: two sloped planes + ridge + upturned eaves
  const roof = (w, d, col, parent, y) => { [-1, 1].forEach((s) => { const p = box(w, 0.12, d * 0.62, col, 0, y, s * d * 0.25, parent); p.rotation.x = s * 0.5; }); box(w + 0.3, 0.2, 0.25, '#2A2A33', 0, y + 0.18, 0, parent); [-1, 1].forEach((s) => [-1, 1].forEach((q) => { const e = box(0.5, 0.1, 0.3, col, s * (w / 2 + 0.05), y - 0.05, q * d * 0.5, parent); e.rotation.z = -s * 0.5; })); };

  // ════ P: the palace courtyard (Gyeongbokgung-style hall, mountains behind) ════
  const P = stage(E, { sky: ['#8FC0E8', '#F4E6C8'], ground: '#D9CBB0', hills: ['#7AA85A', '#5E8A4A', null, null], peaks: [[-30, -90, 70, 40, '#6A8A9A', 0], [25, -100, 80, 46, '#5E7A8A', 0]], trees: { n: 8, kind: 'pine', cols: ['#3F7A44'], x: [-30, 30], z: [-22, -34] }, bushes: 0 });
  const hall = new THREE.Group(); box(12, 0.8, 5.4, '#C9BFA8', 0, 0.4, 0, hall); box(10.6, 0.4, 4.4, '#D9D0BA', 0, 1.0, 0, hall);
  for (let k = 0; k < 6; k++) cyl(0.2, 3.0, '#B8322D', -4.5 + k * 1.8, 2.7, 1.6, hall, 14); box(10.4, 2.6, 0.2, '#E9DCC0', 0, 2.5, -1.2, hall); for (let k = 0; k < 5; k++) box(1.3, 2.0, 0.08, '#2E7D6A', -3.6 + k * 1.8, 2.4, -1.05, hall);
  box(10.8, 0.5, 4.2, '#2E7D6A', 0, 4.35, 0.2, hall); roof(11.6, 5.6, '#4A4A55', hall, 5.1); hall.position.set(0, 0, -8); P.scene.add(hall);
  [-1, 1].forEach((s) => { const w = box(0.6, 2.4, 22, '#B5553C', s * 9, 1.2, -6, P.scene); roof(0.9, 1.2, '#4A4A55', w, 1.3); });
  [-1, 1].forEach((s) => { const lan = new THREE.Group(); cyl(0.05, 2.4, '#6A4630', 0, 1.2, 0, lan, 8); sph(0.28, '#D2312E', 0, 2.5, 0, lan, 1, 1.3, 1); lan.position.set(s * 3.2, 0, -3); P.scene.add(lan); });
  const sejong = person(LK.king); P.scene.add(sejong.group);
  const pPip = person(PIP); P.scene.add(pPip.group);
  const bigG = letterCard('ㄱ', '#B8322D', 1.3); P.scene.add(bigG);
  const LS = likeSub(P.scene, -0.5, 0, 1.8);
  const pAll = [sejong, pPip];
  const pReset = () => { pAll.forEach((p) => (p.group.visible = false)); bigG.visible = false; LS.hide(); };

  // ════ V: a farming village (thatched choga houses, rice paddies) ════
  const V = stage(E, { sky: ['#9EC8E8', '#F2E2C4'], ground: '#8AB85A', hills: ['#6FA552', '#5A8C4A', '#7E8FA8', null], trees: { n: 10, kind: 'tree', cols: ['#5E9A44', '#4E8A3C'] }, bushes: 6 });
  [[-3.4, -4.5], [3.6, -5.0], [-0.2, -8.0], [6.4, -9], [-6.6, -9.5]].forEach(([x, z], i) => { const h = new THREE.Group(); box(2.6, 1.4, 1.8, '#E9DCC0', 0, 0.7, 0, h); box(0.6, 1.0, 0.06, '#6A4630', 0.4, 0.55, 0.92, h); box(0.5, 0.45, 0.06, '#F4EFE4', -0.6, 0.85, 0.92, h); sph(1.65, '#C9A86A', 0, 1.35, 0, h, 1.0, 0.5, 0.75); h.position.set(x, 0, z); h.rotation.y = (rnd(i) - 0.5) * 0.4; V.scene.add(h); });
  const notice = F(scroll(3), 420, 560, 1.0, { halo: 0.8 }); V.put(notice, 0.2, 1.0, -1.6); cyl(0.05, 1.0, '#6A4630', 0.2, 0.5, -1.62, V.scene, 8);
  for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.6), new THREE.MeshStandardMaterial({ color: '#7FB3C8', roughness: 0.4, metalness: 0.1 })); w.rotation.x = -Math.PI / 2; w.position.set(-6 + k * 4.2, 0.01, 2.6); V.scene.add(w); }
  const farmers = [0, 1, 2, 3].map((i) => { const p = person(LK.farmer(i)); V.scene.add(p.group); return p; });
  const sunCard = F(D.star('#F2C230'), 300, 300, 2.0, { halo: 1, shadow: false }); sunCard.mesh.geometry.center(); V.scene.add(sunCard);
  const vLetters = ['ㄱ', 'ㄴ', 'ㅏ', 'ㅇ'].map((c, i) => { const f = letterCard(c, ['#B8322D', '#2E5FB0', '#2E7D4A', '#E2B33C'][i], 0.42); V.scene.add(f); return f; });

  // ════ R: the royal study at night (candle, books, scrolls) ════
  const R = room(E, { wall: '#7A5A44', floor: '#5A4434', beams: '#4A3426', light: 'night' });
  R.put(F(scroll(11), 500, 900, 1.3, { halo: 0.6 }), -2.6, 1.0, -3.9); R.put(F(scroll(17), 500, 900, 1.3, { halo: 0.6 }), 2.6, 1.0, -3.9);
  box(2.4, 0.5, 1.0, '#6A4630', 0, 0.25, -2.0, R.scene); box(2.5, 0.05, 1.1, '#8A6040', 0, 0.52, -2.0, R.scene);
  const sheet = F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); }, 300, 220, 0.8, { halo: 0.3, edge: 3, shadow: false }); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.56, -1.85); R.scene.add(sheet);
  const books = []; for (let k = 0; k < 14; k++) books.push(box(0.55, 0.12, 0.42, ['#B5553C', '#3C5FA8', '#E2B33C', '#2E7D6A'][k % 4], k < 7 ? -1.6 : 1.6, 0.06 + (k % 7) * 0.125, -2.2 + rnd(k) * 0.1, R.scene));
  const candle = cyl(0.05, 0.3, '#FBF3E2', 0.85, 0.7, -2.0, R.scene, 10); const flame = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 8), new THREE.MeshBasicMaterial({ color: '#FFB34A' })); flame.position.set(0.85, 0.92, -2.0); R.scene.add(flame);
  const candleL = new THREE.PointLight('#FFB36A', 9, 6, 1.4); candleL.position.set(0.85, 1.2, -1.8); candleL.castShadow = true; R.scene.add(candleL);
  const moonCard = F((g, w, h) => { g.fillStyle = '#1E2A4A'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF1C8'; g.beginPath(); g.arc(w * 0.6, h * 0.4, w * 0.18, 0, 7); g.fill(); g.strokeStyle = '#6A4630'; g.lineWidth = 18; g.strokeRect(0, 0, w, h); g.beginPath(); for (let k = 1; k < 4; k++) { g.moveTo(k * w / 4, 0); g.lineTo(k * w / 4, h); g.moveTo(0, k * h / 4); g.lineTo(w, k * h / 4); } g.lineWidth = 6; g.stroke(); }, 500, 500, 1.5, { halo: 0.6, shadow: false }); R.put(moonCard, 0, 2.6, -3.9);
  const rKing = person(LK.king); R.scene.add(rKing.group);
  const flyers = JAMO28.map((c, i) => { const f = letterCard(c, ['#B8322D', '#2E5FB0', '#2E7D4A', '#E2B33C'][i % 4], 0.45); R.scene.add(f); return f; });

  // ════ T: the throne hall (sun-moon-five-peaks screen, officials) ════
  const T = room(E, { wall: '#B8322D', floor: '#7A5238' });
  T.put(F(screenIrwol, 1400, 700, 4.2, { halo: 1 }), 0, 1.4, -3.9); box(4.8, 0.5, 1.6, '#8A5A2B', 0, 0.25, -3.2, T.scene); for (let k = 0; k < 4; k++) cyl(0.2, 6, '#9A2A24', [-3.6, -2.4, 2.4, 3.6][k], 3, -2.2 + (k % 2) * 1.6, T.scene, 14);
  const tKing = person(LK.king); T.scene.add(tKing.group);
  const officials = [0, 1, 2, 3].map((i) => { const p = person(LK.noble(i)); T.scene.add(p.group); return p; });
  const tScholars = [0, 1].map((i) => { const p = person(LK.scholar(i)); T.scene.add(p.group); return p; });
  const tScrolls = [0, 1, 2].map((i) => { const f = F(scroll(31 + i), 300, 420, 0.55, { halo: 0.5 }); f.mesh.geometry.center(); T.scene.add(f); return f; });
  const tAll = [tKing, ...officials, ...tScholars];

  // ════ M: modern Seoul on Hangul Day ════
  const M = stage(E, { sky: ['#7DB5E0', '#F6E2BE'], ground: '#B8B0A4', hills: ['#6FA552', '#5A8C4A', '#7E8FA8', null], trees: { n: 6, kind: 'tree', cols: ['#5E9A44'] }, bushes: 4 });
  const winTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#D9D4CC'; g.fillRect(0, 0, 128, 256); for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { g.fillStyle = rnd(r * 5 + k) > 0.5 ? '#8FC0E8' : '#5E8AB0'; g.fillRect(10 + k * 30, 10 + r * 31, 20, 22); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  [[-7, -9, 5, 14], [7, -10, 5, 18], [-12, -13, 6, 22], [12, -14, 6, 16], [0, -16, 6, 24]].forEach(([x, z, w, h]) => { const tx = winTex.clone(); tx.repeat.set(w / 4, h / 8); tx.needsUpdate = true; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.9 })); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; M.scene.add(b); });
  const banner = F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#2E5FB0'; g.fillRect(0, 0, w, h * 0.12); g.fillRect(0, h * 0.88, w, h * 0.12); word(g, '한글날', w * 0.12, h * 0.2, h * 0.42, '#B8322D'); g.fillStyle = '#3E2C1E'; g.font = `700 ${h * 0.13}px Caladea`; g.textAlign = 'center'; g.fillText('HANGUL DAY · OCTOBER 9', w / 2, h * 0.82); }, 1200, 420, 5.0, { halo: 1 });
  M.put(banner, 0, 3.2, -5); [-2.45, 2.45].forEach((x) => cyl(0.08, 4.4, '#6A4630', x, 2.2, -5.05, M.scene, 8));
  const flags = [-3.6, 3.6].map((x) => M.put(F(taeguk, 360, 460, 1.4, { halo: 0.8 }), x, 0, -3));
  const kids = [0, 1, 2, 3, 4, 5].map((i) => { const p = person(LK.kid(i)); M.scene.add(p.group); return p; });
  const mPip = person(PIP); M.scene.add(mPip.group);
  const fws = ['#F2C230', '#E58AA0', '#6FC4E8'].map((c) => { const f = F((g, w, h) => { g.strokeStyle = c; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.15, h / 2 + Math.sin(a) * h * 0.15); g.lineTo(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45); g.stroke(); } }, 300, 300, 2.6, { halo: 0, edge: 4, shadow: false }); f.mesh.geometry.center(); f.mesh.material.transparent = true; M.scene.add(f); return f; });
  const mAll = [...kids, mPip];
  const kidCard = (i) => (g, x, y) => { g.save(); g.translate(x, y - 80); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-60, -60, 120, 120, 12); g.fill(); g.stroke(); g.strokeStyle = ['#B8322D', '#2E5FB0', '#2E7D4A', '#E2B33C', '#8A5AA8', '#D96C4A'][i % 6]; g.lineWidth = 12; g.lineCap = 'round'; jamo(g, JAMO28[(i * 3) % JAMO28.length], -44, -44, 88, 88); g.restore(); };
  const mReset = (t) => { mAll.forEach((p) => (p.group.visible = false)); fws.forEach((f, i) => { f.visible = true; const a = ((t * 0.8 + i * 0.37) % 1); f.position.set(-3 + i * 3, 7 + i * 0.5, -7); f.scale.setScalar(Math.max(0.01, eo(a))); f.mesh.material.opacity = 1 - a; }); };
  const kidsParty = (t, z0 = 0) => kids.forEach((p, i) => { p.group.visible = true; p.at(-2.6 + i * 1.05, 0, z0 + (i % 2) * 0.6); p.set({ mood: 'laugh', armR: [150 + Math.sin(t * 8 + i) * 15, 10], holdR: kidCard(i), v: 'k' + i, armL: [140, 30], legs: (Math.floor(t * 5) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });

  // overlay: the 28 letters burst onto the screen + a big 한글 title
  const burst = (t, t0) => { if (window.NO_OVERLAY) return; const a = clamp((t - t0) / 0.9); if (a <= 0) return; ctx.save(); JAMO28.forEach((c, i) => { const ang = i / JAMO28.length * 6.283 + 0.3, r = eo(clamp(a * 1.3 - i * 0.02)) * (300 + (i % 3) * 70); const x = 540 + Math.cos(ang) * r, y = 1000 + Math.sin(ang) * r * 1.2, s = 90; ctx.globalAlpha = clamp(a * 3); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(i * 7) * 0.3); ctx.fillStyle = PA.CREAM; ctx.shadowColor = 'rgba(40,20,5,0.4)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 8; ctx.beginPath(); ctx.roundRect(-s * 0.65, -s * 0.65, s * 1.3, s * 1.3, 16); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = ['#B8322D', '#2E5FB0', '#2E7D4A', '#E2B33C'][i % 4]; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; jamo(ctx, c, -s * 0.45, -s * 0.45, s * 0.9, s * 0.9); ctx.restore(); }); ctx.restore(); };
  const hangulTitle = (t, t0, y = 1180, s = 230) => { if (window.NO_OVERLAY) return; const a = clamp((t - t0) / 0.8); if (a <= 0) return; ctx.save(); ctx.translate(540 - s * 1.08, y); ctx.fillStyle = PA.CREAM; ctx.shadowColor = 'rgba(40,20,5,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; ctx.beginPath(); ctx.roundRect(-50, -50, s * 2.16 + 100, s + 100, 30); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#B8322D'; ctx.lineWidth = s * 0.1; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; let n = 0; [...'한글'].forEach((c, i) => SYL[c].forEach(([j, px, py, pw, ph]) => { const k = clamp(a * 6 - n++); if (k > 0) { ctx.save(); ctx.globalAlpha = k; jamo(ctx, j, i * s * 1.08 + px * s, py * s, pw * s, ph * s, k); ctx.restore(); } })); ctx.restore(); };

  // 1 · COLD OPEN (RESOLUTION flash) → REWIND → CHARACTER intro: a giant paper ㄱ crashes down in front of Pip
  { const rw = Wd('king', 0) - 0.12, al = Wd('alphabet', 0), or = Wd('ordinary', 0);
    add({ id: 'S01', at: 0, note: 'COLD OPEN: split-second flash of the payoff — kids in modern Seoul cheering with Hangul letter cards under a 한글날 banner and fireworks; REWIND; Pip in the palace courtyard looks up as a giant paper ㄱ crashes down in front of him; he jumps', draw(lt, d, t, blit) {
      if (t < rw) { M.tick(t); mReset(t); kidsParty(t, 0.3);
        const b = beat(t, rw, [[0, V3(0.1, 2.6, 8.8), V3(0, 2.8, 7.8), V3(0, 2.2, -3)]]); run(M.scene, mAll, b); window.SHAKE = 4;
        blit(); badge('HANGUL DAY', 540, 1560, pop(t, 0.05), 90);
        const rr = seg(t, rw - 0.3, rw); if (rr > 0) { ctx.save(); ctx.globalAlpha = 0.5 * rr; for (let y = 0; y < 1920; y += 24) { ctx.fillStyle = (y / 24) % 2 ? '#FFFFFF' : '#000000'; ctx.fillRect(Math.sin(y * 0.3 + t * 40) * 60 * rr, y, 1080, 6); } ctx.restore(); BIG('◀◀ REWIND', pop(t, rw - 0.3), '#2E5FB0', 1560, 110, 0); }
        return; }
      P.tick(t); pReset();
      const walk = clamp((t - rw) / 1.0), land = al - 0.1, fall = clamp((t - land + 0.45) / 0.45);
      pPip.group.visible = true; pPip.at(lerp(-2.0, -0.7, eo(walk)), 0, 0.8);
      const shocked = t > land; pPip.set(pipSt(t, shocked ? (t > or ? 'laugh' : 'shock') : 'happy', { legs: walk < 1 ? 'walk' : shocked && t < land + 0.4 ? 'jump' : 'stand', phase: t * 7, armL: shocked ? [160, 40] : [20, 0], look: shocked ? [0.6, -0.2] : [0, 0], sweat: shocked && t < or ? 1 : 0 }));
      bigG.visible = fall > 0; bigG.position.set(0.6, lerp(9, 0.8, fall * fall), -1.3); bigG.rotation.z = (1 - fall) * 0.8;
      const b = beat(t, d, [[rw, V3(-0.3, 1.8, 7.4), V3(0, 1.9, 6.4), V3(0, 1.6, -1)], [land, V3(-0.1, 1.6, 6.4), V3(-0.1, 1.6, 5.8), V3(-0.1, 1.2, 0.0), null, LOOKS.close]]);
      run(P.scene, pAll, b); if (t > land && t < land + 0.35) window.SHAKE = 10;
      blit();
      if (b.i === 0) BIG('A KING?', pop(t, rw + 0.15), INK, 280, 140); else if (t < or) BIG('A WHOLE ALPHABET?!', pop(t, land), '#B8322D', 280, 105); else BIG('FOR EVERYONE!', pop(t, or), '#2E7D4A', 280, 130);
    } });
    cue(0, 'flash', { gain: 0.8 }); cue(0.05, 'cheer', { dur: 1.0, gain: 0.9 }); cue(0.3, 'sparkle', { dur: 0.7 }); cue(rw - 0.3, 'slide', { dur: 0.4, gain: 0.7 }); for (let i = 0; i < 3; i++) cue(rw + 0.1 + i * 0.3, 'tock', { gain: 0.3 }); cue(al - 0.5, 'whoosh', { gain: 0.8 }); cue(al - 0.1, 'thud', { gain: 1.0 }); cue(al, 'boing', { gain: 0.6 }); cue(or, 'pop'); }

  // 2 · SETTING: 600 years ago, writing = thousands of Chinese characters
  { const st = cut(1), si = Wd('Six', 1), ko = Wd('Korea', 1), th = Wd('thousands', 1);
    add({ id: 'S02', at: st, note: 'SETTING. beat 1: grand wide of the Joseon palace with mountains behind, 600 YEARS AGO badge; beat 2: the royal study, scrolls covered in thousands of brush characters, a book tower wobbles; THOUSANDS!', draw(lt, d, t, blit) {
      if (t < th - 0.2) { P.tick(t); pReset(); const b = beat(t, th - 0.2, [[st, V3(0.2, 3.6, 15.0), V3(0, 3.4, 13.0), V3(0, 3.6, -8)]]); run(P.scene, pAll, b); blit(); badge('600 YEARS AGO', 540, 300, pop(t, si), 90); if (t > ko - 0.1) BIG('KOREA', pop(t, ko - 0.1), '#2E5FB0', 1560, 140); return; }
      rKing.group.visible = false; flyers.forEach((f) => (f.visible = false)); sheet.visible = true; flame.scale.y = 1 + Math.sin(t * 15) * 0.2;
      books.forEach((bk, k) => { bk.rotation.z = Math.sin(t * 3 + k) * 0.03 * (k % 7); });
      const b = beat(t, st + d, [[th - 0.2, V3(-1.6, 1.6, 1.2), V3(-0.4, 1.7, 0.6), V3(-2.6, 1.5, -3.9), V3(2.6, 1.5, -3.9), LOOKS.close, 3.4]]);
      run(R.scene, [rKing], b); blit(); BIG('THOUSANDS!', pop(t, th - 0.1), INK, 280, 140);
    } });
    cue(st, 'whoosh'); cue(si, 'ding', { gain: 0.5 }); cue(th - 0.2, 'whoosh', { gain: 0.7 }); for (let i = 0; i < 8; i++) cue(th - 0.1 + i * 0.12, 'tock', { gain: 0.3 }); cue(th + 0.9, 'pop'); }

  // 3 · CONFLICT (1): nobles read, farmers can't
  { const st = cut(2), no = Wd('nobles', 2), fa = Wd('farmers', 2), co = Wd('couldn', 2);
    add({ id: 'S03', at: st, note: 'CONFLICT. beat 1: smug nobles in black gat hats read scrolls, noses up: NOBLES ONLY; beat 2: in the village, farmers crowd a notice on a post, scratch heads, a big ? pops', draw(lt, d, t, blit) {
      if (t < fa - 0.2) { T.tick(t); tAll.forEach((p) => (p.group.visible = false)); tScrolls.forEach((f) => (f.visible = false));
        officials.forEach((p, i) => { if (i > 2) return; p.group.visible = true; p.at(-1.4 + i * 1.4, 0, -0.6); p.set({ mood: 'smug', armR: [90, -50], armL: [90, -50], look: [0, 0.4], blink: blink(t, i) }); const f = tScrolls[i]; f.visible = true; f.position.set(-1.4 + i * 1.4, 1.0, -0.3); f.rotation.x = -0.5; f.scale.setScalar(0.8); });
        const b = beat(t, fa - 0.2, [[st, V3(0.3, 1.9, 6.2), V3(0, 1.8, 5.4), V3(0, 1.35, -0.6), null, LOOKS.close]]); run(T.scene, tAll, b); blit(); BIG('NOBLES ONLY', pop(t, no - 0.1), '#6A4E8A', 280, 120); return; }
      V.tick(t); sunCard.visible = false; vLetters.forEach((f) => (f.visible = false));
      farmers.forEach((p, i) => { p.group.visible = true; p.at(-1.3 + i * 0.95, 0, -0.6 + (i % 2) * 0.4); const lost = t > co - 0.1; p.set({ mood: lost ? (i % 2 ? 'worried' : 'sad') : 'neutral', armR: lost && i % 2 ? [150, -90] : [20, 0], armL: lost && !(i % 2) ? [140, 80] : [20, 0], look: [i < 2 ? 0.5 : -0.5, -0.4], flip: i < 2, sweat: lost ? 1 : 0, blink: blink(t, i) }); });
      const b = beat(t, st + d, [[fa - 0.2, V3(0.3, 1.8, 4.6), V3(0.1, 1.7, 3.8), V3(0.0, 1.3, -1.2), null, LOOKS.close]]); run(V.scene, farmers, b);
      blit(); BIG("CAN'T READ…", pop(t, co - 0.1), INK, 280, 130); const q = pop(t, co + 0.3); if (q > 0) { ctx.save(); ctx.translate(800, 620); ctx.scale(q, q); ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill(); ctx.fillStyle = '#B8322D'; ctx.font = '700 130px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 10); ctx.restore(); }
    } });
    cue(st, 'whoosh'); cue(no - 0.1, 'ding', { gain: 0.5 }); cue(fa - 0.2, 'whoosh', { gain: 0.7 }); cue(fa, 'chirp', { dur: 1.0, gain: 0.5 }); cue(co + 0.3, 'boing', { gain: 0.5 }); }

  // 4 · CHARACTER: King Sejong — "that's not fair"
  { const st = cut(3), ki = Wd('King', 3), th = Wd('thought', 3), nf = Wd('not', 3);
    add({ id: 'S04', at: st, note: 'CHARACTER. beat 1: King Sejong in red royal robes steps out onto the palace terrace (KING SEJONG); beat 2: close, his face turns from worried to determined, fist up — NOT FAIR! (shake)', draw(lt, d, t, blit) {
      P.tick(t); pReset(); sejong.group.visible = true; const w = clamp((t - st) / 1.0); sejong.at(lerp(-1.0, 0, eo(w)), 0, 0.2);
      const det = t > nf - 0.1; sejong.set({ mood: det ? 'angry' : t > th ? 'worried' : 'proud', legs: w < 1 ? 'walk' : 'stand', phase: t * 6, armR: det ? [160, -20] : [40, 0], armL: [30, 0], talk: det ? talk(t) : 0, look: t > th && !det ? [0.6, 0.3] : [0, 0], blink: blink(t) });
      const b = beat(t, st + d, [[st, V3(0.4, 2.1, 5.6), V3(0.1, 2.0, 4.6), V3(0, 1.5, 0.2)], [th - 0.1, V3(0.1, 1.85, 2.3), V3(0.05, 1.85, 2.0), V3(0, 1.72, 0.2), null, LOOKS.close, 1.9]]);
      run(P.scene, pAll, b); if (det && t < nf + 0.3) window.SHAKE = 8;
      blit(); if (b.i === 0) BIG('KING SEJONG', pop(t, ki), '#B8322D', 280, 140); else if (det) BIG('NOT FAIR!', pop(t, nf - 0.1), '#B8322D', 280, 160); else BIG('HMM…', pop(t, th), INK, 280, 120);
    } });
    cue(st, 'whoosh'); cue(ki, 'ding', { gain: 0.7 }); cue(th, 'heartbeat', { gain: 0.5 }); cue(nf - 0.1, 'slam', { gain: 0.9 }); }

  // 5 · CLIMAX (1): years of work by candlelight → 1443 → just 28 letters
  { const st = cut(4), wo = Wd('worked', 4), fo = Wd('fourteen', 4), tw = Wd('twenty', 4), le = Wd('letters', 4);
    add({ id: 'S05', at: st, note: 'CLIMAX. beat 1: night study, Sejong scribbles by candlelight, books pile up, candle shrinks (time-lapse); beat 2: 1443 badge, he leaps up; beat 3: paper letters ㄱ ㄴ ㅏ ㅗ… swirl up off the desk and BURST onto the screen: JUST 28 LETTERS!', draw(lt, d, t, blit) {
      rKing.group.visible = true; rKing.at(0, 0, -2.8); sheet.visible = true; books.forEach((bk) => (bk.rotation.z = 0));
      const up = t > fo - 0.1; const tl = clamp((t - st) / (fo - st)); candle.scale.y = lerp(1, 0.35, tl); candle.position.y = 0.55 + 0.15 * candle.scale.y; flame.position.y = 0.58 + 0.3 * candle.scale.y + 0.07; flame.scale.y = 1 + Math.sin(t * 15) * 0.2;
      rKing.set({ mood: up ? 'laugh' : 'tired', armR: up ? [160, 30] : [100 + Math.sin(t * 20) * 14, -40 + Math.cos(t * 20) * 14], armL: up ? [160, 30] : [60, -40], legs: up && t < fo + 0.4 ? 'jump' : 'stand', sweat: up ? 0 : 1, blink: blink(t) });
      flyers.forEach((f, i) => { const a = clamp((t - tw + 0.4 - i * 0.04) / 1.3); f.visible = a > 0; const ang = i / flyers.length * 6.283 + t * 0.6; f.position.set(Math.cos(ang) * (0.4 + a * 1.6), 0.7 + a * (1.0 + (i % 4) * 0.35), -1.9 + Math.sin(ang) * a * 0.8); f.rotation.z = Math.sin(t * 2 + i) * 0.3; f.scale.setScalar(Math.max(0.01, eob(clamp(a * 2)))); });
      const b = beat(t, st + d, [[st, V3(0.9, 1.6, 0.8), V3(0.6, 1.5, 0.4), V3(0, 1.0, -2.2), null, LOOKS.close, 2.8], [fo - 0.1, V3(0, 1.8, 1.4), V3(0, 1.8, 1.0), V3(0, 1.6, -2.8), null, LOOKS.close, 3.7], [tw - 0.4, V3(0.2, 2.2, 3.4), V3(0, 2.4, 2.6), V3(0, 1.9, -2.2)]]);
      run(R.scene, [rKing], b); if (b.i === 1 && t < fo + 0.3) window.SHAKE = 6;
      blit();
      if (b.i === 0) BIG('YEARS OF WORK', pop(t, wo), INK, 280, 120); else if (b.i === 1) badge('1443', 540, 300, pop(t, fo - 0.1), 120); else { burst(t, le - 0.2); counter(t, tw - 0.3, le, 1, 28, (n) => n + ' LETTERS!', 280, '#B8322D', 140, -0.03); }
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.35, 'zip', { gain: 0.25 }); cue(fo - 0.1, 'ding', { gain: 0.8 }); cue(fo, 'boing', { gain: 0.5 }); cue(tw - 0.4, 'whoosh', { gain: 0.8 }); cue(tw - 0.2, 'sparkle', { dur: 1.6 }); for (let i = 0; i < 6; i++) cue(le - 0.2 + i * 0.1, 'pop', { gain: 0.35 }); }

  // 6 · CONFLICT (2): officials are furious — "An alphabet for everyone? Never!"
  { const st = cut(5), of = Wd('officials', 5), fu = Wd('furious', 5), an = Wd('An', 5), ne = Wd('Never', 5);
    add({ id: 'S06', at: st, note: 'CONFLICT 2. beat 1: in the throne hall, officials stomp in, red-faced, waving scrolls at the king; beat 2: close on the angriest official (shake): "An alphabet for everyone?"; beat 3: all of them together: NEVER!', draw(lt, d, t, blit) {
      T.tick(t); tScholars.forEach((p) => (p.group.visible = false)); tScrolls.forEach((f) => (f.visible = false));
      tKing.group.visible = true; tKing.at(0, 0.5, -3.1); tKing.set({ mood: 'neutral', armR: [30, 0], blink: blink(t) });
      const inn = clamp((t - st) / 1.0); officials.forEach((p, i) => { p.group.visible = true; p.at(-2.1 + i * 1.4, 0, lerp(2.2, 0.0, eo(inn)) + (i % 2) * 0.3); p.set({ mood: 'angry', legs: inn < 1 ? 'walk' : (t > ne - 0.1 && t < ne + 0.4 ? 'jump' : 'stand'), phase: t * 8 + i, armR: [130 + Math.sin(t * 10 + i) * 25, 20], armL: [60, -30], sweat: 1, talk: t > an - 0.1 ? talk(t + i) : 0, blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.3, 2.4, 8.0), V3(0.1, 2.3, 7.0), V3(0, 1.4, -1.2)], [an - 0.15, V3(-0.6, 1.75, 2.0), V3(-0.65, 1.75, 1.75), V3(-0.7, 1.7, 0.3), null, LOOKS.close, 1.6], [ne - 0.12, V3(0.1, 1.9, 4.0), V3(0.1, 1.85, 3.4), V3(0, 1.5, 0)]]);
      run(T.scene, tAll, b); if (b.i === 1 && t < an + 0.25) window.SHAKE = 6; if (b.i === 2 && t < ne + 0.4) window.SHAKE = 10;
      blit();
      if (b.i === 0) BIG('FURIOUS!', pop(t, fu - 0.1), '#B8322D', 280, 150); else if (b.i === 1) bubble('An alphabet', 'for EVERYONE?!', 540, 560, pop(t, an - 0.1), [-60, 200], 70); else BIG('NEVER!', pop(t, ne - 0.12), '#B8322D', 280, 170);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.17, 'tock', { gain: 0.4 }); cue(st + 0.3, 'crowd', { dur: 2.6, gain: 0.8 }); cue(fu - 0.1, 'slam', { gain: 0.7 }); cue(an - 0.1, 'pop'); cue(ne - 0.12, 'slam', { gain: 1.0 }); }

  // 7 · CLIMAX (2) / the turn: Sejong stands firm; "learn it in one morning" → a farmer reads at sunrise
  { const st = cut(6), ba = Wd('back', 6), sc = Wd('scholars', 6), cl = Wd('clever', 6), mo = Wd('morning', 6);
    add({ id: 'S07', at: st, note: 'TURN. beat 1: Sejong rises from the throne, arms folded, proud — the officials shrink back; beat 2: two scholars hold up the new book; beat 3: the village at sunrise — the sun pops up, and a farmer kid reads the letters for the first time, jumping with joy: ONE MORNING!', draw(lt, d, t, blit) {
      if (t < cl - 0.2) { T.tick(t); tScrolls.forEach((f) => (f.visible = false));
        tKing.group.visible = true; tKing.at(0, 0.5, -3.1); tKing.set({ mood: 'proud', armR: [40, -70], armL: [40, -70], blink: blink(t) });
        officials.forEach((p, i) => { p.group.visible = t < sc - 0.1; p.at(-2.1 + i * 1.4, 0, 0.3 + (i % 2) * 0.3); p.set({ mood: 'shock', armL: [30, 0], armR: [30, 0], legs: 'stand', blink: 0, sweat: 1 }); });
        tScholars.forEach((p, i) => { p.group.visible = t > sc - 0.1; p.at(-0.6 + i * 1.2, 0, 0.3); p.set({ mood: 'happy', armR: [110, -20], armL: [110, -20], look: [0, 0], blink: blink(t, i) }); const f = tScrolls[i]; f.visible = p.group.visible; f.position.set(-0.6 + i * 1.2, 1.0, 0.55); f.rotation.x = 0; f.scale.setScalar(0.8); });
        const b = beat(t, cl - 0.2, [[st, V3(0.1, 2.0, 1.6), V3(0.05, 2.0, 1.1), V3(0, 2.0, -3.1), null, LOOKS.close, 4.0], [sc - 0.1, V3(0.2, 1.8, 5.0), V3(0, 1.8, 4.4), V3(0, 1.4, 0.3), null, LOOKS.close]]);
        run(T.scene, tAll, b); blit(); if (b.i === 0) BIG("DIDN'T BACK DOWN", pop(t, ba - 0.2), '#2E5FB0', 280, 105); else BIG('THE NEW BOOK', pop(t, sc - 0.1), INK, 280, 120); return; }
      V.tick(t); const sr = eo(seg(t, cl - 0.2, mo)); sunCard.visible = true; sunCard.position.set(-1.6, lerp(-0.8, 2.9, sr), -6); sunCard.rotation.z = t * 0.6;
      farmers.forEach((p, i) => { p.group.visible = i >= 2; p.at(i === 3 ? 0.2 : 1.4, 0, 0.2); });
      const reads = t > mo - 0.3; farmers[3].set({ mood: reads ? 'laugh' : 'neutral', armR: [100, 30], armL: reads ? [160, 30] : [60, 0], legs: reads && (Math.floor(t * 5) % 2) ? 'jump' : 'stand', look: reads ? [0, 0] : [-0.5, -0.4], blink: blink(t) });
      farmers[2].set({ mood: reads ? 'happy' : 'neutral', armR: [60, -20], flip: false, look: [-0.6, 0], blink: blink(t, 2) });
      vLetters.forEach((f, i) => { const a = clamp((t - cl - 0.1 - i * 0.18) / 0.4); f.visible = a > 0; f.position.set(-0.75 + i * 0.5, 2.05 + Math.sin(t * 3 + i) * 0.05, 0.25); f.scale.setScalar(Math.max(0.01, eob(a))); });
      const b = beat(t, st + d, [[cl - 0.2, V3(0.4, 1.7, 4.6), V3(0.3, 1.7, 3.9), V3(0.0, 1.6, -0.5), null, LOOKS.close]]); run(V.scene, farmers, b);
      blit(); BIG('ONE MORNING!', pop(t, mo - 0.2), '#E08A1E', 280, 140);
    } });
    cue(st, 'whoosh'); cue(ba - 0.2, 'stamp', { gain: 0.7 }); cue(sc - 0.1, 'sparkle', { dur: 1.0 }); cue(cl - 0.2, 'whoosh', { gain: 0.7 }); cue(cl, 'chirp', { dur: 1.6, gain: 0.6 }); for (let i = 0; i < 4; i++) cue(cl + 0.1 + i * 0.18, 'pop', { gain: 0.5 }); cue(mo - 0.2, 'ding', { gain: 0.8 }); }

  // 8 · RESOLUTION: it's called Hangul, and Korea celebrates it every year
  { const st = cut(7), ha = Wd('Hangul', 7), ce = Wd('celebrates', 7), ho = Wd('holiday', 7);
    add({ id: 'S08', at: st, note: 'RESOLUTION. beat 1: big 한글 title draws itself stroke by stroke; beat 2: modern Seoul on Hangul Day — kids jump with letter cards under the 한글날 banner, flags, fireworks; Pip joins in', draw(lt, d, t, blit) {
      M.tick(t); mReset(t); kidsParty(t, 0.6); mPip.group.visible = t > ce - 0.2; mPip.at(0.3, 0, 1.6); mPip.set(pipSt(t, 'laugh', { armL: [150, 20], legs: (Math.floor(t * 5)) % 2 ? 'jump' : 'stand' }));
      const b = beat(t, st + d, [[st, V3(0.1, 3.6, 6.4), V3(0, 3.4, 5.8), V3(0, 3.2, -5)], [ce - 0.2, V3(0.2, 2.6, 10.6), V3(0, 2.7, 9.6), V3(0, 2.4, -2.5)]]);
      run(M.scene, mAll, b);
      blit();
      if (b.i === 0) { hangulTitle(t, ha - 0.3, 980, 240); BIG('HANGUL', pop(t, ha - 0.1), '#2E5FB0', 280, 150); } else { BIG('EVERY YEAR!', pop(t, ce - 0.2), '#B8322D', 280, 140); badge('OCTOBER 9', 540, 1560, pop(t, ho - 0.3), 90); }
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(Wd('Hangul', 7) - 0.3 + i * 0.13, 'zip', { gain: 0.3 }); cue(ce - 0.2, 'cheer', { dur: 2.6, gain: 1.0 }); cue(ce, 'sparkle', { dur: 2 }); cue(ho - 0.3, 'pop'); }

  // 9 · CTA
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip in the palace courtyard next to the giant ㄱ; LIKE and SUBSCRIBE buttons pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      P.tick(t); const k = eio(clamp(lt / d)); pReset(); bigG.visible = true; bigG.position.set(-2.2, 0.8, 0.6); bigG.rotation.z = 0.15;
      pPip.group.visible = true; pPip.at(-0.5, 0, 1.8); pPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(P.scene, [pPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
