// JAPAN (Paper Diorama). Train leaves 20 s early → staff bow, sorry → on time → bullet train past Fuji →
// 14,000+ islands → the wild part → lost cash handed in → returned → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const LK = {
  staff: { body: '#2E3E6A', pattern: 'vest', patCol: '#1F2A4A', hat: 'mailcap', hatCol: '#2E3E6A', band: '#E2B33C', neck: 'tie', neckCol: '#D2312E' },
  officer: { body: '#3C5FA8', pattern: 'plain', hat: 'cap', hatCol: '#1F2A4A', band: '#E2B33C', neck: 'tie', neckCol: '#1F2A4A' },
  girl: { body: '#E58AA0', pattern: 'plain', hat: 'bow', hatCol: '#D2312E', kid: true },
  salary: { body: '#5A6A7A', pattern: 'plain', hat: 'none', neck: 'tie', neckCol: '#3C6FB6', extra: ['glasses'] },
  pax: (i) => ({ body: ['#D96C4A', '#7A9A4A', '#F2C230', '#8A5AA8', '#3C6FB6'][i % 5], pattern: ['plain', 'stripes', 'check', 'plain', 'vest'][i % 5], patCol: '#F4EFE4', hat: ['none', 'beanie', 'bun', 'cap', 'none'][i % 5], hatCol: '#3E2C1E', neck: i % 2 ? 'tie' : 'none', neckCol: '#3E2C1E' }),
};
const WALLET = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#8A4A2C'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-46, -30, 92, 60, 8); g.fill(); g.stroke(); g.fillStyle = '#9CD08A'; g.fillRect(-36, -40, 60, 14); g.strokeRect(-36, -40, 60, 14); g.restore(); };
const WATCH = (g, x, y) => { g.save(); g.translate(x, y - 10); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -16); g.moveTo(0, 0); g.lineTo(10, 4); g.stroke(); g.restore(); };

// ── drawings ──
const fuji = (g, w, h) => { g.fillStyle = '#6A7EA8'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.4, h * 0.08); g.lineTo(w * 0.6, h * 0.08); g.lineTo(w, h); g.closePath(); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(w * 0.4, h * 0.08); g.lineTo(w * 0.6, h * 0.08); g.lineTo(w * 0.72, h * 0.4); g.lineTo(w * 0.64, h * 0.34); g.lineTo(w * 0.56, h * 0.44); g.lineTo(w * 0.48, h * 0.34); g.lineTo(w * 0.38, h * 0.45); g.lineTo(w * 0.28, h * 0.4); g.closePath(); g.fill(); };
const sakura = (g, w, h) => { g.fillStyle = '#6A4028'; g.beginPath(); g.moveTo(w * 0.46, h); g.lineTo(w * 0.48, h * 0.45); g.lineTo(w * 0.3, h * 0.3); g.lineTo(w * 0.5, h * 0.4); g.lineTo(w * 0.7, h * 0.28); g.lineTo(w * 0.54, h * 0.46); g.lineTo(w * 0.56, h); g.fill(); g.fillStyle = '#F4B8C8'; [[0.5, 0.25, 0.3], [0.25, 0.35, 0.22], [0.75, 0.34, 0.22], [0.4, 0.12, 0.2], [0.65, 0.12, 0.18]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillStyle = '#FBD8E2'; [[0.42, 0.2, 0.1], [0.66, 0.26, 0.08]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); };
const petal = (g, w, h) => { g.fillStyle = '#F7B8CA'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.45, h * 0.3, 0.4, 0, 7); g.fill(); };
const board = (txt, sub) => (g, w, h) => { g.fillStyle = '#1F2430'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2A23A'; g.font = `700 ${h * 0.36}px Caladea`; g.textAlign = 'center'; g.fillText(txt, w / 2, h * 0.48); g.fillStyle = '#9CD0F2'; g.font = `700 ${h * 0.2}px Caladea`; g.fillText(sub, w / 2, h * 0.82); };
const clockFace = (g, w, h) => { g.fillStyle = '#FBF3E2'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, 7); g.fill(); g.fillStyle = INK; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.arc(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38, k % 3 ? 6 : 12, 0, 7); g.fill(); } };
const hand = (len, col, wd) => (g, w, h) => { g.fillStyle = col; g.fillRect(w / 2 - wd / 2, h - len, wd, len); };
const koban = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(w * 0.1, h * 0.3, w * 0.8, h * 0.7); g.fillStyle = '#8A8A8A'; g.beginPath(); g.moveTo(0, h * 0.32); g.lineTo(w / 2, h * 0.05); g.lineTo(w, h * 0.32); g.fill(); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w / 2, h * 0.24, w * 0.05, 0, 7); g.fill(); g.fillStyle = '#3E5F7A'; g.fillRect(w * 0.18, h * 0.44, w * 0.22, h * 0.25); g.fillRect(w * 0.6, h * 0.44, w * 0.22, h * 0.25); g.fillStyle = '#2E3E6A'; g.fillRect(w * 0.1, h * 0.31, w * 0.8, h * 0.08); g.fillStyle = '#FBF3E2'; g.font = `700 ${w * 0.07}px Caladea`; g.textAlign = 'center'; g.fillText('KOBAN · POLICE', w / 2, h * 0.37); };
const yen = (g, w, h) => { g.fillStyle = '#C8D8B0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6A8A5A'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#6A8A5A'; g.font = `700 ${h * 0.5}px Caladea`; g.textAlign = 'center'; g.fillText('¥', w / 2, h * 0.68); };
const city = (g, w, h) => { const cols = ['#C9D4E0', '#E8D2B0', '#B8C8D8', '#E0C0C0', '#D0D8C0']; for (let k = 0; k < 9; k++) { const bw = w / 9, bh = h * (0.4 + rnd(k) * 0.6); g.fillStyle = cols[k % 5]; g.fillRect(k * bw, h - bh, bw - 4, bh); g.fillStyle = '#7A90A8'; for (let r = 0; r < bh / 40 - 1; r++) for (let c = 0; c < 3; c++) g.fillRect(k * bw + 10 + c * bw / 3.4, h - bh + 16 + r * 40, bw / 6, 20); } g.fillStyle = '#D2312E'; g.fillRect(w * 0.47, 0, w * 0.02, h * 0.6); g.beginPath(); g.moveTo(w * 0.43, h * 0.6); g.lineTo(w * 0.48, h * 0.05); g.lineTo(w * 0.53, h * 0.6); g.fill(); };

function commuterTrain() { const g = new THREE.Group(); for (let c = 0; c < 3; c++) { const z = -c * 5.2; box(2.0, 2.5, 5.0, '#E8E8EC', 0, 1.55, z, g); box(2.02, 0.25, 5.02, '#8A5AA8', 0, 1.0, z, g); box(2.02, 0.55, 4.2, '#3E4A5A', 0, 2.0, z, g); box(2.02, 0.1, 5.02, '#C8C8D0', 0, 2.85, z, g); } return g; }
function bullet() { const g = new THREE.Group(); for (let c = 0; c < 3; c++) { box(5.6, 1.3, 1.5, '#F4F4F8', -c * 5.8, 1.15, 0, g); box(5.62, 0.16, 1.52, '#2E5FB0', -c * 5.8, 0.82, 0, g); box(5.0, 0.32, 1.52, '#3E4A5A', -c * 5.8, 1.42, 0, g); }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), PA.cardMat('#F4F4F8')); nose.scale.set(2.6, 0.65, 0.75); nose.position.set(2.8, 1.05, 0); nose.castShadow = true; g.add(nose);
  const nb = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), PA.cardMat('#2E5FB0')); nb.scale.set(2.3, 0.12, 0.76); nb.position.set(2.7, 0.82, 0); g.add(nb); return g; }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: station platform (indoor-ish: a room with the tracks running along the back)
  const A = room(E, { wall: '#DDE4EA', floor: '#B9B4A8', back: -7 });
  box(30, 0.9, 3.2, '#C8C2B4', 0, 0.45, 0.4, A.scene); box(30, 0.06, 0.3, '#F2C230', 0, 0.92, -1.0, A.scene);
  box(30, 0.1, 0.12, '#5A5A62', 0, 0.06, -3.2, A.scene); box(30, 0.1, 0.12, '#5A5A62', 0, 0.06, -4.6, A.scene);
  const train = commuterTrain(); train.rotation.y = Math.PI / 2; A.scene.add(train);
  const brd = A.put(F(board('9:44:40', 'DEPARTS'), 400, 180, 1.4, { halo: 0.8 }), -0.75, 2.5, -1.4);
  const clk = A.put(F((g, w, h) => { board('9:44:20', 'NOW')(g, w, h); g.fillStyle = '#E84A3A'; g.font = `700 ${h * 0.36}px Caladea`; g.textAlign = 'center'; g.fillStyle = '#1F2430'; g.fillRect(0, 0, w, h * 0.6); g.fillStyle = '#FF5A4A'; g.fillText('9:44:20', w / 2, h * 0.48); }, 400, 180, 1.4, { halo: 0.8 }), 0.8, 2.5, -1.4); const clkH = new THREE.Group();
  const pax = [0, 1, 2].map((i) => { const p = person(LK.pax(i)); A.scene.add(p.group); return p; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  const staff = [0, 1, 2].map(() => { const p = person(LK.staff); A.scene.add(p.group); return p; });
  // B: giant clock (on-time) — a station hall room
  const B = room(E, { wall: '#F2E6CF', floor: '#C9BFA8' });
  const big = B.put(F(clockFace, 300, 300, 3.0, { halo: 1.2 }), 0, 1.6, -3.9); const bigH = F(hand(130, INK, 14), 40, 140, 0.3, { halo: 0, edge: 0, shadow: false }), bigM = F(hand(100, '#B8322D', 10), 40, 140, 0.3, { halo: 0, edge: 0, shadow: false });
  bigH.position.set(0, 3.1, -3.85); bigM.position.set(0, 3.1, -3.84); B.scene.add(bigH, bigM);
  const sal = person(LK.salary); B.scene.add(sal.group); sal.at(0.5, 0, -0.6);
  // C: bullet train past Fuji
  const C = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#8CB45A', hills: ['#7EB04A', '#5E9A44', null, null], trees: { n: 8, kind: 'tree', cols: ['#4E8A3C'], z: [-14, -22] }, bushes: 4 });
  C.put(F(fuji, 1000, 560, 60, { halo: 2, edge: 12, shadow: false }), 4, -1, -95);
  box(200, 0.4, 2.4, '#B9B4A8', 0, 0.2, -4, C.scene); box(200, 0.06, 0.1, '#5A5A62', 0, 0.43, -3.5, C.scene); box(200, 0.06, 0.1, '#5A5A62', 0, 0.43, -4.5, C.scene);
  const sk = bullet(); C.scene.add(sk);
  const cSak = [-6, -1, 5].map((x, i) => C.put(F(sakura, 400, 500, 3.2, { halo: 1.2 }), x, 0, -8 - i * 2));
  // D: the archipelago
  const Dm = stage(E, { sky: ['#5FB0E8', '#F4E6C2'], ground: '#E8D29A', hills: null, trees: null, bushes: 0, sea: { rows: 10, z0: -1.2, gap: 2.4, w: 80 } });
  const islDraw = (seed) => (g, w, h) => { g.fillStyle = '#E8D29A'; g.beginPath(); g.ellipse(w / 2, h * 0.92, w * 0.48, h * 0.1, 0, 0, 7); g.fill(); g.fillStyle = ['#5EAE48', '#4E9A3C', '#6FBA54'][seed % 3]; g.beginPath(); g.moveTo(w * 0.08, h * 0.9); g.quadraticCurveTo(w * (0.3 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.25), w * 0.92, h * 0.9); g.fill(); if (seed % 3 === 0) D.pine('#2E6A3A')(g, w * 0.55, h * 0.6); };
  const isl = Array.from({ length: 16 }, (_, i) => { const f = F(islDraw(i), 500, 300, 2.2 + rnd(i) * 2.8, { halo: 1 }); f.userData.p = [(rnd(i * 3.3) - 0.5) * (8 + i * 1.6), -2.2 - Math.floor(rnd(i * 1.7) * 9) * 2.4 - 1.2]; Dm.scene.add(f); return f; });
  Dm.put(F(fuji, 1000, 560, 30, { halo: 2, edge: 12, shadow: false }), -8, -1, -70);
  // E: Tokyo street with a koban
  const Et = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#B9B4A8', hills: null, trees: null, bushes: 0, clouds: '#FFFFFF' });
  Et.put(F(city, 2000, 900, 50, { halo: 2, shadow: false }), 0, 0, -40);
  Et.put(F(koban, 500, 520, 4.4, { halo: 1.4 }), 0, 0, -3.2);
  const off = person(LK.officer), girl = person(LK.girl), owner = person(LK.salary); [off, girl, owner].forEach((p) => Et.scene.add(p.group));
  const bills = Array.from({ length: 14 }, () => { const b = F(yen, 200, 100, 0.42, { halo: 0.4, edge: 4 }); Et.scene.add(b); return b; });
  const heart = F(D.heart('#D2312E'), 200, 180, 0.55, { halo: 0.8 }); Et.scene.add(heart);
  const petals = Array.from({ length: 40 }, () => { const p = F(petal, 60, 40, 0.14, { halo: 0, edge: 3, shadow: false }); return p; });
  // F: CTA — sakura + Fuji, three friends wave
  const G = stage(E, { sky: ['#F4A2B0', '#FBE8D8'], light: 'sunset', ground: '#9CC46A', hills: ['#8CC063', '#6FA552', null, null], trees: null, bushes: 3 });
  G.put(F(fuji, 1000, 560, 60, { halo: 2, edge: 12, shadow: false }), 0, -1, -95);
  [-3.4, 3.2, -1.2, 1.6].forEach((x, i) => G.put(F(sakura, 400, 500, 3.6, { halo: 1.2 }), x, 0, -3.5 - i * 1.4));
  const friends = [0, 1, 3].map((i) => { const p = person(LK.pax(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  petals.forEach((p) => G.scene.add(p)); const petals2 = Array.from({ length: 30 }, () => { const p = F(petal, 60, 40, 0.14, { halo: 0, edge: 3, shadow: false }); Et.scene.add(p); return p; });
  const fall = (arr, t, x0, z0, spread = 4) => arr.forEach((p, i) => { const a = ((t * 0.35 + rnd(i)) % 1); p.position.set(x0 + (rnd(i * 3) - 0.5) * spread + Math.sin(t * 2 + i) * 0.3, 4.2 - a * 4.4, z0 + (rnd(i * 5) - 0.5) * 3); p.rotation.set(t * 2 + i, t * 3 + i, 0); });

  // 1 · HOOK: train leaves 20 s early
  { const tw = Wd('twenty', 0), ea = Wd('early?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: platform; the board says 9:44:40 but the station clock reads 9:44:20; the purple train pulls out early; passengers and Pip gasp; 20 SECONDS EARLY!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), go = eio(seg(t, tw - 0.6, ea + 0.8));
      train.visible = true; train.position.set(lerp(2, -14, go), 0.05, -3.9);
      clkH.rotation.z = -t * 0.8; staff.forEach((p) => (p.group.visible = false)); brd.visible = clk.visible = clkH.visible = true;
      pax.forEach((p, i) => { p.group.visible = true; p.at(-1.3 + i * 0.85, 0.9, 0.5 + (i % 2) * 0.4); p.set({ mood: t > ea - 0.3 ? 'shock' : 'neutral', armL: t > ea - 0.3 ? [140, 40] : [10, 0], armR: i === 1 ? [70, -60] : [10, 0], holdR: i === 1 ? WATCH : null, v: 'w', blink: blink(t, i), sweat: t > ea ? 1 : 0 }); });
      aPip.group.visible = true; aPip.at(1.2, 0.9, 1.2); aPip.set(pipSt(t, t > ea - 0.3 ? 'shock' : 'happy', { armL: t > ea - 0.3 ? [150, 40] : [20, 0] }));
      shoot(A.scene, [...pax, aPip], V3(0.2, 2.2, 9.6), V3(0.05, 2.2, 8.6), V3(0, 2.1, -1.5), null, k);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > ea - 0.2) sticker('20 SECONDS EARLY!', 1180, pop(t, ea - 0.2), '#B8322D', 84, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(tw - 0.6, 'chug', { dur: 2.2, gain: 0.6 }); cue(ea - 0.2, 'slam', { gain: 0.7 }); cue(ea, 'boing', { gain: 0.5 }); }

  // 2 · the company said sorry
  { const st = cut(1), so = Wd('sorry.', 1);
    add({ id: 'S02', at: st, note: 'three station staff in navy uniforms bow deeply on the empty platform; SORRY! slip', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), bow = eio(seg(t, so - 0.5, so));
      train.visible = false; pax.forEach((p) => (p.group.visible = false)); aPip.group.visible = false; brd.visible = clk.visible = clkH.visible = false;
      staff.forEach((p, i) => { p.group.visible = true; p.at(-0.9 + i * 0.9, 0.9, 0.3); p.set({ mood: bow > 0.5 ? 'sad' : 'worried', lean: bow * 12, squash: bow * 0.12, armL: [8, 0], armR: [8, 0], blink: bow > 0.5 ? 1 : blink(t, i) }); });
      shoot(A.scene, staff, V3(0.1, 2.3, 8.0), V3(0, 2.2, 7.2), V3(0, 2.0, -0.2), null, k);
      blit();
      if (t > so - 0.3) sticker('SORRY!', 300, pop(t, so - 0.3), '#B8322D', 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(so - 0.3, 'stamp', { gain: 0.8 }); }

  // 3 · that's how seriously Japan takes being on time
  { const st = cut(2), se = Wd('seriously', 2), ti = Wd('time.', 2);
    add({ id: 'S03', at: st, note: 'a giant station clock ticks precisely; a commuter checks his watch against it and nods; ON TIME stamp', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), step = Math.floor(t * 2);
      bigM.rotation.z = -step * 0.105; bigH.rotation.z = -1.2 - t * 0.02;
      sal.set({ mood: t > ti ? 'proud' : 'neutral', armR: [100, -90], holdR: WATCH, v: 'w', armL: [10, 0], blink: blink(t) });
      shoot(B.scene, [sal], V3(0.6, 1.8, 6.5), V3(0.2, 1.9, 5.4), V3(0, 2.0, -2), null, k);
      blit();
      if (t > ti - 0.1) sticker('ALWAYS ON TIME', 280, pop(t, ti - 0.1), '#2E5FB0', 88, -0.04);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.25 + i * 0.5, 'tock', { gain: 0.5 }); cue(ti - 0.1, 'stamp', { gain: 0.8 }); }

  // 4 · bullet trains reach 320 km/h
  { const st = cut(3), th = Wd('three', 3);
    add({ id: 'S04', at: st, note: 'side tracking shot: the white-and-blue bullet train zooms past sakura trees with snowy Mt Fuji behind; counter to 320 KM/H', draw(lt, d, t, blit) {
      C.tick(t); const x = lerp(-12, 26, seg(lt, 0, d * 0.9)); sk.position.set(x, 0, -4);
      shoot(C.scene, [], V3(-1.5, 2.4, 11.0), V3(1.5, 2.5, 10.6), V3(-1.0, 1.8, -4), V3(2.0, 2.0, -4), eio(clamp(lt / d)), LOOKS.field, 11);
      blit();
      counter(t, th - 0.1, th + 1.4, 0, 320, (n) => `${n} KM/H`, 300, '#2E5FB0', 100, -0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'zip', { gain: 0.6 }); cue(th - 0.1, 'slide', { dur: 1.4, gain: 0.5 }); }

  // 5 · a country of more than 14,000 islands
  { const st = cut(4), fo = Wd('fourteen', 4);
    add({ id: 'S05', at: st, note: 'paper sea: island after island pops out of the waves, Fuji on the horizon; counter 14,125 ISLANDS', draw(lt, d, t, blit) {
      Dm.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f, i) => { const p = eob(seg(t, st + i * 0.12, st + 0.3 + i * 0.12)); const [x, z] = f.userData.p; f.position.set(x, lerp(-2.5, -0.15, p) + Math.sin(t * 2 + i) * 0.03, z); f.visible = p > 0; });
      shoot(Dm.scene, [], V3(0, 2.2, 7.5), V3(0, 4.5, 7), V3(0, 0.8, -5), V3(0, 0.4, -10), k, LOOKS.wide, 13);
      blit();
      counter(t, fo - 0.2, fo + 1.2, 1, 14125, (n) => `${n.toLocaleString('en-US')} ISLANDS`, 300, '#2E7D4A', 84);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 16; i += 2) cue(st + i * 0.12, 'pop', { gain: 0.3 }); cue(fo - 0.2, 'slide', { dur: 1.2, gain: 0.4 }); }

  // 6 · RE-HOOK: but here's the wild part
  { const st = cut(5), wi = Wd('wild', 5);
    add({ id: 'S06', at: st, note: 'RE-HOOK: pink sakura petals swirl down over the CTA set; Pip leans in shocked; THE WILD PART?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); fall(petals, t, 0, 0.5, 5);
      friends.forEach((p) => (p.group.visible = false)); gPip.group.visible = true; gPip.at(0, 0, 1.6); gPip.set(pipSt(t, t > wi ? 'shock' : 'sly', { lean: 12, armL: [140, 40] }));
      shoot(G.scene, [gPip], V3(0, 1.5, 5.8), V3(0, 1.5, 4.6), V3(0, 1.4, 0), null, k, LOOKS.close);
      blit();
      if (t > wi - 0.2) sticker("HERE'S THE WILD PART…", 320, pop(t, wi - 0.2), '#B8322D', 80, -0.04);
    } });
    cue(st, 'whoosh'); cue(wi - 0.2, 'slam', { gain: 0.8 }); }

  // 7 · in Tokyo people hand in billions of yen in lost cash
  { const st = cut(6), ha = Wd('hand', 6), bi = Wd('billions', 6);
    add({ id: 'S07', at: st, note: 'Tokyo street with a koban police box and skyline; a girl hands a lost wallet to the officer; yen notes pile up on the counter; BILLIONS OF YEN', draw(lt, d, t, blit) {
      Et.tick(t); const k = eio(clamp(lt / d)), give = eio(seg(t, ha - 0.4, ha + 0.3));
      girl.group.visible = true; owner.group.visible = false; heart.visible = false; petals2.forEach((p) => (p.visible = false));
      girl.at(lerp(1.5, 0.6, give), 0, -1.6); girl.set({ mood: 'happy', armR: [90, 0], holdR: give < 1 ? WALLET : null, v: give < 1 ? 'w' : 'n', flip: true, legs: give < 1 && give > 0 ? 'walk' : 'stand', phase: t * 7, blink: blink(t) });
      off.at(-0.4, 0, -1.9); off.set({ mood: t > bi ? 'shock' : 'happy', armL: [90, 0], holdL: give >= 1 ? WALLET : null, v: give >= 1 ? 'w' : 'n', armR: t > bi ? [150, 30] : [20, 0], blink: blink(t, 1) });
      bills.forEach((b, i) => { const p = eob(seg(t, bi - 0.2 + i * 0.08, bi + i * 0.08)); b.visible = p > 0; b.position.set(-1.6 + (i % 5) * 0.2, 0.02 + Math.floor(i / 5) * 0.04 + (1 - p) * 1.5, -1.0 + (rnd(i) - 0.5) * 0.3); b.rotation.set(-Math.PI / 2 + 0.2, 0, (rnd(i) - 0.5) * 0.8); });
      shoot(Et.scene, [girl, off], V3(0.3, 1.8, 6.4), V3(0.1, 1.9, 5.6), V3(0, 2.2, -1.8), null, k);
      blit();
      badge('TOKYO', 540, 250, pop(lt, 0.05), 90);
      if (t > bi - 0.1) sticker('BILLIONS OF ¥ HANDED IN', 1530, pop(t, bi - 0.1), '#2E7D4A', 74, 0.03);
    } });
    cue(st, 'whoosh'); cue(ha, 'pop'); for (let i = 0; i < 7; i++) cue(bi - 0.2 + i * 0.16, 'plop', { gain: 0.3 }); }

  // 8 · and most of it finds its way back to its owner
  { const st = cut(7), ba = Wd('back', 7), ow = Wd('owner.', 7);
    add({ id: 'S08', at: st, note: 'the officer hands the wallet back to the relieved owner, who grins; a paper heart pops; RETURNED!', draw(lt, d, t, blit) {
      Et.tick(t); const k = eio(clamp(lt / d)), back = eio(seg(t, ba - 0.4, ba + 0.2));
      girl.group.visible = false; owner.group.visible = true; bills.forEach((b) => (b.visible = false)); petals2.forEach((p) => (p.visible = false));
      owner.at(0.65, 0, -1.6); owner.set({ mood: back >= 1 ? 'laugh' : 'worried', armL: [90, 0], holdL: back >= 1 ? WALLET : null, v: back >= 1 ? 'w' : 'n', tears: back >= 1 ? 1 : 0, flip: true, blink: blink(t) });
      off.at(-0.4, 0, -1.9); off.set({ mood: 'happy', armL: [90, 0], holdL: back < 1 ? WALLET : null, v: back < 1 ? 'w' : 'n', armR: [20, 0], blink: blink(t, 1) });
      heart.visible = t > ow - 0.2; heart.position.set(0.15, 2.0 + seg(t, ow - 0.2, ow + 1.2) * 0.6, -1.4); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - ow + 0.2) * 3))));
      shoot(Et.scene, [owner, off], V3(-0.2, 1.6, 5.0), V3(0, 1.6, 4.4), V3(0.1, 1.4, -1.8), null, k, LOOKS.close);
      blit();
      if (t > ow - 0.2) sticker('RETURNED!', 1530, pop(t, ow - 0.2), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(ba - 0.2, 'pop'); cue(ow - 0.2, 'ding', { gain: 0.7 }); cue(ow, 'sparkle', { dur: 1.2 }); }

  // 9 · CTA
  { const st = cut(8), co = Wd('country', 8), cm = Wd('comments.', 8);
    add({ id: 'S09', at: st, note: 'CTA: sakura trees in front of Fuji at sunset; three friends and Pip wave; WHICH COUNTRY NEXT? COMMENT BELOW', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); fall(petals, t, 0, 0, 6);
      friends.forEach((p, i) => { p.group.visible = true; p.at(-1.3 + i * 0.85, 0, -0.6 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], armR: [20, 0], blink: blink(t, i) }); });
      gPip.at(1.05, 0, 0.9); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.6, 7.2), V3(0, 2.0, 6.4), V3(0, 1.6, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 300, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 460, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
