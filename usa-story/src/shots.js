// USA (Paper Diorama, one story): the teddy bear. 1902, Mississippi: Teddy Roosevelt refuses to shoot a bear tied to a tree →
// a cartoonist draws it → the whole country sees it → in Brooklyn, Morris & Rose Michtom sew "Teddy's bear" → kids still hug them.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, likeSub } from './core/dio.js';

const LK = {
  tr: { body: '#A88A5A', pattern: 'vest', patCol: '#7A5A34', hat: 'bowler', hatCol: '#6A4A2E', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache', 'glasses'] },
  guide: (i) => ({ body: ['#6A7A4A', '#8A5A3A', '#5A6A7A'][i % 3], pattern: ['check', 'overalls', 'vest'][i % 3], patCol: ['#4E5A34', '#3C5FA8', '#5A3A22'][i % 3], hat: ['cap', 'beanie', 'cap'][i % 3], hatCol: ['#5A3A22', '#B5553C', '#3E2C1E'][i % 3], extra: i === 1 ? ['mustache'] : [] }),
  cartoonist: { body: '#F4EFE4', pattern: 'vest', patCol: '#5A6A7A', hat: 'visor', hatCol: '#2E7D4A', neck: 'bowtie', neckCol: '#B8322D', extra: ['mustache'] },
  morris: { body: '#5A6A7A', pattern: 'apron', patCol: '#F4EFE4', hat: 'cap', hatCol: '#3E2C1E', neck: 'bowtie', neckCol: '#B8322D', extra: ['mustache'] },
  rose: { body: '#8A5AA8', pattern: 'apron', patCol: '#F7E8D0', hat: 'bun', hatCol: '#5A3A2A', extra: ['blush'] },
  city: (i) => ({ body: ['#D96C4A', '#3C6FB6', '#7A9A4A', '#B5553C', '#8A5AA8', '#E2B33C', '#5A6A7A', '#C9853F'][i % 8], pattern: ['plain', 'stripes', 'check', 'vest'][i % 4], patCol: '#F4EFE4', hat: ['bowler', 'none', 'cap', 'flower', 'none', 'boater', 'none', 'beanie'][i % 8], hatCol: ['#3E2C1E', '#D2312E', '#2E4E3F', '#E9C77A'][i % 4], kid: i % 4 === 1, extra: i % 3 === 0 ? ['mustache'] : [] }),
  kid: { body: '#6FA0D8', pattern: 'stripes', patCol: '#FBF3E2', hat: 'none', kid: true, extra: ['freckles', 'blush'] },
};

// ── 2D props held by the paper puppets ──
const RIFLE = (down) => (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(down ? 1.25 : -0.95); g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = '#8A5A2B'; g.beginPath(); g.moveTo(-70, -16); g.lineTo(40, -9); g.lineTo(40, 9); g.lineTo(-70, 22); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#4A4A55'; g.beginPath(); g.rect(36, -7, 200, 12); g.fill(); g.stroke(); g.restore(); };
const TEDDY = (g, x, y) => { g.save(); g.translate(x, y - 70); g.strokeStyle = INK; g.lineWidth = 5; const c = (cx, cy, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); };
  c(-30, -62, 16, '#C9853F'); c(30, -62, 16, '#C9853F'); c(0, 20, 46, '#C9853F'); c(0, -36, 38, '#C9853F'); c(0, -26, 15, '#F2D9A8');
  g.fillStyle = INK; g.beginPath(); g.arc(-13, -44, 5, 0, 7); g.arc(13, -44, 5, 0, 7); g.fill(); g.beginPath(); g.arc(0, -30, 5, 0, 7); g.fill();
  g.fillStyle = '#D2312E'; g.beginPath(); g.moveTo(0, -4); g.lineTo(-22, -16); g.lineTo(-22, 8); g.closePath(); g.moveTo(0, -4); g.lineTo(22, -16); g.lineTo(22, 8); g.closePath(); g.fill(); g.restore(); };
const PENCIL = (g, x, y) => { g.save(); g.translate(x, y - 30); g.rotate(-0.5); g.fillStyle = '#F2C230'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-8, -60, 16, 70); g.fill(); g.stroke(); g.fillStyle = '#F2D9A8'; g.beginPath(); g.moveTo(-8, 10); g.lineTo(8, 10); g.lineTo(0, 30); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const NEWS = PROPS.paper('NEWS');

// the 1902 cartoon (paper card): the President turns away, holding up his hand; a little scared bear on a rope
const cartoon = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3E2C1E'; g.lineWidth = 8; g.lineCap = 'round'; g.strokeRect(14, 14, w - 28, h - 28);
  const s = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.stroke(); };
  g.lineWidth = 7; g.beginPath(); g.arc(w * 0.32, h * 0.3, w * 0.07, 0, 7); g.stroke(); s([[0.24, 0.22], [0.4, 0.22]]); s([[0.27, 0.22], [0.29, 0.15], [0.35, 0.15], [0.37, 0.22]]); s([[0.28, 0.34], [0.36, 0.34]]);
  s([[0.32, 0.37], [0.32, 0.62]]); s([[0.32, 0.62], [0.26, 0.82]]); s([[0.32, 0.62], [0.38, 0.82]]); s([[0.32, 0.45], [0.48, 0.38], [0.52, 0.3]]); s([[0.32, 0.45], [0.2, 0.58], [0.18, 0.72]]);
  g.beginPath(); g.arc(w * 0.74, h * 0.62, w * 0.09, 0, 7); g.stroke(); g.beginPath(); g.arc(w * 0.74, h * 0.47, w * 0.06, 0, 7); g.stroke(); g.beginPath(); g.arc(w * 0.69, h * 0.41, w * 0.02, 0, 7); g.arc(w * 0.79, h * 0.41, w * 0.02, 0, 7); g.stroke();
  s([[0.83, 0.62], [0.95, 0.5]]); g.fillStyle = '#3E2C1E'; g.font = `700 ${h * 0.06}px Caladea`; g.textAlign = 'center'; g.fillText('Drawing the Line in Mississippi', w / 2, h * 0.93); };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const sph = (r, col, x, y, z, parent, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), PA.cardMat(col)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  // ── a 3D papercraft bear (wild = dark brown; plush = honey teddy with a red bow). Sits facing +z. ──
  const bear3 = (plush, s = 1) => {
    const g = new THREE.Group(), fur = plush ? '#C9853F' : '#4E3526', light = plush ? '#F2D9A8' : '#8A6A4A';
    sph(0.55, fur, 0, 0.62, 0, g, 1, 1.1, 0.9); if (plush) sph(0.34, light, 0, 0.6, 0.3, g, 1, 1.2, 0.6);
    [-1, 1].forEach((k) => { sph(0.2, fur, k * 0.3, 0.2, 0.36, g, 1, 0.8, 1.3); sph(0.17, fur, k * 0.52, 0.78, 0.18, g, 1, 1.7, 1); });
    const head = new THREE.Group(); head.position.set(0, 1.32, 0.08); g.add(head);
    sph(0.38, fur, 0, 0, 0, head); [-1, 1].forEach((k) => { sph(0.13, fur, k * 0.28, 0.3, -0.04, head, 1, 1, 0.6); sph(0.07, light, k * 0.28, 0.3, 0.02, head, 1, 1, 0.5); });
    sph(0.17, light, 0, -0.08, 0.32, head, 1, 0.8, 0.8); sph(0.06, '#1E1612', 0, -0.02, 0.46, head);
    const eyes = [-1, 1].map((k) => sph(0.045, '#1E1612', k * 0.13, 0.08, 0.33, head));
    const brows = [-1, 1].map((k) => { const b = box(0.12, 0.025, 0.02, '#1E1612', k * 0.13, 0.17, 0.35, head); return b; });
    if (plush) { box(0.34, 0.12, 0.06, '#D2312E', 0, 1.0, 0.42, g); sph(0.06, '#D2312E', 0, 1.0, 0.46, g); }
    g.scale.setScalar(s);
    return { g, head, eyes, brows, set(mood = 'sad', t = 0) { const sad = mood === 'sad'; this.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (sad ? 0.4 : -0.25); b.position.y = sad ? 0.17 : 0.2; }); const bl = blink(t, 1.7); this.eyes.forEach((e) => (e.scale.y = bl ? 0.15 : 1)); this.head.rotation.z = sad ? Math.sin(t * 1.3) * 0.08 - 0.12 : Math.sin(t * 4) * 0.12; this.head.rotation.x = sad ? 0.18 : -0.05; return this; } };
  };
  const faceTo = (obj, b, amt = 0.8) => { const c = b.from.clone().lerp(b.to, b.k), p = new THREE.Vector3(); obj.getWorldPosition(p); obj.rotation.y = Math.atan2(c.x - p.x, c.z - p.z) * amt; };
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);

  // ════ W: the Mississippi woods, November 1902 (autumn) ════
  const W = stage(E, { sky: ['#8FB8DA', '#F4DDB4'], ground: '#9A9A5E', hills: ['#B59A4A', '#9A7A3E', '#7A6A44', '#8A8AA0'], trees: { n: 16, kind: 'tree', cols: ['#C97A3A', '#B5553C', '#D9A04A', '#7A8A3E'], x: [-26, 26], z: [-12, -32] }, bushes: 10, bushCol: '#A8843E' });
  // real 3D trees (trunk + round foliage) for depth and shadows
  const tree3 = (x, z, h, col) => { const g = new THREE.Group(); cyl(0.22, h, '#6A4630', 0, h / 2, 0, g, 12); sph(1.2, col, 0, h + 0.4, 0, g); sph(0.9, col, -0.8, h - 0.1, 0.2, g); sph(0.85, col, 0.8, h, -0.1, g); g.position.set(x, 0, z); W.scene.add(g); return g; };
  [[-4.5, -4, 3.6, '#C97A3A'], [4.6, -5, 4.0, '#B5553C'], [-6.5, -8, 4.4, '#D9A04A'], [7.5, -9, 3.8, '#7A8A3E'], [-2.8, -9.5, 4.2, '#B5553C'], [2.6, -11, 4.6, '#C97A3A']].forEach((a) => tree3(...a));
  const tieTree = new THREE.Group(); cyl(0.26, 5.0, '#6A4630', 0, 2.5, 0, tieTree, 14); sph(1.3, '#C97A3A', 0, 5.2, 0, tieTree); sph(1.0, '#D9A04A', -0.9, 4.7, 0.2, tieTree); sph(1.0, '#B5553C', 0.9, 4.8, -0.2, tieTree); tieTree.position.set(1.3, 0, -1.9); W.scene.add(tieTree);
  // hunting camp: two canvas tents and a little campfire
  [[-3.4, -2.6, 0.3], [-5.0, -1.4, -0.4]].forEach(([x, z, ry]) => { const t = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.7, 4), PA.cardMat('#E9DCC0')); t.position.set(x, 0.85, z); t.rotation.y = Math.PI / 4 + ry; t.castShadow = t.receiveShadow = true; W.scene.add(t); });
  const fire = new THREE.Group(); [0, 1, 2].forEach((k) => { const l = cyl(0.06, 0.7, '#5A3A22', 0, 0.06, 0, fire, 8); l.rotation.z = Math.PI / 2; l.rotation.y = k * 1.05; }); const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 8), new THREE.MeshBasicMaterial({ color: '#F2A23A' })); flame.position.y = 0.3; fire.add(flame); fire.position.set(-2.4, 0, -0.6); W.scene.add(fire);
  const fireL = new THREE.PointLight('#FFB36A', 3, 5, 1.6); fireL.position.set(-2.4, 0.6, -0.6); W.scene.add(fireL);
  W.put(F(D.sign('MISSISSIPPI', { bg: '#6A4630', fg: '#FBF3E2' }), 600, 340, 1.7, { halo: 1 }), 3.0, 0, -0.2);
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 8, 40), PA.cardMat('#C9A86A')); rope.rotation.x = Math.PI / 2; rope.position.set(1.3, 0.85, -1.55); rope.castShadow = true; W.scene.add(rope);
  const wbear = bear3(false, 1); W.scene.add(wbear.g);
  const toyW = bear3(true, 0.32); W.scene.add(toyW.g); const stump = cyl(0.3, 0.45, '#7A5238', 0.6, 0.22, -0.2, W.scene, 14);
  const tr = person(LK.tr); W.scene.add(tr.group);
  const guides = [0, 1, 2].map((i) => { const p = person(LK.guide(i)); W.scene.add(p.group); return p; });
  const wPip = person(PIP); W.scene.add(wPip.group);
  const wAll = [tr, ...guides, wPip];
  const wReset = () => { wAll.forEach((p) => (p.group.visible = false)); wbear.g.visible = false; toyW.g.visible = false; stump.visible = false; rope.visible = false; flame.scale.y = 1 + Math.sin((window.TT || 0) * 14) * 0.25; };

  // ════ B: a Brooklyn street with the Michtoms' little shop ════
  const B = stage(E, { sky: ['#9EC8E8', '#F2E2C4'], ground: '#A69E90', hills: null, trees: null, bushes: 0, road: { x: 0, z: -40, w: 3.0, col: '#8A847A', rot: Math.PI / 2 } });
  const brickTex = (col) => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 128, 256); g.fillStyle = 'rgba(0,0,0,0.07)'; for (let r = 0; r < 32; r++) for (let k = 0; k < 4; k++) g.fillRect(k * 32 + (r % 2) * 16, r * 8, 30, 1.5); for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { g.fillStyle = '#F4EFE4'; g.fillRect(18 + k * 60, 20 + r * 62, 32, 40); g.fillStyle = '#5E7FA8'; g.fillRect(22 + k * 60, 24 + r * 62, 24, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  [[-6.2, -4.2, 4.2, 7, '#A8553C'], [6.2, -4.4, 4.2, 8, '#8A5A44'], [-10.5, -5.5, 4.4, 9, '#B5763C'], [10.5, -5.8, 4.4, 6.5, '#9A4A3A'], [0, -6.5, 8, 9.5, '#C9A27A']].forEach(([x, z, w, h, col]) => { const tx = brickTex(col); tx.repeat.set(w / 2, h / 4); tx.needsUpdate = true; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 3), new THREE.MeshStandardMaterial({ map: tx, roughness: 1 })); m.position.set(x, h / 2, z); m.castShadow = m.receiveShadow = true; B.scene.add(m); box(w + 0.2, 0.3, 3.2, '#5A4A44', x, h + 0.15, z, B.scene); });
  // the shop front
  box(8.2, 3.8, 2.6, '#2E5E4A', 0, 1.9, -4.0, B.scene); box(8.4, 0.5, 2.8, '#24483A', 0, 4.0, -4.0, B.scene);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.9), new THREE.MeshStandardMaterial({ color: '#FFE9B8', emissive: '#FFD98A', emissiveIntensity: 0.55, roughness: 1 })); win.position.set(-1.6, 1.75, -2.68); B.scene.add(win);
  [[-1.6, 2.75, 3.6, 0.14], [-1.6, 0.75, 3.6, 0.2]].forEach(([x, y, w, h]) => box(w, h, 0.18, '#F4EFE4', x, y, -2.62, B.scene)); [-3.4, 0.2].forEach((x) => box(0.14, 2.1, 0.18, '#F4EFE4', x, 1.75, -2.62, B.scene));
  box(3.4, 0.08, 0.7, '#B98A5A', -1.6, 0.88, -2.35, B.scene); // window ledge
  box(1.1, 2.3, 0.1, '#5A3A28', 2.2, 1.15, -2.66, B.scene); sph(0.05, '#E2B33C', 2.55, 1.15, -2.58, B.scene);
  const awn = box(4.2, 0.08, 1.4, '#B8322D', -1.6, 3.15, -2.1, B.scene); awn.rotation.x = 0.35; for (let k = 0; k < 6; k++) { const s = box(0.35, 0.09, 1.42, '#FBF3E2', -3.35 + k * 0.7, 3.155, -2.1, B.scene); s.rotation.x = 0.35; }
  B.put(F(D.sign('M. MICHTOM · CANDY & NOVELTIES', { bg: '#E2B33C', fg: '#3E2C1E', post: false }), 1200, 220, 4.6, { halo: 1 }), 0, 3.55, -2.6);
  const shopBear = bear3(true, 0.42); shopBear.g.position.set(-1.6, 0.92, -2.4); B.scene.add(shopBear.g);
  const tag = F(D.sign("TEDDY'S BEAR", { bg: '#FBF3E2', fg: '#B8322D', post: false }), 520, 220, 0.9, { halo: 0.6 }); B.put(tag, -0.65, 0.92, -2.25);
  const lampPost = (x) => { cyl(0.06, 3.2, '#2A2A33', x, 1.6, -1.2, B.scene, 10); sph(0.18, '#FFF1C8', x, 3.3, -1.2, B.scene); }; lampPost(-4.4); lampPost(4.4);
  const crowd = Array.from({ length: 8 }, (_, i) => { const p = person(LK.city(i)); B.scene.add(p.group); return p; });
  const bPip = person(PIP); B.scene.add(bPip.group); const LS = likeSub(B.scene, -0.5, 0, 1.8);
  const bAll = [...crowd, bPip];
  const bReset = () => { bAll.forEach((p) => (p.group.visible = false)); LS.hide(); shopBear.g.visible = true; tag.visible = true; };

  // ════ C: the cartoonist's desk ════
  const C = room(E, { wall: '#D8C8A8', floor: '#7A5A44' });
  box(3.0, 0.9, 1.4, '#6A4630', 0, 0.45, -2.0, C.scene); box(3.1, 0.06, 1.5, '#8A6040', 0, 0.93, -2.0, C.scene);
  const board = box(1.7, 0.05, 1.2, '#B98A5A', 0, 1.15, -1.95, C.scene); board.rotation.x = 0.55;
  const draw = F(cartoon, 900, 650, 1.4, { halo: 0.3, edge: 3, shadow: false }); draw.mesh.geometry.center(); C.scene.add(draw); draw.position.set(0, 1.19, -1.92); draw.rotation.x = -(Math.PI / 2 - 0.55);
  const cover = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), PA.cardMat('#FBF6EA')); C.scene.add(cover);
  const inkpot = cyl(0.08, 0.14, '#2A2A33', 1.05, 1.03, -1.7, C.scene, 12);
  const deskLamp = new THREE.PointLight('#FFE2B0', 7, 6, 1.6); deskLamp.position.set(-0.9, 2.2, -1.2); C.scene.add(deskLamp); const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.3, 16, 1, true), PA.cardMat('#2E7D4A')); shade.position.set(-0.9, 2.3, -1.3); C.scene.add(shade); cyl(0.02, 1.3, '#2A2A33', -1.1, 1.6, -1.6, C.scene, 8);
  C.put(F(D.sign('THE DAILY NEWS · 1902', { bg: '#3E4A5A', fg: '#FBF3E2', post: false }), 1000, 200, 3.6, { halo: 1 }), 0, 3.4, -3.9);
  const artist = person(LK.cartoonist); C.scene.add(artist.group);

  // ════ R: inside the shop (Morris & Rose sew the first bear) ════
  const R = room(E, { wall: '#E8D2B0', floor: '#9A6A44', beams: '#8A6040' });
  for (let s = 0; s < 3; s++) { box(5.6, 0.08, 0.5, '#7A5238', 0, 1.3 + s * 0.8, -3.7, R.scene); for (let k = 0; k < 7; k++) cyl(0.14, 0.38, ['#E58AA0', '#F2C230', '#6FC4E8', '#B5D86A'][(k + s) % 4], -2.4 + k * 0.8, 1.53 + s * 0.8, -3.65, R.scene, 14); }
  box(3.2, 0.9, 1.3, '#7A5238', 0, 0.45, -1.7, R.scene); box(3.3, 0.06, 1.4, '#9A6A44', 0, 0.93, -1.7, R.scene);
  const fabric = [['#C9853F', -0.95], ['#F2D9A8', 0.95]].map(([c, x]) => { const f = box(0.6, 0.02, 0.45, c, x, 0.97, -1.5, R.scene); return f; });
  const newBear = bear3(true, 0.3); newBear.g.position.set(0, 0.96, -1.5); R.scene.add(newBear.g);
  const morris = person(LK.morris), rose = person(LK.rose); R.scene.add(morris.group, rose.group);
  const winR = new THREE.PointLight('#FFF0D0', 6, 9, 1.4); winR.position.set(2.5, 3, 1); R.scene.add(winR);

  // ════ K: a kid's bedroom at night ════
  const K = room(E, { wall: '#4A5A8A', floor: '#6A5A7A', light: 'night' });
  const winK = F((g, w, h) => { g.fillStyle = '#1E2A4A'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF1C8'; g.beginPath(); g.arc(w * 0.68, h * 0.32, w * 0.14, 0, 7); g.fill(); g.fillStyle = '#1E2A4A'; g.beginPath(); g.arc(w * 0.74, h * 0.27, w * 0.12, 0, 7); g.fill(); g.fillStyle = '#FFF4C8'; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(rnd(k) * w, rnd(k * 3.3) * h, 3 + rnd(k * 7) * 4, 0, 7); g.fill(); } g.strokeStyle = '#F4EFE4'; g.lineWidth = 22; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); }, 600, 600, 1.8, { halo: 0.8, shadow: false });
  K.put(winK, -1.5, 1.6, -3.95);
  box(2.4, 0.5, 1.4, '#F4EFE4', 1.3, 0.25, -2.9, K.scene); box(2.4, 0.18, 1.42, '#6FA0D8', 1.3, 0.56, -2.9, K.scene); box(0.5, 0.18, 0.9, '#FBF3E2', 2.15, 0.72, -2.9, K.scene); box(0.12, 1.1, 1.45, '#C9853F', 2.55, 0.55, -2.9, K.scene);
  box(0.5, 0.6, 0.5, '#C9853F', -0.9, 0.3, -3.2, K.scene); cyl(0.04, 0.5, '#E2B33C', -0.9, 0.85, -3.2, K.scene, 8); const kshade = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.3, 16, 1, true), PA.cardMat('#F2C230')); kshade.position.set(-0.9, 1.15, -3.2); K.scene.add(kshade);
  const nightL = new THREE.PointLight('#FFC27A', 9, 6, 1.5); nightL.position.set(-0.9, 1.3, -2.9); K.scene.add(nightL);
  const kid = person(LK.kid); K.scene.add(kid.group); const kidBear = bear3(true, 0.26); K.scene.add(kidBear.g);
  const zz = F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.5}px Caladea`; g.textAlign = 'center'; g.fillText('z', w * 0.3, h * 0.9); g.font = `700 ${h * 0.7}px Caladea`; g.fillText('Z', w * 0.7, h * 0.6); }, 200, 200, 0.5, { halo: 0.4, shadow: false }); zz.mesh.geometry.center(); K.scene.add(zz);

  // overlay: a spinning newspaper (classic "the news is out" spin)
  const paperSpin = (t, t0) => { if (window.NO_OVERLAY) return; const a = clamp((t - t0) / 0.55); if (a <= 0) return; const s = eob(a), r = (1 - eo(a)) * 9; ctx.save(); ctx.translate(540, 1080); ctx.rotate(r - 0.06); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(40,20,5,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 18; ctx.fillStyle = '#F2EDE0'; ctx.fillRect(-380, -470, 760, 940); ctx.restore();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = '700 92px Caladea'; ctx.fillText('THE DAILY NEWS', 0, -360); ctx.fillRect(-340, -330, 680, 8); ctx.font = '700 70px Caladea'; ctx.fillStyle = '#B8322D'; ctx.fillText('PRESIDENT', 0, -240); ctx.fillText('SPARES BEAR!', 0, -165);
 ctx.save(); ctx.translate(-300, -110); ctx.scale(600 / 900, 420 / 650); cartoon(ctx, 900, 650); ctx.restore();
    ctx.fillStyle = '#9B958A'; for (let i = 0; i < 4; i++) ctx.fillRect(-300, 345 + i * 28, i === 3 ? 380 : 600, 10); ctx.restore(); };

  // 1 · COLD OPEN: the payoff (crowds cheering at the shop window full of teddy bears) → REWIND → Pip finds a teddy in the woods
  { const rw = Wd('teddy', 0) - 0.15, pr = Wd('president', 0), re = Wd('refused', 0);
    add({ id: 'S01', at: 0, note: 'COLD OPEN: split-second flash of the payoff — a cheering crowd holding teddy bears outside the Brooklyn shop (1902); REWIND; Pip walks into the autumn woods, finds a little teddy on a stump, picks it up; jumps in shock at "president refused to shoot"', draw(lt, d, t, blit) {
      if (t < rw) {
        B.tick(t); bReset();
        crowd.forEach((p, i) => { p.group.visible = true; p.at(-3.2 + i * 0.9, 0, -0.6 + (i % 2) * 0.7); p.set({ mood: 'laugh', armR: [150 + Math.sin(t * 9 + i) * 15, 10], holdR: TEDDY, v: 'ted', armL: [150, 20], legs: (Math.floor(t * 6) + i) % 2 ? 'jump' : 'stand', blink: 0 }); });
        const b = beat(t, rw, [[0, V3(0.1, 2.3, 8.4), V3(0, 2.4, 7.4), V3(-0.6, 1.6, -2)]]); run(B.scene, bAll, b); window.SHAKE = 4;
        blit(); badge('1902', 540, 300, pop(t, 0.05), 110);
        const rr = seg(t, rw - 0.35, rw); if (rr > 0) { ctx.save(); ctx.globalAlpha = 0.5 * rr; for (let y = 0; y < 1920; y += 24) { ctx.fillStyle = (y / 24) % 2 ? '#FFFFFF' : '#000000'; ctx.fillRect(Math.sin(y * 0.3 + t * 40) * 60 * rr, y, 1080, 6); } ctx.restore(); BIG('◀◀ REWIND', pop(t, rw - 0.35), '#2E5FB0', 1560, 110, 0); }
        return;
      }
      W.tick(t); wReset(); stump.visible = true;
      const walk = clamp((t - rw) / 1.1), got = t > rw + 1.15, jumped = t > pr - 0.15;
      wPip.group.visible = true; wPip.at(lerp(-2.0, 0.05, eo(walk)), 0, 0.15);
      toyW.g.visible = true; if (got) { toyW.g.visible = false; } else { toyW.g.position.set(0.6, 0.45, -0.2); toyW.set('happy', t); }
      wPip.set(pipSt(t, jumped ? 'shock' : got ? 'happy' : 'neutral', { legs: walk < 1 ? 'walk' : jumped && t < pr + 0.4 ? 'jump' : 'stand', phase: t * 7, holdR: got ? TEDDY : null, v: got ? 'ted' : 'no', armR: got ? [100, 30] : [20, 0], armL: jumped ? [160, 40] : [20, 0], look: got ? [0, 0] : [0.6, -0.4], sweat: jumped ? 1 : 0 }));
      const b = beat(t, d, [[rw, V3(-0.6, 1.4, 5.6), V3(-0.2, 1.5, 5.0), V3(-0.2, 1.1, -0.5)], [pr - 0.15, V3(0.15, 1.5, 3.4), V3(0.1, 1.5, 3.0), V3(0.05, 1.4, 0.15), null, LOOKS.close]]);
      faceTo(toyW.g, b); run(W.scene, wAll, b); if (jumped) window.SHAKE = 6 * (1 - clamp((t - pr + 0.15) / 0.4));
      blit();
      if (b.i === 0) BIG('TEDDY BEAR?', pop(t, rw + 0.2), INK, 280, 130); else BIG(t < re ? 'A PRESIDENT?!' : 'REFUSED TO SHOOT?!', pop(t, t < re ? pr - 0.15 : re), '#B8322D', 280, t < re ? 130 : 105);
    } });
    cue(0, 'flash', { gain: 0.8 }); cue(0.05, 'cheer', { dur: 1.0, gain: 0.9 }); cue(0.3, 'sparkle', { dur: 0.7 }); cue(rw - 0.35, 'slide', { dur: 0.4, gain: 0.7 }); for (let i = 0; i < 3; i++) cue(rw + 0.1 + i * 0.3, 'tock', { gain: 0.3 }); cue(rw + 0.3, 'chirp', { dur: 1.2, gain: 0.5 }); cue(rw + 1.15, 'pop'); cue(pr - 0.15, 'boing', { gain: 0.7 }); cue(re, 'pop', { gain: 0.6 }); }

  // 2 · 1902: President Teddy Roosevelt goes bear hunting in Mississippi
  { const st = cut(1), ni = Wd('nineteen', 1), ro = Wd('Roosevelt', 1), mi = Wd('Mississippi', 1);
    add({ id: 'S02', at: st, note: 'beat 1: wide hunting camp in the autumn woods, Roosevelt marches in with his rifle, guides follow; beat 2: close on Roosevelt, proud grin, mustache, glasses; beat 3: low angle by the MISSISSIPPI sign as they march off into the woods', draw(lt, d, t, blit) {
      W.tick(t); wReset();
      const m = clamp((t - st) / 2.0); tr.group.visible = true;
      const walking = t < ro - 0.2 || t > mi - 0.4; const x = t < mi - 0.4 ? lerp(-4.2, -0.8, eo(m)) : lerp(-0.8, 2.0, clamp((t - mi + 0.4) / 1.6));
      tr.at(x, 0, 0.5); tr.set({ mood: t > ro - 0.2 && t < mi - 0.4 ? 'proud' : 'happy', legs: walking ? 'walk' : 'stand', phase: t * 7, armR: [70, -60], holdR: RIFLE(false), v: 'r', armL: t > ro - 0.2 && t < mi - 0.4 ? [150, 30] : [30, 0], flip: true, blink: blink(t) });
      guides.forEach((p, i) => { p.group.visible = true; p.at(x - 1.1 - i * 0.9, 0, -0.1 - (i % 2) * 0.6); p.set({ mood: 'happy', legs: walking ? 'walk' : 'stand', phase: t * 7 + i, flip: true, armR: [30, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(-1.0, 2.2, 7.2), V3(-0.4, 2.1, 6.4), V3(-1.4, 1.2, -0.8)], [ro - 0.2, V3(-0.55, 1.75, 2.6), V3(-0.6, 1.75, 2.3), V3(-0.75, 1.65, 0.5), null, LOOKS.close], [mi - 0.4, V3(3.6, 1.3, 4.6), V3(3.2, 1.3, 4.0), V3(0.8, 1.3, -0.2)]]);
      if (b.i === 1) guides.forEach((p) => (p.group.visible = false));
      run(W.scene, wAll, b);
      blit();
      if (b.i === 0) badge('1902', 540, 300, pop(t, ni - 0.1), 110); else if (b.i === 1) BIG('TEDDY ROOSEVELT', pop(t, ro - 0.2), '#2E5FB0', 280, 105); else BIG('BEAR HUNT!', pop(t, mi - 0.4), '#B8322D', 280, 140);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.2 + i * 0.3, 'tock', { gain: 0.25 }); cue(ro - 0.2, 'ding', { gain: 0.6 }); cue(mi - 0.4, 'whoosh', { gain: 0.6 }); cue(mi, 'chirp', { dur: 1.0, gain: 0.5 }); }

  // 3 · days of nothing → the guides catch an old bear and tie it to a tree
  { const st = cut(2), da = Wd('days', 2), no = Wd('nothing', 2), ca = Wd('caught', 2), ti = Wd('tied', 2);
    add({ id: 'S03', at: st, note: 'beat 1: Roosevelt peers left and right, hand over his eyes — nothing, a bird chirps, he slumps; beat 2: the guides come running, pushing a grumpy old bear along; beat 3: close on the bear sitting against the tree, a rope pulled tight around it, sad eyes', draw(lt, d, t, blit) {
      W.tick(t); wReset();
      tr.group.visible = true; tr.at(-1.0, 0, 0.6); const look = Math.sin((t - st) * 3);
      tr.set({ mood: t > no ? 'tired' : 'neutral', armL: t < ca - 0.2 ? [150, -70] : [20, 0], armR: [60, -60], holdR: RIFLE(false), v: 'r', look: [look * 0.8, -0.2], flip: look > 0, sweat: t > no ? 1 : 0, blink: blink(t) });
      const pull = clamp((t - ca + 0.25) / 1.1);
      wbear.g.visible = t > ca - 0.25; wbear.g.position.set(lerp(5.0, 1.3, eo(pull)), Math.abs(Math.sin(t * 12)) * 0.08 * (pull < 1 ? 1 : 0), lerp(-0.6, -1.25, eo(pull))); wbear.set('sad', t);
      guides.forEach((p, i) => { p.group.visible = t > ca - 0.25 && i < 2; p.at(lerp(6.0 + i * 0.6, 0.0 + i * 2.6, eo(pull)), 0, -0.4 + i * 0.3); p.set({ mood: 'laugh', legs: pull > 0 && pull < 1 ? 'run' : 'stand', phase: t * 11 + i, flip: i === 0 ? false : pull >= 1 ? false : false, armL: [90, 40], armR: [90, 40], blink: blink(t, i) }); });
      rope.visible = t > ti - 0.1; rope.scale.setScalar(t > ti - 0.1 ? lerp(1.6, 1, eob(seg(t, ti - 0.1, ti + 0.3))) : 1);
      const b = beat(t, st + d, [[st, V3(-0.7, 1.8, 3.6), V3(-0.9, 1.8, 3.1), V3(-1.0, 1.6, 0.6), null, LOOKS.close], [ca - 0.3, V3(-0.4, 1.9, 6.4), V3(0.1, 1.9, 5.8), V3(1.6, 1.0, -1.0)], [ti - 0.1, V3(1.6, 1.6, 3.0), V3(1.45, 1.55, 2.5), V3(1.3, 1.15, -1.3), null, LOOKS.close, 3.8]]);
      faceTo(wbear.g, b, 0.5); run(W.scene, wAll, b); if (t > ti + 0.1 && t < ti + 0.35) window.SHAKE = 5;
      blit();
      if (b.i === 0) { if (t > no - 0.2) BIG('NOTHING…', pop(t, no - 0.2), INK, 280, 130); else BIG('NO BEARS?', pop(t, da - 0.1), INK, 280, 120); }
      else if (b.i === 1) BIG('GOT ONE!', pop(t, ca - 0.3), '#2E7D4A', 280, 140); else BIG('TIED UP!', pop(t, ti - 0.1), '#B8322D', 280, 140);
    } });
    cue(st, 'whoosh'); cue(da, 'chirp', { dur: 1.2, gain: 0.6 }); cue(no, 'boing', { gain: 0.4 }); cue(ca - 0.3, 'whoosh'); for (let i = 0; i < 6; i++) cue(ca - 0.2 + i * 0.18, 'tock', { gain: 0.35 }); cue(ca + 0.9, 'thud', { gain: 0.6 }); cue(ti - 0.1, 'zip', { gain: 0.8 }); cue(ti + 0.15, 'slam', { gain: 0.5 }); }

  // 4 · "Go ahead, Mister President. Shoot!"
  { const st = cut(3), ah = Wd('ahead', 3), sh = Wd('Shoot', 3);
    add({ id: 'S04', at: st, note: 'beat 1: the two guides grin slyly and point at the bear: "Go ahead, Mister President!"; beat 2: extreme close-up of the poor tied-up bear, a heartbeat, the screen shakes on SHOOT!', draw(lt, d, t, blit) {
      W.tick(t); wReset(); rope.visible = true; wbear.g.visible = true; wbear.g.position.set(1.3, 0, -1.25); wbear.set('sad', t);
      tr.group.visible = true; tr.at(-1.0, 0, 0.6); tr.set({ mood: 'neutral', armR: [70, -60], holdR: RIFLE(false), v: 'r', flip: true, look: [0.6, 0], blink: blink(t) });
      guides.forEach((p, i) => { p.group.visible = i < 2; p.at(i ? 0.9 : -0.1, 0, i ? 0.2 : 0.9); p.set({ mood: 'sly', armR: i ? [120, 20] : [100, -10], armL: [20, 0], flip: true, look: [0.7, 0], talk: t < sh + 0.3 ? talk(t + i) : 0, blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(-0.3, 1.7, 3.4), V3(-0.2, 1.7, 3.0), V3(0.3, 1.5, 0.4), null, LOOKS.close], [sh - 0.12, V3(1.45, 1.55, 1.9), V3(1.4, 1.5, 1.5), V3(1.3, 1.3, -1.2), null, LOOKS.close, 2.8]]);
      if (b.i === 1) { tr.group.visible = false; guides.forEach((p) => (p.group.visible = false)); window.SHAKE = 9 * (1 - clamp((t - sh + 0.12) / 0.5)); }
      faceTo(wbear.g, b, 0.5); run(W.scene, wAll, b);
      blit();
      if (b.i === 0) bubble('Go ahead,', 'Mr. President!', 560, 560, pop(t, ah - 0.25), [-60, 200], 70); else BIG('SHOOT!', pop(t, sh - 0.12), '#B8322D', 280, 160);
    } });
    cue(st, 'whoosh'); cue(ah - 0.25, 'pop'); cue(sh - 0.12, 'slam', { gain: 0.8 }); cue(sh, 'heartbeat', { gain: 0.8 }); }

  // 5 · Roosevelt looks at the bear… "No way. That's not fair."
  { const st = cut(4), lo = Wd('looked', 4), nw = Wd('No', 4), fa = Wd('fair', 4), nt = Wd('That', 4);
    add({ id: 'S05', at: st, note: 'beat 1: close on Roosevelt, he looks at the bear and his face softens; reverse: the bear blinks up at him; beat 2: he lowers the rifle and throws up a flat hand: NO WAY! (shake); beat 3: wide, the guides gasp, the bear perks up happily', draw(lt, d, t, blit) {
      W.tick(t); wReset(); rope.visible = true; wbear.g.visible = true; wbear.g.position.set(1.3, 0, -1.25); wbear.set(t > nt ? 'happy' : 'sad', t);
      const no = t > nw - 0.15;
      tr.group.visible = true; tr.at(-1.0, 0, 0.6); tr.set({ mood: no ? 'angry' : t > lo + 0.4 ? 'worried' : 'neutral', armR: no ? [10, 0] : [70, -60], holdR: no ? RIFLE(true) : RIFLE(false), v: no ? 'rd' : 'r', armL: no ? [110, -20] : [20, 0], flip: true, look: no ? [0, 0] : [0.7, 0], talk: t > nw && t < fa + 0.3 ? talk(t) : 0, blink: blink(t) });
      guides.forEach((p, i) => { p.group.visible = i < 2; p.at(i ? 0.9 : -0.1, 0, i ? 0.2 : 0.9); p.set({ mood: t > nt ? 'shock' : 'sly', armL: t > nt ? [150, 40] : [20, 0], armR: t > nt ? [150, 40] : [20, 0], flip: false, look: [-0.7, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(-0.9, 1.72, 2.5), V3(-0.95, 1.72, 2.2), V3(-1.0, 1.65, 0.6), null, LOOKS.close, 1.7], [lo + 0.8, V3(1.2, 1.55, 2.1), V3(1.25, 1.5, 1.8), V3(1.3, 1.3, -1.2), null, LOOKS.close, 3.1], [nw - 0.15, V3(-0.85, 1.7, 2.9), V3(-0.9, 1.72, 2.4), V3(-1.0, 1.55, 0.6), null, LOOKS.close], [nt - 0.1, V3(0.15, 2.4, 9.6), V3(0.15, 2.3, 8.8), V3(0.15, 1.3, -0.8)]]);
      if (b.i === 1) { tr.group.visible = false; guides.forEach((p) => (p.group.visible = false)); }
      if (b.i === 2 && t < nw + 0.35) window.SHAKE = 8;
      faceTo(wbear.g, b, 0.5); run(W.scene, wAll, b);
      blit();
      if (b.i === 0) BIG('HMM…', pop(t, lo), INK, 280, 120); else if (b.i === 2) BIG('NO WAY!', pop(t, nw - 0.15), '#B8322D', 280, 160); else if (b.i === 3) BIG('NOT FAIR!', pop(t, nt - 0.1), '#2E5FB0', 280, 150);
    } });
    cue(st, 'whoosh'); cue(lo + 0.8, 'heartbeat', { gain: 0.5 }); cue(nw - 0.15, 'slam', { gain: 0.9 }); cue(nt - 0.1, 'gulp', { gain: 0.6 }); cue(fa, 'boing', { gain: 0.5 }); cue(fa + 0.2, 'sparkle', { dur: 0.8 }); }

  // 6 · a cartoonist draws it → newspapers → the whole country sees it
  { const st = cut(5), ca = Wd('cartoonist', 5), dr = Wd('drew', 5), wh = Wd('whole', 5);
    add({ id: 'S06', at: st, note: 'beat 1: the cartoonist, pencil scribbling, at his lamp-lit desk; beat 2: overhead close, the cartoon is revealed stroke by stroke; beat 3: a newspaper SPINS onto the screen: PRESIDENT SPARES BEAR!, readers in the street hold up papers', draw(lt, d, t, blit) {
      if (t < wh - 0.15) {
        artist.group.visible = true; artist.at(1.2, 0, -1.05); artist.set({ mood: 'happy', armR: [100 + Math.sin(t * 22) * 12, -20 + Math.cos(t * 22) * 15], holdR: PENCIL, v: 'p', flip: false, look: [-0.6, 0.4], blink: blink(t) });
        const rev = clamp((t - dr + 0.1) / 0.6); cover.visible = rev < 1; cover.rotation.copy(draw.rotation); const cw = 1.42 * (1 - rev); cover.scale.set(Math.max(0.001, cw), 1.04, 1); cover.position.copy(draw.position); cover.position.x = 0.71 - cw / 2; cover.position.y += 0.004; cover.position.z += 0.004;
        const b = beat(t, wh - 0.15, [[st, V3(-0.5, 2.0, 3.4), V3(-0.3, 1.95, 2.9), V3(0.5, 1.4, -1.6), null, LOOKS.close], [dr - 0.1, V3(0, 2.75, -0.2), V3(0, 2.65, -0.45), V3(0, 1.19, -1.92), null, LOOKS.close, 2.0]]);
        run(C.scene, [artist], b);
        blit();
        if (b.i === 0) BIG('A CARTOONIST', pop(t, ca - 0.1), INK, 280, 120); else BIG('DREW IT!', pop(t, dr - 0.1), '#B8322D', 1640, 130);
        return;
      }
      B.tick(t); bReset();
      crowd.forEach((p, i) => { p.group.visible = true; p.at(-3.2 + i * 0.9, 0, -0.4 + (i % 2) * 0.7); p.set({ mood: i % 2 ? 'shock' : 'laugh', armR: [100, 20], holdR: NEWS, v: 'n', look: [0, 0.4], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[wh - 0.15, V3(0.4, 2.0, 7.0), V3(0, 2.1, 6.2), V3(-0.4, 1.5, -1)]]);
      run(B.scene, bAll, b);
      blit(); paperSpin(t, wh - 0.15); BIG('EVERYONE SAW IT!', pop(t, wh + 0.4), '#2E5FB0', 300, 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'typewriter', { dur: 1.2, gain: 0.5 }); cue(dr - 0.1, 'sparkle', { dur: 1.0, gain: 0.6 }); cue(wh - 0.15, 'whoosh', { gain: 0.9 }); cue(wh + 0.4, 'slam', { gain: 0.8 }); cue(wh + 0.3, 'crowd', { dur: 1.0, gain: 0.7 }); }

  // 7 · Brooklyn: Morris & Rose sew a little stuffed bear → "Teddy's bear" goes in the window
  { const st = cut(6), br = Wd('Brooklyn', 6), mo = Wd('Morris', 6), se = Wd('sewed', 6), ca = Wd('called', 6);
    add({ id: 'S07', at: st, note: 'beat 1: wide Brooklyn street, the Michtoms\' green candy shop; beat 2: inside, Morris & Rose stitch busily, a little honey teddy grows on the table; beat 3: close on the shop window: the bear sits on the ledge with its sign TEDDY\'S BEAR, sparkles', draw(lt, d, t, blit) {
      if (t < mo - 0.15) {
        B.tick(t); bReset(); shopBear.g.visible = false; tag.visible = false;
        crowd.forEach((p, i) => { p.group.visible = i < 3; p.at([-4.0, 3.4, 1.0][i] + Math.sin(t + i) * 0.1, 0, [0.4, 0.8, 1.6][i]); p.set({ mood: 'happy', legs: 'walk', phase: t * 6 + i, flip: i === 0, blink: blink(t, i) }); });
        const b = beat(t, mo - 0.15, [[st, V3(0.2, 2.5, 9.6), V3(-0.3, 2.3, 8.0), V3(-0.4, 2.2, -3)]]); run(B.scene, bAll, b);
        blit(); BIG('BROOKLYN', pop(t, br - 0.1), '#2E7D4A', 280, 140); return;
      }
      if (t < ca - 0.15) {
        morris.group.visible = rose.group.visible = true; morris.at(-0.6, 0, -2.45); rose.at(0.6, 0, -2.45);
        [morris, rose].forEach((p, i) => p.set({ mood: t > se ? 'happy' : 'neutral', armR: [80 + Math.sin(t * 18 + i) * 25, -40], armL: [80 + Math.cos(t * 18 + i) * 25, -40], look: [i ? -0.4 : 0.4, 0.5], blink: blink(t, i) }));
        const g = eob(seg(t, se - 0.2, ca - 0.3)); newBear.g.scale.setScalar(0.3 * Math.max(0.05, g)); newBear.set('happy', t); fabric.forEach((f) => (f.visible = g < 0.6));
        const b = beat(t, ca - 0.15, [[mo - 0.15, V3(0.2, 1.9, 3.4), V3(0, 1.9, 2.9), V3(0, 1.45, -2.0), null, LOOKS.close], [se - 0.1, V3(0.1, 1.7, 0.9), V3(0.05, 1.65, 0.5), V3(0, 1.3, -1.7), null, LOOKS.close, 2.1]]);
        faceTo(newBear.g, b, 0.6); run(R.scene, [morris, rose], b);
        blit(); if (b.i === 0) BIG('MORRIS & ROSE', pop(t, mo - 0.1), '#B8322D', 280, 120); else BIG('SEW, SEW, SEW!', pop(t, se - 0.1), INK, 280, 110); return;
      }
      B.tick(t); bReset(); shopBear.set('happy', t); const ap = eob(seg(t, ca - 0.15, ca + 0.25)); shopBear.g.scale.setScalar(0.42 * Math.max(0.05, ap)); tag.scale.setScalar(Math.max(0.01, eob(seg(t, ca + 0.3, ca + 0.6))));
      const b = beat(t, st + d, [[ca - 0.15, V3(-1.15, 1.45, 1.0), V3(-1.15, 1.4, 0.6), V3(-1.15, 1.15, -2.4), null, LOOKS.close, 3.0]]);
      faceTo(shopBear.g, b, 0.6); run(B.scene, bAll, b);
      blit(); BIG("TEDDY'S BEAR!", pop(t, ca + 0.5), '#B8322D', 280, 130);
    } });
    cue(st, 'whoosh'); cue(br, 'honk', { gain: 0.4 }); cue(mo - 0.15, 'ding', { gain: 0.7 }); for (let i = 0; i < 8; i++) cue(se - 0.1 + i * 0.22, 'zip', { gain: 0.35 }); cue(ca - 0.15, 'pop'); cue(ca + 0.3, 'sparkle', { dur: 1.2 }); }

  // 8 · everyone wanted one → 100+ years later, kids still hug them every night
  { const st = cut(7), ev = Wd('Everyone', 7), hu = Wd('hundred', 7), ki = Wd('kids', 7);
    add({ id: 'S08', at: st, note: 'beat 1: a crowd rushes the shop window, everyone walks away hugging a teddy; beat 2: a gold 100+ YEARS badge with a page-flip whoosh; beat 3: a moonlit bedroom, a sleepy kid in pyjamas hugs a teddy, Zzz', draw(lt, d, t, blit) {
      if (t < ki - 0.15) {
        B.tick(t); bReset(); shopBear.g.scale.setScalar(0.42); tag.scale.setScalar(1); shopBear.set('happy', t);
        crowd.forEach((p, i) => { p.group.visible = true; const arr = clamp((t - st - i * 0.1) / 1.2); p.at(lerp((i % 2 ? 1 : -1) * (5 + i * 0.4), -3.0 + i * 0.85, eo(arr)), 0, -0.3 + (i % 2) * 0.8); p.set({ mood: 'laugh', legs: arr < 1 ? 'run' : (Math.floor(t * 5) + i) % 2 ? 'jump' : 'stand', phase: t * 10 + i, armR: arr < 1 ? [60, 40] : [130, 20], holdR: arr < 1 ? null : TEDDY, v: arr < 1 ? 'n' : 'ted', armL: [140, 30], flip: i % 2 === 0, blink: blink(t, i) }); });
        const b = beat(t, ki - 0.15, [[st, V3(0.3, 2.2, 7.8), V3(0, 2.3, 6.8), V3(-0.5, 1.4, -1.5)], [hu - 0.2, V3(0.2, 3.4, 9.4), V3(0.1, 4.2, 10.4), V3(-0.4, 2.0, -2)]]);
        run(B.scene, bAll, b);
        blit();
        if (b.i === 0) BIG('EVERYONE WANTED ONE!', pop(t, ev), '#B8322D', 280, 100); else badge('100+ YEARS LATER', 540, 300, pop(t, hu - 0.2), 90);
        return;
      }
      kid.group.visible = true; kid.at(0.2, 0, -1.4); kid.set({ mood: t > ki + 1.0 ? 'tired' : 'happy', armL: [70, 80], armR: [70, 80], bob: Math.sin(t * 3) * 3, blink: t > ki + 1.0 ? 1 : blink(t) });
      kidBear.g.position.set(0.2, 0.62, -1.12); kidBear.set('happy', t);
      zz.visible = t > ki + 0.8; zz.position.set(0.75, 1.55 + ((t * 0.4) % 0.3), -1.3); zz.scale.setScalar(Math.max(0.01, eob(seg(t, ki + 0.8, ki + 1.1))));
      const b = beat(t, st + d, [[ki - 0.15, V3(0.4, 1.45, 2.4), V3(0.3, 1.35, 1.9), V3(0.2, 1.05, -1.4), null, LOOKS.close]]);
      faceTo(kidBear.g, b, 0.6); run(K.scene, [kid], b);
      blit(); BIG('STILL HUGGED!', pop(t, Wd('hug', 7) - 0.1), '#B8322D', 280, 130);
    } });
    cue(st, 'whoosh'); cue(st, 'cheer', { dur: 2.0, gain: 0.9 }); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.2, 'tock', { gain: 0.3 }); cue(hu - 0.2, 'whoosh', { gain: 0.8 }); cue(hu - 0.1, 'ding', { gain: 0.6 }); cue(ki - 0.15, 'slide', { dur: 0.4, gain: 0.5 }); cue(Wd('hug', 7), 'sparkle', { dur: 1.2, gain: 0.6 }); }

  // 9 · CTA
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip in front of the teddy shop window; giant paper LIKE and SUBSCRIBE buttons pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)); bReset(); shopBear.g.scale.setScalar(0.42); tag.scale.setScalar(1); shopBear.set('happy', t);
      bPip.group.visible = true; bPip.at(-0.5, 0, 1.8); bPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(B.scene, [bPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
