// INDIA (Paper Diorama). 1 in 6 people on Earth → more than any other country → millions ride the trains daily →
// the Taj Mahal → the twist → zero → chess → CTA with marigolds.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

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
  // C: the Taj Mahal at dawn
  const C = stage(E, { sky: ['#F4A2B0', '#FBE0C0'], light: 'sunset', sunCol: '#FFD27A', ground: '#E9DCC0', hills: null, trees: { n: 8, kind: 'cypress', cols: ['#3F6E3A'], x: [-14, 14], z: [-14, -20] }, bushes: 0 });
  const tajMain = C.put(F(taj, 900, 700, 16, { halo: 2 }), 0, 0, -26);
  const pl = F(pool, 300, 1000, 6, { halo: 0, edge: 0, shadow: false, pad: 2 }); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 0.02, 2); C.scene.add(pl);
  const emp = person(EMP); C.scene.add(emp.group);
  const heart = F(D.heart('#D2312E'), 200, 180, 0.6, { halo: 0.8 }); C.scene.add(heart);
  // E: CTA — marigolds, Taj far behind
  const G = stage(E, { sky: ['#F4A27A', '#FBE8D0'], light: 'sunset', ground: '#E9C88A', hills: [null, '#D9A86A', null, null], trees: null, bushes: 0 });
  G.put(F(taj, 900, 700, 30, { halo: 2, shadow: false }), 0, 0, -60);
  [[0, 3.2, -1.5], [0, 2.4, -0.2]].forEach(([x, y, z], i) => G.put(F(marigold, 1200, 200, 6 - i, { halo: 0.6, edge: 5, shadow: false }), x, y, z));
  const friends = [0, 2, 5].map((i) => { const p = person(IN(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const QUEEN = { body: '#E58AA0', pattern: 'vest', patCol: '#E2B33C', hat: 'flower', hatCol: '#F2C230', neck: 'scarf', neckCol: '#B8322D' };
  const OLD = { ...EMP, extra: ['mustache', 'glasses'] };
  const SON = { body: '#2E7D4A', pattern: 'vest', patCol: '#E2B33C', hat: 'beanie', hatCol: '#3E2C1E', neck: 'collar', neckCol: '#E2B33C', extra: ['mustache'] };
  const GUARD = { body: '#8A3A2A', pattern: 'plain', hat: 'beanie', hatCol: '#E2B33C' };
  const WORK = (i) => ({ body: ['#F4EFE4', '#E9DCC0', '#D9C8A0'][i % 3], pattern: 'apron', patCol: '#A8794E', hat: ['beanie', 'none', 'beanie'][i % 3], hatCol: ['#F28A2E', '#3E2C1E', '#B8322D'][i % 3] });
  const HAMMER = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 160); g.strokeRect(-6, -40, 12, 160); g.fillStyle = '#5A5A62'; g.fillRect(-30, -70, 60, 34); g.strokeRect(-30, -70, 60, 34); g.restore(); };
  const elephant = (g, w, h) => { g.fillStyle = '#9A9AA4'; g.beginPath(); g.ellipse(w * 0.42, h * 0.48, w * 0.32, h * 0.26, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * 0.78, h * 0.36, w * 0.16, h * 0.18, 0, 0, 7); g.fill(); g.fillRect(w * 0.84, h * 0.4, w * 0.07, h * 0.42); [0.18, 0.3, 0.52, 0.64].forEach((x) => g.fillRect(w * x, h * 0.62, w * 0.09, h * 0.36)); g.fillStyle = '#8A8A94'; g.beginPath(); g.ellipse(w * 0.7, h * 0.36, w * 0.09, h * 0.14, 0, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; g.fillRect(w * 0.86, h * 0.48, w * 0.1, 8); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.82, h * 0.3, 5, 0, 7); g.fill(); g.fillStyle = '#B8322D'; g.fillRect(w * 0.26, h * 0.24, w * 0.3, h * 0.14); };
  const archWall = (g, w, h) => { g.fillStyle = '#C9A27A'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(w * 0.25, h * 0.66); g.lineTo(w * 0.25, h * 0.45); g.quadraticCurveTo(w * 0.25, h * 0.3, w * 0.5, h * 0.27); g.quadraticCurveTo(w * 0.75, h * 0.3, w * 0.75, h * 0.45); g.lineTo(w * 0.75, h * 0.66); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#B88A5A'; g.fillRect(w * 0.2, h * 0.66, w * 0.6, h * 0.025); };
  const tajUp = F(taj, 900, 700, 16, { halo: 2 }); C.scene.add(tajUp); tajUp.visible = false;
  const scaff = Array.from({ length: 8 }, (_, i) => box(0.25, 6 + (i % 3) * 2, 0.25, '#B88A5A', -7 + i * 2, 3 + (i % 3), -25, C.scene));
  const workers = [0, 1, 2].map((i) => { const p = person(WORK(i)); C.scene.add(p.group); return p; });
  const ele = F(elephant, 500, 360, 3.0, { halo: 1 }); C.scene.add(ele); const marble = box(1.0, 0.7, 0.7, '#F7F0E2', 0, 0.35, 0, C.scene);
  const tombs = [-0.5, 0.5].map((x) => box(0.8, 0.6, 1.8, '#F7F0E2', x, 0.3, -1.0));
  const P = room(E, { wall: '#F4D8A8', floor: '#C9A27A' }); tombs.forEach((b) => P.scene.add(b));
  const queen = person(QUEEN), emp2 = person(EMP), son = person(SON), guard = person(GUARD), throne = box(1.0, 1.4, 0.7, '#E2B33C', 0, 0.7, -1.6, P.scene);
  [queen, emp2, son, guard].forEach((p) => P.scene.add(p.group));
  const hearts = Array.from({ length: 4 }, () => { const h = F(D.heart('#D2312E'), 200, 180, 0.35, { halo: 0.6 }); P.scene.add(h); return h; });
  const plan = F((g, w, h) => { g.fillStyle = '#E8EEF6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3C5FA8'; g.lineWidth = 5; g.strokeRect(10, 10, w - 20, h - 20); g.save(); g.scale(0.8, 0.8); g.translate(w * 0.12, h * 0.15); g.globalAlpha = 0.8; taj(g, w, h * 0.9); g.restore(); }, 500, 400, 1.6, { halo: 0.6 }); P.scene.add(plan);
  const flowers = Array.from({ length: 6 }, (_, i) => { const f = F((g, w, h) => { g.fillStyle = ['#F28A2E', '#F2C230', '#E58AA0'][i % 3]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(w / 2 + Math.cos(k * 1.26) * w * 0.25, h / 2 + Math.sin(k * 1.26) * h * 0.25, w * 0.2, 0, 7); g.fill(); } g.fillStyle = '#F2C230'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.15, 0, 7); g.fill(); }, 100, 100, 0.18, { halo: 0, edge: 3, shadow: false }); f.mesh.geometry.center(); f.rotation.x = -Math.PI / 2; P.scene.add(f); return f; });
  const win = F(archWall, 600, 1400, 4.0, { halo: 0, edge: 0, pad: 2 }); win.position.set(0, -2.6, 4.0); C.scene.add(win); const old = person(OLD); C.scene.add(old.group);
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const pReset = () => { [queen, emp2, son, guard].forEach((p) => (p.group.visible = false)); throne.visible = false; hearts.forEach((h) => (h.visible = false)); plan.visible = false; tombs.forEach((b) => (b.visible = false)); flowers.forEach((f) => (f.visible = false)); };
  const cReset = () => { tajMain.visible = true; emp.group.visible = false; heart.visible = false; workers.forEach((p) => (p.group.visible = false)); ele.visible = false; marble.visible = false; scaff.forEach((b) => (b.visible = false)); win.visible = false; old.group.visible = false; tajUp.visible = false; };

  // 1 · HOOK: the Taj Mahal was built because an emperor missed his wife
  { const mi = Wd('missing', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: dawn over the long pool; the white Taj Mahal at the end; an emperor stands by the water, a paper heart floats up from him; BUILT FOR LOVE?!', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)); cReset();
      emp.group.visible = true; emp.at(-0.7, 0, 3.2); emp.set({ mood: 'sad', armR: [70, -60], armL: [20, 0], look: [0, -0.4], blink: blink(t) });
      heart.visible = t > mi - 0.4; heart.position.set(-0.4, 2.2 + seg(t, mi - 0.4, mi + 1.5) * 0.8, 3.2); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - mi + 0.4) * 3))));
      shoot(C.scene, [emp], V3(0.2, 1.8, 9.5), V3(0, 2.2, 8.0), V3(0, 3.0, -10), V3(0, 3.6, -16), k, LOOKS.wide, 18);
      blit();
      if (t < mi - 0.4) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('BUILT OUT OF LOVE?!', 260, pop(t, mi - 0.4), '#B8322D', 88, 0.03);
    } });
    cue(0, 'sparkle', { dur: 1.4, gain: 0.5 }); cue(mi - 0.4, 'pop'); }

  // 2 · Shah Jahan loved his wife Mumtaz Mahal deeply
  { const st = cut(1), sh = Wd('Shah', 1), mu = Wd('Mumtaz', 1);
    add({ id: 'S02', at: st, note: 'a warm palace room: the emperor and empress stand hand in hand, smiling; little paper hearts float around them; SHAH JAHAN + MUMTAZ MAHAL', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); pReset();
      emp2.group.visible = queen.group.visible = true; emp2.at(-0.35, 0, -0.4); queen.at(0.35, 0, -0.4);
      emp2.set({ mood: 'happy', armR: [60, 20], blink: blink(t) }); queen.set({ mood: 'happy', armL: [60, 20], blink: blink(t, 1) });
      hearts.forEach((h, i) => { h.visible = true; const a = ((t * 0.4 + i / 4) % 1); h.position.set(-1 + i * 0.65, 1.4 + a * 1.8, -0.2); h.scale.setScalar(Math.sin(a * Math.PI)); });
      shoot(P.scene, [emp2, queen], V3(0.1, 1.6, 5.2), V3(0, 1.6, 4.4), V3(0, 1.4, -0.5), null, k, LOOKS.close);
      blit();
      if (t < mu - 0.2) { if (t > sh - 0.1) badge('EMPEROR SHAH JAHAN', 540, 260, pop(t, sh - 0.1), 72); }
      else sticker('…AND HIS WIFE, MUMTAZ MAHAL', 260, pop(t, mu - 0.2), '#B8322D', 66, 0.03);
    } });
    cue(st, 'whoosh'); cue(sh - 0.1, 'ding', { gain: 0.4 }); cue(mu, 'sparkle', { dur: 1.2, gain: 0.5 }); }

  // 3 · when she died in 1631 he decided to build the most beautiful tomb
  { const st = cut(2), di = Wd('died', 2), bu = Wd('build', 2);
    add({ id: 'S03', at: st, note: 'the emperor alone, in tears; then he unrolls a blue plan of a white domed tomb and his face lights up with determination; 1631 · THE MOST BEAUTIFUL TOMB IN THE WORLD', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); pReset(); emp2.group.visible = true; emp2.at(-0.6, 0, -0.4);
      emp2.set({ mood: t > bu ? 'proud' : 'sad', tears: t < bu ? 1 : 0, armR: t > bu ? [100, -30] : [20, 0], armL: [20, 0], blink: blink(t) });
      plan.visible = t > bu - 0.2; plan.position.set(0.6, 1.3, -0.3); plan.scale.set(Math.max(0.01, eio(seg(t, bu - 0.2, bu + 0.4))), 1, 1);
      shoot(P.scene, [emp2], V3(0.1, 1.6, 5.2), V3(0, 1.6, 4.6), V3(0, 1.4, -0.5), null, k, LOOKS.close);
      blit();
      if (t < bu - 0.2) badge('1631', 540, 260, pop(t, di - 0.1), 100);
      else sticker('THE MOST BEAUTIFUL TOMB IN THE WORLD', 260, pop(t, bu - 0.2), '#3C5FA8', 56, -0.03);
    } });
    cue(st, 'whoosh'); cue(di - 0.1, 'heartbeat', { gain: 0.4 }); cue(bu, 'slide', { dur: 0.6, gain: 0.5 }); }

  // 4 · 20,000 workers, about 20 years, elephants hauling marble
  { const st = cut(3), tw = Wd('twenty', 3), el = Wd('elephants', 3);
    add({ id: 'S04', at: st, note: 'the Taj rises inside wooden scaffolding; workers hammer; an elephant hauls a white marble block across the front; 20,000 WORKERS · ~20 YEARS', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)); cReset(); tajMain.visible = false; scaff.forEach((b) => (b.visible = true));
      tajUp.visible = true; tajUp.position.set(0, 0, -25.9); tajUp.scale.y = Math.max(0.01, lerp(0.15, 1, eio(clamp(lt / d)))); C.scene.children.forEach(() => {});
      workers.forEach((p, i) => { p.group.visible = true; const sw = (t * 2.4 + i * 0.3) % 1; p.at(-1.6 + i * 1.6, 0, 1.0); p.set({ mood: 'proud', armR: [sw < 0.5 ? 160 : 60, 20], holdR: HAMMER, v: 'h', sweat: 1, blink: blink(t, i) }); });
      ele.visible = marble.visible = t > el - 0.6; const ex = lerp(6, -1.0, clamp((t - el + 0.6) / 2)); ele.position.set(ex, 0, 2.6); marble.position.set(ex + 2.0, 0.35, 2.6);
      shoot(C.scene, workers, V3(0.2, 2.6, 10.5), V3(0, 2.8, 9.6), V3(0, 2.4, -6), null, k, LOOKS.wide, 14);
      blit();
      if (t < el - 0.6) counter(t, tw - 0.3, tw + 0.8, 0, 20000, (n) => `${n.toLocaleString('en-US')} WORKERS`, 260, '#B8322D', 84);
      else sticker('…AND ELEPHANTS!', 260, pop(t, el - 0.6), '#5A5A62', 92, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.2 + i * 0.5, 'tock', { gain: 0.3 }); cue(el, 'boing', { gain: 0.4 }); }

  // 5 · years later his own son took the throne and locked him up
  { const st = cut(4), so = Wd('son', 4), lo = Wd('locked', 4);
    add({ id: 'S05', at: st, note: 'the throne room: the son pushes in and sits on the golden throne with a smug grin; a guard leads the old emperor away; LOCKED UP BY HIS OWN SON', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); pReset(); throne.visible = true;
      son.group.visible = true; son.at(lerp(2.4, 0, clamp((t - so + 0.4) / 0.8)), 0.6 * clamp((t - so - 0.4) / 0.3), -1.4); son.set({ mood: 'sly', legs: t > so + 0.4 ? 'sit' : 'walk', phase: t * 7, armR: [40, 0], blink: blink(t) });
      emp2.group.visible = guard.group.visible = true; const away = clamp((t - lo + 0.3) / 1.6); emp2.at(lerp(-0.4, -3, away), 0, 0.4); guard.at(lerp(-1.1, -3.7, away), 0, 0.6);
      emp2.set({ mood: 'sad', legs: away > 0 && away < 1 ? 'walk' : 'stand', phase: t * 5, armL: [20, 0], blink: blink(t) }); guard.set({ mood: 'neutral', legs: away > 0 && away < 1 ? 'walk' : 'stand', phase: t * 5, armR: [80, -10], blink: blink(t, 1) });
      shoot(P.scene, [son, emp2, guard], V3(0.0, 1.8, 6.4), V3(-0.3, 1.8, 5.8), V3(0, 1.4, -0.8), null, k);
      blit();
      if (t < lo - 0.2) badge('YEARS LATER', 540, 260, pop(t, st + 0.1), 80);
      else sticker('LOCKED UP BY HIS OWN SON', 260, pop(t, lo - 0.2), '#B8322D', 72, -0.03);
    } });
    cue(st, 'whoosh'); cue(so, 'slide', { dur: 0.6, gain: 0.4 }); cue(lo, 'slam', { gain: 0.7 }); }

  // 6 · from his window he could still see the Taj
  { const st = cut(5), wi = Wd('window,', 5), se = Wd('see', 5);
    add({ id: 'S06', at: st, note: 'from behind the old emperor at an arched fort window: far across the river the white Taj Mahal glows at sunset; he lifts a hand to it', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)); cReset(); win.visible = true; old.group.visible = true;
      old.at(0.5, 0, 4.6); old.set({ mood: 'sad', armR: t > se ? [110, 0] : [20, 0], look: [0, -0.4], tears: t > se ? 1 : 0, blink: blink(t) });
      shoot(C.scene, [old], V3(0.6, 2.0, 9.0), V3(0.4, 2.2, 7.6), V3(0, 2.4, -10), V3(0, 2.8, -20), k, LOOKS.field, 20);
      blit();
      if (t > se - 0.2) sticker('HE COULD STILL SEE IT', 260, pop(t, se - 0.2), '#B8322D', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(se, 'sparkle', { dur: 1.4, gain: 0.5 }); }

  // 7 · today he rests right beside her, inside it
  { const st = cut(6), be = Wd('beside', 6);
    add({ id: 'S07', at: st, note: 'inside the tomb: two white marble tombs side by side; paper marigolds drift down onto them; SIDE BY SIDE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); pReset(); tombs.forEach((b) => (b.visible = true));
      flowers.forEach((f, i) => { f.visible = true; const a = clamp((t - st - i * 0.25) / 2); f.position.set(-0.7 + i * 0.28, lerp(3, 0.62, eo(a)), -1.0 + (i % 2) * 0.4); f.rotation.z = a * 3 + i; });
      shoot(P.scene, [], V3(0, 2.6, 4.8), V3(0, 2.2, 4.0), V3(0, 0.6, -1.0), null, k, LOOKS.close);
      blit();
      if (t > be - 0.2) sticker('SIDE BY SIDE', 260, pop(t, be - 0.2), '#B8322D', 100, -0.03);
    } });
    cue(st, 'whoosh'); cue(be, 'sparkle', { dur: 1.6, gain: 0.5 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip under marigold garlands with the Taj far behind at sunset; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false));
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
