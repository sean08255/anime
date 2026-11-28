// CHINA (Paper Diorama). 5 time zones wide, 1 clock → far-west sunrise near 10 am → Great Wall 20,000+ km →
// paper, printing, compass → the twist → you can't see the Wall from space → CTA with lanterns.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const CN = (i) => ({ body: ['#D2312E', '#3C6FB6', '#F2C230', '#2E9A5A', '#E58AA0', '#F4EFE4'][i % 6], pattern: ['plain', 'vest', 'stripes', 'plain', 'check', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['none', 'cap', 'bun', 'beanie', 'bow', 'none'][i % 6], hatCol: ['#1F1C1C', '#D2312E', '#1F1C1C', '#3C6FB6', '#D2312E', '#1F1C1C'][i % 6] });
const SCHOLAR = { body: '#3C6FB6', pattern: 'vest', patCol: '#E2B33C', hat: 'tophat', hatCol: '#1F1C1C', extra: ['mustache'] };
const ASTRO = { body: '#F4EFE4', pattern: 'vest', patCol: '#C8CDD4', hat: 'none', neck: 'collar', neckCol: '#D2312E' };
const SLEEPY = { body: '#8A5AA8', pattern: 'stripes', patCol: '#F4EFE4', hat: 'beanie', hatCol: '#3C6FB6' };

// ── drawings ──
const face = (label, col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, 0, 7); g.fill(); g.fillStyle = INK; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.arc(w / 2 + Math.cos(a) * w * 0.33, h / 2 + Math.sin(a) * w * 0.33, k % 3 ? 5 : 10, 0, 7); g.fill(); } if (label) { g.fillStyle = col; g.font = `700 ${w * 0.1}px Caladea`; g.textAlign = 'center'; g.fillText(label, w / 2, h * 0.7); } };
const handD = (len, wd, col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.roundRect(w / 2 - wd / 2, h / 2 - len, wd, len + wd / 2, wd / 2); g.fill(); };
const band = (col) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); };
const sunD = (g, w, h) => { g.fillStyle = '#F2B84A'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.3, 0, 7); g.fill(); g.strokeStyle = '#F2B84A'; g.lineWidth = 12; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38); g.lineTo(w / 2 + Math.cos(a) * w * 0.48, h / 2 + Math.sin(a) * w * 0.48); g.stroke(); } };
const scroll = (g, w, h) => { g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#B8322D'; g.fillRect(0, 0, 18, h); g.fillRect(w - 18, 0, 18, h); g.fillStyle = INK; for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) g.fillRect(w * (0.12 + c * 0.13), h * (0.15 + r * 0.2), w * 0.06, h * 0.08); };
const printD = (g, w, h) => { g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#B8322D'; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { g.beginPath(); g.arc(w * (0.2 + c * 0.2), h * (0.2 + r * 0.2), w * 0.05, 0, 7); g.fill(); } };
const compassD = (g, w, h) => { g.fillStyle = '#8A5A34'; g.fillRect(0, 0, w, h); g.fillStyle = '#C8A060'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, 0, 7); g.fill(); g.fillStyle = INK; ['N', 'E', 'S', 'W'].forEach((l, k) => { const a = -Math.PI / 2 + k * Math.PI / 2; g.font = `700 ${w * 0.1}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l, w / 2 + Math.cos(a) * w * 0.32, h / 2 + Math.sin(a) * w * 0.32); }); };
const spoon = (g, w, h) => { g.fillStyle = '#5A5A62'; g.beginPath(); g.ellipse(w * 0.32, h / 2, w * 0.2, h * 0.3, 0, 0, 7); g.fill(); g.fillRect(w * 0.45, h * 0.44, w * 0.5, h * 0.12); };
const lantern = (g, w, h) => { g.fillStyle = '#E2B33C'; g.fillRect(w * 0.35, 0, w * 0.3, h * 0.1); g.fillRect(w * 0.35, h * 0.86, w * 0.3, h * 0.08); g.fillStyle = '#D2312E'; g.beginPath(); g.ellipse(w / 2, h * 0.48, w * 0.46, h * 0.4, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,20,20,0.5)'; g.lineWidth = 5; for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(w / 2, h * 0.48, Math.abs(k) * w * 0.12 + 2, h * 0.4, 0, 0, 7); g.stroke(); } g.fillStyle = '#E2B33C'; g.fillRect(w * 0.47, h * 0.94, w * 0.06, h * 0.06); };
const earthD = (g, w, h) => { g.fillStyle = '#3C7AC8'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill(); g.fillStyle = '#6FA552'; [[0.3, 0.35, 0.16, 0.1], [0.62, 0.3, 0.2, 0.12], [0.55, 0.6, 0.12, 0.16], [0.28, 0.65, 0.1, 0.08]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(w * x, h * y, w * a, h * b, 0.4, 0, 7); g.fill(); }); g.fillStyle = 'rgba(255,255,255,0.7)'; [[0.4, 0.2, 0.2, 0.03], [0.6, 0.75, 0.25, 0.03], [0.25, 0.5, 0.12, 0.025]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7); g.fill(); }); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };
const clock = (scene, x, y, z, size, label, col) => { const f = centred(F(face(label, col), 300, 300, size, { halo: 0.8 })); f.position.set(x, y, z); scene.add(f); const hh = centred(F(handD(70, 16, INK), 40, 200, size * 0.13, { halo: 0, edge: 0, shadow: false, pad: 2 })), mm = centred(F(handD(100, 10, '#B8322D'), 40, 200, size * 0.13, { halo: 0, edge: 0, shadow: false, pad: 2 })); hh.position.set(x, y, z + 0.02); mm.position.set(x, y, z + 0.03); scene.add(hh, mm); return { f, hh, mm, set(hr, mn) { hh.rotation.z = -((hr % 12) + mn / 60) / 12 * Math.PI * 2; mm.rotation.z = -mn / 60 * Math.PI * 2; } }; };

function wall(scene) { const segs = [], towers = []; for (let k = 0; k < 44; k++) { const x = Math.sin(k * 0.22) * 4.5 + (k - 22) * 0.12, z = -2 - k * 0.42, y = Math.max(0, Math.sin(k * 0.3) * 0.9 + 0.4); const x2 = Math.sin((k + 1) * 0.22) * 4.5 + (k - 21) * 0.12, z2 = -2 - (k + 1) * 0.42; const len = Math.hypot(x2 - x, z2 - z); const b = new THREE.Group(); box(len + 0.05, 0.6, 0.45, '#B8A88A', 0, 0.3, 0, b); for (let c = 0; c < 3; c++) box(0.14, 0.16, 0.47, '#A8987A', -len / 2 + 0.15 + c * len / 3, 0.68, 0, b); box(len + 0.05, y + 0.02, 0.5, '#7EA860', 0, -y / 2, 0, b); b.position.set((x + x2) / 2, y, (z + z2) / 2); b.rotation.y = -Math.atan2(z2 - z, x2 - x); scene.add(b); segs.push(b);
    if (k % 8 === 4) { const t = new THREE.Group(); box(0.8, 1.2, 0.8, '#B8A88A', 0, 0.6, 0, t); const roof = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.5, 4), PA.cardMat('#B8322D')); roof.rotation.y = Math.PI / 4; roof.position.y = 1.45; roof.castShadow = true; t.add(roof); t.position.set(x, y, z); scene.add(t); towers.push({ t, k }); } } return { segs, towers }; }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // C: the Great Wall
  const C = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#7EA860', hills: ['#6FA552', '#5E9A44', '#4E8A3C', '#8E9AB0'], trees: { n: 10, kind: 'tree', cols: ['#4E8A3C'], x: [-12, 12], z: [-6, -22] }, bushes: 6 });
  const GW = wall(C.scene);
  const hikers = [0, 3].map((i) => { const p = person(CN(i)); C.scene.add(p.group); return p; });
  // F: orbit
  const O = stage(E, { sky: ['#0E1030', '#1E2050'], light: 'night', sunCol: null, stars: true, ground: '#2A2A3A', hills: null, trees: null, bushes: 0, clouds: null }); O.floor.visible = false;
  const earth = centred(F(earthD, 600, 600, 16, { halo: 1.4, shadow: false })); earth.position.set(0, -6, -14); O.scene.add(earth);
  const win = F((g, w, h) => { g.fillStyle = '#C8CDD4'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, 80); g.fill(); }, 1000, 1400, 7, { halo: 0, edge: 0, shadow: false, pad: 2 }); win.position.set(0, -4.6, 0.2); win.scale.setScalar(0.62); O.scene.add(win);
  const astro = person(ASTRO); O.scene.add(astro.group);
  // G: CTA — lanterns over the wall
  const G = stage(E, { sky: ['#F4A27A', '#FBE0B8'], light: 'sunset', ground: '#7EA860', hills: ['#6FA552', '#5E9A44', '#4E8A3C', '#8E7AA8'], trees: null, bushes: 0 });
  const GW2 = wall(G.scene);
  const lan = [-1.6, -0.5, 0.6, 1.7].map((x, i) => { const l = F(lantern, 200, 260, 0.55, { halo: 0.6 }); l.position.set(x, 2.9 - (i % 2) * 0.2, 0.2); G.scene.add(l); return l; });
  const friends = [0, 2, 4].map((i) => { const p = person(CN(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const BINO = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#2A2A33'; g.strokeStyle = INK; g.lineWidth = 5; [-22, 22].forEach((dx) => { g.beginPath(); g.roundRect(dx - 16, -30, 32, 56, 8); g.fill(); g.stroke(); }); g.fillRect(-8, -14, 16, 14); g.restore(); };
  const MIC = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#5A5A62'; g.fillRect(-5, -10, 10, 60); g.fillStyle = '#2A2A33'; g.beginPath(); g.arc(0, -22, 18, 0, 7); g.fill(); g.restore(); };
  // the launch pad
  const LP = stage(E, { sky: ['#7DB5E0', '#F6E2BE'], ground: '#C9A46A', hills: ['#B8945A', '#A8844A', null, '#9AA4B8'], trees: null, bushes: 3 });
  const rocket = new THREE.Group(); cyl(0.55, 5.0, '#F4EFE4', 0, 2.5, 0, rocket); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.4, 20), PA.cardMat('#D2312E')); nose.position.y = 5.7; nose.castShadow = true; rocket.add(nose); [0, 1, 2, 3].forEach((k) => { const f = box(0.08, 1.1, 0.7, '#D2312E', Math.cos(k * Math.PI / 2) * 0.6, 0.55, Math.sin(k * Math.PI / 2) * 0.6, rocket); f.rotation.y = -k * Math.PI / 2; }); box(1.0, 0.25, 0.04, '#D2312E', 0, 3.6, 0.55, rocket);
  LP.scene.add(rocket); rocket.position.set(0, 0, -3); box(0.4, 7, 0.4, '#8E8A84', -1.6, 3.5, -3, LP.scene);
  const smoke = Array.from({ length: 10 }, () => { const c = F(D.cloud('#F4EFE4'), 400, 200, 2.2, { halo: 0.8, shadow: false }); c.mesh.geometry.center(); LP.scene.add(c); return c; });
  const flame = F((g, w, h) => { g.fillStyle = '#F2A23A'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w / 2, h * 1.4, w, 0); g.fill(); g.fillStyle = '#F2D37A'; g.beginPath(); g.moveTo(w * 0.25, 0); g.quadraticCurveTo(w / 2, h * 0.9, w * 0.75, 0); g.fill(); }, 200, 300, 0.9, { halo: 0, edge: 0, shadow: false }); flame.mesh.geometry.center(); LP.scene.add(flame);
  const crowdLP = [0, 1, 2].map((i) => { const p = person(CN(i)); LP.scene.add(p.group); return p; });
  // the press room back on Earth
  const PR = room(E, { wall: '#D2312E', floor: '#8A5A34' }); PR.put(F(D.sign('SHENZHOU 5 · 2003', { bg: '#E2B33C', fg: '#3E2C1E', post: false }), 800, 200, 3.4, { halo: 1 }), 0, 3.4, -3.9);
  const astro2 = person(ASTRO); PR.scene.add(astro2.group); const reporters = [1, 3].map((i) => { const p = person(CN(i)); PR.scene.add(p.group); return p; });
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const gossip = [0, 1, 2].map((i) => { const p = person(CN(i + 2)); C.scene.add(p.group); return p; });

  // 1 · HOOK: the first astronaut looked for the Great Wall from space and couldn't find it
  { const as = Wd('astronaut', 0), fi = Wd('find', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: in orbit, an astronaut floats at a station window with binoculars, scanning the blue-green Earth… and frowns; COULDN\'T FIND IT?!', draw(lt, d, t, blit) {
      O.tick(t); const k = eio(clamp(lt / d)); earth.rotation.z = t * 0.05;
      astro.at(0.3, -3.6 + Math.sin(t * 1.5) * 0.08, 1.2); astro.set({ mood: t > fi - 0.3 ? 'worried' : 'neutral', armR: [110, -80], holdR: BINO, v: 'b', armL: [110, -80], look: [-0.3, 0.6], blink: blink(t) });
      shoot(O.scene, [astro], V3(0.2, -2.6, 6.0), V3(0, -2.8, 5.0), V3(0, -3.0, -6), null, k, LOOKS.field, 5);
      blit();
      if (t < fi - 0.4) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker("…AND COULDN'T FIND IT?!", 260, pop(t, fi - 0.4), '#B8322D', 80, 0.03);
    } });
    cue(0, 'whoosh'); cue(as, 'sparkle', { dur: 1, gain: 0.5 }); cue(fi - 0.4, 'boing', { gain: 0.6 }); }

  // 2 · people said it was the only human-made thing visible from space
  { const st = cut(1), sa = Wd('said', 1), sp = Wd('space.', 1);
    add({ id: 'S02', at: st, note: 'on the Great Wall, three tourists point up at the sky and tell each other the famous "fact"; THE FAMOUS MYTH', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)); hikers.forEach((p) => (p.group.visible = false));
      GW.segs.forEach((s) => { s.visible = true; s.scale.set(1, 1, 1); }); GW.towers.forEach(({ t: tw }) => { tw.visible = true; tw.scale.setScalar(1); });
      gossip.forEach((p, i) => { p.group.visible = true; p.at(-1.0 + i * 1.0, 0, 1.4); p.set({ mood: 'happy', armR: i === 1 ? [160, 0] : [30, 0], talk: talk(t + i, Math.floor(t * 1.2) % 3 === i), blink: blink(t, i) }); });
      shoot(C.scene, gossip, V3(0.2, 1.7, 7.0), V3(0, 2.0, 6.2), V3(0, 1.6, -1), null, k);
      blit();
      if (t > sa) bubble('You can see it', 'from SPACE!', 540, 480, pop(t, sa), [-40, 190], 58);
      if (t > sp - 0.3) sticker('THE FAMOUS MYTH', 1560, pop(t, sp - 0.3), INK, 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(sa, 'pop'); cue(sp - 0.3, 'ding', { gain: 0.4 }); }

  // 3 · it's over 20,000 km long
  { const st = cut(2), tw = Wd('twenty', 2);
    add({ id: 'S03', at: st, note: 'the Great Wall builds itself over the green hills, towers popping up; counter to 21,196 KM; two hikers wave from the top', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)), n = clamp((t - st) / (d * 0.8)) * GW.segs.length; gossip.forEach((p) => (p.group.visible = false));
      GW.segs.forEach((s, i) => { const p = clamp(n - i); s.scale.set(1, Math.max(0.01, eob(p)), 1); s.visible = p > 0; });
      GW.towers.forEach(({ t: tw2, k: kk }) => { const p = clamp(n - kk); tw2.scale.setScalar(Math.max(0.01, eob(p))); tw2.visible = p > 0; });
      hikers.forEach((p, i) => { p.group.visible = true; const s = GW.segs[2 + i * 2]; p.at(s.position.x, s.position.y + 0.6, s.position.z + 0.1); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      shoot(C.scene, hikers, V3(0.5, 3.2, 6.0), V3(0.2, 5.0, 5.0), V3(0, 1.0, -4), V3(0, 0.6, -9), k, LOOKS.wide, 10);
      blit();
      counter(t, tw - 0.3, tw + 1.2, 0, 21196, (n) => `${n.toLocaleString('en-US')} KM LONG`, 260, '#B8322D', 84);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.1 + i * 0.4, 'tock', { gain: 0.3 }); cue(tw - 0.3, 'slide', { dur: 1.2, gain: 0.4 }); }

  // 4 · 2003: Yang Liwei blasted off as China's first astronaut
  { const st = cut(3), bl = Wd('blasted', 3), ya = Wd('Yang', 3);
    add({ id: 'S04', at: st, note: 'a paper rocket on its launch pad; the crowd counts down; it blasts off in a burst of card smoke clouds; 2003 · YANG LIWEI · CHINA\'S FIRST ASTRONAUT', draw(lt, d, t, blit) {
      LP.tick(t); const k = eio(clamp(lt / d)), up = Math.max(0, t - bl) ** 2 * 1.6;
      rocket.position.y = up; flame.visible = t > bl - 0.3; flame.position.set(0, up - 0.5, -2.95); flame.scale.set(1, 1 + Math.sin(t * 30) * 0.15, 1);
      smoke.forEach((c, i) => { const a = clamp((t - bl + 0.3 - i * 0.08) / 1.6); c.visible = a > 0; c.position.set((i % 2 ? 1 : -1) * (0.6 + a * 2.6 + (i % 3) * 0.4), 0.6 + (i % 3) * 0.4, -2.6 + (i % 4) * 0.3); c.scale.setScalar(0.4 + a * 1.0); });
      crowdLP.forEach((p, i) => { p.at(-1.2 + i * 1.2, 0, 3.0); p.set({ mood: t > bl ? 'laugh' : 'happy', armL: t > bl ? [150, 20] : [30, 0], armR: t > bl ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(LP.scene, crowdLP, V3(0.2, 2.2, 10.0), V3(0, 3.6, 9.4), V3(0, 3.0, -3), V3(0, 3.0 + up * 0.6, -3), k, LOOKS.wide, 13);
      blit();
      if (t < ya - 0.2) badge('2003 · SHENZHOU 5', 540, 260, pop(lt, 0.1), 80);
      else sticker("YANG LIWEI: CHINA'S 1ST ASTRONAUT", 260, pop(t, ya - 0.2), '#B8322D', 62, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + 0.2 + i * 0.6, 'tock', { gain: 0.5 }); cue(bl - 0.2, 'slam', { gain: 0.8 }); cue(bl, 'slide', { dur: 2.4, gain: 0.6 }); }

  // 5 · he looked down at his country, searching for the Wall
  { const st = cut(4), se = Wd('searching', 4);
    add({ id: 'S05', at: st, note: 'in orbit: the astronaut presses against the window, binoculars sweeping left and right over the paper Earth; SEARCHING…', draw(lt, d, t, blit) {
      O.tick(t); const k = eio(clamp(lt / d)); earth.rotation.z = t * 0.05;
      astro.at(0.3, -3.6 + Math.sin(t * 1.5) * 0.08, 1.2); astro.set({ mood: 'worried', armR: [110, -80], holdR: BINO, v: 'b', armL: [110, -80], look: [Math.sin(t * 2.5) * 0.8, 0.6], lean: Math.sin(t * 2.5) * 8, blink: 0 });
      shoot(O.scene, [astro], V3(-0.4, -2.6, 6.0), V3(0.2, -2.7, 5.4), V3(0, -2.8, -6), null, k, LOOKS.field, 5);
      blit();
      if (t > se - 0.2) sticker('SEARCHING…', 260, pop(t, se - 0.2), INK, 96, -0.03);
    } });
    cue(st, 'whoosh'); cue(se - 0.2, 'slide', { dur: 1, gain: 0.3 }); }

  // 6 · back on Earth he said: I didn't see it
  { const st = cut(5), di = Wd("didn't", 5);
    add({ id: 'S06', at: st, note: 'back on Earth at a press conference: the astronaut shrugs into the microphone: "I didn\'t see it."; reporters gasp', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      astro2.at(0, 0, -1.2); astro2.set({ mood: t > di ? 'happy' : 'neutral', armR: [100, -60], holdR: MIC, v: 'm', armL: t > di ? [60, 90] : [20, 0], talk: talk(t, t > di - 0.3 && t < di + 1), blink: blink(t) });
      reporters.forEach((p, i) => { p.at(i ? 1.2 : -1.2, 0, 0.6); p.set({ mood: t > di + 0.3 ? 'shock' : 'neutral', armL: t > di + 0.3 ? [150, 40] : [20, 0], blink: blink(t, i) }); });
      shoot(PR.scene, [astro2, ...reporters], V3(0.1, 1.9, 6.2), V3(0, 1.9, 5.4), V3(0, 1.6, -1), null, k);
      blit();
      if (t > di - 0.2) bubble('"I didn\'t', 'see it."', 540, 440, pop(t, di - 0.2), [-40, 190], 66);
    } });
    cue(st, 'whoosh'); cue(di - 0.2, 'pop'); cue(di + 0.4, 'boing', { gain: 0.5 }); }

  // 7 · long, but only a few metres wide and the same colour as the land
  { const st = cut(6), wi = Wd('wide,', 6), co = Wd('colour', 6);
    add({ id: 'S07', at: st, note: 'the camera rises higher and higher straight above the Great Wall: it shrinks into a thin pale line that blends into the hills until you can barely see it; ONLY A FEW METRES WIDE · SAME COLOUR AS THE LAND', draw(lt, d, t, blit) {
      C.tick(t); const up = eio(seg(t, st + 0.2, st + d)); hikers.forEach((p) => (p.group.visible = false)); gossip.forEach((p) => (p.group.visible = false));
      GW.segs.forEach((s) => { s.visible = true; s.scale.set(1, 1, 1); }); GW.towers.forEach(({ t: tw }) => { tw.visible = true; tw.scale.setScalar(1); });
      shoot(C.scene, [], V3(0, 4, 4), V3(0, 40, -9.5), V3(0, 0, -8), V3(0, 0, -10), up, LOOKS.wide, lerp(10, 40, up));
      blit();
      if (t < co - 0.3) { if (t > wi - 0.3) sticker('ONLY A FEW METRES WIDE', 260, pop(t, wi - 0.3), INK, 76, -0.03); }
      else sticker('…AND THE SAME COLOUR AS THE LAND', 260, pop(t, co - 0.3), '#2E7D4A', 60, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 4, gain: 0.4 }); cue(co - 0.3, 'pop'); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip under red paper lanterns on the Great Wall at sunset; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false)); lan.forEach((l, i) => (l.rotation.z = Math.sin(t * 2 + i) * 0.1));
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
