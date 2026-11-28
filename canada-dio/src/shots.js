// CANADA (Paper Diorama). More lakes than the rest of the world → longest coastline → 3/4 of the world's maple syrup →
// the twist → a strategic syrup reserve → 2012: thieves stole millions → police got 2/3 back → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const CA = (i) => ({ body: ['#D2312E', '#3C6FB6', '#2E7D4A', '#F2C230', '#8A5AA8', '#F4EFE4'][i % 6], pattern: ['check', 'plain', 'check', 'stripes', 'plain', 'vest'][i % 6], patCol: ['#1F1C1C', '#F4EFE4', '#1F1C1C', '#F4EFE4', '#F4EFE4', '#D2312E'][i % 6], hat: ['beanie', 'none', 'beanie', 'bun', 'cap', 'none'][i % 6], hatCol: ['#D2312E', '#3E2C1E', '#F4EFE4', '#3E2C1E', '#3C6FB6', '#3E2C1E'][i % 6] });
const COOK = { body: '#F4EFE4', pattern: 'apron', patCol: '#D2312E', hat: 'beanie', hatCol: '#FFFFFF', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache', 'blush'] };
const GUARD = { body: '#3E4A5A', pattern: 'vest', patCol: '#2E3A4A', hat: 'cap', hatCol: '#2E3A4A', band: '#E2B33C', neck: 'tie', neckCol: '#D2312E' };
const THIEF = { body: '#2A2A33', pattern: 'stripes', patCol: '#4A4A55', hat: 'beanie', hatCol: '#1F1C1C', extra: ['glasses'] };
const MOUNTIE = { body: '#C8282E', pattern: 'plain', hat: 'boater', hatCol: '#8A6A3A', band: '#3E2C1E', neck: 'collar', neckCol: '#1F2A4A' };
const PAN = (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = '#E2B060'; g.strokeStyle = INK; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, -k * 16, 60, 14, 0, 0, 7); g.fill(); g.stroke(); } g.fillStyle = '#B8662A'; g.beginPath(); g.ellipse(0, -52, 40, 9, 0, 0, 7); g.fill(); g.fillRect(28, -52, 10, 40); g.restore(); };
const JUG = (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.8); g.fillStyle = '#C8722A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-26, -40, 52, 74, 10); g.fill(); g.stroke(); g.fillStyle = '#FBF3E2'; g.fillRect(-20, -12, 40, 22); g.fillStyle = '#D2312E'; g.font = '700 18px Caladea'; g.textAlign = 'center'; g.fillText('MAPLE', 0, 5); g.restore(); };

// ── drawings ──
const lake = (seed) => (g, w, h) => { g.fillStyle = '#4F8FC4'; g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.283, r = 0.42 + 0.08 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 2); g.lineTo(w / 2 + Math.cos(a) * w * r, h / 2 + Math.sin(a) * h * r); } g.fill(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 4; g.beginPath(); g.arc(w * 0.45, h * 0.45, w * 0.15, 3.6, 5); g.stroke(); };
const coast = (g, w, h) => { g.fillStyle = '#2E6FB0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7EA870'; g.beginPath(); g.moveTo(0, h); for (let k = 0; k <= 60; k++) { const x = k / 60 * w, y = h * (0.5 + 0.12 * Math.sin(k * 1.7) + 0.08 * Math.sin(k * 4.3) + (k % 3 === 0 ? 0.12 : 0)); g.lineTo(x, y); } g.lineTo(w, h); g.fill(); for (let k = 0; k < 14; k++) { g.beginPath(); g.ellipse(rnd(k) * w, h * (0.12 + rnd(k + 4) * 0.25), 20 + rnd(k * 3) * 40, 12 + rnd(k * 2) * 18, rnd(k) * 3, 0, 7); g.fill(); } };
const COAST_PTS = Array.from({ length: 61 }, (_, k) => [k / 60, 0.5 + 0.12 * Math.sin(k * 1.7) + 0.08 * Math.sin(k * 4.3) + (k % 3 === 0 ? 0.12 : 0)]);
const maple = (g, w, h) => { g.fillStyle = '#6A4028'; g.fillRect(w * 0.44, h * 0.45, w * 0.12, h * 0.55); g.fillStyle = '#D2312E'; [[0.5, 0.28, 0.34], [0.26, 0.38, 0.22], [0.74, 0.36, 0.23], [0.4, 0.12, 0.2], [0.62, 0.14, 0.18]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillStyle = '#E8582E'; [[0.42, 0.24, 0.1], [0.66, 0.3, 0.08]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); g.fillStyle = '#9AA4B0'; g.fillRect(w * 0.56, h * 0.66, w * 0.08, 10); g.fillStyle = '#B8C0C8'; g.fillRect(w * 0.58, h * 0.7, w * 0.14, h * 0.12); };
const leaf = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); const pts = [[0.5, 0], [0.6, 0.25], [0.85, 0.15], [0.75, 0.45], [1, 0.5], [0.7, 0.65], [0.75, 0.85], [0.55, 0.75], [0.52, 1], [0.48, 1], [0.45, 0.75], [0.25, 0.85], [0.3, 0.65], [0, 0.5], [0.25, 0.45], [0.15, 0.15], [0.4, 0.25]]; pts.forEach(([x, y], i) => (i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.fill(); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const drip = (g, w, h) => { g.fillStyle = '#C8722A'; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w, h * 0.7, w / 2, h); g.quadraticCurveTo(0, h * 0.7, w / 2, 0); g.fill(); };
const canoe = (g, w, h) => { g.fillStyle = '#D2312E'; g.beginPath(); g.moveTo(0, h * 0.2); g.quadraticCurveTo(w / 2, h * 1.4, w, h * 0.2); g.quadraticCurveTo(w / 2, h * 0.6, 0, h * 0.2); g.fill(); };
const centred = (f) => { f.mesh.geometry.center(); return f; };

function barrel() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.85, 20), PA.cardMat('#C8722A')); b.castShadow = b.receiveShadow = true; b.position.y = 0.425; g.add(b); [0.15, 0.7].forEach((y) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.06, 20), PA.cardMat('#3E3A3A')); r.position.y = y; g.add(r); }); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.26), PA.cardMat('#FBF3E2')); l.position.set(0, 0.45, 0.405); g.add(l); return g; }

function barrelC() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.85, 20), PA.cardMat('#C8722A')); b.castShadow = true; g.add(b); [-0.27, 0.27].forEach((y) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.06, 20), PA.cardMat('#3E3A3A')); r.position.y = y; g.add(r); }); return g; }
export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: lake country
  const A = stage(E, { sky: ['#7DB5E0', '#F4EAD0'], ground: '#6FA552', hills: ['#5E9A44', '#4E8A3C', null, null], peaks: [[-18, -70, 40, 26, '#8A9AB8', 0.35], [14, -80, 50, 32, '#7C8AA8', 0.4], [40, -66, 34, 22, '#96A4BE', 0.35]], trees: { n: 30, kind: 'pine', cols: ['#2E6A3A', '#3F7A44'], x: [-18, 18], z: [-9, -28] }, bushes: 0 });
  const lakes = Array.from({ length: 26 }, (_, i) => { const f = centred(F(lake(i), 300, 200, 1.4 + rnd(i) * 2.6, { halo: 0, edge: 6, shadow: false })); f.rotation.x = -Math.PI / 2; f.position.set((rnd(i * 2.3) - 0.5) * 18, 0.02, -2 - rnd(i * 4.1) * 22); A.scene.add(f); return f; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: the coastline (seen from above)
  const B = room(E, { wall: '#E9D8B8', floor: '#8A5A34', back: -12 });
  const coastF = F(coast, 1600, 700, 14, { halo: 0.6, edge: 6, pad: 6, shadow: false }); coastF.rotation.x = -Math.PI / 2; coastF.position.set(0, 0.02, 2.5); B.scene.add(coastF);
  const thread = COAST_PTS.slice(0, -1).map(([x, y], k) => { const [x2, y2] = COAST_PTS[k + 1]; const a = [-7 + x * 14, 2.5 - (1 - y) * 6.13], b = [-7 + x2 * 14, 2.5 - (1 - y2) * 6.13]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const s = box(len, 0.05, 0.08, '#D2312E', (a[0] + b[0]) / 2, 0.06, (a[1] + b[1]) / 2, B.scene); s.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); return s; });
  // C: maple + pancakes
  const C = stage(E, { sky: ['#F4C08A', '#FBE8D0'], light: 'sunset', ground: '#C9A46A', hills: ['#D96C3A', '#C9603F', '#A84E36', '#8E7AA8'], trees: { n: 8, kind: 'tree', cols: ['#D2312E', '#E8582E', '#F2A23A'], z: [-8, -18] }, bushes: 0 });
  C.put(F(maple, 400, 520, 3.4, { halo: 1.2 }), -1.4, 0, -2.2);
  const drips = Array.from({ length: 4 }, () => { const d = F(drip, 40, 60, 0.08, { halo: 0, edge: 2, shadow: false }); C.scene.add(d); return d; });
  const cook = person(COOK); C.scene.add(cook.group); const table = box(1.4, 0.9, 0.8, '#8A5A34', 0.9, 0.45, -0.9, C.scene);
  // D: re-hook (red & white with falling leaves)
  const R = room(E, { wall: '#D2312E', floor: '#E9DCC0' }); const ray = centred(F(rays('#D2312E', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  const leaves = Array.from({ length: 24 }, (_, i) => { const l = F(leaf(i % 2 ? '#D2312E' : '#E8582E'), 120, 120, 0.3, { halo: 0, edge: 4, shadow: false }); R.scene.add(l); return l; });
  // E: the warehouse (day for the reserve, dark for the heist)
  const W = room(E, { wall: '#C9BFA8', floor: '#8E8A84', beams: '#6A6A72' });
  const barrels = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) for (let lv = 0; lv < 3; lv++) { const b = barrel(); b.position.set(-4 + k * 0.95, lv * 0.88, -3.3 + r * 0.9); W.scene.add(b); barrels.push(b); }
  W.put(F(D.sign('STRATEGIC MAPLE SYRUP RESERVE', { bg: '#D2312E', fg: '#FBF3E2', post: false }), 1100, 200, 5.4, { halo: 1 }), 0, 3.2, -3.9);
  const guard = person(GUARD), thieves = [person(THIEF), person(THIEF)], mountie = person(MOUNTIE); [guard, ...thieves, mountie].forEach((p) => W.scene.add(p.group));
  const loose = [barrelC(), barrelC(), barrelC()]; loose.forEach((b) => W.scene.add(b));
  // F: CTA — lake, red canoe, pines, peaks
  const G = stage(E, { sky: ['#7DB5E0', '#F4EAD0'], ground: '#6FA552', hills: ['#5E9A44', null, null, null], peaks: [[-12, -60, 34, 24, '#8A9AB8', 0.4], [14, -70, 44, 30, '#7C8AA8', 0.45]], trees: { n: 16, kind: 'pine', cols: ['#2E6A3A', '#3F7A44'], x: [-14, 14], z: [-8, -18], snow: true }, bushes: 0 });
  const lk = centred(F(lake(3), 600, 300, 10, { halo: 0, edge: 8, shadow: false })); lk.rotation.x = -Math.PI / 2; lk.position.set(0, 0.02, -4); G.scene.add(lk);
  const cn = G.put(F(canoe, 500, 80, 2.2, { halo: 0.6 }), 1.6, 0, -4);
  const friends = [0, 1, 2].map((i) => { const p = person(CA(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: more lakes than the rest of the world combined
  { const la = Wd('lakes', 0), co = Wd('combined?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: high over a pine forest with snowy peaks; blue lakes pop open everywhere; Pip gasps; MORE LAKES THAN THE REST OF THE WORLD', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      lakes.forEach((f, i) => f.scale.setScalar(Math.max(0.01, eob(seg(t, la - 0.3 + i * 0.07, la + i * 0.07)))));
      aPip.at(0.2, 0, 2.6); aPip.set(pipSt(t, t > co - 0.3 ? 'shock' : 'happy', { armL: t > la ? [150, 30] : [20, 0] }));
      shoot(A.scene, [aPip], V3(0.3, 3.0, 8.5), V3(0.1, 6.0, 7.5), V3(0, 1.0, -4), V3(0, 0, -9), k, LOOKS.wide, 13);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > la - 0.1) sticker('MORE LAKES THAN', 400, pop(t, la - 0.1), '#2E5FB0', 84, 0.03);
      if (t > co - 0.5) sticker('THE REST OF THE WORLD!', 550, pop(t, co - 0.5), '#B8322D', 76, -0.02);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 26; i += 3) cue(la - 0.3 + i * 0.07, 'plop', { gain: 0.35 }); cue(co - 0.5, 'ding', { gain: 0.6 }); }

  // 2 · the longest coastline on Earth
  { const st = cut(1), lo = Wd('longest', 1), ea = Wd('Earth,', 1);
    add({ id: 'S02', at: st, note: 'a paper map of a jagged, island-dotted coast lies on the table; a red thread races along every bay and fjord; LONGEST COASTLINE · 243,000 KM', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), n = Math.floor(clamp((t - st - 0.1) / (d * 0.8)) * thread.length);
      thread.forEach((s, i) => (s.visible = i < n));
      shoot(B.scene, [], V3(-2.5, 6.5, 6.5), V3(2.5, 6.5, 6.0), V3(-2.5, 0, 0), V3(2.5, 0, -0.2), k, LOOKS.field, 8);
      blit();
      if (t > lo - 0.1) sticker('LONGEST COASTLINE', 260, pop(t, lo - 0.1), '#B8322D', 84, -0.03);
      counter(t, lo, ea + 0.4, 0, 243042, (n) => `${n.toLocaleString('en-US')} KM`, 420, '#2E5FB0', 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 2.2, gain: 0.4 }); cue(lo - 0.1, 'pop'); }

  // 3 · about three quarters of the world's maple syrup
  { const st = cut(2), ma = Wd('maple', 2), th = Wd('three', 2);
    add({ id: 'S03', at: st, note: 'autumn: a red maple tree with a tap drips syrup into a bucket; a grinning cook pours syrup over a pancake stack; 3/4 OF THE WORLD\'S MAPLE SYRUP', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      drips.forEach((dr, i) => { const a = ((t * 1.2 + i / 4) % 1); dr.position.set(-1.4 + 3.4 * 0.13, 3.4 * 1.3 * 0.31 - a * 0.25, -2.15); dr.visible = a < 0.9; });
      cook.at(0.45, 0, 0.3); cook.set({ mood: t > ma ? 'laugh' : 'happy', armR: [110, -40], holdR: JUG, armL: [70, -60], holdL: PAN, v: 'p', blink: blink(t) });
      shoot(C.scene, [cook], V3(0.2, 1.7, 7.0), V3(0.1, 1.6, 6.0), V3(0, 1.5, -1), null, k);
      blit();
      if (t > th - 0.1) sticker("3/4 OF THE WORLD'S", 260, pop(t, th - 0.1), '#B8322D', 84, -0.03);
      if (t > th + 0.4) sticker('MAPLE SYRUP', 420, pop(t, th + 0.4), '#C8722A', 92, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.3 + i * 0.45, 'plop', { gain: 0.3 }); cue(th - 0.1, 'pop'); }

  // 4 · RE-HOOK
  { const st = cut(3), tw = Wd('twist.', 3);
    add({ id: 'S04', at: st, note: 'RE-HOOK: spinning red and white rays; paper maple leaves tumble down; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      leaves.forEach((l, i) => { const a = ((t * 0.4 + rnd(i)) % 1); l.position.set((rnd(i * 3) - 0.5) * 5 + Math.sin(t * 2 + i) * 0.3, 4.4 - a * 4.6, 0.5 + rnd(i * 5) * 1.5); l.rotation.set(t * 2 + i, 0, t * 3 + i); });
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 5 · Canada keeps a strategic reserve of maple syrup
  { const st = cut(4), re = Wd('reserve', 4);
    add({ id: 'S05', at: st, note: 'a huge warehouse: rows of syrup barrels stack up level by level; a proud guard stands by; STRATEGIC MAPLE SYRUP RESERVE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      barrels.forEach((b, i) => { const p = eob(seg(t, st + 0.1 + (i % 3) * 0.4 + (i / 81) * 0.6, st + 0.4 + (i % 3) * 0.4 + (i / 81) * 0.6)); b.scale.setScalar(Math.max(0.01, p)); b.visible = true; });
      loose.forEach((b) => (b.visible = false)); thieves.forEach((p) => (p.group.visible = false)); mountie.group.visible = false;
      guard.group.visible = true; guard.at(0.6, 0, 1.6); guard.set({ mood: 'proud', armR: [20, 0], armL: [20, 0], blink: blink(t) });
      shoot(W.scene, [guard], V3(0.2, 2.2, 8.0), V3(0, 2.4, 7.0), V3(0, 1.8, -2), null, k);
      blit();
      if (t > re - 0.1) sticker('A SYRUP RESERVE!', 300, pop(t, re - 0.1), '#C8722A', 92, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.22, 'thud', { gain: 0.3 }); cue(re - 0.1, 'ding', { gain: 0.6 }); }

  // 6 · in 2012, thieves stole millions of dollars' worth
  { const st = cut(5), tw = Wd('twenty', 5), mi = Wd('millions', 5);
    add({ id: 'S06', at: st, note: 'night in the warehouse: two masked thieves tiptoe out, rolling barrels; gaps open in the stacks; 2012 · MILLIONS OF $ STOLEN', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), gone = Math.floor(clamp(lt / d) * 30);
      barrels.forEach((b, i) => { b.scale.setScalar(1); b.visible = !(i % 3 === 2 && (i / 3) % 9 < gone / 3) && !(i % 7 === 0 && i < gone * 3); });
      guard.group.visible = false; mountie.group.visible = false;
      thieves.forEach((p, i) => { p.group.visible = true; const x = lerp(-1.6, 3.4, clamp(lt / d)) - i * 1.3; p.at(x, 0, 0.6 + i * 0.4); p.set({ mood: 'sly', legs: 'walk', phase: t * 6 + i, lean: 12, armL: [70, -40], armR: [70, -40], blink: blink(t, i) }); });
      loose.forEach((b, i) => { b.visible = i < 2; const x = lerp(-1.6, 3.4, clamp(lt / d)) - i * 1.3 + 0.55; b.position.set(x, 0.4, 0.6 + i * 0.4); b.rotation.set(-t * 3, 0, Math.PI / 2); });
      shoot(W.scene, thieves, V3(0.6, 2.2, 8.0), V3(1.0, 2.0, 7.2), V3(0.6, 1.4, -1), null, k);
      ctx.save(); blit(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,80,150,0.55)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      badge('2012', 540, 240, pop(t, tw - 0.1), 96);
      if (t > mi - 0.1) sticker('MILLIONS OF $ STOLEN!', 400, pop(t, mi - 0.1), '#B8322D', 80, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.2 + i * 0.35, 'tock', { gain: 0.3 }); cue(mi - 0.1, 'alarm', { dur: 1.2, gain: 0.5 }); }

  // 7 · police later got about two thirds of it back
  { const st = cut(6), tw = Wd('two', 6), ba = Wd('back.', 6);
    add({ id: 'S07', at: st, note: 'daylight: a red-coated officer rolls the barrels back in; a paper pie chart fills to 2/3; GOT 2/3 BACK', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), back = clamp(lt / d);
      barrels.forEach((b, i) => { b.scale.setScalar(1); b.visible = !(i % 7 === 0) || back > 0.6; });
      thieves.forEach((p) => (p.group.visible = false)); loose.forEach((b, i) => { b.visible = i === 0; b.position.set(lerp(3.4, 0.2, back), 0.4, 0.6); b.rotation.set(t * 3, 0, Math.PI / 2); });
      mountie.group.visible = true; mountie.at(lerp(4.0, 0.8, back), 0, 0.9); mountie.set({ mood: 'proud', legs: back < 1 ? 'walk' : 'stand', phase: t * 6, armL: [70, -40], armR: [70, -40], lean: -6, blink: blink(t) });
      shoot(W.scene, [mountie], V3(0.6, 2.2, 8.0), V3(0.4, 2.2, 7.2), V3(0.6, 1.4, -1), null, k);
      blit();
      const pq = pop(t, tw - 0.2); if (pq > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(pq, pq); ctx.shadowColor = 'rgba(50,25,8,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; const f = eio(seg(t, tw - 0.1, ba)) * 2 / 3; ctx.fillStyle = '#2E9A5A'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 112, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = INK; ctx.font = '700 64px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2/3', 0, 6); ctx.restore(); }
      if (t > ba - 0.2) sticker('GOT 2/3 BACK!', 560, pop(t, ba - 0.2), '#2E7D4A', 88, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.2 + i * 0.3, 'tock', { gain: 0.3 }); cue(tw - 0.2, 'pop'); cue(ba, 'ding', { gain: 0.6 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: snowy peaks, a pine forest, a lake with a red canoe; three friends in plaid and Pip wave', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); cn.position.y = Math.sin(t * 2) * 0.03;
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, 0.2 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 1.3); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.6), V3(0, 2.0, 6.8), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
