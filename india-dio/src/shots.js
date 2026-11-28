// INDIA (Paper Diorama). 1 in 6 people on Earth → more than any other country → millions ride the trains daily →
// the Taj Mahal → the twist → zero → chess → CTA with marigolds.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const IN = (i) => ({ body: ['#F28A2E', '#2E9A5A', '#E58AA0', '#3C6FB6', '#F2C230', '#D2312E', '#8A5AA8'][i % 7], pattern: ['plain', 'vest', 'stripes', 'plain', 'check', 'vest', 'plain'][i % 7], patCol: ['#F2C230', '#F4EFE4', '#F4EFE4', '#F4EFE4', '#F4EFE4', '#F2C230', '#F4EFE4'][i % 7], hat: ['none', 'bun', 'none', 'cap', 'bun', 'none', 'flower'][i % 7], hatCol: ['#3E2C1E', '#1F1C1C', '#3E2C1E', '#F28A2E', '#1F1C1C', '#3E2C1E', '#F28A2E'][i % 7], kid: i === 4 });
const EMP = { body: '#E2B33C', pattern: 'vest', patCol: '#B8322D', hat: 'beanie', hatCol: '#FBF3E2', neck: 'collar', neckCol: '#E2B33C', extra: ['mustache'] };
const SCHOLAR = { body: '#F4EFE4', pattern: 'plain', hat: 'bun', hatCol: '#1F1C1C', neck: 'scarf', neckCol: '#F28A2E', extra: ['glasses'] };
const SLATE = (g, x, y) => { g.save(); g.translate(x, y - 70); g.fillStyle = '#2E3A34'; g.strokeStyle = '#8A5A34'; g.lineWidth = 12; g.beginPath(); g.rect(-80, -60, 160, 120); g.fill(); g.stroke(); g.fillStyle = '#FBF3E2'; g.font = '700 50px Caladea'; g.textAlign = 'center'; g.fillText('1 2 3', 0, -4); g.fillText('… 0', 0, 44); g.restore(); };

// ── drawings ──
const taj = (g, w, h) => {
  const cream = '#F7F0E2', sh = '#E2D6C0';
  [0.08, 0.92].forEach((x) => { g.fillStyle = cream; g.fillRect(w * x - 14, h * 0.25, 28, h * 0.75); g.beginPath(); g.arc(w * x, h * 0.25, 20, Math.PI, 0); g.fill(); g.fillStyle = sh; for (let k = 1; k < 4; k++) g.fillRect(w * x - 18, h * (0.25 + k * 0.18), 36, 8); });
  g.fillStyle = cream; g.fillRect(w * 0.2, h * 0.5, w * 0.6, h * 0.5); g.fillStyle = sh; g.fillRect(w * 0.2, h * 0.5, w * 0.6, 10);
  g.fillStyle = cream; g.beginPath(); g.moveTo(w * 0.33, h * 0.5); g.bezierCurveTo(w * 0.28, h * 0.25, w * 0.42, h * 0.16, w * 0.5, h * 0.1); g.bezierCurveTo(w * 0.58, h * 0.16, w * 0.72, h * 0.25, w * 0.67, h * 0.5); g.fill(); g.fillRect(w * 0.497, h * 0.03, 6, h * 0.08);
  [0.25, 0.75].forEach((x) => { g.fillStyle = cream; g.beginPath(); g.arc(w * x, h * 0.5, w * 0.05, Math.PI, 0); g.fill(); });
  g.fillStyle = '#C9BCA4'; g.beginPath(); g.moveTo(w * 0.42, h); g.lineTo(w * 0.42, h * 0.68); g.arc(w * 0.5, h * 0.68, w * 0.08, Math.PI, 0); g.lineTo(w * 0.58, h); g.fill();
  [0.27, 0.73].forEach((x) => { g.beginPath(); g.moveTo(w * x - 26, h * 0.92); g.lineTo(w * x - 26, h * 0.7); g.arc(w * x, h * 0.7, 26, Math.PI, 0); g.lineTo(w * x + 26, h * 0.92); g.fill(); });
};
const pool = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7FB8D8'; g.fillRect(w * 0.3, 0, w * 0.4, h); g.fillStyle = '#3E8A34'; for (let y = 20; y < h; y += 70) { g.beginPath(); g.arc(w * 0.18, y, 22, 0, 7); g.arc(w * 0.82, y, 22, 0, 7); g.fill(); } };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const zero = (g, w, h) => { g.fillStyle = '#F28A2E'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.46, h * 0.46, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.24, h * 0.3, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; };
const label = (txt, col) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.55}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h * 0.55); };
const piece = (col, king) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(w * 0.2, h); g.lineTo(w * 0.8, h); g.lineTo(w * 0.65, h * 0.55); g.lineTo(w * 0.35, h * 0.55); g.fill(); g.beginPath(); g.arc(w / 2, h * 0.4, w * 0.22, 0, 7); g.fill(); if (king) { g.fillRect(w * 0.46, 0, w * 0.08, h * 0.2); g.fillRect(w * 0.36, h * 0.06, w * 0.28, h * 0.06); } };
const marigold = (g, w, h) => { g.strokeStyle = '#3E8A34'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(w / 2, h * 1.4, w, 20); g.stroke(); for (let k = 0; k <= 12; k++) { const a = k / 12, x = a * w, y = 20 + 4 * a * (1 - a) * (h * 0.7); g.fillStyle = k % 2 ? '#F28A2E' : '#F2C230'; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); } };
const face = (col) => (g, w, h) => { g.fillStyle = '#F4EFE4'; g.beginPath(); g.arc(w / 2, h * 0.45, w * 0.36, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.38, h * 0.42, 5, 0, 7); g.arc(w * 0.62, h * 0.42, 5, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h * 0.5, w * 0.14, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = col; g.fillRect(w * 0.15, h * 0.82, w * 0.7, h * 0.18); };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: a stage of six people + a spotlight; the bar chart lives in the same room
  const A = room(E, { wall: '#F4D8A8', floor: '#C9A27A' });
  A.put(F(rays('#F7C48A', '#F4D8A8'), 600, 600, 20, { halo: 0, edge: 0, shadow: false, pad: 2 }), 0, -6, -3.95);
  const six = Array.from({ length: 6 }, (_, i) => { const p = person(IN(i)); A.scene.add(p.group); return p; });
  const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.02, 32), new THREE.MeshBasicMaterial({ color: '#FFF2B0', transparent: true, opacity: 0.85, toneMapped: false })); A.scene.add(spot);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.55, 5, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#FFF6C8', transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); A.scene.add(beam);
  const bars = [['INDIA', '#F28A2E', 1.45], ['CHINA', '#D2312E', 1.42], ['USA', '#3C6FB6', 0.34]].map(([n, c, v], i) => { const b = box(0.9, 1, 0.9, c, -1.3 + i * 1.3, 0.5, -1.6); A.scene.add(b); const l = A.put(F(label(n, INK), 300, 90, 0.95, { halo: 0.6 }), -1.3 + i * 1.3, 0, -1.1); return { b, v, l }; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: the packed blue train
  const B = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#C9A46A', hills: ['#9CB86A', '#7E9A5A', null, '#8E9AB0'], trees: { n: 8, kind: 'palm', cols: ['#3E8A34'], z: [-8, -16] }, bushes: 4 });
  box(200, 0.3, 2.6, '#B9B4A8', 0, 0.15, -2, B.scene);
  const train = new THREE.Group(); const faces = [];
  for (let c = 0; c < 4; c++) { const x = -c * 5.4; box(5.2, 2.4, 2.2, '#2E5FB0', x, 1.6, 0, train); box(5.22, 0.25, 2.22, '#F2C230', x, 1.0, 0, train); box(5.22, 0.1, 2.22, '#C8C8D0', x, 2.85, 0, train);
    for (let k = 0; k < 5; k++) { const f = F(face(['#F28A2E', '#2E9A5A', '#E58AA0', '#F2C230', '#D2312E'][(k + c) % 5]), 100, 120, 0.42, { halo: 0, edge: 3, shadow: false }); f.position.set(x - 2 + k * 1.0, 1.5, 1.12); train.add(f); faces.push(f); const g2 = F(face(['#3C6FB6', '#8A5AA8'][k % 2]), 100, 120, 0.34, { halo: 0, edge: 3, shadow: false }); g2.position.set(x - 1.6 + k * 1.0, 2.62, 1.12); train.add(g2); faces.push(g2); } }
  B.scene.add(train);
  // C: the Taj Mahal at dawn
  const C = stage(E, { sky: ['#F4A2B0', '#FBE0C0'], light: 'sunset', sunCol: '#FFD27A', ground: '#E9DCC0', hills: null, trees: { n: 8, kind: 'cypress', cols: ['#3F6E3A'], x: [-14, 14], z: [-14, -20] }, bushes: 0 });
  C.put(F(taj, 900, 700, 16, { halo: 2 }), 0, 0, -26);
  const pl = F(pool, 300, 1000, 6, { halo: 0, edge: 0, shadow: false, pad: 2 }); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 0.02, 2); C.scene.add(pl);
  const emp = person(EMP); C.scene.add(emp.group);
  const heart = F(D.heart('#D2312E'), 200, 180, 0.6, { halo: 0.8 }); C.scene.add(heart);
  // D: re-hook + zero + chess (a scholar's room)
  const Dr = room(E, { wall: '#2E9A5A', floor: '#E9DCC0' }); const ray = centred(F(rays('#F28A2E', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); Dr.scene.add(ray);
  const dPip = person(PIP); Dr.scene.add(dPip.group);
  const Z = room(E, { wall: '#F4E6C8', floor: '#B98A5A', beams: '#8A5A34' });
  const scholar = person(SCHOLAR); Z.scene.add(scholar.group);
  const bigZero = centred(F(zero, 400, 500, 1.6, { halo: 1 })); Z.scene.add(bigZero);
  const board = new THREE.Group(); box(1.6, 0.6, 1.6, '#8A5A34', 0, 0.3, 0, board);
  const ck = document.createElement('canvas'); ck.width = ck.height = 256; const cg = ck.getContext('2d'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { cg.fillStyle = (r + c) % 2 ? '#3E2C1E' : '#F4E6C8'; cg.fillRect(c * 32, r * 32, 32, 32); } const ct = new THREE.CanvasTexture(ck); ct.colorSpace = THREE.SRGBColorSpace;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshStandardMaterial({ map: ct, roughness: 1 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.61; top.receiveShadow = true; board.add(top); Z.scene.add(board);
  const pieces = Array.from({ length: 8 }, (_, i) => { const f = F(piece(i < 4 ? '#FBF3E2' : '#1F1C1C', i % 4 === 1), 80, 120, 0.16, { halo: 0.3, edge: 3 }); f.position.set(-0.52 + (i % 4) * 0.35, 0.61, i < 4 ? 0.52 : -0.52); board.add(f); return f; });
  const players = [person(IN(1)), person(IN(3))]; players.forEach((p) => Z.scene.add(p.group));
  // E: CTA — marigolds, Taj far behind
  const G = stage(E, { sky: ['#F4A27A', '#FBE8D0'], light: 'sunset', ground: '#E9C88A', hills: [null, '#D9A86A', null, null], trees: null, bushes: 0 });
  G.put(F(taj, 900, 700, 30, { halo: 2, shadow: false }), 0, 0, -60);
  [[0, 3.2, -1.5], [0, 2.4, -0.2]].forEach(([x, y, z], i) => G.put(F(marigold, 1200, 200, 6 - i, { halo: 0.6, edge: 5, shadow: false }), x, y, z));
  const friends = [0, 2, 5].map((i) => { const p = person(IN(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: 1 in 6 people on Earth lives in India
  { const on = Wd('one', 0), si = Wd('six', 0), ind = Wd('India?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: six people pop up in a row on a saffron stage; a spotlight swings and lands on one; 1 IN 6', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), pick = 3;
      bars.forEach(({ b, l }) => (b.visible = l.visible = false)); aPip.group.visible = false;
      six.forEach((p, i) => { p.group.visible = true; const pp = eob(seg(t, 0.1 + i * 0.12, 0.3 + i * 0.12)); p.at(-1.8 + i * 0.72, 0, -0.6); p.group.scale.setScalar(Math.max(0.01, pp)); p.set({ mood: t > ind && i === pick ? 'laugh' : 'happy', armL: t > ind && i === pick ? [150, 20] : [20, 0], blink: blink(t, i) }); });
      const sx = t < si ? lerp(-1.8, 1.8, (Math.sin(t * 2.4) + 1) / 2) : -1.8 + pick * 0.72; spot.position.set(sx, 0.02, -0.6); beam.position.set(sx, 2.5, -0.6); spot.visible = beam.visible = t > on - 0.3;
      shoot(A.scene, six, V3(0.2, 1.7, 10.8), V3(0.1, 1.6, 9.6), V3(0, 1.3, -0.6), null, k);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > si - 0.1) sticker('1 IN 6 PEOPLE ON EARTH', 1530, pop(t, si - 0.1), '#F28A2E', 74, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 6; i++) cue(0.1 + i * 0.12, 'pop', { gain: 0.35 }); cue(si - 0.1, 'ding', { gain: 0.6 }); cue(ind, 'sparkle', { dur: 1 }); }

  // 2 · more than any other country
  { const st = cut(1), mo = Wd('more', 1);
    add({ id: 'S02', at: st, note: 'paper bar chart: INDIA tallest, CHINA just behind, USA far lower (UN 2024); Pip points proudly; #1 POPULATION', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      six.forEach((p) => (p.group.visible = false)); spot.visible = beam.visible = false;
      bars.forEach(({ b, v, l }, i) => { b.visible = l.visible = true; const p = eob(seg(t, st + 0.1 + i * 0.15, st + 0.9 + i * 0.15)), hh = Math.max(0.01, v * 1.6 * p); b.scale.y = hh; b.position.y = hh / 2; });
      aPip.group.visible = false; aPip.at(0.95, 0, 1.6); aPip.set(pipSt(t, 'proud', { armL: [120, -20] }));
      shoot(A.scene, [aPip], V3(0.3, 1.7, 9.8), V3(0.1, 1.8, 8.8), V3(0, 1.4, -1), null, k);
      blit();
      sticker('#1 IN THE WORLD', 260, pop(t, mo - 0.1), '#F28A2E', 90, -0.03);
      if (lt > 0.4) ctx.save(), ctx.font = '700 40px Caladea', ctx.fillStyle = 'rgba(62,44,30,0.8)', ctx.textAlign = 'center', ctx.fillText('population, UN 2024', 540, 1700), ctx.restore();
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + 0.1 + i * 0.15, 'slide', { dur: 0.6, gain: 0.3 }); cue(mo, 'ding', { gain: 0.6 }); }

  // 3 · trains carry millions every single day
  { const st = cut(2), mi = Wd('millions', 2);
    add({ id: 'S03', at: st, note: 'a packed blue-and-yellow train rolls past palm trees; every window full of smiling faces; MILLIONS EVERY DAY', draw(lt, d, t, blit) {
      B.tick(t); const k = clamp(lt / d), x = lerp(3, 16, k);
      train.position.set(x, 0.3, -2);
      shoot(B.scene, [], V3(4.5, 2.2, 9.0), V3(5.5, 2.3, 8.6), V3(4.0, 1.9, -2), V3(5.0, 2.0, -2), eio(k), LOOKS.field, 11);
      blit();
      if (t > mi - 0.1) sticker('MILLIONS OF PEOPLE', 260, pop(t, mi - 0.1), '#2E5FB0', 84, -0.03);
      if (t > mi + 0.5) sticker('EVERY SINGLE DAY', 420, pop(t, mi + 0.5), '#B8322D', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'chug', { dur: 2.6, gain: 0.6 }); cue(mi - 0.1, 'pop'); }

  // 4 · the Taj Mahal, built by an emperor in memory of his wife
  { const st = cut(3), ta = Wd('Taj', 3), em = Wd('emperor', 3), wi = Wd('wife.', 3);
    add({ id: 'S04', at: st, note: 'dawn: the white Taj Mahal rises at the end of its long pool between cypress trees; the emperor stands by the water, a paper heart floats up', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      emp.group.visible = t > em - 0.4; emp.at(-0.9, 0, 3.0); emp.set({ mood: t > wi ? 'sad' : 'proud', armR: [70, -60], armL: [20, 0], tears: t > wi ? 1 : 0, blink: blink(t) });
      heart.visible = t > wi - 0.3; heart.position.set(-0.6, 2.2 + seg(t, wi - 0.3, wi + 1.5) * 0.8, 3.0); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - wi + 0.3) * 3))));
      shoot(C.scene, [emp], V3(0.2, 1.8, 9.5), V3(0, 2.4, 7.6), V3(0, 3.5, -10), V3(0, 4.5, -20), k, LOOKS.wide, 24);
      blit();
      badge('TAJ MAHAL', 540, 240, pop(t, ta - 0.1), 84);
      if (t > wi - 0.2) sticker('IN MEMORY OF HIS WIFE', 400, pop(t, wi - 0.2), '#B8322D', 74, 0.03);
    } });
    cue(st, 'whoosh'); cue(ta - 0.1, 'sparkle', { dur: 1.4 }); cue(wi - 0.2, 'ding', { gain: 0.5 }); }

  // 5 · RE-HOOK
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: spinning saffron and white rays on green; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      dPip.at(0, 0, 0.6); dPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(Dr.scene, [dPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · zero was developed in India
  { const st = cut(5), ze = Wd('zero,', 5), de = Wd('developed', 5);
    add({ id: 'S06', at: st, note: 'a scholar holds up a slate of numerals; a giant orange paper ZERO rolls in across the floor and stops beside him; ZERO · DEVELOPED IN INDIA', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), r = eo(seg(t, ze - 0.5, ze + 0.5));
      board.visible = false; players.forEach((p) => (p.group.visible = false)); scholar.group.visible = true;
      scholar.at(-0.7, 0, -0.6); scholar.set({ mood: t > de ? 'proud' : 'happy', armR: [110, -40], holdR: SLATE, v: 's', armL: t > ze ? [150, 30] : [20, 0], blink: blink(t) });
      bigZero.visible = true; bigZero.position.set(lerp(5, 0.9, r), 0.8, -0.4); bigZero.rotation.z = (1 - r) * 6;
      shoot(Z.scene, [scholar], V3(0.2, 1.6, 6.8), V3(0.1, 1.6, 5.8), V3(0.1, 1.3, -0.6), null, k);
      blit();
      if (t > ze - 0.1) sticker('ZERO', 260, pop(t, ze - 0.1), '#F28A2E', 110, -0.03);
      if (t > de - 0.1) sticker('DEVELOPED IN INDIA', 420, pop(t, de - 0.1), '#2E7D4A', 78, 0.03);
    } });
    cue(st, 'whoosh'); cue(ze - 0.5, 'slide', { dur: 1, gain: 0.5 }); cue(ze + 0.5, 'thud', { gain: 0.6 }); cue(de - 0.1, 'pop'); }

  // 7 · and so was the game that became chess
  { const st = cut(6), ch = Wd('chess.', 6);
    add({ id: 'S07', at: st, note: 'two players kneel at a chessboard; the pieces pop onto it; one grins and moves; CHESS · BORN IN INDIA', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      scholar.group.visible = false; bigZero.visible = false; board.visible = true; board.position.set(0, 0, -0.6);
      pieces.forEach((p, i) => p.scale.setScalar(Math.max(0.01, eob(seg(t, st + 0.1 + i * 0.1, st + 0.3 + i * 0.1)))));
      players.forEach((p, i) => { p.group.visible = true; p.at(i ? 1.05 : -1.05, 0, -0.6); p.set({ mood: t > ch && i === 0 ? 'laugh' : 'happy', legs: 'sit', armR: i === 0 ? [80, -20] : [30, 0], armL: i === 1 ? [80, -20] : [30, 0], flip: i === 1, blink: blink(t, i) }); });
      shoot(Z.scene, players, V3(0.1, 2.0, 6.6), V3(0, 2.3, 5.8), V3(0, 0.9, -0.6), null, k);
      blit();
      if (t > ch - 0.3) sticker('CHESS: BORN IN INDIA', 300, pop(t, ch - 0.3), '#B8322D', 80, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.1 + i * 0.1, 'tock', { gain: 0.4 }); cue(ch - 0.3, 'ding', { gain: 0.6 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: marigold garlands swing in front; the Taj far behind at sunset; three friends and Pip wave', draw(lt, d, t, blit) {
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
