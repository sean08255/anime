// CHINA (Paper Diorama). 5 time zones wide, 1 clock → far-west sunrise near 10 am → Great Wall 20,000+ km →
// paper, printing, compass → the twist → you can't see the Wall from space → CTA with lanterns.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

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

  // A: five clocks on five coloured time-zone bands
  const A = room(E, { wall: '#F4E6C8', floor: '#E9DCC0' });
  const ZC = ['#D96C4A', '#E2A05A', '#E8C26A', '#7EB06A', '#5E9AC8'];
  ZC.forEach((c, i) => { const b = F(band(c), 200, 600, 1.05, { halo: 0, edge: 0, shadow: false, pad: 2 }); b.rotation.x = -Math.PI / 2; b.position.set(-1.6 + i * 0.8, 0.01, 1.5); b.scale.x = 0.8 / 1.05; A.scene.add(b); });
  const clocks = ZC.map((c, i) => { const st2 = box(0.06, 2.1, 0.06, '#7A4A2C', -1.6 + i * 0.8, 1.05, -1.0, A.scene); return clock(A.scene, -1.6 + i * 0.8, 2.5, -1.0, 0.72, '', c); });
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: the far west before dawn
  const B = stage(E, { sky: ['#2A2E5A', '#C88A8A'], light: 'night', sunCol: null, stars: true, ground: '#9A8A6A', hills: ['#6A5A5A', '#5A4A5A', '#4A3E5A', null], peaks: [[-10, -40, 30, 22, '#5A5A7A', 0.3], [14, -46, 34, 26, '#4E4E6E', 0.35]], trees: null, bushes: 0, clouds: null });
  const sun = centred(F(sunD, 300, 300, 3.4, { halo: 0, edge: 6, shadow: false })); sun.position.set(2, 0, -36); B.scene.add(sun);
  const bClock = clock(B.scene, 1.2, 1.9, -1.2, 1.0, '', '#D96C4A'); box(0.06, 1.4, 0.06, '#7A4A2C', 1.2, 0.7, -1.25, B.scene);
  const sleepy = person(SLEEPY); B.scene.add(sleepy.group);
  // C: the Great Wall
  const C = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#7EA860', hills: ['#6FA552', '#5E9A44', '#4E8A3C', '#8E9AB0'], trees: { n: 10, kind: 'tree', cols: ['#4E8A3C'], x: [-12, 12], z: [-6, -22] }, bushes: 6 });
  const GW = wall(C.scene);
  const hikers = [0, 3].map((i) => { const p = person(CN(i)); C.scene.add(p.group); return p; });
  // D: the scholar's desk
  const Dk = room(E, { wall: '#E9D8B8', floor: '#A8794E', beams: '#7A4A2C' }); box(3.0, 0.9, 1.2, '#7A4A2C', 0, 0.45, -1.5, Dk.scene);
  const scr = F(scroll, 600, 300, 1.4, { halo: 0.6, edge: 4, shadow: false }); scr.rotation.x = -Math.PI / 2 + 0.02; scr.position.set(-0.7, 0.92, -0.95); Dk.scene.add(scr);
  const prn = F(printD, 300, 300, 0.6, { halo: 0.4, edge: 4, shadow: false }); prn.rotation.x = -Math.PI / 2 + 0.02; prn.position.set(0.55, 0.92, -1.25); Dk.scene.add(prn);
  const block = box(0.5, 0.25, 0.5, '#8A5A34', 0.55, 1.6, -1.5, Dk.scene);
  const cmp = F(compassD, 300, 300, 0.7, { halo: 0.4, edge: 4, shadow: false }); cmp.rotation.x = -Math.PI / 2 + 0.02; cmp.position.set(1.3, 0.92, -1.3); Dk.scene.add(cmp);
  const sp = centred(F(spoon, 200, 80, 0.36, { halo: 0, edge: 3, shadow: false })); sp.rotation.x = -Math.PI / 2; sp.position.set(1.3, 0.96, -1.65); Dk.scene.add(sp);
  const scholar = person(SCHOLAR); Dk.scene.add(scholar.group);
  // E: re-hook
  const R = room(E, { wall: '#D2312E', floor: '#E9DCC0' }); const ray = centred(F(rays('#D2312E', '#E2B33C'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  // F: orbit
  const O = stage(E, { sky: ['#0E1030', '#1E2050'], light: 'night', sunCol: null, stars: true, ground: '#2A2A3A', hills: null, trees: null, bushes: 0, clouds: null }); O.floor.visible = false;
  const earth = centred(F(earthD, 600, 600, 16, { halo: 1.4, shadow: false })); earth.position.set(0, -6, -14); O.scene.add(earth);
  const win = F((g, w, h) => { g.fillStyle = '#C8CDD4'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, 80); g.fill(); }, 1000, 1400, 7, { halo: 0, edge: 0, shadow: false, pad: 2 }); win.position.set(0, -4.5, 0); O.scene.add(win);
  const astro = person(ASTRO); O.scene.add(astro.group);
  // G: CTA — lanterns over the wall
  const G = stage(E, { sky: ['#F4A27A', '#FBE0B8'], light: 'sunset', ground: '#7EA860', hills: ['#6FA552', '#5E9A44', '#4E8A3C', '#8E7AA8'], trees: null, bushes: 0 });
  const GW2 = wall(G.scene);
  const lan = [-1.6, -0.5, 0.6, 1.7].map((x, i) => { const l = F(lantern, 200, 260, 0.55, { halo: 0.6 }); l.position.set(x, 2.9 - (i % 2) * 0.2, 0.2); G.scene.add(l); return l; });
  const friends = [0, 2, 4].map((i) => { const p = person(CN(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: 5 time zones, 1 clock
  { const fi = Wd('five', 0), on = Wd('one', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: five coloured time-zone bands across the floor, a clock on a stand in each showing 5, 6, 7, 8, 9 o\'clock; on "one clock" they all spin to 8:00; Pip gasps', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), sp2 = eio(seg(t, on - 0.1, on + 0.6));
      clocks.forEach((c, i) => { const h0 = 5 + i; c.set(lerp(h0, 8 + 12, sp2), lerp(0, 0, sp2) + sp2 * 0); c.f.scale.setScalar(Math.max(0.01, eob(seg(t, 0.1 + i * 0.12, 0.35 + i * 0.12)))); c.hh.scale.copy(c.f.scale); c.mm.scale.copy(c.f.scale); });
      aPip.at(0.2, 0, 1.6); aPip.set(pipSt(t, t > on ? 'shock' : 'happy', { armL: t > fi ? [150, 30] : [20, 0] }));
      shoot(A.scene, [aPip], V3(0.1, 2.1, 10.0), V3(0, 2.1, 9.0), V3(0, 1.9, -0.6), null, k);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > fi - 0.1) sticker('5 TIME ZONES WIDE', 400, pop(t, fi - 0.1), '#3C6FB6', 80, 0.03);
      if (t > on - 0.1) sticker('…BUT 1 CLOCK!', 1530, pop(t, on - 0.1), '#B8322D', 96, -0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); for (let i = 0; i < 5; i++) cue(0.1 + i * 0.12, 'pop', { gain: 0.3 }); cue(fi - 0.1, 'ding', { gain: 0.5 }); cue(on - 0.1, 'zip', { gain: 0.6 }); cue(on + 0.6, 'tock', { gain: 0.8 }); }

  // 2 · in the far west the sun can rise close to 10 am
  { const st = cut(1), we = Wd('west,', 1), te = Wd('ten', 1);
    add({ id: 'S02', at: st, note: 'far west, still dark: the clock reads 9:50 but a sleepy local yawns; only now the sun peeks over the mountains; SUNRISE ~10 AM', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)), rise = eio(seg(t, te - 0.8, te + 0.8));
      bClock.set(9, 50); sun.position.y = lerp(-2, 8, rise);
      sleepy.at(-0.15, 0, -0.2); sleepy.set({ mood: rise > 0.5 ? 'shock' : 'tired', talk: rise < 0.4 ? Math.abs(Math.sin(t * 2)) * 0.8 : 0, armL: [150, 40], armR: [20, 0], blink: rise < 0.4 ? 1 : 0 });
      shoot(B.scene, [sleepy], V3(0.2, 1.5, 6.6), V3(0, 1.8, 5.8), V3(0.2, 1.6, -2), V3(0.4, 2.2, -8), k);
      ctx.save(); blit(); if (rise < 1) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,70,140,${0.5 * (1 - rise)})`; ctx.fillRect(0, 0, 1080, 1920); } ctx.restore();
      badge('FAR WEST', 540, 240, pop(t, we - 0.2), 84);
      if (t > te - 0.1) sticker('SUNRISE ~10 AM!', 400, pop(t, te - 0.1), '#E2A020', 88, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.5, 'inhale', { dur: 1, gain: 0.5 }); cue(te - 0.1, 'ding', { gain: 0.6 }); }

  // 3 · the Great Wall stretches over 20,000 km
  { const st = cut(2), gr = Wd('Great', 2), tw = Wd('twenty', 2);
    add({ id: 'S03', at: st, note: 'the Great Wall builds itself segment by segment over green hills, red-roofed towers popping up; two hikers on top wave; counter to 20,000+ KM', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)), n = clamp((t - st) / (d * 0.8)) * GW.segs.length;
      GW.segs.forEach((s, i) => { const p = clamp(n - i); s.scale.set(1, Math.max(0.01, eob(p)), 1); s.visible = p > 0; });
      GW.towers.forEach(({ t: tw2, k: kk }) => { const p = clamp(n - kk); tw2.scale.setScalar(Math.max(0.01, eob(p))); tw2.visible = p > 0; });
      hikers.forEach((p, i) => { const s = GW.segs[2 + i * 2]; p.at(s.position.x, s.position.y + 0.6, s.position.z + 0.1); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      shoot(C.scene, hikers, V3(0.5, 3.2, 6.0), V3(0.2, 5.0, 5.0), V3(0, 1.0, -4), V3(0, 0.6, -9), k, LOOKS.wide, 10);
      blit();
      badge('THE GREAT WALL', 540, 240, pop(t, gr - 0.1), 78);
      counter(t, tw - 0.3, tw + 1.2, 0, 21196, (n) => `${n.toLocaleString('en-US')} KM`, 400, '#B8322D', 88);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 10; i++) cue(st + 0.1 + i * 0.3, 'tock', { gain: 0.3 }); cue(tw - 0.3, 'slide', { dur: 1.2, gain: 0.4 }); }

  // 4 · paper, printing and the compass were invented here
  { const st = cut(3), pa = Wd('paper,', 3), pr = Wd('printing', 3), co = Wd('compass', 3);
    add({ id: 'S04', at: st, note: 'a scholar\'s desk: a paper scroll unrolls, a carved block stamps red prints, a spoon compass spins to point south; PAPER · PRINTING · COMPASS', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), ur = eio(seg(t, pa - 0.3, pa + 0.3)), stp = seg(t, pr - 0.1, pr + 0.3), sp2 = seg(t, co - 0.2, co + 1.2);
      scr.scale.set(Math.max(0.01, ur), 1, 1); prn.visible = t > pr + 0.05; block.position.y = 1.6 - Math.sin(stp * Math.PI) * 0.55;
      sp.rotation.z = (1 - eo(sp2)) * 12 + Math.PI / 2;
      scholar.at(-0.2, 0, -2.4); scholar.set({ mood: t > co ? 'proud' : 'happy', armR: [80, -40], armL: [80, -40], blink: blink(t) });
      shoot(Dk.scene, [scholar], V3(0.2, 2.6, 3.4), V3(0, 2.5, 2.8), V3(0.2, 1.1, -1.4), null, k, LOOKS.close);
      blit();
      if (t > pa - 0.1) sticker('PAPER', 260, pop(t, pa - 0.1), '#B8322D', 84, -0.05);
      if (t > pr - 0.1) sticker('PRINTING', 400, pop(t, pr - 0.1), '#3C6FB6', 84, 0.04);
      if (t > co - 0.1) sticker('THE COMPASS', 540, pop(t, co - 0.1), '#2E7D4A', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(pa - 0.3, 'slide', { dur: 0.6, gain: 0.5 }); cue(pr + 0.1, 'stamp', { gain: 0.8 }); cue(co - 0.2, 'zip', { gain: 0.5 }); }

  // 5 · RE-HOOK
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: spinning red and gold rays; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · you can't see the Great Wall from space with your own eyes
  { const st = cut(5), my = Wd('myth,', 5), sp3 = Wd('space', 5);
    add({ id: 'S06', at: st, note: 'ORBIT: an astronaut floats at a station window, squinting down at the blue-green Earth — no wall in sight; MYTH! stamp; TOO THIN TO SEE', draw(lt, d, t, blit) {
      O.tick(t); const k = eio(clamp(lt / d));
      earth.rotation.z = t * 0.05;
      astro.at(0.4, -3.6 + Math.sin(t * 1.5) * 0.08, 1.2); astro.set({ mood: t > sp3 ? 'worried' : 'neutral', armR: [150, 60], armL: [40, 0], look: [-0.4, 0.5], blink: blink(t) });
      shoot(O.scene, [astro], V3(0.2, -2.6, 6.0), V3(0, -2.8, 5.0), V3(0, -3.0, -6), null, k, LOOKS.field, 5);
      blit();
      if (t > my - 0.1) sticker('MYTH!', 300, pop(t, my - 0.1), '#B8322D', 120, -0.06);
      if (t > sp3) sticker("CAN'T SEE IT FROM SPACE", 1530, pop(t, sp3), INK, 70, 0.03);
    } });
    cue(st, 'whoosh'); cue(my - 0.1, 'stamp', { gain: 0.9 }); cue(sp3, 'boing', { gain: 0.4 }); }

  // 7 · CTA
  { const st = cut(6), co = Wd('country', 6), cm = Wd('comments.', 6);
    add({ id: 'S07', at: st, note: 'CTA: red paper lanterns sway over the Great Wall at sunset; three friends and Pip wave', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      lan.forEach((l, i) => (l.rotation.z = Math.sin(t * 2 + i) * 0.1));
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.2 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 1.2); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.0, 6.6), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
