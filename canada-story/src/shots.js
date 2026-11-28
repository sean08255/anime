// CANADA (Paper Diorama). More lakes than the rest of the world → longest coastline → 3/4 of the world's maple syrup →
// the twist → a strategic syrup reserve → 2012: thieves stole millions → police got 2/3 back → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const CA = (i) => ({ body: ['#D2312E', '#3C6FB6', '#2E7D4A', '#F2C230', '#8A5AA8', '#F4EFE4'][i % 6], pattern: ['check', 'plain', 'check', 'stripes', 'plain', 'vest'][i % 6], patCol: ['#1F1C1C', '#F4EFE4', '#1F1C1C', '#F4EFE4', '#F4EFE4', '#D2312E'][i % 6], hat: ['beanie', 'none', 'beanie', 'bun', 'cap', 'none'][i % 6], hatCol: ['#D2312E', '#3E2C1E', '#F4EFE4', '#3E2C1E', '#3C6FB6', '#3E2C1E'][i % 6] });
const COOK = { body: '#F4EFE4', pattern: 'apron', patCol: '#D2312E', hat: 'beanie', hatCol: '#FFFFFF', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache', 'blush'] };
const GUARD = { body: '#3E4A5A', pattern: 'vest', patCol: '#2E3A4A', hat: 'cap', hatCol: '#2E3A4A', band: '#E2B33C', neck: 'tie', neckCol: '#D2312E' };
const THIEF = { body: '#2A2A33', pattern: 'stripes', patCol: '#4A4A55', hat: 'beanie', hatCol: '#1F1C1C', extra: ['glasses'] };
const MOUNTIE = { body: '#C8282E', pattern: 'plain', hat: 'boater', hatCol: '#8A6A3A', band: '#3E2C1E', neck: 'collar', neckCol: '#1F2A4A' };
const PAN = (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = '#E2B060'; g.strokeStyle = INK; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, -k * 16, 60, 14, 0, 0, 7); g.fill(); g.stroke(); } g.fillStyle = '#B8662A'; g.beginPath(); g.ellipse(0, -52, 40, 9, 0, 0, 7); g.fill(); g.fillRect(28, -52, 10, 40); g.restore(); };
const JUG_EMPTY = (g, x, y) => JUG(g, x, y);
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
  const INSP = { body: '#F2C230', pattern: 'vest', patCol: '#E2A020', hat: 'cap', hatCol: '#2E5FB0', extra: ['glasses'] };
  const LIST = PROPS.paper('LIST');
  const HOSE = (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = '#7FB8D8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-40, -50, 80, 80, 10); g.fill(); g.stroke(); g.fillStyle = '#3E86C8'; g.fillRect(-30, -40, 60, 24); g.restore(); };
  const drop = (g, w, h) => { g.fillStyle = '#5FA6D6'; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w, h * 0.7, w / 2, h); g.quadraticCurveTo(0, h * 0.7, w / 2, 0); g.fill(); };
  const bars = (g, w, h) => { g.fillStyle = '#5A5A62'; for (let k = 0; k < 7; k++) g.fillRect(k * w / 6.4, 0, 18, h); g.fillRect(0, h * 0.08, w, 16); g.fillRect(0, h * 0.9, w, 16); };
  const insp = person(INSP); W.scene.add(insp.group);
  const drops = Array.from({ length: 6 }, () => { const f = F(drop, 40, 60, 0.12, { halo: 0, edge: 2, shadow: false }); W.scene.add(f); return f; });
  const jail = F(bars, 600, 700, 1.6, { halo: 0.8 }); W.scene.add(jail);
  const wPip = person(PIP); W.scene.add(wPip.group);
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const wAll = [guard, ...thieves, mountie, insp, wPip];
  const night = (blit) => { ctx.save(); blit(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,80,150,0.55)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const wReset = () => { wAll.forEach((p) => (p.group.visible = false)); loose.forEach((b) => (b.visible = false)); drops.forEach((d) => (d.visible = false)); jail.visible = false; barrels.forEach((b) => { b.visible = true; b.scale.setScalar(1); b.rotation.set(0, 0, 0); }); };
  const top = (i) => barrels[i * 3 + 2]; // the top barrel of column i (rows are 0..26 in groups of 3 levels)

  // 1 · HOOK: thieves stole millions of dollars' worth of maple syrup
  { const th = Wd('thieves', 0), sy = Wd('syrup?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: night in a warehouse of syrup barrels; two masked thieves tiptoe past rolling a barrel — and freeze when they spot the camera; A MAPLE SYRUP HEIST?!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset(); const fr = t > sy - 0.4;
      thieves.forEach((p, i) => { p.group.visible = true; const x = fr ? 0.1 - i * 1.1 : lerp(-1.2, 0.1, clamp(lt / (sy - 0.4))) - i * 1.1; p.at(x, 0, 0.6 + i * 0.3); p.set({ mood: fr ? 'shock' : 'sly', legs: fr ? 'stand' : 'walk', phase: t * 6 + i, lean: fr ? 0 : 12, armL: fr ? [150, 40] : [70, -40], armR: fr ? [150, 40] : [70, -40], look: fr ? [0, 0] : [0.6, 0], sweat: fr ? 1 : 0, blink: 0 }); });
      loose.forEach((b, i) => { b.visible = i === 0; const x = fr ? 0.65 : lerp(-0.65, 0.65, clamp(lt / (sy - 0.4))); b.position.set(x, 0.4, 0.6); b.rotation.set(fr ? 0 : -t * 3, 0, Math.PI / 2); });
      shoot(W.scene, wAll, V3(0.2, 1.9, 6.6), V3(0, 1.8, 5.6), V3(-0.2, 1.3, 0), null, k);
      night(blit);
      if (t < th) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('A MAPLE SYRUP HEIST?!', 260, pop(t, th), '#C8722A', 84, 0.03);
    } });
    cue(0, 'tock', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(0.5 + i * 0.6, 'tock', { gain: 0.3 }); cue(sy - 0.4, 'boing', { gain: 0.6 }); }

  // 2 · Canada keeps a giant reserve of maple syrup
  { const st = cut(1), re = Wd('reserve', 1), ba = Wd('bad', 1);
    add({ id: 'S02', at: st, note: 'daylight: the warehouse fills with barrels level by level; a proud guard and Pip stand by; THE SYRUP RESERVE · IN CASE OF A BAD HARVEST', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset();
      barrels.forEach((b, i) => b.scale.setScalar(Math.max(0.01, eob(seg(t, st + 0.1 + (i % 3) * 0.4 + (i / 81) * 0.6, st + 0.4 + (i % 3) * 0.4 + (i / 81) * 0.6)))));
      guard.group.visible = true; guard.at(0.9, 0, 1.4); guard.set({ mood: 'proud', blink: blink(t) });
      wPip.group.visible = true; wPip.at(-0.6, 0, 1.6); wPip.set(pipSt(t, 'happy', { armL: [120, -40] }));
      shoot(W.scene, wAll, V3(0.2, 2.3, 8.0), V3(0, 2.4, 7.0), V3(0, 1.8, -1.5), null, k);
      blit();
      if (t < ba - 0.2) { if (t > re - 0.1) sticker('A GIANT SYRUP RESERVE', 260, pop(t, re - 0.1), '#C8722A', 80, -0.03); }
      else sticker('IN CASE OF A BAD HARVEST', 260, pop(t, ba - 0.2), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.22, 'thud', { gain: 0.3 }); cue(re - 0.1, 'ding', { gain: 0.5 }); }

  // 3 · 2011–2012, thieves drained barrels from a warehouse in Quebec
  { const st = cut(2), tw = Wd('twenty', 2), dr = Wd('drained', 2);
    add({ id: 'S03', at: st, note: 'night: the thieves sneak in; one tips a barrel and syrup glugs out into their jugs; another rolls barrels away; 2011–2012 · QUEBEC', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset();
      const n = Math.floor(clamp(lt / d) * 6); for (let c = 0; c < 6; c++) if (c < n) top(c + 1).visible = false;
      thieves.forEach((p, i) => { p.group.visible = true; p.at(i ? 1.0 : -0.8, 0, 0.9 + i * 0.3); p.set({ mood: 'sly', armR: i ? [70, -40] : [90, -30], holdR: i ? null : JUG_EMPTY, armL: [70, -40], legs: i ? 'walk' : 'stand', phase: t * 6, lean: i ? 10 : 0, v: 'j' + i, blink: blink(t, i) }); });
      loose.forEach((b, i) => { b.visible = i < 2; b.position.set(i ? lerp(1.6, 4, clamp(lt / d)) : -0.2, 0.4, i ? 1.2 : 0.4); b.rotation.set(i ? -t * 3 : 0, 0, i ? Math.PI / 2 : 0.5); });
      shoot(W.scene, wAll, V3(0.3, 2.0, 7.0), V3(0.1, 2.1, 6.2), V3(0.1, 1.3, -0.5), null, k);
      night(blit);
      if (t < dr - 0.2) badge('2011–2012 · QUEBEC', 540, 260, pop(t, tw - 0.1), 72);
      else sticker('DRAINING THE BARRELS…', 260, pop(t, dr - 0.2), '#C8722A', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(dr, 'gulp', { gain: 0.6 }); cue(dr + 0.4, 'gulp', { gain: 0.5 }); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.8, 'tock', { gain: 0.25 }); }

  // 4 · and refilled some of them with water
  { const st = cut(3), wa = Wd('water,', 3), no = Wd('notice.', 3);
    add({ id: 'S04', at: st, note: 'a thief pours water from a big blue jug into an empty barrel and winks at us; the other puts a finger to his lips; …REFILLED WITH WATER!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset();
      thieves.forEach((p, i) => { p.group.visible = true; p.at(i ? 1.2 : -0.2, 0, 0.6 + i * 0.4); p.set({ mood: i ? 'sly' : 'happy', armR: i ? [130, -100] : [120, -30], holdR: i ? null : HOSE, v: 'h' + i, armL: [30, 0], look: [0, 0], blink: i === 0 && t > no ? 1 : blink(t, i) }); });
      loose.forEach((b, i) => { b.visible = i === 0; b.position.set(0.6, 0.42, 0.3); b.rotation.set(0, 0, 0); });
      drops.forEach((dr, i) => { const a = ((t * 2 + i / 6) % 1); dr.visible = t > wa - 0.6; dr.position.set(0.45 + a * 0.12, 1.55 - a * 0.65, 0.45); });
      shoot(W.scene, wAll, V3(0.4, 1.7, 5.4), V3(0.3, 1.7, 4.8), V3(0.4, 1.2, 0.2), null, k, LOOKS.close);
      night(blit);
      if (t > wa - 0.2) sticker('…REFILLED WITH WATER!', 260, pop(t, wa - 0.2), '#2E5FB0', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(wa - 0.6, 'bubbles', { dur: 1.6, gain: 0.5 }); cue(no, 'sparkle', { dur: 0.6, gain: 0.5 }); }

  // 5 · an inspector climbed the barrels, one wobbled — it was empty
  { const st = cut(4), cl = Wd('climbed', 4), wo = Wd('wobbled.', 4), em = Wd('empty.', 4);
    add({ id: 'S05', at: st, note: 'daylight inventory: an inspector with a checklist climbs to the top of a barrel stack; the barrel under him wobbles; he knocks on it — hollow — EMPTY!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset(); const up = eio(seg(t, cl - 0.3, cl + 0.8)), wob = t > wo - 0.4 ? Math.sin(t * 22) * 0.12 * Math.max(0, 1 - (t - wo) * 0.6) : 0;
      const tb = top(13); tb.rotation.z = wob;
      insp.group.visible = true; insp.at(tb.position.x, lerp(0, 2.64, up), tb.position.z + 0.2); insp.set({ mood: t > em - 0.2 ? 'shock' : t > wo - 0.4 ? 'worried' : 'happy', armR: [80, -60], holdR: LIST, v: 'l', armL: t > em - 0.2 ? [150, 40] : [40, 0], lean: wob * 80, sweat: t > wo ? 1 : 0, blink: blink(t) });
      shoot(W.scene, wAll, V3(tb.position.x * 0.5, 2.6, 6.4), V3(tb.position.x * 0.8, 3.4, 5.0), V3(tb.position.x * 0.6, 2.0, -2), V3(tb.position.x, 3.4, -2.4), k);
      blit();
      if (t > em - 0.2) bubble('EMPTY?!', null, 540, 500, pop(t, em - 0.2), [-40, 170], 90);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(cl - 0.3 + i * 0.25, 'tock', { gain: 0.4 }); cue(wo - 0.4, 'boing', { gain: 0.6 }); cue(em, 'thud', { gain: 0.8 }); }

  // 6 · about 3,000 tonnes were gone
  { const st = cut(5), th = Wd('three', 5);
    add({ id: 'S06', at: st, note: 'the camera pulls back: barrel after barrel vanishes from the stacks, leaving huge gaps; the inspector and the guard gape; 3,000 TONNES GONE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset();
      barrels.forEach((b, i) => { const gone = rnd(i * 1.7) < 0.55; b.visible = !(gone && t > th - 0.3 + rnd(i) * 0.8); });
      insp.group.visible = guard.group.visible = true; insp.at(-0.8, 0, 1.4); guard.at(0.8, 0, 1.6);
      [insp, guard].forEach((p, i) => p.set({ mood: 'shock', armL: [150, 40], armR: [150, 40], holdR: i ? null : LIST, v: 'l' + i, sweat: 1, blink: 0 }));
      shoot(W.scene, wAll, V3(0.2, 2.4, 7.0), V3(0, 2.6, 8.4), V3(0, 1.6, -1.5), null, k);
      blit();
      counter(t, th - 0.3, th + 1.2, 0, 3000, (n) => `${n.toLocaleString('en-US')} TONNES GONE`, 260, '#B8322D', 80);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.2 + i * 0.2, 'pop', { gain: 0.3 }); }

  // 7 · police tracked it down, got 2/3 back, ringleader went to prison
  { const st = cut(6), tr = Wd('tracked', 6), tw = Wd('two', 6), pr = Wd('prison.', 6);
    add({ id: 'S07', at: st, note: 'a red-coated officer rolls the barrels back in (pie chart fills to 2/3); then cell bars slam down in front of the sulking ringleader; GOT 2/3 BACK · PRISON', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); wReset(); const jailT = t > pr - 1.0;
      barrels.forEach((b, i) => { const gone = rnd(i * 1.7) < 0.55; b.visible = !gone || (rnd(i * 3.1) < 0.66 && t > tw); });
      mountie.group.visible = !jailT; mountie.at(lerp(3.2, 0.6, clamp((t - st) / 2)), 0, 1.0); mountie.set({ mood: 'proud', legs: t - st < 2 ? 'walk' : 'stand', phase: t * 6, armL: [70, -40], armR: [70, -40], blink: blink(t) });
      loose.forEach((b, i) => { b.visible = i === 0 && !jailT; b.position.set(lerp(2.6, 0.0, clamp((t - st) / 2)), 0.4, 1.0); b.rotation.set(t * 3, 0, Math.PI / 2); });
      thieves[0].group.visible = jailT; thieves[0].at(0, 0, 1.2); thieves[0].set({ mood: 'sad', armL: [20, 0], armR: [20, 0], blink: blink(t) });
      jail.visible = jailT; jail.position.set(0, lerp(3, 0, eob(seg(t, pr - 1.0, pr - 0.7))), 1.6);
      shoot(W.scene, wAll, V3(0.2, 2.0, 7.0), V3(0.1, 1.8, 5.6), V3(0.2, 1.4, 0), null, k);
      blit();
      if (!jailT) { const pq = pop(t, tw - 0.2); if (pq > 0) { ctx.save(); ctx.translate(540, 320); ctx.scale(pq, pq); ctx.shadowColor = 'rgba(50,25,8,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; ctx.fillStyle = PA.CREAM; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; const f = eio(seg(t, tw - 0.1, tw + 0.8)) * 2 / 3; ctx.fillStyle = '#2E9A5A'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 112, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = INK; ctx.font = '700 64px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2/3', 0, 6); ctx.restore(); } }
      else sticker('RINGLEADER: PRISON!', 260, pop(t, pr - 0.9), '#B8322D', 86, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.35, 'tock', { gain: 0.3 }); cue(tw - 0.2, 'ding', { gain: 0.5 }); cue(pr - 0.75, 'slam', { gain: 0.8 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip by the lake with the red canoe; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false));
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
