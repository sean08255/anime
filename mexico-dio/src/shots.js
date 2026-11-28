// MEXICO (Paper Diorama). Mexico City sinks up to 50 cm a year → built on an ancient lake → Tenochtitlan on an island →
// corn first grown here ~9,000 years ago → the twist → a clap at Chichén Itzá echoes like a bird's chirp → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const MX = (i) => ({ body: ['#2E9A5A', '#D2312E', '#F2C230', '#E58AA0', '#3C6FB6', '#F28A2E'][i % 6], pattern: ['plain', 'stripes', 'vest', 'plain', 'check', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['boater', 'none', 'bun', 'flower', 'cap', 'none'][i % 6], hatCol: ['#E9C77A', '#3E2C1E', '#1F1C1C', '#D2312E', '#2E9A5A', '#3E2C1E'][i % 6], band: '#D2312E' });
const FARM = { body: '#F4EFE4', pattern: 'plain', hat: 'boater', hatCol: '#D9B26A', band: '#8A5A2B', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache'] };

// ── drawings ──
const skyline = (g, w, h) => { const cols = ['#C9D4E0', '#E8D2B0', '#B8C8D8', '#E0C0C0', '#D0D8C0', '#F2D37A']; for (let k = 0; k < 10; k++) { const bw = w / 10, bh = h * (0.35 + rnd(k + 3) * 0.6); g.fillStyle = cols[k % 6]; g.fillRect(k * bw + 2, h - bh, bw - 6, bh); g.fillStyle = '#7A90A8'; for (let r = 0; r < bh / 44 - 1; r++) for (let c = 0; c < 3; c++) g.fillRect(k * bw + 10 + c * bw / 3.4, h - bh + 16 + r * 44, bw / 6, 22); } };
const angel = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.82); g.fillStyle = '#D9CFB8'; for (let k = 0; k < 6; k++) g.fillRect(w * 0.4, h * (0.3 + k * 0.1), w * 0.2, 8); g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(w / 2, h * 0.08, w * 0.1, 0, 7); g.fill(); g.beginPath(); g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.15, h * 0.02); g.lineTo(w * 0.35, h * 0.14); g.closePath(); g.fill(); g.beginPath(); g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.85, h * 0.02); g.lineTo(w * 0.65, h * 0.14); g.closePath(); g.fill(); g.fillRect(w * 0.45, h * 0.1, w * 0.1, h * 0.09); };
const steps = (g, w, h) => { g.fillStyle = '#D9CFB8'; for (let k = 0; k < 8; k++) g.fillRect(w * (0.06 * k * 0.5), h - (k + 1) * h / 8, w * (1 - 0.06 * k), h / 8 - 4); };
const ruler = (g, w, h) => { g.fillStyle = '#F2C230'; g.fillRect(0, 0, w, h); g.fillStyle = INK; for (let k = 0; k <= 20; k++) g.fillRect(0, k * h / 20, k % 5 ? w * 0.35 : w * 0.65, 4); g.font = `700 ${w * 0.4}px Caladea`; g.fillText('cm', w * 0.2, h * 0.98); };
const clay = (g, w, h) => { g.fillStyle = '#7A8A94'; g.fillRect(0, 0, w, h); for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? 'rgba(80,110,130,0.5)' : 'rgba(150,170,180,0.4)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (0.1 + k * 0.15) + Math.sin(x / 70 + k) * 10); g.lineTo(w, h); g.fill(); } g.fillStyle = 'rgba(90,150,200,0.35)'; for (let k = 0; k < 30; k++) { g.beginPath(); g.arc(rnd(k) * w, h * (0.3 + rnd(k + 3) * 0.6), 6 + rnd(k * 2) * 8, 0, 7); g.fill(); } };
const lakeGhost = (g, w, h) => { g.fillStyle = 'rgba(80,150,210,0.55)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; for (let k = 0; k < 5; k++) { g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, h * (0.15 + k * 0.18) + Math.sin(x / 40 + k) * 8); g.stroke(); } };
const templo = (g, w, h) => { // twin-temple pyramid of Tenochtitlan
  g.fillStyle = '#E2C8A0'; for (let k = 0; k < 5; k++) { const sw = w * (0.9 - k * 0.14); g.fillRect((w - sw) / 2, h * (0.9 - k * 0.14), sw, h * 0.14 + 1); } g.fillStyle = '#C9A878'; g.fillRect(w * 0.4, h * 0.34, w * 0.2, h * 0.66);
  [[0.34, '#3C6FB6'], [0.66, '#D2312E']].forEach(([x, c]) => { g.fillStyle = c; g.fillRect(w * x - w * 0.08, h * 0.12, w * 0.16, h * 0.22); g.fillStyle = '#F4EFE4'; g.fillRect(w * x - w * 0.03, h * 0.24, w * 0.06, h * 0.1); g.fillStyle = c; g.beginPath(); g.moveTo(w * x - w * 0.09, h * 0.12); g.lineTo(w * x, h * 0.02); g.lineTo(w * x + w * 0.09, h * 0.12); g.fill(); });
};
const island = (g, w, h) => { g.fillStyle = '#B8A070'; g.beginPath(); g.ellipse(w / 2, h * 0.8, w * 0.48, h * 0.2, 0, 0, 7); g.fill(); g.fillStyle = '#7EB04A'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(w * (0.08 + k * 0.105), h * 0.66, 30, 0, 7); g.fill(); } g.fillStyle = '#F4EFE4'; for (let k = 0; k < 8; k++) g.fillRect(w * (0.1 + k * 0.1), h * 0.62, 40, 34); };
const canoe = (g, w, h) => { g.fillStyle = '#8A5A34'; g.beginPath(); g.moveTo(0, h * 0.3); g.quadraticCurveTo(w / 2, h * 1.3, w, h * 0.3); g.closePath(); g.fill(); };
const corn = (g, w, h) => { g.strokeStyle = '#4E9A3C'; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, h * 0.05); g.stroke(); g.fillStyle = '#5EAE48'; [[0.7, -0.7], [0.5, 0.8], [0.35, -0.6]].forEach(([y, a]) => { g.save(); g.translate(w / 2, h * y); g.rotate(a); g.beginPath(); g.ellipse(0, -h * 0.12, 10, h * 0.14, 0, 0, 7); g.fill(); g.restore(); }); g.fillStyle = '#F2C230'; g.beginPath(); g.ellipse(w * 0.62, h * 0.42, 16, 42, 0.3, 0, 7); g.fill(); g.fillStyle = '#E9DCC0'; g.fillRect(w / 2 - 3, 0, 6, h * 0.06); };
const castillo = (g, w, h) => { g.fillStyle = '#D9C8A0'; for (let k = 0; k < 9; k++) { const sw = w * (0.98 - k * 0.075); g.fillRect((w - sw) / 2, h * (0.92 - k * 0.085), sw, h * 0.085 + 1); g.fillStyle = 'rgba(120,90,50,0.25)'; g.fillRect((w - sw) / 2, h * (0.92 - k * 0.085) + h * 0.07, sw, 6); g.fillStyle = '#D9C8A0'; }
  g.fillStyle = '#C9B48A'; g.beginPath(); g.moveTo(w * 0.4, h); g.lineTo(w * 0.45, h * 0.2); g.lineTo(w * 0.55, h * 0.2); g.lineTo(w * 0.6, h); g.fill(); g.fillStyle = 'rgba(80,60,30,0.3)'; for (let k = 0; k < 24; k++) g.fillRect(w * 0.42, h * (0.22 + k * 0.032), w * 0.16, 4);
  g.fillStyle = '#D9C8A0'; g.fillRect(w * 0.38, h * 0.08, w * 0.24, h * 0.13); g.fillStyle = '#5A4A3A'; g.fillRect(w * 0.46, h * 0.13, w * 0.08, h * 0.08); };
const ring = (g, w, h) => { g.strokeStyle = '#FBF3E2'; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); };
const quetzal = (g, w, h) => { g.fillStyle = '#2E9A5A'; g.beginPath(); g.ellipse(w * 0.32, h * 0.4, w * 0.16, h * 0.14, -0.2, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * 0.42, h * 0.45); g.quadraticCurveTo(w * 0.8, h * 0.5, w, h * 0.9); g.quadraticCurveTo(w * 0.7, h * 0.6, w * 0.4, h * 0.52); g.fill(); g.fillStyle = '#D2312E'; g.beginPath(); g.ellipse(w * 0.3, h * 0.5, w * 0.08, h * 0.07, 0, 0, 7); g.fill(); g.fillStyle = '#2E9A5A'; g.beginPath(); g.arc(w * 0.18, h * 0.3, w * 0.08, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(w * 0.1, h * 0.29); g.lineTo(w * 0.02, h * 0.32); g.lineTo(w * 0.1, h * 0.34); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.16, h * 0.28, 5, 0, 7); g.fill(); };
const picado = (cols) => (g, w, h) => { g.strokeStyle = '#3E2C1E'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 6); g.lineTo(w, 6); g.stroke(); const n = cols.length, fw = w / n; cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(i * fw + 6, 6); g.lineTo((i + 1) * fw - 6, 6); g.lineTo((i + 1) * fw - 6, h * 0.8); for (let k = 0; k < 5; k++) g.lineTo((i + 1) * fw - 6 - (k + 0.5) * (fw - 12) / 5, h * (k % 2 ? 0.8 : 1)); g.lineTo(i * fw + 6, h * 0.8); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; [[0.3, 0.3], [0.7, 0.3], [0.5, 0.55]].forEach(([a, b]) => { g.beginPath(); g.arc(i * fw + fw * a, h * b, fw * 0.08, 0, 7); g.fill(); }); g.globalCompositeOperation = 'source-over'; }); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: Mexico City on a cut-away block of wet clay
  const A = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#B9A98C', hills: [null, '#9AA48A', '#8A9480', '#8E9AB0'], trees: null, bushes: 0, peaks: [[-20, -80, 40, 22, '#8A9AB8', 0.25], [22, -90, 46, 26, '#7C8AA8', 0.28]] }); A.floor.visible = false;
  const city = new THREE.Group(); A.scene.add(city);
  const blk = box(16, 4, 8, '#9A8A70', 0, -2, -2, city); const clayF = F(clay, 1600, 400, 16, { halo: 0, edge: 0, shadow: false, pad: 2 }); clayF.position.set(0, -4, 2.02); city.add(clayF);
  const sky1 = F(skyline, 1600, 600, 12, { halo: 1.4 }); sky1.position.set(0, 0, -4); city.add(sky1);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), PA.cardMat('#B9A98C', [6, 3])); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.005, -2); top.receiveShadow = true; city.add(top);
  const angelF = A.put(F(angel, 200, 700, 0.9, { halo: 1 }), 0.6, 0, -0.6); const stepsF = A.put(F(steps, 300, 160, 1.3, { halo: 0.6, edge: 4 }), 0.6, 0, -0.65);
  const rul = A.put(F(ruler, 80, 600, 0.3, { halo: 0.6 }), -1.4, -0.8, 1.5);
  const ghost = F(lakeGhost, 1200, 300, 16, { halo: 0, edge: 0, shadow: false, pad: 2 }); ghost.mesh.material.transparent = true; ghost.position.set(0, -0.3, 1.0); A.scene.add(ghost);
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: Tenochtitlan on its lake
  const B = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#4F8FC4', hills: [null, '#7EB04A', '#6FA552', '#8E9AB0'], trees: null, bushes: 0, sea: { rows: 7, z0: 1, gap: 2.2, w: 60, cols: ['#4F93C8', '#5FA0D0', '#6FAED8'] }, peaks: [[-18, -70, 36, 22, '#8A9AB8', 0.3], [16, -78, 40, 26, '#7C8AA8', 0.3]] });
  B.put(F(island, 1200, 400, 16, { halo: 1.6 }), 0, -0.6, -9); B.put(F(templo, 600, 520, 5.2, { halo: 1.6 }), 0, 0.5, -8.6);
  [-1, 1].forEach((sd) => { const cw = box(0.8, 0.12, 14, '#C9A878', sd * 4, 0.05, -2); cw.rotation.y = sd * 0.35; B.scene.add(cw); });
  const canoes = [0, 1].map((i) => { const g = new THREE.Group(); const c = F(canoe, 500, 90, 2.4, { halo: 0.6 }); g.add(c); const p = person(MX(i + 1), { height: 1.2 }); p.group.position.set(0, 0.05, 0.03); g.add(p.group); B.scene.add(g); return { g, p }; });
  // C: the corn field
  const C = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#9A6A44', hills: ['#9CB86A', '#7E9A5A', '#6A8A4A', '#8E9AB0'], trees: { n: 6, kind: 'tree', cols: ['#4E8A3C'], z: [-20, -30] }, bushes: 0 });
  const stalks = []; for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const s = F(corn, 160, 500, 0.6, { halo: 0.6, edge: 5 }); s.position.set(-4 + k + (r % 2) * 0.5, 0, -0.8 - r * 1.6); C.scene.add(s); stalks.push(s); }
  const farmer = person(FARM); C.scene.add(farmer.group);
  // D: re-hook + Chichén Itzá
  const R = room(E, { wall: '#2E9A5A', floor: '#E9DCC0' }); const ray = centred(F(rays('#D2312E', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  const Ch = stage(E, { sky: ['#7DB5E0', '#F6E2BE'], ground: '#8CB45A', hills: ['#6FA552', '#5E9A44', null, '#8E9AB0'], trees: { n: 10, kind: 'tree', cols: ['#3E7A34', '#4E8A3C'], z: [-14, -24] }, bushes: 6 });
  Ch.put(F(castillo, 900, 640, 12, { halo: 1.8 }), 0, 0, -8);
  const rings = Array.from({ length: 5 }, () => { const r = centred(F(ring, 300, 300, 1.4, { halo: 0, edge: 0, shadow: false, pad: 4 })); r.mesh.material.transparent = true; Ch.scene.add(r); return r; });
  const bird = centred(F(quetzal, 400, 300, 1.4, { halo: 0.8 })); Ch.scene.add(bird);
  const vis = person(MX(3)), cPip = person(PIP); Ch.scene.add(vis.group, cPip.group);
  // E: CTA with papel picado
  const G = stage(E, { sky: ['#F4A27A', '#FBE8D0'], light: 'sunset', ground: '#E9C88A', hills: [null, '#D9A86A', '#C99868', null], trees: null, bushes: 0 });
  [[3.4, -1.6, ['#E58AA0', '#F2C230', '#2E9A5A', '#3C6FB6', '#D2312E', '#F28A2E', '#8A5AA8']], [2.7, -0.4, ['#F2C230', '#D2312E', '#3C6FB6', '#E58AA0', '#2E9A5A', '#F28A2E']]].forEach(([y, z, cols]) => G.put(F(picado(cols), 1400, 160, 7, { halo: 0.6, edge: 4, shadow: false }), 0, y, z));
  const friends = [0, 1, 3].map((i) => { const p = person(MX(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: Mexico City is sinking, up to half a metre a year
  { const si = Wd('sinking,', 0), ha = Wd('half', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Mexico City skyline on a cut-away block of wet clay sinks down; the Angel column stays put so new steps appear under it; a ruler shows the drop; UP TO 50 CM A YEAR', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), sk = eio(seg(t, si - 0.5, d - 0.3)) * 0.7;
      city.position.y = -sk; stepsF.position.y = -sk; stepsF.scale.y = Math.max(0.01, sk / 0.69); ghost.visible = false; clayF.visible = true;
      aPip.at(-0.6, -sk, 1.2); aPip.set(pipSt(t, t > si ? 'shock' : 'happy', { sweat: t > si ? 1 : 0, look: [0.4, -0.4] }));
      rul.visible = t > ha - 0.3; rul.position.set(-1.5, 0.3 - sk, 1.6);
      shoot(A.scene, [aPip], V3(0.3, 1.4, 9.5), V3(0.1, 1.0, 8.6), V3(0, 0.6, -1), V3(0, 0.2, -1), k, LOOKS.field, 9);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > si - 0.1) sticker('IT\'S SINKING!', 400, pop(t, si - 0.1), '#B8322D', 92, 0.03);
      if (t > ha - 0.1) sticker('UP TO 50 CM A YEAR', 1530, pop(t, ha - 0.1), INK, 76, -0.02);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(si - 0.5, 'slide', { dur: 2, gain: 0.5 }); cue(si, 'boing', { gain: 0.5 }); cue(ha - 0.1, 'pop'); }

  // 2 · because it was built on top of an ancient lake
  { const st = cut(1), an = Wd('ancient', 1), la = Wd('lake.', 1);
    add({ id: 'S02', at: st, note: 'cut-away: the soft wet clay under the city glistens; a ghostly blue lake fades in over the whole city; BUILT ON A LAKE', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)), gl = seg(t, an - 0.3, la + 0.2);
      city.position.y = -0.7; stepsF.position.y = -0.7; rul.visible = false; aPip.group.visible = false; clayF.visible = true;
      ghost.visible = gl > 0; ghost.mesh.material.opacity = gl * 0.9;
      shoot(A.scene, [aPip], V3(0.2, 0.2, 13), V3(0, -0.4, 12), V3(0, -0.6, -1), null, k, LOOKS.wide, 13);
      aPip.group.visible = true;
      blit();
      if (t > la - 0.3) sticker('BUILT ON AN ANCIENT LAKE', 300, pop(t, la - 0.3), '#3C5FA8', 74, -0.03);
    } });
    cue(st, 'whoosh'); cue(an - 0.3, 'bubbles', { dur: 1.6, gain: 0.5 }); cue(la - 0.3, 'pop'); }

  // 3 · the Aztecs built Tenochtitlan on an island in that lake
  { const st = cut(2), te = Wd('Tenochtitlan,', 2), is = Wd('island', 2);
    add({ id: 'S03', at: st, note: 'TENOCHTITLAN: an island city with the twin-temple pyramid in a paper lake; causeways reach out; canoes with smiling paddlers glide past', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      canoes.forEach(({ g, p }, i) => { g.position.set(lerp(i ? 3 : -3, i ? -1 : 1, k), -0.05 + Math.sin(t * 2 + i) * 0.04, 1.6 - i * 2.4); p.set({ mood: 'laugh', legs: 'sit', armR: [100 + Math.sin(t * 5 + i) * 30, -20], blink: blink(t, i) }); });
      shoot(B.scene, canoes.map((c) => c.p), V3(0.2, 3.0, 9.5), V3(0, 2.4, 8.0), V3(0, 1.4, -8), null, k, LOOKS.wide, 17);
      blit();
      badge('TENOCHTITLAN', 540, 240, pop(t, te - 0.2), 80);
      if (t > is - 0.1) sticker('A CITY ON AN ISLAND', 400, pop(t, is - 0.1), '#2E7D4A', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(te - 0.2, 'ding', { gain: 0.5 }); cue(is - 0.1, 'pop'); }

  // 4 · corn was first grown here about 9,000 years ago
  { const st = cut(3), co = Wd('corn', 3), ni = Wd('nine', 3);
    add({ id: 'S04', at: st, note: 'rows of corn stalks shoot up out of the brown field; a farmer grins and holds up a cob; ~9,000 YEARS AGO', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      stalks.forEach((s, i) => { const p = eob(seg(t, co - 0.2 + (i % 9) * 0.05 + Math.floor(i / 9) * 0.1, co + 0.3 + (i % 9) * 0.05 + Math.floor(i / 9) * 0.1)); s.scale.set(1, Math.max(0.01, p), 1); });
      farmer.at(0.3, 0, 1.2); farmer.set({ mood: t > ni ? 'laugh' : 'happy', armR: [150, 20], holdR: (g, x, y) => { g.save(); g.translate(x, y - 50); g.fillStyle = '#F2C230'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 20, 52, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#5EAE48'; g.beginPath(); g.moveTo(-20, 20); g.lineTo(-40, 70); g.lineTo(0, 40); g.fill(); g.stroke(); g.restore(); }, v: 'cob', blink: blink(t) });
      shoot(C.scene, [farmer], V3(0.4, 1.7, 7.2), V3(0.2, 1.8, 6.2), V3(0, 1.3, -1.5), null, k);
      blit();
      if (t > co - 0.1) sticker('CORN WAS BORN HERE', 260, pop(t, co - 0.1), '#E2A020', 84, -0.03);
      if (t > ni - 0.1) badge('~9,000 YEARS AGO', 540, 420, pop(t, ni - 0.1), 76);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 9; i++) cue(co - 0.2 + i * 0.07, 'pop', { gain: 0.25 }); cue(ni - 0.1, 'ding', { gain: 0.6 }); }

  // 5 · RE-HOOK
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: spinning red and white rays on green; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · clap at the bottom of the pyramid and the echo sounds like a bird's chirp
  { const st = cut(5), cl = Wd('Clap', 5), ec = Wd('echo', 5), ch = Wd("chirp.", 5);
    add({ id: 'S06', at: st, note: 'CHICHÉN ITZÁ: a visitor at the foot of El Castillo claps; sound rings ripple up the stairs; a green quetzal swoops out from the temple top — CHIRP!; Pip gasps', draw(lt, d, t, blit) {
      Ch.tick(t); const k = eio(clamp(lt / d)), clap = t > cl - 0.1 && t < cl + 0.6 ? Math.abs(Math.sin((t - cl) * 18)) : 0;
      vis.at(-0.4, 0, 0.4); vis.set({ mood: t > ch ? 'shock' : 'happy', armL: [80 + clap * 20, 60 - clap * 40], armR: [80 + clap * 20, 60 - clap * 40], blink: blink(t) });
      cPip.at(0.6, 0, 1.0); cPip.set(pipSt(t, t > ch ? 'laugh' : 'happy', { armL: t > ch ? [150, 40] : [20, 0] }));
      rings.forEach((r, i) => { const a = seg(t, cl + i * 0.25, cl + 1.4 + i * 0.25); r.visible = a > 0 && a < 1; r.position.set(0, 0.8 + a * 6.0, -6.8 + a * 0.1 - a * 0.6); r.scale.setScalar(0.8 + a * 1.6); r.mesh.material.opacity = 1 - a; });
      const b = seg(t, ec + 0.2, ch + 1.0); bird.visible = b > 0; bird.position.set(lerp(0, -1.4, b), lerp(7.6, 3.4, eo(b)) + Math.sin(t * 12) * 0.08, lerp(-7.6, 0, b)); bird.rotation.z = Math.sin(t * 10) * 0.12;
      shoot(Ch.scene, [vis, cPip], V3(0.2, 1.6, 7.0), V3(0, 3.2, 6.8), V3(0, 1.6, -3), V3(0, 4.4, -6), k, LOOKS.wide, 10);
      blit();
      badge('CHICHÉN ITZÁ', 540, 240, pop(lt, 0.05), 80);
      if (t > cl) sticker('CLAP!', 400, pop(t, cl), INK, 100, -0.05);
      if (t > ch - 0.2) sticker('= CHIRP! 🐦', 560, pop(t, ch - 0.2), '#2E9A5A', 96, 0.04);
    } });
    cue(st, 'whoosh'); [0, 0.2, 0.4].forEach((o) => cue(cl + o, 'tock', { gain: 0.8 })); cue(ch - 0.2, 'chirp', { dur: 1.2, gain: 0.8 }); }

  // 7 · CTA
  { const st = cut(6), co = Wd('country', 6), cm = Wd('comments.', 6);
    add({ id: 'S07', at: st, note: 'CTA: colourful papel picado banners flutter; three friends and Pip wave at sunset; WHICH COUNTRY NEXT?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.6 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 0.9); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.0, 6.6), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
