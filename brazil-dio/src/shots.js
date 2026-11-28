// BRAZIL (Paper Diorama). Touches every South American country but two → Chile & Ecuador → the Amazon → #1 coffee
// for 100+ years → the twist → Brasília built in under 4 years → shaped like an airplane → CTA in Rio.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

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

  // A: the map table
  const A = room(E, { wall: '#E9D8B8', floor: '#8A5A34', back: -12 });
  const MS = 6 / MW; // metres per px on the map card
  const map = F(mapCard, MW, MH, 6, { halo: 0.8, edge: 6, pad: 6, shadow: false }); map.rotation.x = -Math.PI / 2; map.position.set(0, 0.02, -0.6); A.scene.add(map);
  const P3 = (lo, la, y = 0.04) => { const [x, yy] = px(lo, la); return [-3 + x * MS, y, -0.6 - (MH - yy) * MS]; };
  const brz = F(brazilCut, MW, MH, 6, { halo: 0.6, edge: 8, pad: 6 }); brz.rotation.x = -Math.PI / 2; A.scene.add(brz);
  const marks = [...NB.map(([n, lo, la]) => ({ n, ok: true, p: P3(lo, la) })), ...NO.map(([n, lo, la]) => ({ n, ok: false, p: P3(lo, la) }))].map((m) => { const f = centred(F(mark(m.ok), 120, 120, m.ok ? 0.4 : 0.55, { halo: 0.6, shadow: false })); f.position.set(m.p[0], 0.4, m.p[2]); A.scene.add(f); return { ...m, f }; });
  // B: Amazon
  const B = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#4E8A3C', hills: null, trees: null, bushes: 0 });
  [-22, -14, -8, -3.5].forEach((z, i) => B.put(F(jungle(i * 17, i < 2), 2000, 520, 40 - i * 6, { halo: 1.6, edge: 8 }), 0, 0, z));
  const river = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 40), PA.cardMat('#6FAED8', [1, 10])); river.rotation.x = -Math.PI / 2; river.rotation.z = 0.35; river.position.set(-0.6, 0.015, -6); B.scene.add(river);
  const tou = B.put(F(toucan, 200, 200, 0.7, { halo: 0.6 }), 1.0, 2.0, -3.2);
  const bPip = person({ ...PIP }); B.scene.add(bPip.group);
  // C: coffee farm
  const C = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#9A6A44', hills: ['#6FA552', '#5A8C4A', '#4E7E44', '#8E9AB0'], trees: { n: 6, kind: 'tree', cols: ['#4E8A3C'], z: [-18, -26] }, bushes: 0 });
  for (let r = 0; r < 6; r++) for (let k = 0; k < 7; k++) C.put(F(coffee, 200, 220, 1.2, { halo: 0.8 }), -4.5 + k * 1.5 + (r % 2) * 0.75, 0, -1.5 - r * 2.2);
  const farmer = person(FARM); C.scene.add(farmer.group);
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

  // 1 · HOOK: Brazil touches every South American country but two
  { const bi = Wd('big,', 0), to = Wd('touches', 0), tw2 = Wd('two?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: a paper map of South America on a table; Brazil pops up as a green card; ✓ marks pop on 10 neighbours; Chile + Ecuador get a big red ✗', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), up = eob(seg(t, bi - 0.3, bi + 0.1));
      brz.position.set(0, 0.03 + up * 0.25, -0.6);
      marks.forEach((m, i) => { const p = m.ok ? eob(seg(t, to + i * 0.12, to + 0.2 + i * 0.12)) : eob(seg(t, tw2 - 0.3, tw2)); m.f.scale.setScalar(Math.max(0.01, p)); m.f.position.y = 0.45 + up * 0.25; });
      shoot(A.scene, [], V3(0, 10.5, 1.8), V3(0, 9.6, 0.8), V3(0, 0, -4.2), null, k, LOOKS.wide, 10);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > to - 0.1) counter(t, to, tw2 - 0.4, 0, 10, (n) => `${n} NEIGHBOURS ✓`, 1530, '#2E7D4A', 78);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(bi - 0.3, 'boing', { gain: 0.5 }); for (let i = 0; i < 10; i += 2) cue(to + i * 0.12, 'pop', { gain: 0.35 }); cue(tw2 - 0.3, 'thud', { gain: 0.7 }); }

  // 2 · Chile and Ecuador
  { const st = cut(1), ch = Wd('Chile', 1), ec = Wd('Ecuador.', 1);
    add({ id: 'S02', at: st, note: 'the camera swoops to the west coast; the two red ✗ marks bounce; CHILE · ECUADOR slips', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d));
      marks.forEach((m) => { m.f.scale.setScalar(m.ok ? 1 : 1 + Math.abs(Math.sin(t * 6)) * 0.15); m.f.position.y = 0.7; });
      shoot(A.scene, [], V3(-1.4, 7.0, 0.6), V3(-1.8, 6.4, -0.2), V3(-1.8, 0, -4.4), V3(-2.0, 0, -4.9), k, LOOKS.field, 6.5);
      blit();
      if (t > ch - 0.1) sticker('✗ CHILE', 1530, pop(t, ch - 0.1), '#B8322D', 90, -0.04);
      if (t > ec - 0.1) sticker('✗ ECUADOR', 1690, pop(t, ec - 0.1), '#B8322D', 90, 0.03);
    } });
    cue(st, 'whoosh'); cue(ch - 0.1, 'stamp', { gain: 0.7 }); cue(ec - 0.1, 'stamp', { gain: 0.7 }); }

  // 3 · most of the Amazon, the largest rainforest on Earth
  { const st = cut(2), am = Wd('Amazon,', 2), la = Wd('largest', 2);
    add({ id: 'S03', at: st, note: 'layer after layer of paper jungle with a winding river; a toucan flaps on a branch; explorer Pip gasps; AMAZON · LARGEST RAINFOREST', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      tou.position.y = 2.0 + Math.abs(Math.sin(t * 5)) * 0.15;
      bPip.at(-0.5, 0, 1.2); bPip.set(pipSt(t, t > la ? 'shock' : 'happy', { armL: t > la ? [150, 40] : [30, 0], look: [0.4, -0.6] }));
      shoot(B.scene, [bPip], V3(0.2, 1.6, 7.4), V3(0, 2.1, 6.4), V3(0, 1.6, -3), V3(0, 2.0, -8), k);
      blit();
      badge('AMAZON', 540, 240, pop(t, am - 0.1), 90);
      if (t > la - 0.1) sticker('LARGEST RAINFOREST ON EARTH', 400, pop(t, la - 0.1), '#2E7D4A', 64, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'chirp', { dur: 1.4, gain: 0.5 }); cue(am - 0.1, 'ding', { gain: 0.5 }); cue(la - 0.1, 'pop'); }

  // 4 · for over a century, the world's #1 coffee grower
  { const st = cut(3), ce = Wd('century,', 3), co = Wd('coffee', 3);
    add({ id: 'S04', at: st, note: 'rows of coffee bushes with red cherries; a farmer picks into a basket, then lifts a steaming cup; #1 IN COFFEE · 100+ YEARS', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)), sip = t > co + 0.3;
      farmer.at(0.3, 0, -0.3); farmer.set({ mood: sip ? 'laugh' : 'happy', armR: sip ? [130, -60] : [80 + Math.sin(t * 8) * 20, -20], holdR: sip ? CUP : null, armL: [60, -40], holdL: BASKET, v: sip ? 'c' : 'b', blink: blink(t) });
      shoot(C.scene, [farmer], V3(0.4, 1.7, 6.0), V3(0.2, 1.8, 4.8), V3(0.2, 1.4, -1.5), null, k);
      blit();
      badge('100+ YEARS', 540, 240, pop(t, ce - 0.1), 84);
      if (t > co - 0.1) sticker('#1 COFFEE GROWER', 400, pop(t, co - 0.1), '#8A5A34', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(ce - 0.1, 'ding', { gain: 0.5 }); cue(co - 0.1, 'pop'); cue(co + 0.3, 'gulp', { gain: 0.6 }); }

  // 5 · RE-HOOK
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: spinning green and yellow paper rays; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(Rh.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · Brasília built from nothing in under four years
  { const st = cut(5), no = Wd('nothing', 5), fo = Wd('four', 5);
    add({ id: 'S06', at: st, note: 'an empty red plain; the Congress twin towers, the bowl and the dome rise out of the ground; year counter 1956 → 1960; builders cheer', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d)), up = eio(seg(t, no - 0.2, fo + 0.4));
      congress.position.y = 0; tw.forEach((b) => { b.scale.y = Math.max(0.01, up); b.position.y = 3 * up; }); slab.scale.y = Math.max(0.01, clamp(up * 3)); bowl.scale.setScalar(Math.max(0.01, clamp(up * 2 - 0.5))); dome.scale.setScalar(Math.max(0.01, clamp(up * 2 - 0.7)));
      plane.visible = false;
      builders.forEach((p, i) => { p.group.visible = true; p.at(-1.4 + i * 1.4, 0, 1.2 + (i % 2) * 0.4); p.set({ mood: up > 0.9 ? 'laugh' : 'happy', armL: up > 0.9 ? [150, 20] : [30, 0], armR: up > 0.9 ? [150, 20] : [30, 0], legs: up > 0.9 && (Math.floor(t * 6) + i) % 2 ? 'jump' : 'stand', blink: blink(t, i) }); });
      shoot(Bs.scene, builders, V3(0.3, 2.2, 10.5), V3(0.1, 3.0, 9.6), V3(0, 2.8, -2), null, k);
      blit();
      badge('BRASÍLIA', 540, 240, pop(lt, 0.05), 88);
      if (t > no - 0.2) counter(t, no - 0.2, fo + 0.3, 1956, 1960, (n) => `${n}`, 400, '#2E7D4A', 96);
      if (t > fo) sticker('UNDER 4 YEARS!', 560, pop(t, fo), '#B8322D', 80, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(no - 0.2 + i * 0.3, 'thud', { gain: 0.4 }); cue(fo, 'ding', { gain: 0.6 }); }

  // 7 · from above, it's shaped like an airplane
  { const st = cut(6), ab = Wd('above,', 6), ai = Wd('airplane.', 6);
    add({ id: 'S07', at: st, note: 'the camera rises straight up over the city plan laid out on the ground — a long axis with curved wings: an airplane; a paper plane glides over it; SHAPED LIKE AN AIRPLANE', draw(lt, d, t, blit) {
      Bs.tick(t); const k = eio(clamp(lt / d));
      builders.forEach((p) => (p.group.visible = false)); plane.visible = t > ai - 0.4; plane.position.set(lerp(-3, 3, seg(t, ai - 0.4, ai + 1.4)), 3.0, 11 + lerp(3, -3, seg(t, ai - 0.4, ai + 1.4))); plane.rotation.z = -Math.PI / 4;
      shoot(Bs.scene, [], V3(0, 8, 24), V3(0, 25, 11.1), V3(0, 0, 9), V3(0, 0, 11), k, LOOKS.wide, 18);
      blit();
      if (t > ai - 0.2) sticker('SHAPED LIKE AN AIRPLANE!', 300, pop(t, ai - 0.2), '#3C5FA8', 76, -0.03);
    } });
    cue(st, 'whoosh'); cue(ab, 'slide', { dur: 1, gain: 0.4 }); cue(ai - 0.4, 'zip', { gain: 0.6 }); cue(ai, 'sparkle', { dur: 1.2 }); }

  // 8 · CTA in Rio
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: Rio — green sugarloaf peaks, paper sea, sand, palms; three friends and Pip wave; WHICH COUNTRY NEXT?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.2 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 1.1); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.1, 6.6), V3(0, 1.7, -1), V3(0, 2.3, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
