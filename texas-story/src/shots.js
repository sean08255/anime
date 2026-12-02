// TEXAS (Paper Diorama, one story): San Jacinto, 1836 — a tiny army wins Texas its freedom in 18 minutes.
// Rules from expert feedback: one-second hook, motivated cuts only (1–2 per line), planted characters, continuity, few SFX.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, likeSub } from './core/dio.js';

const LK = {
  houston: { body: '#5A4636', pattern: 'vest', patCol: '#C9A86A', hat: 'boater', hatCol: '#6A4A2E', band: '#3E2C1E', neck: 'scarf', neckCol: '#B8322D' },
  texan: (i) => ({ body: ['#B98A5A', '#8A6A40', '#C9A86A', '#6A7A4A', '#9A5A3A', '#7A8A9A'][i % 6], pattern: ['plain', 'check', 'vest', 'overalls', 'plain', 'check'][i % 6], patCol: ['#F4EFE4', '#6A4A2E', '#5A3A22', '#3C5FA8', '#F4EFE4', '#B8322D'][i % 6], hat: ['boater', 'cap', 'beanie', 'boater', 'cap', 'boater'][i % 6], hatCol: ['#8A6A40', '#3E2C1E', '#B5553C', '#6A4A2E', '#5A3A22', '#C9A86A'][i % 6], band: '#3E2C1E', extra: i % 2 ? ['mustache'] : ['freckles'] }),
  mex: (i) => ({ body: '#2E4E8A', pattern: 'vest', patCol: '#F4EFE4', hat: 'tophat', hatCol: '#1E1E26', band: '#B8322D', neck: 'collar', neckCol: '#B8322D', extra: i % 3 === 0 ? ['mustache'] : [] }),
  santa: { body: '#2E4E8A', pattern: 'vest', patCol: '#E2B33C', hat: 'tophat', hatCol: '#1E1E26', band: '#E2B33C', neck: 'collar', neckCol: '#E2B33C', extra: ['mustache'] },
  santaPlain: { body: '#D9CBB0', pattern: 'plain', hat: 'cap', hatCol: '#9A8A70', extra: ['mustache'] },
  leader: (i) => ({ body: ['#2A2A33', '#4A3A5A'][i % 2], pattern: 'vest', patCol: '#F4EFE4', hat: 'tophat', hatCol: '#1E1E26', neck: 'bowtie', neckCol: '#F4EFE4', extra: ['mustache'] }),
};

const RIFLE = (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(-0.95); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#8A5A2B'; g.beginPath(); g.moveTo(-70, -16); g.lineTo(40, -9); g.lineTo(40, 9); g.lineTo(-70, 22); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#4A4A55'; g.beginPath(); g.rect(36, -7, 200, 12); g.fill(); g.stroke(); g.restore(); };
const QUILL = (g, x, y) => { g.save(); g.translate(x, y - 30); g.rotate(-0.4); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -40, 14, 50, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 30); g.stroke(); g.restore(); };
const lone = (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(0, 0, 10, h); const fx = 12, fw = w - 12, fh = h * 0.42; g.fillStyle = '#002868'; g.fillRect(fx, 4, fw / 3, fh); g.fillStyle = '#FFFFFF'; g.fillRect(fx + fw / 3, 4, fw * 2 / 3, fh / 2); g.fillStyle = '#BF0A30'; g.fillRect(fx + fw / 3, 4 + fh / 2, fw * 2 / 3, fh / 2);
  g.fillStyle = '#FFFFFF'; g.beginPath(); const cx = fx + fw / 6, cy = 4 + fh / 2, r = fw * 0.11; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.42 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.fill(); };
const mexFlag = (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(0, 0, 10, h); const fx = 12, fw = w - 12, fh = h * 0.42; ['#006847', '#FFFFFF', '#CE1126'].forEach((c, i) => { g.fillStyle = c; g.fillRect(fx + i * fw / 3, 4, fw / 3 + 1, fh); }); g.fillStyle = '#8A6A40'; g.beginPath(); g.arc(fx + fw / 2, 4 + fh / 2, fh * 0.14, 0, 7); g.fill(); };
// 1836 map card: Mexico with Texas marked
const mapCard = (withTexas) => (g, w, h) => { g.fillStyle = '#F4E9CF'; g.fillRect(0, 0, w, h); g.fillStyle = '#9FC6DE'; g.fillRect(0, h * 0.62, w, h * 0.38); g.fillRect(w * 0.8, 0, w * 0.2, h);
  g.fillStyle = '#D9C08A'; g.beginPath(); [[0.05, 0.05], [0.78, 0.05], [0.78, 0.5], [0.66, 0.62], [0.52, 0.95], [0.3, 0.95], [0.12, 0.6], [0.05, 0.4]].forEach(([x, y], i) => (i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.fill();
  g.fillStyle = withTexas ? '#E58A6A' : '#6A4630'; g.beginPath(); [[0.45, 0.08], [0.6, 0.08], [0.6, 0.2], [0.78, 0.25], [0.78, 0.5], [0.66, 0.6], [0.5, 0.42], [0.42, 0.3]].forEach(([x, y], i) => (i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.fill();
  g.strokeStyle = '#B8322D'; g.setLineDash([16, 10]); g.lineWidth = 8; g.stroke(); g.setLineDash([]);
  g.fillStyle = '#3E2C1E'; g.font = `700 ${h * 0.09}px Caladea`; g.textAlign = 'center'; g.fillText('MEXICO', w * 0.33, h * 0.6); if (withTexas) { g.fillStyle = '#B8322D'; g.fillText('TEXAS', w * 0.61, h * 0.38); } g.strokeStyle = '#6A4630'; g.lineWidth = 16; g.strokeRect(0, 0, w, h); };

const TX = [[0.45, 0.08], [0.6, 0.08], [0.6, 0.2], [0.78, 0.25], [0.78, 0.5], [0.66, 0.6], [0.5, 0.42], [0.42, 0.3]];
const texasPiece = (g, w, h) => { g.fillStyle = '#E58A6A'; g.beginPath(); TX.forEach(([x, y], i) => { const px = (x - 0.42) / 0.36 * w, py = (y - 0.08) / 0.52 * h; i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); g.fill(); g.strokeStyle = '#B8322D'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#B8322D'; g.font = `700 ${h * 0.17}px Caladea`; g.textAlign = 'center'; g.fillText('TEXAS', w * 0.53, h * 0.58); };
const HAT = (col) => (g, w, h) => { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(w / 2, h * 0.72, w * 0.46, h * 0.18, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w * 0.27, h * 0.2, w * 0.46, h * 0.52, [20, 20, 4, 4]); g.fill(); g.stroke(); g.fillStyle = '#3E2C1E'; g.fillRect(w * 0.27, h * 0.56, w * 0.46, h * 0.1); };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const sph = (r, col, x, y, z, parent, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), PA.cardMat(col)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);

  // ════ P: the Texas prairie (live oaks, cacti, tall grass) + Santa Anna's camp ════
  const P = stage(E, { sky: ['#8FC0E8', '#F6DDB0'], ground: '#C2AE6E', hills: ['#B59A5A', '#9A8A5A', '#8A8AA0', null], trees: { n: 10, kind: 'tree', cols: ['#6A8A3E', '#7A9A4A'], x: [-30, 30], z: [-14, -30] }, bushes: 10, bushCol: '#9A8A4A' });
  const oak = (x, z, s) => { const g = new THREE.Group(); const tr = cyl(0.25, 2.2, '#6A4630', 0, 1.1, 0, g, 12); sph(1.5, '#5E7A34', 0, 2.8, 0, g, 1.3, 0.7, 1.1); sph(1.1, '#6A8A3E', -1.2, 2.5, 0.3, g, 1.2, 0.7, 1); sph(1.0, '#6A8A3E', 1.2, 2.6, -0.2, g, 1.2, 0.7, 1); g.position.set(x, 0, z); g.scale.setScalar(s); P.scene.add(g); };
  [[-8, -7, 1.1], [-12, -12, 1.3], [9.5, -11, 1.2], [-4, -14, 1.0], [13, -8, 1.0]].forEach((a) => oak(...a));
  const cactus = (x, z) => { const g = new THREE.Group(); cyl(0.18, 1.5, '#4E8A4A', 0, 0.75, 0, g, 12); const a1 = cyl(0.11, 0.6, '#4E8A4A', -0.32, 1.0, 0, g, 10); const b1 = cyl(0.11, 0.35, '#4E8A4A', -0.2, 0.75, 0, g, 10); b1.rotation.z = Math.PI / 2; const a2 = cyl(0.11, 0.5, '#4E8A4A', 0.3, 1.15, 0, g, 10); const b2 = cyl(0.11, 0.3, '#4E8A4A', 0.2, 0.92, 0, g, 10); b2.rotation.z = Math.PI / 2; g.position.set(x, 0, z); P.scene.add(g); };
  cactus(-5.2, 1.4); cactus(6.8, 1.6); cactus(-9, -2);
  const tents = [[3.2, -3.6], [5.6, -2.6], [7.6, -4.2], [1.2, -5.0]].map(([x, z], i) => { const t = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.6, 4), PA.cardMat('#F2EAD6')); t.position.set(x, 0.8, z); t.rotation.y = Math.PI / 4 + i * 0.2; t.castShadow = t.receiveShadow = true; P.scene.add(t); return t; });
  const mexF = P.put(F(mexFlag, 320, 420, 1.3, { halo: 0.8 }), 4.4, 0, -4.4);
  const signSJ = P.put(F(D.sign('SAN JACINTO', { bg: '#6A4630', fg: '#FBF3E2' }), 620, 340, 1.7, { halo: 1 }), -2.8, 0, -1.0);
  const fire = new THREE.Group(); [0, 1, 2].forEach((k) => { const l = cyl(0.05, 0.6, '#5A3A22', 0, 0.05, 0, fire, 8); l.rotation.z = Math.PI / 2; l.rotation.y = k * 1.05; }); const flame = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.4, 8), new THREE.MeshBasicMaterial({ color: '#F2A23A' })); flame.position.y = 0.25; fire.add(flame); fire.position.set(3.6, 0, -1.4); P.scene.add(fire);
  // the Republic's little capitol (wooden, porch columns) + Lone Star flag
  const capitol = new THREE.Group(); box(5.6, 2.8, 2.6, '#E9DCC0', 0, 1.4, 0, capitol); const r1 = box(6.0, 0.12, 1.8, '#8A5A3A', 0, 3.25, -0.6, capitol); r1.rotation.x = 0.45; const r2 = box(6.0, 0.12, 1.8, '#8A5A3A', 0, 3.25, 0.6, capitol); r2.rotation.x = -0.45; for (let k = 0; k < 4; k++) cyl(0.1, 2.6, '#FBF3E2', -2.1 + k * 1.4, 1.3, 1.5, capitol, 10); box(5.8, 0.15, 1.2, '#B98A5A', 0, 2.65, 1.5, capitol); for (let k = 0; k < 4; k++) box(0.6, 0.8, 0.05, '#5E7FA8', -2.1 + k * 1.4, 1.6, 1.31, capitol); box(0.8, 1.6, 0.05, '#6A4630', 0, 0.8, 1.31, capitol);
  capitol.position.set(0, 0, -6.5); P.scene.add(capitol); const loneF = P.put(F(lone, 420, 640, 2.2, { halo: 1 }), 2.1, 0, -4.2);
  const houston = person(LK.houston); P.scene.add(houston.group);
  const texans = [0, 1, 2, 3, 4, 5].map((i) => { const p = person(LK.texan(i)); P.scene.add(p.group); return p; });
  const mex = Array.from({ length: 8 }, (_, i) => { const p = person(LK.mex(i)); P.scene.add(p.group); return p; });
  const mexMore = Array.from({ length: 8 }, (_, i) => { const p = person(LK.mex(i + 3)); P.scene.add(p.group); return p; });
  const santa = person(LK.santa); P.scene.add(santa.group); const santaPlain = person(LK.santaPlain); P.scene.add(santaPlain.group);
  const leaders = [0, 1].map((i) => { const p = person(LK.leader(i)); P.scene.add(p.group); return p; });
  const crowd = Array.from({ length: 6 }, (_, i) => { const p = person(LK.texan(i + 2)); P.scene.add(p.group); return p; });
  const pip = person(PIP); P.scene.add(pip.group); const LS = likeSub(P.scene, -0.5, 0, 1.8);
  const zzMk = () => { const f = F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 6; g.font = `700 ${h * 0.5}px Caladea`; g.textAlign = 'center'; g.strokeText('z', w * 0.3, h * 0.9); g.fillText('z', w * 0.3, h * 0.9); g.font = `700 ${h * 0.7}px Caladea`; g.strokeText('Z', w * 0.7, h * 0.6); g.fillText('Z', w * 0.7, h * 0.6); }, 200, 200, 0.45, { halo: 0.4, shadow: false }); f.mesh.geometry.center(); P.scene.add(f); return f; };
  const zz = [0, 1, 2, 3].map(zzMk);
  const bushHide = P.put(F(D.bush('#7E9A4A'), 400, 220, 1.6, { halo: 1 }), 5.0, 0, 0.55);
  const grass = P.put(F(D.bush('#8A9A4A'), 500, 220, 1.9, { halo: 1 }), -1.4, 0, 2.2);
  const hats = ['#8A6A40', '#3E2C1E', '#C9A86A', '#6A4A2E', '#5A3A22'].map((c) => { const f = F(HAT(c), 200, 160, 0.4, { halo: 0.4, shadow: false }); f.mesh.geometry.center(); P.scene.add(f); return f; });
  const all = [houston, ...texans, ...mex, ...mexMore, santa, santaPlain, ...leaders, ...crowd, pip];
  const reset = (t) => { all.forEach((p) => (p.group.visible = false)); LS.hide(); zz.forEach((z) => (z.visible = false)); capitol.visible = false; loneF.visible = false; tents.forEach((x) => (x.visible = true)); mexF.visible = true; fire.visible = true; signSJ.visible = false; bushHide.visible = false; grass.visible = false; hats.forEach((h) => (h.visible = false)); flame.scale.y = 1 + Math.sin(t * 14) * 0.25; };

  // ════ H: the independence hall (Washington-on-the-Brazos, 1836) ════
  const H = room(E, { wall: '#B98A5A', floor: '#7A5238', beams: '#6A4630' });
  const mapA = H.put(F(mapCard(true), 900, 700, 2.4, { halo: 0.8 }), -0.2, 1.5, -3.6), mapB = H.put(F(mapCard(false), 900, 700, 2.4, { halo: 0.8 }), -0.2, 1.5, -3.6);
  const piece = F(texasPiece, 324, 364, 0.86, { halo: 0.8 }); piece.mesh.geometry.center(); H.scene.add(piece);
  box(3.2, 0.85, 1.2, '#6A4630', 0, 0.42, -1.6, H.scene); box(3.3, 0.06, 1.3, '#8A6040', 0, 0.88, -1.6, H.scene);
  const decl = F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#3E2C1E'; g.font = `700 ${h * 0.09}px Caladea`; g.textAlign = 'center'; g.fillText('DECLARATION', w / 2, h * 0.16); g.fillText('OF INDEPENDENCE', w / 2, h * 0.28); g.fillStyle = '#9B8A70'; for (let k = 0; k < 4; k++) g.fillRect(w * 0.12, h * (0.36 + k * 0.07), w * 0.76, 6); }, 400, 520, 0.6, { halo: 0.3, edge: 3, shadow: false });
  decl.rotation.x = -Math.PI / 2; decl.position.set(0, 0.92, -1.45); H.scene.add(decl);
  const sigs = F((g, w, h) => { g.strokeStyle = '#2A2A55'; g.lineWidth = 5; g.lineCap = 'round'; for (let k = 0; k < 5; k++) { g.beginPath(); const y = h * (0.2 + k * 0.15); g.moveTo(w * 0.1, y); for (let x = 0; x < 8; x++) g.lineTo(w * (0.1 + x * 0.1), y + Math.sin(x * 2 + k) * 10); g.stroke(); } }, 400, 160, 0.6, { halo: 0, edge: 0, shadow: false });
  sigs.rotation.x = -Math.PI / 2; sigs.position.set(0, 0.924, -1.5); H.scene.add(sigs);
  const delegates = [0, 1, 2].map((i) => { const p = person(LK.texan(i + 3)); H.scene.add(p.group); return p; }); const writer = person(LK.leader(0)); H.scene.add(writer.group);

  // overlay: a paper stopwatch that ticks 0 → 18 minutes
  const watch = (t, t0, t1, x = 540, y = 1180, s = 1) => { if (window.NO_OVERLAY) return; const a = pop(t, t0); if (a <= 0) return; const m = Math.round(18 * eo(clamp((t - t0) / (t1 - t0)))); ctx.save(); ctx.translate(x, y); ctx.scale(a * s, a * s);
    ctx.shadowColor = 'rgba(40,20,5,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; ctx.fillStyle = '#E2B33C'; ctx.beginPath(); ctx.arc(0, 0, 200, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillRect(-30, -250, 60, 50); ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.arc(0, 0, 170, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 8; for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283; ctx.beginPath(); ctx.moveTo(Math.sin(an) * 140, -Math.cos(an) * 140); ctx.lineTo(Math.sin(an) * 160, -Math.cos(an) * 160); ctx.stroke(); }
    ctx.fillStyle = '#B8322D'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + m / 60 * 6.283); ctx.closePath(); ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#B8322D'; ctx.lineWidth = 12; ctx.lineCap = 'round'; const an = m / 60 * 6.283; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an) * 130, -Math.cos(an) * 130); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '700 70px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(m + ' MIN', 0, 75); ctx.restore(); };

  // the Texan army's positions are shared by several shots (continuity)
  const armyAt = (i) => [-3.6 + (i % 3) * 0.75, -0.2 - Math.floor(i / 3) * 0.7];
  const camp = (i) => [1.6 + (i % 4) * 1.1, -1.0 - Math.floor(i / 4) * 1.2];

  // 1 · HOOK: the tiny army CHARGES straight at the camera (stopwatch already ticking) → on "eighteen": the enemy flees, 18 MINUTES?!
  { const ei = Wd('eighteen', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: frame 1 = low angle, the Texan army charging straight at the camera across the prairie, rifles up, yelling, dust shake; a paper stopwatch already ticking: THIS TINY ARMY…; on "eighteen": wide — blue soldiers flee off to the right, the Texans throw their arms up, the stopwatch hits 18: 18 MINUTES?!', draw(lt, d, t, blit) {
      P.tick(t); reset(t); const win = t > ei - 0.1;
      if (!win) { tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false;
        const c = clamp(t / (ei + 0.3));
        houston.group.visible = true; houston.at(0.1, 0, lerp(-5.2, 0.6, c)); houston.set({ mood: 'angry', legs: 'run', phase: t * 12, armR: [150, -10], armL: [70, 40], talk: talk(t), blink: 0 });
        texans.forEach((p, i) => { p.group.visible = true; p.at([-1.1, 1.2, -0.5, 0.7, -1.7, 1.8][i], 0, lerp(-6.2 - (i % 3) * 0.5, -0.4 - (i % 3) * 0.5, c)); p.set({ mood: 'angry', legs: 'run', phase: t * 12 + i, armR: [100, -30], holdR: RIFLE, v: 'r', armL: [60, 40], talk: talk(t + i), blink: 0 }); });
        const b = beat(t, ei - 0.1, [[0, V3(0.0, 0.75, 4.4), V3(0.0, 0.8, 4.2), V3(0.0, 1.6, -3)]]); run(P.scene, all, b); window.SHAKE = 2.5;
        blit(); BIG('THIS TINY ARMY…', pop(t, 0.08), INK, 280, 125); watch(t, 0.1, ei + 0.9, 800, 1500, 0.55); return; }
      houston.group.visible = true; houston.at(0.2, 0, 0.9); houston.set({ mood: 'laugh', armR: [160, 20], armL: [150, 30], legs: Math.floor(t * 5) % 2 ? 'jump' : 'stand', blink: blink(t) });
      texans.forEach((p, i) => { p.group.visible = true; p.at(-1.4 + (i % 3) * 0.75, 0, 0.3 - Math.floor(i / 3) * 0.6); p.set({ mood: 'laugh', armR: [150, 20], holdR: RIFLE, v: 'r', armL: [150, 30], legs: (Math.floor(t * 5) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
      const fl = clamp((t - ei + 0.1) / 1.4); mex.forEach((p, i) => { p.group.visible = fl < 1; const [cx, cz] = camp(i); p.at(cx + eo(fl) * 5, 0, cz); p.set({ mood: 'shock', legs: 'run', phase: t * 12 + i, armL: [150, 40], armR: [150, 40], flip: true, sweat: 1, blink: 0 }); });
      const b = beat(t, d, [[ei - 0.1, V3(0.6, 2.3, 7.6), V3(0.6, 2.4, 8.2), V3(0.4, 1.3, -0.8)]]); run(P.scene, all, b);
      blit(); watch(t, 0.1, ei + 0.9, 800, 1500, 0.55); BIG('18 MINUTES?!', pop(t, ei - 0.1), '#B8322D', 280, 155);
    } });
    cue(0, 'crowd', { dur: 3.2, gain: 0.85 }); for (let i = 0; i < 5; i++) cue(0.2 + i * 0.6, 'thud', { gain: 0.35 }); cue(ei - 0.1, 'ding', { gain: 0.8 }); cue(ei, 'cheer', { dur: 1.2, gain: 0.8 }); }

  // 2 · SETTING: 1836, Texas is part of Mexico → the Texans declare independence
  { const st = cut(1), ei = Wd('eighteen', 1), mx = Wd('Mexico', 1), de = Wd('declared', 1);
    add({ id: 'S02', at: st, note: 'beat 1: a log hall, delegates in front of a big paper map — MEXICO, with Texas marked in red: 1836 / PART OF MEXICO; beat 2 (on "declared"): close on the desk, a quill signs the DECLARATION OF INDEPENDENCE, the delegates cheer', draw(lt, d, t, blit) {
      const signing = t > de - 0.1;
      writer.group.visible = true; writer.at(0.2, 0, -2.4); writer.set({ mood: signing ? 'proud' : 'neutral', armR: signing ? [100 + Math.sin(t * 20) * 12, -30 + Math.cos(t * 20) * 12] : [30, 0], holdR: QUILL, v: 'q', look: signing ? [0, 0.6] : [0, 0], blink: blink(t) });
      delegates.forEach((p, i) => { p.group.visible = true; p.at([-1.5, 1.6, -0.8][i], 0, [-2.2, -2.1, -2.7][i]); p.set({ mood: t > Wd('independence', 1) ? 'laugh' : 'neutral', armL: t > Wd('independence', 1) ? [150, 30] : [20, 0], look: [i === 1 ? -0.5 : 0.5, 0.2], flip: i !== 1, blink: blink(t, i) }); });
      sigs.scale.x = Math.max(0.001, clamp((t - de) / 0.8));
      const ind = Wd('independence', 1), rip = eob(clamp((t - ind + 0.05) / 0.7)); mapA.visible = t < ind - 0.05; mapB.visible = !mapA.visible;
      piece.visible = !mapA.visible; piece.position.set(lerp(0.04, 0.0, rip), lerp(2.72, 2.4, rip), lerp(-3.55, -1.0, rip)); piece.rotation.set(0, Math.sin(t * 6) * 0.25 * rip, lerp(0, -0.25, rip) + Math.sin(t * 4) * 0.06 * rip); piece.scale.setScalar(lerp(1, 1.25, rip));
      const b = beat(t, st + d, [[st, V3(0.1, 1.9, 4.2), V3(0, 1.85, 3.7), V3(-0.1, 1.5, -2.4)], [de - 0.1, V3(0.1, 2.0, 0.2), V3(0.05, 1.9, 0.0), V3(0, 0.95, -1.45), null, LOOKS.close, 2.0], [ind - 0.12, V3(-0.05, 2.35, 1.6), V3(-0.05, 2.4, 1.3), V3(-0.1, 2.45, -3.6), null, LOOKS.close, 2.6]]);
      run(H.scene, [writer, ...delegates], b);
      blit();
      if (b.i === 0) { badge('1836', 540, 1560, pop(t, ei - 0.1), 110); if (t > mx - 0.1) BIG('PART OF MEXICO', pop(t, mx - 0.1), '#2E7D4A', 280, 115); }
      else if (b.i === 1) BIG('SIGNED!', pop(t, de + 0.1), INK, 280, 140); else BIG('INDEPENDENCE!', pop(t, ind), '#B8322D', 280, 130);
    } });
    cue(de - 0.1, 'typewriter', { dur: 0.9, gain: 0.35 }); cue(Wd('independence', 1) - 0.05, 'zip', { gain: 0.9 }); cue(Wd('independence', 1) + 0.1, 'stamp', { gain: 0.7 }); }

  // 3 · CONFLICT: Santa Anna marches in with a huge army → the Texans retreat
  { const st = cut(2), sa = Wd('Santa', 2), hu = Wd('huge', 2), tx = Wd('Texans', 2);
    add({ id: 'S03', at: st, note: 'beat 1: wide — Santa Anna in gold braid marches in from the right at the head of a long blue column: SANTA ANNA / HUGE ARMY; beat 2 (on "Texans"): the Texans hurry away to the left, glancing back, worried: RETREAT!', draw(lt, d, t, blit) {
      P.tick(t); reset(t); tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false;
      const m = clamp((t - st) / 3.2);
      santa.group.visible = true; santa.at(lerp(4.0, 2.0, eo(m)), 0, -0.4); santa.set({ mood: 'smug', legs: m < 1 ? 'walk' : 'stand', phase: t * 6, armR: [150, 0], flip: false, blink: blink(t) });
      mex.forEach((p, i) => { p.group.visible = true; p.at(lerp(4.9, 2.9, eo(m)) + (i % 4) * 0.8, 0, -0.2 - Math.floor(i / 4) * 0.8); p.set({ mood: 'angry', legs: m < 1 ? 'walk' : 'stand', phase: t * 6 + i, armR: [80, -50], holdR: RIFLE, v: 'r', flip: false, blink: blink(t, i) }); });
      mexMore.forEach((p, i) => { p.group.visible = true; p.at(lerp(5.6, 3.3, eo(m)) + (i % 4) * 0.8, 0, -1.9 - Math.floor(i / 4) * 0.8); p.set({ mood: 'angry', legs: m < 1 ? 'walk' : 'stand', phase: t * 6 + i + 3, armR: [80, -50], holdR: RIFLE, v: 'r', flip: false, blink: blink(t, i + 3) }); });
      const r = clamp((t - tx) / 1.1);
      houston.group.visible = true; houston.at(lerp(-1.2, -3.4, eo(r)), 0, 0.4); houston.set({ mood: r > 0 ? 'shock' : 'worried', legs: r > 0 && r < 1 ? 'run' : 'stand', phase: t * 12, armL: r > 0 ? [150, 40] : [20, 0], flip: r > 0 ? false : true, look: r > 0 ? [0.6, 0] : [0.4, 0], sweat: r > 0 ? 1 : 0, blink: blink(t) });
      texans.forEach((p, i) => { p.group.visible = true; const [ax, az] = armyAt(i); p.at(lerp(ax + 1.2, ax - 1.4, eo(r)), 0, az); p.set({ mood: r > 0 ? 'shock' : 'worried', legs: r > 0 && r < 1 ? 'run' : 'stand', phase: t * 12 + i, armR: [80, -50], holdR: RIFLE, v: 'r', armL: r > 0 ? [150, 40] : [20, 0], flip: r > 0 ? false : true, look: [0.6, 0], sweat: r > 0 ? 1 : 0, blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(1.2, 0.55, 4.6), V3(1.4, 0.6, 4.2), V3(2.8, 1.9, -1.0)], [tx - 0.1, V3(-2.2, 1.8, 5.4), V3(-2.5, 1.8, 5.0), V3(-2.4, 1.3, -0.2)]]);
      run(P.scene, all, b);
      blit();
      if (b.i === 0) { if (t < hu - 0.1) BIG('SANTA ANNA', pop(t, sa - 0.1), '#2E4E8A', 280, 130); else BIG('HUGE ARMY', pop(t, hu - 0.1), '#B8322D', 280, 140); } else BIG('RETREAT!', pop(t, tx), INK, 280, 150);
    } });
    for (let i = 0; i < 6; i++) cue(st + 0.2 + i * 0.55, 'thud', { gain: 0.4 }); cue(hu - 0.1, 'slam', { gain: 0.5 }); cue(tx, 'boing', { gain: 0.6 }); cue(tx + 0.3, 'whoosh', { gain: 0.5 }); }

  // 4 · their own leaders are furious with Sam Houston (he stays calm)
  { const st = cut(3), fu = Wd('furious', 3), ho = Wd('Houston', 3);
    add({ id: 'S04', at: st, note: 'beat 1: two leaders in top hats stomp up and shake their fists at Houston: "Why won\'t you FIGHT?!"; beat 2 (on "Sam Houston"): close on Houston — calm, a sly little smile: he has a plan', draw(lt, d, t, blit) {
      P.tick(t); reset(t); tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false;
      houston.group.visible = true; houston.at(-3.4, 0, 0.4); houston.set({ mood: t > ho - 0.2 ? 'sly' : 'neutral', armR: [40, -70], armL: [40, -70], look: t > ho - 0.2 ? [0, 0] : [0.5, 0], blink: blink(t) });
      const w = clamp((t - st) / 0.9);
      leaders.forEach((p, i) => { p.group.visible = true; p.at(lerp(-0.6, -2.3, eo(w)) + i * 0.75, 0, 0.0 + i * 0.4); p.set({ mood: 'angry', legs: w < 1 ? 'walk' : 'stand', phase: t * 7, armR: [130 + Math.sin(t * 10 + i) * 25, 20], flip: false, sweat: 1, talk: t > fu - 0.2 ? talk(t + i) : 0, blink: blink(t, i) }); });
      texans.forEach((p, i) => { const [ax, az] = armyAt(i); p.group.visible = true; p.at(ax - 1.4, 0, az - 1.4); p.set({ mood: 'worried', armR: [80, -50], holdR: RIFLE, v: 'r', blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(-2.85, 1.9, 5.8), V3(-2.85, 1.9, 5.4), V3(-2.85, 1.45, 0.3), null, LOOKS.close], [ho - 0.2, V3(-3.3, 1.82, 2.4), V3(-3.35, 1.82, 2.2), V3(-3.4, 1.7, 0.4), null, LOOKS.close, 1.9]]);
      run(P.scene, all, b);
      blit();
      if (b.i === 0) bubble("Why won't", 'you FIGHT?!', 560, 560, pop(t, fu - 0.2), [-80, 200], 70); else BIG('SAM HOUSTON', pop(t, ho - 0.2), '#2E4E8A', 280, 130);
    } });
    cue(fu - 0.2, 'pop'); cue(ho, 'ding', { gain: 0.5 }); }

  // 5 · San Jacinto: one afternoon, Santa Anna's whole camp is resting
  { const st = cut(4), sj = Wd('San', 4), sa = Wd('Santa', 4), cp = Wd('camp', 4), re = Wd('resting', 4);
    add({ id: 'S05', at: st, note: 'beat 1: wide on the camp by the oaks — tents, a lazy campfire, the SAN JACINTO sign; soldiers sit with eyes shut, rifles down; beat 2 (on "camp"): close on Santa Anna dozing by his tent, Zzz floats up: RESTING…', draw(lt, d, t, blit) {
      P.tick(t); reset(t); signSJ.visible = true;
      santa.group.visible = true; santa.at(5.1, 0, -1.6); santa.set({ mood: 'tired', legs: 'sit', blink: 1, armR: [20, 0], bob: Math.sin(t * 2) * 4 });
      mex.forEach((p, i) => { p.group.visible = true; const [cx, cz] = camp(i); p.at(cx, 0, cz); p.set({ mood: 'tired', legs: 'sit', blink: 1, armL: [20, 0], armR: [20, 0], bob: Math.sin(t * 2 + i) * 4 }); });
      zz.forEach((z, i) => { const who = i === 0 ? [5.1, -1.6] : camp(i * 2); z.visible = true; z.position.set(who[0] + 0.35, 1.2 + ((t * 0.35 + i * 0.3) % 0.5), who[1]); z.scale.setScalar(1); });
      const sneak = t > re - 0.35; grass.visible = sneak;
      texans.forEach((p, i) => { if (!sneak || i > 2) return; p.group.visible = true; p.at(-2.0 + i * 0.6, 0, 1.6 - i * 0.15); p.set({ mood: 'sly', armR: i === 1 ? [100, -80] : [80, -50], holdR: i === 1 ? null : RIFLE, v: 'r' + i, flip: true, look: [0.7, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.2, 2.6, 7.4), V3(0.6, 2.5, 6.8), V3(3.2, 1.0, -2)], [sa - 0.1, V3(4.6, 1.35, 1.0), V3(4.7, 1.3, 0.6), V3(5.0, 1.0, -1.6), null, LOOKS.close, 2.4], [re - 0.35, V3(-2.2, 1.75, 4.9), V3(-2.1, 1.75, 4.6), V3(0.6, 1.25, -1.0), null, LOOKS.close, 3.4]]);
      run(P.scene, all, b);
      blit();
      if (b.i === 0) { if (t < sj - 0.1) BIG('ONE AFTERNOON…', pop(t, st + 0.2), INK, 280, 120); else BIG('SAN JACINTO', pop(t, sj - 0.1), '#6A4630', 280, 130); } else if (b.i === 1) BIG('ZZZ…', pop(t, sa), '#2E4E8A', 280, 150); else BIG('SHHH…', pop(t, re - 0.3), INK, 280, 150);
    } });
    cue(st + 0.3, 'chirp', { dur: 1.4, gain: 0.5 }); cue(sa, 'bubbles', { dur: 1.6, gain: 0.3 }); cue(re - 0.35, 'heartbeat', { gain: 0.6 }); }

  // 6 · Houston's men charge: "Remember the Alamo!"
  { const st = cut(5), ch = Wd('charged', 5), rm = Wd('Remember', 5);
    add({ id: 'S06', at: st, note: 'beat 1: wide — Houston waves his arm and the Texans run in from the left edge across the grass toward the camp; beat 2 (on "Remember"): close on the running Texans, mouths wide: REMEMBER THE ALAMO! (shake); the sleepy soldiers in the background leap up in shock', draw(lt, d, t, blit) {
      P.tick(t); reset(t);
      const c = clamp((t - ch + 0.3) / 3.0);
      houston.group.visible = true; houston.at(lerp(-3.2, -0.6, eo(c)), 0, 0.5); houston.set({ mood: 'angry', legs: c > 0 && c < 1 ? 'run' : 'stand', phase: t * 11, armR: [150, -10], armL: [60, 40], flip: true, talk: t > rm ? talk(t) : 0, blink: blink(t) });
      texans.forEach((p, i) => { p.group.visible = true; const [ax, az] = armyAt(i); p.at(lerp(ax - 0.3, ax + 2.6, eo(clamp(c * 1.1 - i * 0.03))), 0, az + 0.3); p.set({ mood: 'angry', legs: c > 0 && c < 1 ? 'run' : 'stand', phase: t * 11 + i, armR: [90, -40], holdR: RIFLE, v: 'r', flip: true, talk: t > rm ? talk(t + i) : 0, blink: blink(t, i) }); });
      const woke = t > rm + 0.2; mex.forEach((p, i) => { p.group.visible = true; const [cx, cz] = camp(i); p.at(cx, 0, cz); p.set({ mood: woke ? 'shock' : 'tired', legs: woke ? (t < rm + 0.6 ? 'jump' : 'stand') : 'sit', blink: woke ? 0 : 1, armL: woke ? [150, 40] : [20, 0], armR: woke ? [150, 40] : [20, 0], sweat: woke ? 1 : 0 }); });
      santa.group.visible = true; santa.at(5.1, 0, -1.6); santa.set({ mood: woke ? 'shock' : 'tired', legs: woke ? 'stand' : 'sit', blink: woke ? 0 : 1, armL: woke ? [150, 40] : [20, 0], armR: woke ? [150, 40] : [20, 0], sweat: woke ? 1 : 0 });
      const b = beat(t, st + d, [[st, V3(-1.4, 2.6, 9.6), V3(-1.1, 2.6, 9.0), V3(-1.2, 1.3, -1.0)], [rm - 0.12, V3(-0.6, 1.6, 3.6), V3(-0.4, 1.6, 3.2), V3(-0.6, 1.4, 0.2), null, LOOKS.close]]);
      run(P.scene, all, b); if (b.i === 1 && t < rm + 0.4) window.SHAKE = 8;
      blit();
      if (b.i === 0) BIG('CHARGE!', pop(t, ch - 0.1), '#B8322D', 280, 160); else bubble('REMEMBER', 'THE ALAMO!', 540, 520, pop(t, rm - 0.1), [-60, 200], 84);
    } });
    cue(ch - 0.1, 'slam', { gain: 0.6 }); cue(ch, 'crowd', { dur: 2.0, gain: 0.8 }); cue(rm - 0.1, 'slam', { gain: 0.5 }); }

  // 7 · 18 minutes later it was over → next day Santa Anna is caught, disguised as a plain soldier
  { const st = cut(6), ov = Wd('over', 6), ca = Wd('caught', 6), pl = Wd('plain', 6);
    add({ id: 'S07', at: st, note: 'beat 1: the paper stopwatch ticks to 18 MIN over the camp — the blue soldiers run off to the right, the Texans cheer; beat 2 (on "caught"): next day, by a bush — a Texan points at a man in plain clothes hiding there… it\'s Santa Anna (mustache!), caught: CAUGHT! / IN DISGUISE!', draw(lt, d, t, blit) {
      P.tick(t); reset(t);
      if (t < ca - 0.15) {
        houston.group.visible = true; houston.at(-0.6, 0, 0.5); houston.set({ mood: 'laugh', armR: [160, 20], armL: [150, 30], blink: blink(t) });
        texans.forEach((p, i) => { p.group.visible = true; const [ax, az] = armyAt(i); p.at(ax + 2.6, 0, az + 0.3); p.set({ mood: 'laugh', armR: [150, 20], holdR: RIFLE, v: 'r', armL: [150, 30], legs: (Math.floor(t * 5) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
        const fl = clamp((t - st) / 2.4); mex.forEach((p, i) => { p.group.visible = fl < 1; const [cx, cz] = camp(i); p.at(cx + eo(fl) * 6, 0, cz); p.set({ mood: 'shock', legs: 'run', phase: t * 12 + i, armL: [150, 40], armR: [150, 40], flip: true, sweat: 1, blink: 0 }); });
        const b = beat(t, ca - 0.15, [[st, V3(1.0, 2.6, 8.4), V3(1.0, 2.7, 8.8), V3(1.2, 1.4, -1.0)]]); run(P.scene, all, b);
        blit(); watch(t, st, ov, 790, 1480, 0.6); BIG(t < ov ? '18 MINUTES…' : "IT'S OVER!", pop(t, t < ov ? st + 0.1 : ov), '#B8322D', 280, 140); return; }
      tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false; bushHide.visible = true;
      const found = t > ca + 0.3; santaPlain.group.visible = true; santaPlain.at(5.0, lerp(-0.95, 0, eob(seg(t, ca + 0.15, ca + 0.5))), 0.1);
      santaPlain.set({ mood: found ? 'shock' : 'worried', armL: found ? [150, 40] : [20, 0], armR: found ? [150, 40] : [20, 0], sweat: 1, look: [-0.5, 0], blink: blink(t) });
      texans[1].group.visible = true; texans[1].at(3.9, 0, 0.6); texans[1].set({ mood: found ? 'laugh' : 'sly', armR: found ? [100, 0] : [80, -50], holdR: found ? null : RIFLE, v: 'p' + found, armL: [20, 0], flip: true, look: [0.6, 0], blink: blink(t, 1) }); bushHide.rotation.z = t < ca + 0.15 ? Math.sin(t * 40) * 0.04 : 0;
      const b = beat(t, st + d, [[ca - 0.15, V3(4.6, 1.7, 3.8), V3(4.6, 1.7, 3.4), V3(4.6, 1.3, 0.2), null, LOOKS.close]]); run(P.scene, all, b); if (t > ca + 0.3 && t < ca + 0.6) window.SHAKE = 6;
      blit(); badge('NEXT DAY', 540, 1560, pop(t, ca - 0.1), 80); if (t < pl - 0.1) BIG('CAUGHT!', pop(t, ca + 0.2), '#B8322D', 280, 160); else BIG('IN DISGUISE!', pop(t, pl - 0.1), '#2E4E8A', 280, 130);
    } });
    cue(st + 0.1, 'tock', { gain: 0.35 }); cue(ov, 'ding', { gain: 0.7 });  cue(ca - 0.1, 'slide', { dur: 0.3, gain: 0.4 }); cue(ca + 0.2, 'boing', { gain: 0.7 }); }

  // 8 · RESOLUTION: Texas becomes its own country, with its own president, for almost ten years
  { const st = cut(7), co = Wd('country', 7), pr = Wd('president', 7), te = Wd('ten', 7);
    add({ id: 'S08', at: st, note: 'beat 1: wide — a little wooden capitol on the prairie, the Lone Star flag goes up, people cheer: ITS OWN COUNTRY!; beat 2 (on "president"): close on Houston on the porch, proud: PRESIDENT HOUSTON; badge 1836–1845', draw(lt, d, t, blit) {
      P.tick(t); reset(t); tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false; capitol.visible = true; loneF.visible = true;
      loneF.position.y = lerp(-1.4, 0, eo(clamp((t - st) / 1.4)));
      houston.group.visible = true; houston.at(0, 0, -4.4); houston.set({ mood: t > pr - 0.2 ? 'proud' : 'laugh', armR: t > pr - 0.2 ? [40, -70] : [150, 20], armL: [40, -70], blink: blink(t) });
      crowd.forEach((p, i) => { p.group.visible = true; p.at(-2.6 + i * 1.05, 0, -1.6 + (i % 2) * 0.5); p.set({ mood: 'laugh', armR: [150, 20], armL: [140, 30], legs: (Math.floor(t * 5) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
      hats.forEach((h, i) => { const a = clamp((t - co + 0.1 - i * 0.12) / 1.3); h.visible = a > 0 && a < 1; h.position.set(-2.4 + i * 1.2 + a * (i % 2 ? 0.3 : -0.3), 1.9 + Math.sin(a * Math.PI) * 2.2, -1.4); h.rotation.z = a * (i % 2 ? 6 : -6); });
      const b = beat(t, st + d, [[st, V3(0.3, 2.6, 6.6), V3(0.2, 2.8, 7.4), V3(0.5, 2.0, -5)], [pr - 0.2, V3(0.05, 1.85, -2.1), V3(0.05, 1.85, -2.3), V3(0, 1.7, -4.4), null, LOOKS.close, 2.2]]);
      if (b.i === 1) crowd.forEach((p) => (p.group.visible = false));
      run(P.scene, all, b);
      blit();
      if (b.i === 0) BIG('ITS OWN COUNTRY!', pop(t, co - 0.1), '#B8322D', 280, 120); else { BIG('PRESIDENT HOUSTON', pop(t, pr - 0.2), '#2E4E8A', 280, 105); badge('1836 – 1845', 540, 1560, pop(t, te - 0.2), 90); }
    } });
    cue(st + 0.2, 'slide', { dur: 1.0, gain: 0.4 }); cue(co - 0.1, 'cheer', { dur: 1.6, gain: 0.8 }); cue(pr - 0.2, 'ding', { gain: 0.5 }); }

  // 9 · CTA
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip on the prairie by a cactus; LIKE and SUBSCRIBE pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      P.tick(t); const k = eio(clamp(lt / d)); reset(t); tents.forEach((x) => (x.visible = false)); mexF.visible = false; fire.visible = false; loneF.visible = true; loneF.position.y = 0;
      pip.group.visible = true; pip.at(-0.5, 0, 1.8); pip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(P.scene, [pip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(li + 0.15, 'pop', { gain: 0.6 }); cue(su + 0.25, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
