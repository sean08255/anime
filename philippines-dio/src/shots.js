// PHILIPPINES (Paper Diorama). 7,000+ islands → western Pacific → Ifugao rice terraces → still farmed → Bohol hills
// turn brown → Chocolate Hills → jeepneys → neighbours carry a house → bayanihan.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const PH = (i) => ({ body: ['#D96C4A', '#3C6FB6', '#F2C230', '#2E9A5A', '#E58AA0', '#F4EFE4', '#8A5AA8', '#D2312E'][i % 8], pattern: ['plain', 'stripes', 'check', 'plain', 'vest'][i % 5], patCol: '#F4EFE4', hat: ['boater', 'none', 'cap', 'none', 'bun', 'boater', 'none', 'beanie'][i % 8], hatCol: ['#D9B26A', '#3E2C1E', '#3C6FB6', '#3E2C1E', '#3E2C1E', '#E9C77A', '#3E2C1E', '#D2312E'][i % 8], kid: i === 6 });
const FARMER = (i) => ({ body: ['#3C6FB6', '#D96C4A', '#2E7D4A'][i % 3], pattern: 'plain', hat: 'boater', hatCol: '#D9B26A', band: '#8A5A2B', neck: 'scarf', neckCol: ['#D2312E', '#F2C230', '#F4EFE4'][i % 3] });
const HOE = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.5); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 230); g.strokeRect(-6, -40, 12, 230); g.fillStyle = '#9AA4B0'; g.beginPath(); g.moveTo(-6, 180); g.lineTo(-60, 200); g.lineTo(-56, 235); g.lineTo(-6, 210); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const SPROUT = (g, x, y) => { g.save(); g.translate(x, y - 20); g.fillStyle = '#5EAE48'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = -1; k <= 1; k++) { g.beginPath(); g.ellipse(k * 16, -30, 8, 34, k * 0.4, 0, 7); g.fill(); g.stroke(); } g.restore(); };

// ── drawings ──
const island = (seed) => (g, w, h) => { g.fillStyle = '#E8D29A'; g.beginPath(); g.ellipse(w / 2, h * 0.92, w * 0.48, h * 0.1, 0, 0, 7); g.fill(); g.fillStyle = ['#5EAE48', '#4E9A3C', '#6FBA54'][seed % 3]; g.beginPath(); g.moveTo(w * 0.08, h * 0.9); g.quadraticCurveTo(w * (0.3 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.25), w * 0.92, h * 0.9); g.fill(); D.palm('#3E8A34')(g, w * 0.55, h * 0.7); };
const terrace = (col) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, h * 0.25, w, h * 0.75); g.fillStyle = '#7FB8D8'; g.fillRect(0, h * 0.12, w, h * 0.16); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, h * 0.12, w, 5); g.fillStyle = '#6A4A2C'; g.fillRect(0, h * 0.25, w, 6); };
const cone = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w * 0.25, h * 0.2, w * 0.4, 0, w * 0.5, 0); g.bezierCurveTo(w * 0.6, 0, w * 0.75, h * 0.2, w, h); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.ellipse(w * 0.4, h * 0.3, w * 0.08, h * 0.2, 0.3, 0, 7); g.fill(); };
const hut = (g, w, h) => { // bahay kubo: bamboo stilts, woven walls, thatched roof
  g.fillStyle = '#8A6A3A'; [0.18, 0.4, 0.6, 0.82].forEach((x) => g.fillRect(w * x - 10, h * 0.66, 20, h * 0.34));
  g.fillStyle = '#D9B878'; g.fillRect(w * 0.12, h * 0.36, w * 0.76, h * 0.32); g.strokeStyle = 'rgba(120,80,30,0.35)'; g.lineWidth = 5; for (let y = h * 0.38; y < h * 0.68; y += 14) { g.beginPath(); g.moveTo(w * 0.12, y); g.lineTo(w * 0.88, y); g.stroke(); }
  g.fillStyle = '#5A3A22'; g.fillRect(w * 0.2, h * 0.44, w * 0.16, h * 0.14); g.fillRect(w * 0.64, h * 0.44, w * 0.16, h * 0.14); g.fillStyle = '#6A4028'; g.fillRect(w * 0.44, h * 0.44, w * 0.12, h * 0.24);
  g.fillStyle = '#B8923F'; g.beginPath(); g.moveTo(0, h * 0.4); g.lineTo(w * 0.5, 0); g.lineTo(w, h * 0.4); g.closePath(); g.fill(); g.strokeStyle = 'rgba(110,70,20,0.45)'; g.lineWidth = 4; for (let k = 1; k < 18; k++) { g.beginPath(); g.moveTo(w * 0.5, 4); g.lineTo(k / 18 * w, h * 0.4); g.stroke(); }
  g.fillStyle = '#8A6A3A'; g.fillRect(w * 0.06, h * 0.66, w * 0.88, 14);
};
const shop = (col, sign) => (g, w, h) => { D.building({ col, rows: 3, cols: 3, win: '#4E6E8A', roof: 'flat' })(g, w, h); g.fillStyle = '#D2312E'; g.fillRect(w * 0.05, h * 0.62, w * 0.9, h * 0.1); g.fillStyle = '#FBF3E2'; g.font = `700 ${w * 0.1}px Caladea`; g.textAlign = 'center'; g.fillText(sign, w / 2, h * 0.695); };

function jeepney() {
  const g = new THREE.Group();
  box(1.7, 0.9, 4.6, '#E8E2D2', 0, 1.25, 0, g); box(1.72, 0.18, 4.62, '#D2312E', 0, 0.95, 0, g); box(1.72, 0.12, 4.62, '#3C6FB6', 0, 1.6, 0, g);
  box(1.8, 0.1, 4.8, '#9AA4B0', 0, 1.75, 0, g); box(1.6, 0.7, 1.3, '#D2312E', 0, 0.95, 2.8, g); box(1.5, 0.08, 0.1, '#9AA4B0', 0, 1.35, 3.46, g);
  box(1.2, 0.36, 0.06, '#F2C230', 0, 1.95, 2.3, g); // sign board
  const horse = box(0.12, 0.3, 0.3, '#C8C8C8', 0, 1.44, 3.3, g); horse.rotation.x = -0.3; // the hood ornament horse (simplified)
  [-1, 1].forEach((sd) => { for (let k = 0; k < 4; k++) box(0.04, 0.4, 0.7, '#2A2A33', sd * 0.86, 1.35, -1.6 + k * 1.05, g); });
  [[-0.85, 2.7], [0.85, 2.7], [-0.85, -1.5], [0.85, -1.5]].forEach(([x, z]) => { const w = cyl(0.4, 0.28, '#2A2A33', x, 0.4, z, g); w.rotation.z = Math.PI / 2; cyl(0.2, 0.3, '#C8C8C8', x * 1.02, 0.4, z, g).rotation.z = Math.PI / 2; });
  return g;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the sea of islands
  const A = stage(E, { sky: ['#5FB0E8', '#F4E6C2'], ground: '#E8D29A', hills: null, trees: null, bushes: 0, sea: { rows: 10, z0: -1.2, gap: 2.4, w: 80 } });
  const isl = Array.from({ length: 14 }, (_, i) => { const f = F(island(i), 500, 300, 2.6 + rnd(i) * 2.4, { halo: 1 }); f.userData.p = [(rnd(i * 3.3) - 0.5) * (8 + i * 1.6), -2.2 - Math.floor(rnd(i * 1.7) * 9) * 2.4 - 1.2]; A.scene.add(f); return f; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  const raft = new THREE.Group(); box(1.2, 0.12, 0.9, '#C9A35A', 0, 0, 0, raft); A.scene.add(raft);
  const ship = F(D.boat({ hull: '#8A4A2C', sail: '#F7F0E0', sail2: '#D2312E' }), 400, 420, 2.4, { halo: 1 }); A.scene.add(ship);
  // B: Ifugao terraces
  const B = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#5E9A44', hills: [null, '#5A8C4A', '#4E7E44', '#7E8FA8'], trees: { n: 6, kind: 'tree', cols: ['#3E7A34'], z: [-30, -40] }, bushes: 0, seed: 2 });
  const steps = Array.from({ length: 9 }, (_, i) => { const f = F(terrace(['#7EC05A', '#6FB04E', '#8ACB64'][i % 3]), 1600, 160, 14 - i * 0.9, { halo: 1.2, edge: 6 }); f.position.set(0, i * 0.55, -3.5 - i * 1.1); B.scene.add(f); return f; });
  const bFarm = [0, 1, 2].map((i) => { const p = person(FARMER(i)); B.scene.add(p.group); return p; });
  const sprouts = Array.from({ length: 18 }, (_, i) => { const f = F((g, w, h) => SPROUT(g, w / 2, h), 100, 120, 0.25, { halo: 0.3, edge: 3 }); f.position.set(-2.2 + (i % 9) * 0.55, 0, -0.6 - Math.floor(i / 9) * 0.6); B.scene.add(f); return f; });
  // C: Bohol's hills
  const C = stage(E, { sky: ['#6FB4E4', '#F4E6C2'], ground: '#7EB04A', hills: [null, null, '#6A9A48', '#8E9AB0'], trees: { n: 8, kind: 'palm', cols: ['#3E8A34'], z: [-6, -30] }, bushes: 0 });
  const hillsG = [], hillsB = [];
  for (let i = 0; i < 26; i++) { const x = (rnd(i * 2.7) - 0.5) * (10 + i * 1.6), z = -3 - Math.floor(i / 4) * 2.8 - rnd(i) * 1.5, wd = 2.4 + rnd(i * 5) * 1.2;
    const gr = F(cone('#6FB04E'), 400, 300, wd, { halo: 1 }), br = F(cone('#8A5A34'), 400, 300, wd, { halo: 1 }); gr.position.set(x, 0, z + 0.02); br.position.set(x, 0, z); gr.mesh.material.transparent = true; C.scene.add(br, gr); hillsG.push(gr); hillsB.push(br); }
  const cKid = person(PH(6)), cPip = person(PIP); C.scene.add(cKid.group, cPip.group); cKid.at(-0.45, 0, 1.6); cPip.at(0.5, 0, 1.4);
  // D: city street + jeepney
  const Dm = stage(E, { sky: ['#6FB4E4', '#F6E2BE'], ground: '#B9A98C', road: { x: 0, col: '#8E8A84', w: 6, rot: Math.PI / 2, z: -1.5 }, hills: [null, '#6FA552', null, '#7E8FA8'], trees: { n: 6, kind: 'palm', cols: ['#3E8A34'], z: [-8, -14] }, bushes: 0 });
  [['#F2D37A', 'SARI-SARI'], ['#9AD0C8', 'BAKERY'], ['#E8B4A0', 'CAFE'], ['#CFE0C8', 'MARKET'], ['#F4EFE4', 'HARDWARE'], ['#F2C230', 'TAILOR']].forEach(([c, sg], i) => Dm.put(F(shop(c, sg), 400, 560, 3.6, { halo: 1.4 }), -12 + i * 4.4, 0, -6));
  const jeep = jeepney(); Dm.scene.add(jeep); jeep.rotation.y = Math.PI / 2;
  const riders = [0, 1, 2, 3].map((i) => { const p = person(PH(i + 1), { height: 1.4 }); Dm.scene.add(p.group); return p; });
  // E: bayanihan — neighbours carry a bahay kubo
  const Bh = stage(E, { sky: ['#6FB4E4', '#F6E2BE'], ground: '#8CB45A', hills: ['#7EB04A', '#5E9A44', '#4E8A3C', '#7E8FA8'], trees: { n: 10, kind: 'palm', cols: ['#3E8A34', '#4E9A3C'] }, bushes: 6 });
  const house = new THREE.Group(); const hutF = F(hut, 600, 520, 3.4, { halo: 1.6 }); hutF.position.set(0, 0, 0); house.add(hutF);
  [-0.55, 0.55].forEach((z) => box(4.8, 0.09, 0.09, '#C9A35A', 0, 0.55, z * 0.5 + 0.05, house)); Bh.scene.add(house);
  const carriers = Array.from({ length: 6 }, (_, i) => { const p = person(PH(i)); Bh.scene.add(p.group); return p; });
  const bhPip = person(PIP); Bh.scene.add(bhPip.group);
  const heart = F(D.heart('#D2312E'), 200, 180, 0.6, { halo: 0.8 }); Bh.scene.add(heart);

  // 1 · 7,000+ islands pop out of the sea
  { const se = Wd('seven', 0), is = Wd('islands,', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Pip on a bamboo raft on a paper sea; islands with palms pop up out of the waves; counter to 7,641 ISLANDS', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f, i) => { const p = eob(seg(t, se - 0.4 + i * 0.1, se - 0.1 + i * 0.1)); const [x, z] = f.userData.p; f.position.set(x, lerp(-2.5, -0.15, p) + Math.sin(t * 2 + i) * 0.03, z); f.visible = p > 0; });
      raft.visible = false; aPip.at(0, 0, 1.4); aPip.set(pipSt(t, t > is ? 'laugh' : 'happy', { armL: t > se ? [150, 30] : [20, 0] }));
      ship.visible = false;
      shoot(A.scene, [aPip], V3(0.3, 1.8, 7.0), V3(0.1, 2.4, 6.2), V3(0, 1.2, -1), V3(0, 1.0, -4), k);
      blit();
      sticker('DID YOU KNOW?', 250, pop(lt, 0), '#B8322D', 92);
      counter(t, se - 0.3, is + 0.6, 1, 7641, (n) => `${n.toLocaleString('en-US')} ISLANDS`, 430, '#3C5FA8', 84);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 14; i += 2) cue(se - 0.4 + i * 0.1, 'pop', { gain: 0.35 }); cue(se - 0.3, 'slide', { dur: 1.5, gain: 0.4 }); cue(is, 'ding', { gain: 0.6 }); }

  // 2 · strung across the western Pacific
  { const st = cut(1), pa = Wd('Pacific.', 1);
    add({ id: 'S02', at: st, note: 'high crane over the paper sea dotted with islands; a sailing boat crosses; WESTERN PACIFIC', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f, i) => { const [x, z] = f.userData.p; f.visible = true; f.position.set(x, -0.15 + Math.sin(t * 2 + i) * 0.03, z); });
      ship.visible = true; ship.position.set(lerp(-5, 2, k), Math.sin(t * 2) * 0.06, -5.5); ship.rotation.z = Math.sin(t * 1.6) * 0.05;
      aPip.group.visible = false; raft.visible = false;
      shoot(A.scene, [aPip], V3(0, 3.0, 8), V3(0, 7.5, 7), V3(0, 0.5, -6), V3(0, 0, -12), k, LOOKS.wide, 13);
      aPip.group.visible = true;
      blit();
      if (t > pa - 0.5) sticker('WESTERN PACIFIC', 300, pop(t, pa - 0.5), '#3C5FA8', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(pa - 0.5, 'pop'); }

  // 3 · the Ifugao carved rice terraces by hand
  { const st = cut(2), ca = Wd('carved', 2), ha = Wd('hand,', 2);
    add({ id: 'S03', at: st, note: 'mountain side: terraces appear step by step from the bottom up, water shining on each; an Ifugao farmer digs with a hoe; RICE TERRACES · BY HAND', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      steps.forEach((f, i) => { const p = eob(seg(t, st + 0.1 + i * 0.22, st + 0.35 + i * 0.22)); f.scale.set(1, Math.max(0.01, p), 1); });
      sprouts.forEach((f) => (f.visible = false));
      bFarm.forEach((p, i) => { p.group.visible = i === 0; }); const dig = Math.abs(Math.sin(t * 5));
      bFarm[0].at(0.4, 0, 0.6); bFarm[0].set({ mood: 'happy', armR: [60 + dig * 60, -20], armL: [70 + dig * 40, -30], holdR: HOE, v: 'hoe', lean: dig * 10, blink: blink(t), sweat: 1 });
      shoot(B.scene, bFarm, V3(0.5, 1.8, 7.0), V3(0.3, 2.3, 6.6), V3(0, 1.6, -3), V3(0, 2.2, -5), k);
      blit();
      if (t > ca - 0.1) sticker('RICE TERRACES', 280, pop(t, ca - 0.1), '#2E7D4A', 88, -0.03);
      if (t > ha - 0.3) sticker('CARVED BY HAND', 440, pop(t, ha - 0.3), '#B8322D', 80, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 9; i++) cue(st + 0.1 + i * 0.22, 'tock', { gain: 0.35 }); cue(ha - 0.3, 'pop'); }

  // 4 · people still farm them today
  { const st = cut(3), to = Wd('today.', 3);
    add({ id: 'S04', at: st, note: 'three farmers plant rice in the bottom terrace; sprouts pop up in rows; they wave; STILL FARMED TODAY', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      steps.forEach((f) => f.scale.set(1, 1, 1));
      sprouts.forEach((f, i) => { f.visible = true; f.scale.setScalar(Math.max(0.01, eob(seg(t, st + 0.1 + i * 0.07, st + 0.3 + i * 0.07)))); });
      bFarm.forEach((p, i) => { p.group.visible = true; p.at(-1.2 + i * 1.2, 0, 0.2 + (i % 2) * 0.4); p.set({ mood: t > to - 0.3 ? 'laugh' : 'happy', armR: t > to - 0.3 ? [150 + Math.sin(t * 9 + i) * 10, 20] : [50 + Math.sin(t * 6 + i) * 20, -40], holdR: t > to - 0.3 ? null : SPROUT, v: t > to - 0.3 ? 'w' : 's', lean: t > to - 0.3 ? 0 : 16, blink: blink(t, i) }); });
      shoot(B.scene, bFarm, V3(0.2, 1.5, 6.6), V3(0, 1.7, 5.4), V3(0, 1.0, -0.6), null, k);
      blit();
      if (t > to - 0.3) sticker('STILL FARMED TODAY', 300, pop(t, to - 0.3), '#2E7D4A', 80, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 9; i++) cue(st + 0.1 + i * 0.14, 'pop', { gain: 0.25 }); cue(to - 0.3, 'ding', { gain: 0.6 }); }

  // 5 · on Bohol, 1,000+ hills turn brown each dry season
  { const st = cut(4), th = Wd('thousand', 4), br = Wd('brown', 4);
    add({ id: 'S05', at: st, note: 'BOHOL: rows of round green card hills; on "brown" they turn chocolate brown back to front; counter 1,000+ HILLS', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      hillsG.forEach((f, i) => { const z = -f.position.z, p = seg(t, br - 0.3 + (30 - z) * 0.02, br + 0.2 + (30 - z) * 0.02); f.mesh.material.opacity = 1 - p; f.visible = p < 1; });
      cKid.group.visible = cPip.group.visible = false;
      shoot(C.scene, [cKid, cPip], V3(0.3, 2.2, 8), V3(0.1, 3.4, 6.6), V3(0, 1.0, -6), V3(0, 0.8, -10), k, LOOKS.wide, 14);
      blit();
      badge('BOHOL', 540, 260, pop(lt, 0.05), 90);
      counter(t, th - 0.2, th + 0.8, 1, 1268, (n) => `${n.toLocaleString('en-US')} HILLS`, 430, '#2E7D4A', 84);
      if (t > br - 0.1) sticker('DRY SEASON → BROWN', 590, pop(t, br - 0.1), '#8A5A34', 70, 0.03);
    } });
    cue(st, 'whoosh'); cue(th - 0.2, 'slide', { dur: 1, gain: 0.4 }); cue(br, 'zip', { gain: 0.5 }); }

  // 6 · so they're called the Chocolate Hills
  { const st = cut(5), ch = Wd('Chocolate', 5);
    add({ id: 'S06', at: st, note: 'close: brown hills behind a kid and Pip; the kid gasps WOW; CHOCOLATE HILLS!', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      hillsG.forEach((f) => (f.visible = false)); cKid.group.visible = cPip.group.visible = true;
      cKid.set({ mood: t > ch ? 'shock' : 'happy', armL: [150, 40], armR: [150, 40], blink: blink(t) });
      cPip.set(pipSt(t, t > ch ? 'laugh' : 'happy', { armL: [120, -40] }));
      shoot(C.scene, [cKid, cPip], V3(0.1, 1.4, 6.2), V3(0, 1.5, 5.2), V3(0, 1.3, -2), null, k);
      blit();
      if (t > ch - 0.1) sticker('CHOCOLATE HILLS!', 290, pop(t, ch - 0.1), '#8A5A34', 92, -0.03);
      bubble('WOW!', null, 330, 560, pop(t, ch + 0.1), [60, 170], 70);
    } });
    cue(st, 'whoosh'); cue(ch - 0.1, 'slam', { gain: 0.6 }); cue(ch + 0.1, 'boing', { gain: 0.5 }); }

  // 7 · Jeepneys, first built from old army jeeps
  { const st = cut(6), ar = Wd('army', 6), sr = Wd('streets.', 6);
    add({ id: 'S07', at: st, note: 'city street with shop fronts and palms: a bright papercraft jeepney full of smiling riders drives past; JEEPNEY! · FROM OLD ARMY JEEPS', draw(lt, d, t, blit) {
      Dm.tick(t); const k = eio(clamp(lt / d)), x = lerp(-6, 6, k), bump = Math.abs(Math.sin(t * 12)) * 0.04;
      jeep.position.set(x, bump, -1.5);
      riders.forEach((p, i) => { p.at(x - 1.6 + i * 0.95, 0.42 + bump, -1.5 + 0.92); p.set({ mood: 'laugh', legs: 'sit', armR: i % 2 ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(Dm.scene, riders, V3(x * 0.7 + 0.6, 2.2, 11.5), V3(x * 0.7 + 0.2, 2.2, 10.8), V3(x * 0.8, 1.2, -1.5), null, clamp(lt / d), LOOKS.field);
      blit();
      sticker('JEEPNEY!', 280, pop(lt, 0.1), '#B8322D', 96, -0.03);
      if (t > ar - 0.2) sticker('FROM OLD ARMY JEEPS', 440, pop(t, ar - 0.2), '#4E5530', 74, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'honk', { gain: 0.5 }); cue(ar - 0.2, 'pop'); cue(sr, 'honk', { gain: 0.4 }); }

  // 8 · neighbours may carry their whole house together
  { const st = cut(7), ca = Wd('carry', 7), ho = Wd('house', 7);
    add({ id: 'S08', at: st, note: 'a bahay kubo rises onto bamboo poles; six neighbours lift and walk it across the field; THEY CARRY THE HOUSE!', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)), lift = eob(seg(t, ca - 0.4, ca + 0.2)), walk = Math.max(0, t - ca - 0.2), x = lerp(1.5, -1.2, clamp(walk / 2.5));
      house.position.set(x, lift * 1.35 + (walk > 0 ? Math.abs(Math.sin(t * 8)) * 0.05 : 0), -1.2);
      carriers.forEach((p, i) => { const sd = i % 2 ? 0.6 : -0.6, px = x - 1.9 + Math.floor(i / 2) * 1.9; p.at(px, 0, -1.2 + sd * 0.4); p.set({ mood: walk > 0 ? 'laugh' : 'happy', armL: [165, 10], armR: [165, 10], legs: walk > 0 ? 'walk' : 'stand', phase: t * 7 + i, blink: blink(t, i) }); });
      bhPip.group.visible = false; heart.visible = false;
      shoot(Bh.scene, carriers, V3(0.2, 1.8, 8.6), V3(-0.4, 2.0, 7.6), V3(0.2, 1.7, -1.2), V3(-0.6, 1.8, -1.2), k);
      blit();
      if (t > ca - 0.1) sticker('THEY CARRY THE HOUSE!', 300, pop(t, ca - 0.1), '#B8322D', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(ca - 0.3, 'boing', { gain: 0.5 }); for (let i = 0; i < 8; i++) cue(ca + 0.3 + i * 0.25, 'tock', { gain: 0.3 }); }

  // 9 · It's called bayanihan
  { const st = cut(8), ba = Wd('bayanihan.', 8);
    add({ id: 'S09', at: st, note: 'close under the house: smiling neighbours and Pip cheer, a paper heart pops; BAYANIHAN; comment prompt', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d));
      house.position.set(-1.2, 1.35, -1.2);
      carriers.forEach((p, i) => { const sd = i % 2 ? 0.6 : -0.6; p.at(-1.2 - 1.9 + Math.floor(i / 2) * 1.9, 0, -1.2 + sd * 0.4); p.set({ mood: 'laugh', armL: [165, 10], armR: [165, 10], blink: blink(t, i) }); });
      bhPip.group.visible = true; bhPip.at(-0.6, 0, 1.4); bhPip.set(pipSt(t, 'laugh', { armL: [150, 30], bob: Math.abs(Math.sin(t * 10)) * 8 }));
      heart.visible = t > ba; heart.position.set(-0.9, 2.2 + seg(t, ba, ba + 1.5) * 0.6, 0.8); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - ba) * 3))));
      shoot(Bh.scene, [...carriers, bhPip], V3(-0.4, 1.5, 6.0), V3(-0.6, 1.6, 5.2), V3(-0.8, 1.5, -1), null, k);
      blit();
      if (t > ba - 0.1) sticker('BAYANIHAN', 290, pop(t, ba - 0.1), '#B8322D', 100, -0.03);
      if (t > ba + 0.3) sticker('= community spirit', 450, pop(t, ba + 0.3) * 0.85, INK, 64, 0.03);
      cta(t, ba + 1.0, 600);
    } });
    cue(st, 'whoosh'); cue(ba - 0.1, 'slam', { gain: 0.6 }); cue(ba, 'sparkle', { dur: 1.4 }); }

  return { shots: S, cues: CUES };
}
