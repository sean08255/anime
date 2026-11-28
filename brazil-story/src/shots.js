// BRAZIL (Paper Diorama). Touches every South American country but two → Chile & Ecuador → the Amazon → #1 coffee
// for 100+ years → the twist → Brasília built in under 4 years → shaped like an airplane → CTA in Rio.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const BR = (i) => ({ body: ['#2E9A5A', '#F2C230', '#3C6FB6', '#D96C4A', '#F4EFE4', '#E58AA0'][i % 6], pattern: ['plain', 'stripes', 'check', 'plain', 'vest', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['cap', 'none', 'boater', 'bun', 'none', 'flower'][i % 6], hatCol: ['#2E9A5A', '#3E2C1E', '#E9C77A', '#3E2C1E', '#3E2C1E', '#F2C230'][i % 6] });
const FARM = { body: '#F4EFE4', pattern: 'apron', patCol: '#8A5A34', hat: 'boater', hatCol: '#D9B26A', band: '#2E9A5A', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache'] };
const BUILD = (i) => ({ body: ['#F28A2E', '#3C6FB6', '#7A9A4A'][i % 3], pattern: 'overalls', patCol: '#3E5F8A', hat: 'cap', hatCol: '#F2C230' });
const CUP = (g, x, y) => { PROPS.cup(g, x, y); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 6; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - 14 + k * 14, y - 80); g.quadraticCurveTo(x - 24 + k * 14, y - 105, x - 12 + k * 14, y - 125); g.stroke(); } };
const BASKET = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#B8923F'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-50, -30); g.lineTo(50, -30); g.lineTo(38, 36); g.lineTo(-38, 36); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#D2312E'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(-30 + k * 15, -32, 9, 0, 7); g.fill(); } g.restore(); };

// ── map geometry (lon, lat) → px ──
const SA = [[-77, 8], [-72, 12], [-62, 10.7], [-60, 8], [-52, 5], [-50, 1], [-44, -2.5], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -39], [-65, -42], [-65, -47], [-68, -51], [-69, -55], [-72, -54], [-75, -50], [-74, -44], [-73, -37], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, -2], [-80, 1], [-77, 8]];
const BRZ = [[-60, 5], [-52, 4], [-50, 1], [-44, -2.5], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -33.7], [-57, -30], [-54, -26], [-58, -23], [-58, -17], [-61, -14], [-65, -11], [-70, -11], [-73, -8], [-70, -4], [-70, 1], [-67, 2], [-64, 4], [-60, 5]];
const NB = [['VENEZUELA', -66, 7], ['GUYANA', -59, 5.5], ['SURINAME', -56, 4], ['COLOMBIA', -73, 3], ['PERU', -75, -10], ['BOLIVIA', -64, -17], ['PARAGUAY', -58, -23], ['ARGENTINA', -65, -35], ['URUGUAY', -56, -33], ['FR. GUIANA', -53, 3.5]];
const NO = [['ECUADOR', -78, -1.5], ['CHILE', -71, -30]];
const MW = 700, MH = 900, px = (lon, lat) => [(lon + 84) / 52 * MW, (14 - lat) / 72 * MH];
const poly = (pts, col) => (g) => { g.fillStyle = col; g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); };
const mapCard = (g, w, h) => { g.fillStyle = '#9DC8D8'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.25)'; for (let y = 30; y < h; y += 60) g.fillRect(0, y, w, 3); poly(SA, '#E9DCC0')(g); g.strokeStyle = 'rgba(120,90,60,0.6)'; g.lineWidth = 3; g.setLineDash([8, 6]); [[[-67, 2], [-73, 12]], [[-70, -11], [-70, -18]], [[-58, -23], [-62, -22]], [[-73, -8], [-78, -3]], [[-69, -18], [-68, -22]], [[-62, -22], [-66, -22]]].forEach(([a, b]) => { g.beginPath(); g.moveTo(...px(...a)); g.lineTo(...px(...b)); g.stroke(); }); g.setLineDash([]); };
const brazilCut = (g, w, h) => poly(BRZ, '#3E9A4A')(g);
const mark = (ok) => (g, w, h) => { g.fillStyle = ok ? '#2E9A5A' : '#D2312E'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, 7); g.fill(); g.strokeStyle = '#FBF3E2'; g.lineWidth = w * 0.12; g.lineCap = 'round'; g.beginPath(); if (ok) { g.moveTo(w * 0.28, h * 0.52); g.lineTo(w * 0.44, h * 0.68); g.lineTo(w * 0.72, h * 0.34); } else { g.moveTo(w * 0.32, h * 0.32); g.lineTo(w * 0.68, h * 0.68); g.moveTo(w * 0.68, h * 0.32); g.lineTo(w * 0.32, h * 0.68); } g.stroke(); };
// ── other drawings ──
const jungle = (seed, dark) => (g, w, h) => { const cols = dark ? ['#2E6A34', '#3E7A3C', '#245A2C'] : ['#4E9A3C', '#5EAE48', '#3E8A34']; for (let k = 0; k < 14; k++) { const x = rnd(k + seed) * w, r = 50 + rnd(k * 3 + seed) * 70; g.fillStyle = '#6A4028'; g.fillRect(x - 8, h * 0.5, 16, h * 0.5); g.fillStyle = cols[k % 3]; g.beginPath(); g.arc(x, h * 0.45 - rnd(k * 7 + seed) * h * 0.2, r, 0, 7); g.fill(); } g.fillStyle = cols[1]; g.fillRect(0, h * 0.62, w, h * 0.38); for (let k = 0; k < 10; k++) { g.fillStyle = cols[(k + 1) % 3]; g.save(); g.translate(rnd(k * 5 + seed) * w, h * 0.75); g.rotate(-0.8 + rnd(k) * 1.6); g.beginPath(); g.ellipse(0, -40, 18, 60, 0, 0, 7); g.fill(); g.restore(); } };
const toucan = (g, w, h) => { g.fillStyle = '#1F1C1C'; g.beginPath(); g.ellipse(w * 0.4, h * 0.55, w * 0.22, h * 0.3, 0.3, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; g.beginPath(); g.ellipse(w * 0.42, h * 0.34, w * 0.12, h * 0.1, 0, 0, 7); g.fill(); g.fillStyle = '#F28A2E'; g.beginPath(); g.moveTo(w * 0.5, h * 0.28); g.quadraticCurveTo(w * 0.95, h * 0.26, w * 0.98, h * 0.4); g.quadraticCurveTo(w * 0.8, h * 0.42, w * 0.5, h * 0.4); g.fill(); g.fillStyle = '#1F1C1C'; g.beginPath(); g.arc(w * 0.42, h * 0.32, 7, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.fillRect(w * 0.36, h * 0.82, 10, h * 0.15); g.fillRect(w * 0.46, h * 0.82, 10, h * 0.15); };
const coffee = (g, w, h) => { g.fillStyle = '#6A4028'; g.fillRect(w / 2 - 8, h * 0.8, 16, h * 0.2); g.fillStyle = '#3E7A34'; g.beginPath(); g.ellipse(w / 2, h * 0.48, w * 0.44, h * 0.42, 0, 0, 7); g.fill(); g.fillStyle = '#4E9A3C'; for (let k = 0; k < 12; k++) { g.beginPath(); g.ellipse(w * (0.15 + rnd(k) * 0.7), h * (0.15 + rnd(k + 9) * 0.6), 20, 11, rnd(k) * 3, 0, 7); g.fill(); } g.fillStyle = '#D2312E'; for (let k = 0; k < 16; k++) { g.beginPath(); g.arc(w * (0.15 + rnd(k * 3) * 0.7), h * (0.2 + rnd(k * 5) * 0.55), 8, 0, 7); g.fill(); } };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const plan = (g, w, h) => { g.fillStyle = '#C9B48A'; g.fillRect(0, 0, w, h); g.fillStyle = '#4F8FC4'; g.beginPath(); g.ellipse(w * 0.5, h * 0.62, w * 0.47, h * 0.3, 0, -0.1, Math.PI + 0.1); g.fill(); g.fillStyle = '#C9B48A'; g.beginPath(); g.ellipse(w * 0.5, h * 0.56, w * 0.42, h * 0.27, 0, 0, 7); g.fill();
  g.strokeStyle = '#EDE6D6'; g.lineCap = 'round'; g.lineWidth = w * 0.11; g.beginPath(); g.moveTo(w * 0.07, h * 0.24); g.quadraticCurveTo(w * 0.5, h * 0.62, w * 0.93, h * 0.24); g.stroke();
  g.fillStyle = '#EDE6D6'; g.beginPath(); g.moveTo(w * 0.5, h * 0.03); g.lineTo(w * 0.56, h * 0.12); g.lineTo(w * 0.555, h * 0.9); g.lineTo(w * 0.445, h * 0.9); g.lineTo(w * 0.44, h * 0.12); g.closePath(); g.fill(); g.fillRect(w * 0.36, h * 0.82, w * 0.28, h * 0.06);
  g.strokeStyle = '#8E8A84'; g.lineWidth = 8; g.beginPath(); g.moveTo(w * 0.5, h * 0.06); g.lineTo(w * 0.5, h * 0.9); g.moveTo(w * 0.07, h * 0.24); g.quadraticCurveTo(w * 0.5, h * 0.62, w * 0.93, h * 0.24); g.stroke();
  g.fillStyle = '#B8AE98'; for (let k = 0; k < 18; k++) { const a = k / 17, x = lerp(w * 0.1, w * 0.9, a), y = h * 0.24 + (1 - (2 * a - 1) ** 2) * h * 0.19; if (Math.abs(x - w * 0.5) < w * 0.07) continue; g.fillRect(x - 12, y - 34, 24, 20); g.fillRect(x - 12, y + 16, 24, 20); } for (let k = 0; k < 8; k++) { g.fillRect(w * 0.455, h * (0.48 + k * 0.045), 14, 20); g.fillRect(w * 0.53, h * (0.48 + k * 0.045), 14, 20); } };
const sugarloaf = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w * 0.15, h * 0.1, w * 0.45, -h * 0.05, w * 0.6, h * 0.3); g.bezierCurveTo(w * 0.75, h * 0.6, w * 0.9, h * 0.7, w, h); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.ellipse(w * 0.35, h * 0.3, w * 0.08, h * 0.2, 0.3, 0, 7); g.fill(); };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // D: re-hook rays + Brasília
  const Rh = room(E, { wall: '#F2C230', floor: '#E9DCC0' }); const ray = centred(F(rays('#2E9A5A', '#F2C230'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); Rh.scene.add(ray); const rPip = person(PIP); Rh.scene.add(rPip.group);
  const Bs = stage(E, { sky: ['#7DB5E0', '#F6E2BE'], ground: '#C9A46A', hills: [null, '#B9A46A', null, '#9AA4B8'], trees: null, bushes: 3 });
  const congress = new THREE.Group(); Bs.scene.add(congress);
  const tw = [box(0.7, 6, 0.6, '#E9E4D8', -0.45, 3, -4.2, congress), box(0.7, 6, 0.6, '#E9E4D8', 0.45, 3, -4.2, congress)];
  const slab = box(9, 0.5, 2.4, '#E9E4D8', 0, 0.25, -2.4, congress);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), PA.cardMat('#F4EFE4')); bowl.position.set(-2.4, 1.6, -2.4); bowl.castShadow = true; congress.add(bowl);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), PA.cardMat('#F4EFE4')); dome.position.set(2.4, 0.5, -2.4); dome.castShadow = true; congress.add(dome);
  const builders = [0, 1, 2].map((i) => { const p = person(BUILD(i)); Bs.scene.add(p.group); return p; });
  const planF = F(plan, 800, 800, 14, { halo: 0.6, edge: 6, pad: 6, shadow: false }); planF.rotation.x = -Math.PI / 2; planF.position.set(0, 0.03, 18); Bs.scene.add(planF);
  const plane = centred(F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w, h * 0.8); g.lineTo(w / 2, h * 0.62); g.lineTo(0, h * 0.8); g.closePath(); g.fill(); g.fillStyle = '#D9CFB8'; g.fillRect(w / 2 - 4, h * 0.05, 8, h * 0.58); }, 300, 300, 1.6, { halo: 0.8 })); plane.rotation.x = -Math.PI / 2; Bs.scene.add(plane);
  // E: Rio CTA
  const G = stage(E, { sky: ['#6FB4E4', '#F6E2BE'], ground: '#F2DCA0', hills: null, trees: { n: 8, kind: 'palm', cols: ['#3E8A34'], z: [-1.5, -3] , x: [-8, 8] }, bushes: 0, sea: { rows: 4, z0: -4.5, gap: 2, w: 80 } });
  G.put(F(sugarloaf('#4E7E4A'), 600, 600, 14, { halo: 2, edge: 10, shadow: false }), -6, -1, -26); G.put(F(sugarloaf('#5E8E54'), 600, 600, 9, { halo: 2, edge: 10, shadow: false }), 4, -1, -20);
  const friends = [0, 1, 4].map((i) => { const p = person(BR(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const PRES = { body: '#2E2E44', pattern: 'vest', patCol: '#2E9A5A', hat: 'none', neck: 'tie', neckCol: '#F2C230' };
  const SHOVEL = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 220); g.strokeRect(-6, -40, 12, 220); g.fillStyle = '#9AA4B0'; g.beginPath(); g.roundRect(-24, 170, 48, 60, 8); g.fill(); g.stroke(); g.restore(); };
  const pres = person(PRES); Rh.scene.add(pres.group); const podium = box(0.8, 0.8, 0.5, '#2E9A5A', 0, 0.4, -0.1, Rh.scene);
  const cargo = [0, 1].map(() => { const g = new THREE.Group(); const p = F((gg, w, h) => { gg.fillStyle = '#FBF3E2'; gg.beginPath(); gg.ellipse(w / 2, h / 2, w * 0.46, h * 0.12, 0, 0, 7); gg.fill(); gg.fillRect(w * 0.38, h * 0.1, w * 0.14, h * 0.8); gg.fillRect(w * 0.06, h * 0.42, w * 0.1, h * 0.16); gg.fillStyle = '#2E9A5A'; gg.fillRect(w * 0.2, h * 0.46, w * 0.5, h * 0.06); gg.fillStyle = '#5FA6D6'; gg.beginPath(); gg.arc(w * 0.85, h * 0.48, w * 0.04, 0, 7); gg.fill(); }, 600, 300, 3.0, { halo: 0.8, shadow: false }); p.mesh.geometry.center(); g.add(p); Bs.scene.add(g); return g; });
  const crates = Array.from({ length: 6 }, (_, i) => { const c = box(0.6, 0.6, 0.6, '#B9844E', -3 + i * 1.2, 0.3, 1.2 + (i % 2) * 0.5, Bs.scene); return c; });
  const crowdB = [0, 1, 2, 3, 4].map((i) => { const p = person(BR(i)); Bs.scene.add(p.group); return p; });
  const fws = ['#F2C230', '#2E9A5A', '#3C6FB6'].map((c) => { const f = F((g, w, h) => { g.strokeStyle = c; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.15, h / 2 + Math.sin(a) * h * 0.15); g.lineTo(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45); g.stroke(); } }, 300, 300, 3.0, { halo: 0, edge: 4, shadow: false }); f.mesh.geometry.center(); f.mesh.material.transparent = true; Bs.scene.add(f); return f; });
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const bsReset = () => { builders.forEach((p) => (p.group.visible = false)); crowdB.forEach((p) => (p.group.visible = false)); cargo.forEach((c) => (c.visible = false)); crates.forEach((c) => (c.visible = false)); fws.forEach((f) => (f.visible = false)); plane.visible = false; };
  const build = (up) => { tw.forEach((b) => { b.scale.y = Math.max(0.01, up); b.position.y = 3 * up; }); slab.scale.y = Math.max(0.01, clamp(up * 3)); bowl.scale.setScalar(Math.max(0.01, clamp(up * 2 - 0.5))); dome.scale.setScalar(Math.max(0.01, clamp(up * 2 - 0.7))); };

  // 1 · HOOK: a brand-new capital from nothing in under 4 years
  { const no = Wd('nothing,', 0), fo = Wd('four', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: an empty red plain; in fast-forward the Congress towers, bowl and dome shoot up out of the ground; Pip\'s jaw drops; A NEW CAPITAL IN UNDER 4 YEARS?!', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)); bsReset(); build(eio(seg(t, no - 0.6, fo + 0.3)));
      builders[0].group.visible = true; builders[0].at(0.4, 0, 1.6); builders[0].set({ mood: t > fo ? 'laugh' : 'happy', armL: t > fo ? [150, 30] : [30, 0], armR: [80, -20], holdR: SHOVEL, v: 's', blink: blink(t) });
      shoot(Bs.scene, builders, V3(0.3, 2.0, 10.5), V3(0.1, 3.0, 9.6), V3(0, 2.6, -2), null, k);
      blit();
      if (t < no - 0.3) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('A NEW CAPITAL IN UNDER 4 YEARS?!', 260, pop(t, no - 0.3), '#2E7D4A', 66, 0.03);
    } });
    cue(0, 'whoosh'); cue(no - 0.6, 'slide', { dur: 1.6, gain: 0.5 }); for (let i = 0; i < 5; i++) cue(no - 0.5 + i * 0.3, 'thud', { gain: 0.4 }); cue(fo + 0.3, 'ding', { gain: 0.6 }); }

  // 2 · the capital used to be Rio de Janeiro, on the coast
  { const st = cut(1), ri = Wd('Rio', 1);
    add({ id: 'S02', at: st, note: 'Rio de Janeiro: green sugarloaf peaks, the paper sea, palms; beach-goers wave; RIO: THE OLD CAPITAL', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gPip.group.visible = false; LS.hide();
      friends.forEach((p, i) => { p.group.visible = true; p.at(-1.2 + i * 0.9, 0, -0.2 - (i % 2) * 0.4); p.set({ mood: 'happy', armL: [150 + Math.sin(t * 6 + i) * 10, 20], blink: blink(t, i) }); });
      shoot(G.scene, friends, V3(0.1, 1.6, 7.0), V3(0, 2.4, 6.4), V3(0, 1.5, -1), V3(0, 2.6, -8), k);
      blit();
      if (t > ri - 0.2) sticker('RIO: THE OLD CAPITAL', 260, pop(t, ri - 0.2), '#3C6FB6', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(ri - 0.2, 'ding', { gain: 0.5 }); }

  // 3 · 1956: a new president promised 50 years of progress in 5
  { const st = cut(2), ni = Wd('nineteen', 2), pr = Wd('promised', 2);
    add({ id: 'S03', at: st, note: 'a new president at a green podium in front of spinning green-and-yellow rays, fist in the air: "50 years of progress in 5!"; 1956', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.5; rPip.group.visible = false;
      pres.at(0, 0.0, -0.7); pres.set({ mood: t > pr ? 'proud' : 'happy', armR: t > pr ? [165, 10] : [40, 0], armL: [70, -60], talk: talk(t, t > pr - 0.2), blink: blink(t) });
      shoot(Rh.scene, [pres], V3(0, 2.2, 7.0), V3(0, 2.1, 6.2), V3(0, 1.5, -1), null, k, LOOKS.close);
      blit();
      if (t < pr - 0.2) badge('1956', 540, 260, pop(t, ni - 0.1), 100);
      else bubble('50 years of progress', 'in 5!', 540, 420, pop(t, pr - 0.2), [-60, 190], 60);
    } });
    cue(st, 'whoosh'); cue(ni - 0.1, 'ding', { gain: 0.5 }); cue(pr - 0.2, 'slam', { gain: 0.6 }); }

  // 4 · workers started building in the empty middle of the country
  { const st = cut(3), em = Wd('empty', 3);
    add({ id: 'S04', at: st, note: 'the bare red plain in the middle of Brazil; three builders march in with shovels and plant survey stakes; THE EMPTY MIDDLE OF BRAZIL', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)); bsReset(); build(0);
      builders.forEach((p, i) => { p.group.visible = true; p.at(lerp(-4 + i, -1.2 + i * 1.2, eo(clamp(lt / 2))), 0, 0.6 + (i % 2) * 0.4); p.set({ mood: 'proud', legs: lt < 2 ? 'walk' : 'stand', phase: t * 7 + i, armR: [80, -20], holdR: SHOVEL, v: 's', blink: blink(t, i) }); });
      shoot(Bs.scene, builders, V3(0.2, 2.0, 8.8), V3(0, 2.8, 8.0), V3(0, 1.6, -2), V3(0, 1.4, -6), k, LOOKS.wide, 10);
      blit();
      if (t > em - 0.2) sticker('THE EMPTY MIDDLE OF BRAZIL', 260, pop(t, em - 0.2), '#8A5A34', 72, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.4, 'tock', { gain: 0.3 }); }

  // 5 · planes flew in supplies, tens of thousands worked day and night
  { const st = cut(4), pl = Wd('Planes', 4), da = Wd('day', 4);
    add({ id: 'S05', at: st, note: 'cargo planes swoop over and drop supply crates; builders hammer away as the sky flips between day and night; the towers start rising; DAY AND NIGHT!', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)); bsReset(); build(eio(clamp(lt / d)) * 0.6);
      cargo.forEach((c, i) => { const a = clamp((t - pl + 0.4 - i * 0.6) / 2.2); c.visible = a > 0 && a < 1; c.position.set(lerp(-8, 8, a), 5.5 + i, -3 - i * 2); });
      crates.forEach((c, i) => { c.visible = t > pl + i * 0.25; c.position.y = 0.3 + Math.max(0, 4 - (t - pl - i * 0.25) * 8); });
      builders.forEach((p, i) => { p.group.visible = true; const sw = (t * 2.4 + i * 0.3) % 1; p.at(-1.2 + i * 1.2, 0, 0.8 + (i % 2) * 0.4); p.set({ mood: 'proud', armR: [sw < 0.5 ? 160 : 60, 20], holdR: SHOVEL, v: 's', sweat: 1, blink: blink(t, i) }); });
      shoot(Bs.scene, builders, V3(0.2, 2.4, 9.6), V3(0, 2.6, 8.8), V3(0, 2.2, -2), null, k);
      const night = t > da && Math.floor((t - da) * 2) % 2 === 0;
      ctx.save(); blit(); if (night) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(60,70,150,0.6)'; ctx.fillRect(0, 0, 1080, 1920); } ctx.restore();
      if (t < da - 0.3) sticker('SUPPLIES BY PLANE', 260, pop(t, pl - 0.1), '#3C6FB6', 84, -0.03);
      else sticker('DAY AND NIGHT!', 260, pop(t, da - 0.3), '#B8322D', 96, 0.03);
    } });
    cue(st, 'whoosh'); cue(pl - 0.2, 'zip', { gain: 0.5 }); for (let i = 0; i < 6; i++) cue(pl + 0.2 + i * 0.25, 'thud', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(da + i * 0.5, 'tock', { gain: 0.3 }); }

  // 6 · 1960: Brasília opened as the new capital
  { const st = cut(5), ni = Wd('nineteen', 5), op = Wd('opened', 5);
    add({ id: 'S06', at: st, note: 'the finished Congress gleams; fireworks burst; a crowd cheers; 1960 · BRASÍLIA OPENS!', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)); bsReset(); build(1);
      fws.forEach((f, i) => { f.visible = true; const a = ((t * 0.7 + i * 0.37) % 1); f.position.set(-3 + i * 3, 7 + i * 0.4, -6); f.scale.setScalar(Math.max(0.01, eo(a))); f.mesh.material.opacity = 1 - a; });
      crowdB.forEach((p, i) => { p.group.visible = true; p.at(-2.0 + i * 1.0, 0, 1.0 + (i % 2) * 0.5); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 9 + i) * 15, 20], armR: [150 - Math.sin(t * 9 + i) * 15, 20], legs: (Math.floor(t * 6) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
      shoot(Bs.scene, crowdB, V3(0.2, 2.4, 10.5), V3(0, 3.0, 9.8), V3(0, 2.8, -2), null, k);
      blit();
      if (t < op - 0.2) badge('1960', 540, 260, pop(t, ni - 0.1), 100);
      else sticker('BRASÍLIA OPENS!', 260, pop(t, op - 0.2), '#2E7D4A', 96, -0.03);
    } });
    cue(st, 'whoosh'); cue(ni - 0.1, 'ding', { gain: 0.5 }); cue(op, 'sparkle', { dur: 1.6 }); }

  // 7 · from above, the city is shaped like an airplane
  { const st = cut(6), ai = Wd('airplane.', 6);
    add({ id: 'S07', at: st, note: 'the camera rises straight up over the city plan: a long body with curved wings — an airplane; a paper plane glides over it; SHAPED LIKE AN AIRPLANE!', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)); bsReset(); build(1);
      plane.visible = t > ai - 0.6; plane.position.set(lerp(-3, 3, seg(t, ai - 0.6, ai + 1.2)), 3.0, 11 + lerp(3, -3, seg(t, ai - 0.6, ai + 1.2))); plane.rotation.z = -Math.PI / 4;
      shoot(Bs.scene, [], V3(0, 8, 24), V3(0, 25, 11.1), V3(0, 0, 9), V3(0, 0, 11), k, LOOKS.wide, 18);
      blit();
      if (t > ai - 0.4) sticker('SHAPED LIKE AN AIRPLANE!', 260, pop(t, ai - 0.4), '#3C5FA8', 76, -0.03);
    } });
    cue(st, 'whoosh'); cue(ai - 0.6, 'zip', { gain: 0.6 }); cue(ai, 'sparkle', { dur: 1.2 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip on Rio\'s beach; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false));
      gPip.group.visible = true; gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
