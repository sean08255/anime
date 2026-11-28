// PERU (Paper Diorama). Machu Picchu has no mortar → not even a knife fits → built by the Inca ~1450 in the Andes →
// 3,000+ kinds of potatoes → first farmed here → the twist → the Nazca hummingbird, seen only from the sky → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const PE = (i) => ({ body: ['#D2312E', '#F28A2E', '#3C6FB6', '#E58AA0', '#2E9A5A', '#F2C230'][i % 6], pattern: ['stripes', 'check', 'stripes', 'plain', 'vest', 'stripes'][i % 6], patCol: ['#F2C230', '#3C6FB6', '#D2312E', '#F4EFE4', '#F2C230', '#8A5AA8'][i % 6], hat: ['bowler', 'beanie', 'boater', 'bowler', 'beanie', 'none'][i % 6], hatCol: ['#3E2C1E', '#D2312E', '#E9C77A', '#5A3A22', '#F28A2E', '#3E2C1E'][i % 6] });
const INCA = (i) => ({ body: ['#C8722A', '#8A5A34', '#D9A04A'][i % 3], pattern: 'stripes', patCol: ['#D2312E', '#F2C230', '#2E9A5A'][i % 3], hat: 'beanie', hatCol: ['#D2312E', '#F2C230', '#3C6FB6'][i % 3] });
const POTATO = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#B88A5A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 44, 32, 0.3, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#8A6A3A'; [[-14, -6], [12, 8], [6, -14]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 4, 0, 7); g.fill(); }); g.restore(); };
const SPADE = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 220); g.strokeRect(-6, -40, 12, 220); g.fillStyle = '#9AA4B0'; g.beginPath(); g.roundRect(-24, 170, 48, 60, 8); g.fill(); g.stroke(); g.restore(); };

// ── drawings ──
const huayna = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w * 0.2, h * 0.5, w * 0.35, 0, w * 0.5, 0); g.bezierCurveTo(w * 0.62, 0, w * 0.75, h * 0.45, w, h); g.fill(); g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(w * 0.4, h * 0.3, w * 0.06, h * 0.2, 0.2, 0, 7); g.fill(); };
const ruins = (g, w, h) => { g.fillStyle = '#7EB04A'; for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#7EB04A' : '#6FA552'; g.fillRect(0, h * (0.5 + k * 0.08), w, h * 0.08); } g.fillStyle = '#B8B0A0'; for (let k = 0; k < 9; k++) { const x = w * (0.04 + k * 0.105), y = h * (0.2 + (k % 3) * 0.08); g.fillRect(x, y, w * 0.08, h * 0.24); g.fillStyle = '#5A5048'; g.fillRect(x + w * 0.025, y + h * 0.06, w * 0.03, h * 0.07); g.fillStyle = '#B8B0A0'; } };
const stones = (g, w, h) => { g.fillStyle = '#3E3A36'; g.fillRect(0, 0, w, h); const P = [[0, 0], [0.34, 0], [0.62, 0], [1, 0], [0, 0.32], [0.3, 0.38], [0.55, 0.3], [0.8, 0.36], [1, 0.3], [0, 0.7], [0.22, 0.66], [0.48, 0.72], [0.74, 0.64], [1, 0.7], [0, 1], [0.36, 1], [0.66, 1], [1, 1]];
  const cells = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 8, 7, 6], [4, 5, 10, 9], [5, 6, 11, 10], [6, 7, 12, 11], [7, 8, 13, 12], [9, 10, 15, 14], [10, 11, 16, 15], [11, 12, 13, 17, 16]];
  cells.forEach((c, i) => { g.fillStyle = ['#B8B0A0', '#A8A090', '#C4BCAC', '#ACA494'][i % 4]; g.beginPath(); c.forEach((j, n) => { const [x, y] = P[j]; const cx = c.reduce((a, q) => a + P[q][0], 0) / c.length, cy = c.reduce((a, q) => a + P[q][1], 0) / c.length; const X = (x + (cx - x) * 0.015) * w, Y = (y + (cy - y) * 0.015) * h; n ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); }); };
const knife = (g, w, h) => { g.fillStyle = '#3E2C1E'; g.fillRect(0, h * 0.3, w * 0.36, h * 0.4); g.fillStyle = '#C8CDD4'; g.beginPath(); g.moveTo(w * 0.36, h * 0.25); g.lineTo(w, h * 0.5); g.lineTo(w * 0.36, h * 0.75); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(w * 0.4, h * 0.32, w * 0.4, 6); };
const llama = (g, w, h) => { g.fillStyle = '#F4EFE4'; g.beginPath(); g.ellipse(w * 0.45, h * 0.55, w * 0.3, h * 0.16, 0, 0, 7); g.fill(); g.fillRect(w * 0.64, h * 0.12, w * 0.1, h * 0.45); g.beginPath(); g.ellipse(w * 0.74, h * 0.12, w * 0.1, h * 0.07, 0, 0, 7); g.fill(); g.fillRect(w * 0.68, h * 0.0, 8, h * 0.08); g.fillRect(w * 0.72, h * 0.0, 8, h * 0.08); [0.22, 0.32, 0.56, 0.66].forEach((x) => g.fillRect(w * x, h * 0.62, w * 0.05, h * 0.38)); g.fillStyle = '#D2312E'; g.fillRect(w * 0.3, h * 0.42, w * 0.3, h * 0.08); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.78, h * 0.1, 5, 0, 7); g.fill(); };
const tater = (seed) => (g, w, h) => { g.fillStyle = ['#B88A5A', '#8A3A6A', '#E2B33C', '#D2312E', '#5A3A6A', '#C9A06A', '#E8D29A', '#6A4A8A'][seed % 8]; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.44, h * 0.38, rnd(seed) * 2, 0, 7); g.fill(); g.fillStyle = 'rgba(40,20,10,0.25)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(w * (0.3 + rnd(seed + k) * 0.4), h * (0.3 + rnd(seed * 2 + k) * 0.4), 4, 0, 7); g.fill(); } };
const plant = (g, w, h) => { g.fillStyle = '#4E9A3C'; for (let k = 0; k < 7; k++) { g.save(); g.translate(w / 2, h); g.rotate(-0.9 + k * 0.3); g.beginPath(); g.ellipse(0, -h * 0.4, w * 0.1, h * 0.4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#F4EFE4'; [[0.35, 0.25], [0.6, 0.2]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, 10, 0, 7); g.fill(); }); };
const terraceStrip = (g, w, h) => { g.fillStyle = '#8A6A48'; g.fillRect(0, h * 0.4, w, h * 0.6); g.fillStyle = '#9A9080'; g.fillRect(0, h * 0.35, w, h * 0.12); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const plane = (g, w, h) => { g.fillStyle = '#FBF3E2'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.1, h * 0.46, 0, 0, 7); g.fill(); g.fillRect(w * 0.05, h * 0.38, w * 0.9, h * 0.1); g.fillRect(w * 0.32, h * 0.86, w * 0.36, h * 0.06); g.fillStyle = '#D2312E'; g.fillRect(w * 0.05, h * 0.38, w * 0.08, h * 0.1); g.fillRect(w * 0.87, h * 0.38, w * 0.08, h * 0.1); g.fillStyle = '#5FA6D6'; g.beginPath(); g.ellipse(w / 2, h * 0.14, w * 0.05, h * 0.05, 0, 0, 7); g.fill(); };
const BIRD = [[0, -1], [0.05, -0.55], [0.12, -0.45], [0.15, -0.3], [0.9, -0.55], [0.95, -0.45], [0.2, -0.15], [0.85, -0.2], [0.9, -0.1], [0.18, 0.05], [0.12, 0.35], [0.3, 0.7], [0.2, 0.75], [0.06, 0.45], [0, 0.8], [-0.06, 0.45], [-0.2, 0.75], [-0.3, 0.7], [-0.12, 0.35], [-0.18, 0.05], [-0.9, -0.1], [-0.85, -0.2], [-0.2, -0.15], [-0.95, -0.45], [-0.9, -0.55], [-0.15, -0.3], [-0.12, -0.45], [-0.05, -0.55], [0, -1]];
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // A: Machu Picchu
  const A = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#6FA552', hills: [null, '#4E8A3C', '#3E7A34', '#7E8FA8'], peaks: [[-26, -80, 40, 30, '#8A9AB8', 0.3], [30, -85, 46, 34, '#7C8AA8', 0.3]], trees: null, bushes: 0, clouds: '#FFFFFF' });
  A.put(F(huayna('#3E7A34'), 600, 800, 14, { halo: 2, shadow: false }), 2, -1, -30);
  A.put(F(ruins, 1200, 500, 16, { halo: 1.6 }), 0, 0, -14);
  const mist = [0, 1, 2].map((i) => { const c = F(D.cloud('#FFFFFF'), 400, 200, 3 + i, { halo: 1.2, shadow: false }); A.scene.add(c); return c; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // E: terraces + first farmer
  const Tz = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#8A6A48', hills: ['#6FA552', '#5A8C4A', null, null], peaks: [[-12, -60, 36, 30, '#8A9AB8', 0.4], [16, -66, 44, 36, '#7C8AA8', 0.45]], trees: null, bushes: 0 });
  for (let k = 0; k < 6; k++) Tz.put(F(terraceStrip, 1600, 120, 18 - k, { halo: 1, edge: 6 }), 0, k * 0.55, -2.4 - k * 1.4);
  for (let k = 0; k < 6; k++) for (let j = 0; j < 8; j++) Tz.put(F(plant, 120, 140, 0.5, { halo: 0.4, edge: 4 }), -4 + j * 1.1 + (k % 2) * 0.5, k * 0.55 + (k ? 0.55 : 0), -1.9 - k * 1.4);
  const farmer = person(INCA(2)); Tz.scene.add(farmer.group);
  // H: CTA
  const G = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#6FA552', hills: [null, '#4E8A3C', '#3E7A34', '#7E8FA8'], peaks: [[-26, -80, 40, 30, '#8A9AB8', 0.3], [30, -85, 46, 34, '#7C8AA8', 0.3]], trees: null, bushes: 0 });
  G.put(F(huayna('#3E7A34'), 600, 800, 14, { halo: 2, shadow: false }), 2, -1, -30); G.put(F(ruins, 1200, 500, 16, { halo: 1.6 }), 0, 0, -14);
  const gL = G.put(F(llama, 300, 300, 1.4, { halo: 0.8 }), 1.9, 0, 0.2);
  const friends = [0, 1, 2].map((i) => { const p = person(PE(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const BING = { body: '#C9B07A', pattern: 'vest', patCol: '#8A6A3A', hat: 'boater', hatCol: '#8A6A3A', band: '#3E2C1E', neck: 'scarf', neckCol: '#D9C8A0', extra: ['mustache'] };
  const FARMER = { body: '#D2312E', pattern: 'stripes', patCol: '#F2C230', hat: 'bowler', hatCol: '#3E2C1E' };
  const BOY = { body: '#3C6FB6', pattern: 'stripes', patCol: '#D2312E', hat: 'beanie', hatCol: '#F28A2E', kid: true };
  const MAP = PROPS.paper('MAP');
  const COIN = (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = '#E2B33C'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.stroke(); g.restore(); };
  const mag = (g, w, h) => { g.fillStyle = '#F2C230'; g.fillRect(0, 0, w, h); g.fillStyle = '#FBF3E2'; g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88); g.fillStyle = INK; g.font = `700 ${w * 0.08}px Caladea`; g.textAlign = 'center'; g.fillText('WORLD EXPLORER', w / 2, h * 0.15); g.fillStyle = '#B8322D'; g.font = `700 ${w * 0.1}px Caladea`; g.fillText('THE LOST CITY', w / 2, h * 0.3); g.fillText('OF THE INCAS!', w / 2, h * 0.41); g.fillStyle = '#7EB04A'; g.beginPath(); g.moveTo(w * 0.1, h * 0.9); g.lineTo(w * 0.45, h * 0.5); g.lineTo(w * 0.6, h * 0.6); g.lineTo(w * 0.9, h * 0.9); g.fill(); };
  const V = stage(E, { sky: ['#8CB8D8', '#F4EAD0'], ground: '#7EA860', hills: ['#6FA552', '#5A8C4A', null, null], peaks: [[-12, -60, 36, 34, '#8A9AB8', 0.4], [16, -66, 44, 40, '#7C8AA8', 0.45]], trees: { n: 10, kind: 'tree', cols: ['#3E7A34', '#4E8A3C'], x: [-12, 12], z: [-6, -16] }, bushes: 6 });
  V.put(F(D.house({ wall: '#C9A27A', roof: '#B8923F', door: '#6A4028', chimney: false }), 400, 340, 3.0, { halo: 1.2 }), 2.0, 0, -2.6);
  const ramp = box(3.0, 0.3, 14, '#7A5A3A', 0, 0, -6, V.scene); ramp.rotation.x = 0.32; ramp.visible = false;
  const bing = person(BING), farmer2 = person(FARMER), boy = person(BOY); [bing, farmer2, boy].forEach((p) => V.scene.add(p.group));
  const aBing = person(BING), aBoy = person(BOY), aLocals = [person(FARMER), person(PE(3))]; [aBing, aBoy, ...aLocals].forEach((p) => A.scene.add(p.group));
  const magF = F(mag, 500, 680, 1.5, { halo: 1 }); magF.mesh.geometry.center(); A.scene.add(magF);
  const fams = [0, 3, 4].map((i) => { const p = person(PE(i), { height: i === 4 ? 1.2 : 1.75 }); Tz.scene.add(p.group); return p; }); const tBing = person(BING); Tz.scene.add(tBing.group);
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const aReset = () => { [aPip, aBing, aBoy, ...aLocals].forEach((p) => (p.group.visible = false)); magF.visible = false; };

  // 1 · HOOK: the explorer who "discovered" Machu Picchu was led there by a farmer
  { const di = Wd('discovered', 0), fa = Wd('farmer?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Machu Picchu in the clouds; an explorer in a hat strikes a heroic pose — then a local farmer steps in front and points the way; LED THERE BY A FARMER?!', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); mist.forEach((c, i) => c.position.set(-8 + ((t * 0.8 + i * 6) % 18), 6.5 + i * 1.5, -12 - i * 3));
      aBing.group.visible = true; aBing.at(-0.4, 0, 1.6); aBing.set({ mood: t > fa - 0.3 ? 'shock' : 'proud', armR: [150, -20], armL: [30, 0], blink: blink(t) });
      aLocals[0].group.visible = t > fa - 0.6; aLocals[0].at(lerp(2.6, 0.6, eo(seg(t, fa - 0.6, fa))), 0, 1.9); aLocals[0].set({ mood: 'sly', armR: [140, -60], armL: [20, 0], blink: blink(t, 1), flip: true });
      shoot(A.scene, [aBing, aLocals[0]], V3(0.3, 1.7, 8.2), V3(0.1, 2.0, 7.4), V3(0, 2.0, -4), V3(0, 2.6, -8), k, LOOKS.wide, 14);
      blit();
      if (t < di) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else if (t < fa - 0.5) sticker('"DISCOVERED"…', 260, pop(t, di), INK, 92, -0.03);
      else sticker('…LED THERE BY A FARMER?!', 260, pop(t, fa - 0.5), '#B8322D', 78, 0.03);
    } });
    cue(0, 'whoosh'); cue(di, 'ding', { gain: 0.4 }); cue(fa - 0.6, 'slide', { dur: 0.5, gain: 0.5 }); cue(fa, 'boing', { gain: 0.5 }); }

  // 2 · 1911: Hiram Bingham searching the Andes for a lost Inca city
  { const st = cut(1), bi = Wd('Hiram', 1), lo = Wd('lost', 1);
    add({ id: 'S02', at: st, note: 'a valley in the Andes: explorer Hiram Bingham squints at a big map, turning it this way and that; 1911 · LOOKING FOR A LOST INCA CITY', draw(lt, d, t, blit) {
      V.tick(t); const k = eio(clamp(lt / d)); farmer2.group.visible = boy.group.visible = false; ramp.visible = false;
      bing.group.visible = true; bing.at(-0.4, 0, 1.2); bing.set({ mood: 'worried', armR: [100, -70], holdR: MAP, v: 'map', armL: [100, -70], lean: Math.sin(t * 1.5) * 8, look: [Math.sin(t) * 0.6, 0.3], blink: blink(t) });
      shoot(V.scene, [bing], V3(0.2, 1.7, 7.2), V3(0, 1.9, 6.4), V3(0, 1.6, -1), V3(0, 2.2, -4), k);
      blit();
      if (t < lo - 0.2) badge('1911 · HIRAM BINGHAM', 540, 260, pop(t, bi - 0.2), 76);
      else sticker('SEARCHING FOR A LOST INCA CITY', 260, pop(t, lo - 0.2), '#B8322D', 64, -0.03);
    } });
    cue(st, 'whoosh'); cue(bi - 0.2, 'ding', { gain: 0.4 }); cue(lo, 'slide', { dur: 0.5, gain: 0.3 }); }

  // 3 · a farmer told him about ruins and, for a little money, showed him the way
  { const st = cut(2), ru = Wd('ruins', 2), mo = Wd('money,', 2);
    add({ id: 'S03', at: st, note: 'outside his adobe house a local farmer points up at the mountain: "Ruins — up there!"; Bingham hands him a coin; they shake on it; FOR A LITTLE MONEY…', draw(lt, d, t, blit) {
      V.tick(t); const k = eio(clamp(lt / d)); boy.group.visible = false; ramp.visible = false; const paid = t > mo;
      bing.group.visible = farmer2.group.visible = true; bing.at(-0.7, 0, 1.0); farmer2.at(0.7, 0, 1.0);
      bing.set({ mood: 'happy', armR: [90, 0], holdR: paid ? null : COIN, v: paid ? 'n' : 'c', blink: blink(t) });
      farmer2.set({ mood: paid ? 'laugh' : 'sly', armR: t < mo - 0.6 ? [160, -20] : [90, 0], holdR: paid ? COIN : null, v: paid ? 'c' : 'n', flip: true, talk: talk(t, t > ru - 0.2 && t < ru + 0.8), blink: blink(t, 1) });
      shoot(V.scene, [bing, farmer2], V3(0.1, 1.7, 6.4), V3(0, 1.8, 5.6), V3(0, 1.5, -0.5), null, k);
      blit();
      if (t > ru - 0.2 && t < mo - 0.3) bubble('Ruins?', 'Up there!', 640, 520, pop(t, ru - 0.2), [60, 170], 60);
      if (t > mo - 0.3) sticker('FOR A LITTLE MONEY…', 260, pop(t, mo - 0.3), '#E2A020', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(ru - 0.2, 'pop'); cue(mo, 'ding', { gain: 0.6 }); }

  // 4 · they climbed a steep, slippery slope through the jungle
  { const st = cut(3), sl = Wd('slippery', 3);
    add({ id: 'S04', at: st, note: 'a steep muddy slope through jungle trees: the farmer climbs ahead easily; Bingham slips, flails and grabs on; STEEP & SLIPPERY!', draw(lt, d, t, blit) {
      V.tick(t); const k = eio(clamp(lt / d)); boy.group.visible = false; ramp.visible = true; const up = clamp(lt / d);
      const h = (z) => Math.max(0, (-z + 1) * Math.tan(0.32)); farmer2.group.visible = bing.group.visible = true;
      const zf = lerp(0, -3, up), zb = lerp(1, -1.5, up) + (t > sl && t < sl + 0.6 ? 0.4 * Math.sin((t - sl) * 5) : 0);
      farmer2.at(0.4, h(zf) - 0.05, zf); farmer2.set({ mood: 'happy', legs: 'walk', phase: t * 6, armL: [40, 0], blink: blink(t) });
      bing.at(-0.3, h(zb) - 0.05, zb); bing.set({ mood: t > sl ? 'shock' : 'tired', legs: t > sl && t < sl + 0.6 ? 'jump' : 'walk', phase: t * 6, lean: t > sl && t < sl + 0.6 ? 20 * Math.sin(t * 14) : 8, armL: t > sl ? [150, 40] : [60, 30], armR: t > sl ? [150, 40] : [60, 30], sweat: 1, blink: blink(t, 1) });
      shoot(V.scene, [farmer2, bing], V3(1.6, 2.6, 6.0 + lerp(0, -2, up)), V3(1.4, 3.2, 5.0 + lerp(0, -2, up)), V3(0, 1.6, lerp(0, -2.5, up)), null, k);
      blit();
      if (t > sl - 0.3) sticker('STEEP & SLIPPERY!', 260, pop(t, sl - 0.3), '#8A5A34', 88, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.2 + i * 0.5, 'tock', { gain: 0.3 }); cue(sl, 'boing', { gain: 0.6 }); }

  // 5 · near the top a local boy led him to the ruins
  { const st = cut(4), bo = Wd('boy', 4), ru = Wd('ruins.', 4);
    add({ id: 'S05', at: st, note: 'at the top, a little local boy waves and leads the puffing explorer by the hand towards the stone ruins of Machu Picchu; A LOCAL BOY SHOWED HIM', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); const w = clamp((t - bo) / 1.6);
      aBoy.group.visible = aBing.group.visible = true; aBoy.at(lerp(0.4, 0.2, w), 0, lerp(2.4, 0.4, w)); aBing.at(lerp(-0.4, -0.5, w), 0, lerp(2.8, 0.9, w));
      aBoy.set({ mood: 'laugh', legs: w > 0 && w < 1 ? 'walk' : 'stand', phase: t * 7, armL: t < bo ? [160, 20] : [60, 0], armR: [80, -10], blink: blink(t) });
      aBing.set({ mood: t > ru ? 'shock' : 'tired', legs: w > 0 && w < 1 ? 'walk' : 'stand', phase: t * 7, armR: [80, -10], sweat: 1, blink: blink(t, 1) });
      shoot(A.scene, [aBoy, aBing], V3(0.3, 1.6, 8.0), V3(0.1, 2.0, 6.2), V3(0, 1.6, -3), V3(0, 2.0, -8), k, LOOKS.wide, 12);
      blit();
      if (t > bo - 0.2) sticker('A LOCAL BOY SHOWED HIM', 260, pop(t, bo - 0.2), '#3C6FB6', 78, -0.03);
    } });
    cue(st, 'whoosh'); cue(bo - 0.2, 'pop'); for (let i = 0; i < 4; i++) cue(bo + 0.2 + i * 0.4, 'tock', { gain: 0.3 }); cue(ru, 'sparkle', { dur: 1.2 }); }

  // 6 · families were already living there, farming the Inca terraces
  { const st = cut(5), fa = Wd('families', 5), te = Wd('terraces.', 5);
    add({ id: 'S06', at: st, note: 'on the green Inca terraces a family is busy farming — they wave hello to the stunned explorer; FAMILIES ALREADY LIVED THERE!', draw(lt, d, t, blit) {
      Tz.tick(t); const k = eio(clamp(lt / d)); farmer.group.visible = false;
      fams.forEach((p, i) => { p.at(-1.2 + i * 1.2, i === 1 ? 0.55 : 0, i === 1 ? -1.6 : 0.6); const dig = Math.abs(Math.sin(t * 5 + i)); p.set({ mood: 'laugh', armR: t > fa + 0.4 ? [150 + Math.sin(t * 8 + i) * 12, 20] : [60 + dig * 60, -20], holdR: t > fa + 0.4 ? null : SPADE, v: t > fa + 0.4 ? 'w' : 's', blink: blink(t, i) }); });
      tBing.at(1.9, 0, 1.6); tBing.set({ mood: 'shock', armL: [150, 40], armR: [150, 40], sweat: 1, blink: 0, flip: true });
      shoot(Tz.scene, [...fams, tBing], V3(0.4, 1.9, 7.4), V3(0.2, 2.3, 6.6), V3(0.3, 1.6, -1), null, k);
      blit();
      if (t > fa - 0.2) sticker('FAMILIES ALREADY LIVED THERE!', 260, pop(t, fa - 0.2), '#2E7D4A', 70, -0.03);
    } });
    cue(st, 'whoosh'); cue(fa - 0.2, 'pop'); cue(te, 'ding', { gain: 0.5 }); }

  // 7 · Bingham made it famous, but the locals knew all along
  { const st = cut(6), fa = Wd('famous', 6), kn = Wd('known', 6);
    add({ id: 'S07', at: st, note: 'a glossy magazine spins in: THE LOST CITY OF THE INCAS!; then it drops away to show two locals and the boy shrugging and smiling: "We knew!"; THE LOCALS KNEW ALL ALONG', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); const sp = seg(t, fa - 0.6, fa), away = eio(seg(t, kn - 0.8, kn - 0.3));
      magF.visible = sp > 0 && away < 1; magF.position.set(0, lerp(2.2, -4, away), lerp(-6, 2.2, eo(sp))); magF.rotation.z = (1 - eo(sp)) * 10;
      [aBoy, ...aLocals].forEach((p, i) => { p.group.visible = true; p.at(-1.0 + i * 1.0, 0, 1.0); p.set({ mood: 'laugh', armL: [60, 90], armR: [60, 90], blink: blink(t, i) }); });
      shoot(A.scene, [aBoy, ...aLocals], V3(0.2, 1.8, 7.0), V3(0, 1.9, 6.4), V3(0, 1.8, -2), null, k);
      blit();
      if (t > kn - 0.3) { bubble('We knew!', null, 540, 520, pop(t, kn - 0.3), [-40, 160], 72); sticker('THE LOCALS KNEW ALL ALONG', 1560, pop(t, kn - 0.1), '#B8322D', 70, -0.03); }
    } });
    cue(st, 'whoosh'); cue(fa - 0.6, 'whoosh'); cue(fa, 'slam', { gain: 0.7 }); cue(kn - 0.3, 'pop'); cue(kn, 'boing', { gain: 0.4 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip and a llama in front of Machu Picchu; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false)); gL.position.set(1.4, Math.abs(Math.sin(t * 6)) * 0.05, -0.4);
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
