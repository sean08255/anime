// NETHERLANDS (Paper Diorama). A quarter below sea level → the Dutch built land → dikes + windmills → more bikes than
// people → 100+ km of canals → the wild part → 1637: one tulip bulb = a house → CTA in the tulip fields.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const NL = (i) => ({ body: ['#F28A2E', '#3C6FB6', '#D2312E', '#7A9A4A', '#F4EFE4', '#8A5AA8'][i % 6], pattern: ['plain', 'stripes', 'check', 'vest', 'plain', 'stripes'][i % 6], patCol: '#F4EFE4', hat: ['none', 'beanie', 'bun', 'cap', 'none', 'boater'][i % 6], hatCol: ['#3E2C1E', '#F28A2E', '#3E2C1E', '#3C6FB6', '#3E2C1E', '#E9C77A'][i % 6], kid: i === 4 });
const MERCHANT = { body: '#2E2E44', pattern: 'vest', patCol: '#1F1C33', hat: 'tophat', hatCol: '#1F1C33', neck: 'collar', neckCol: '#F4EFE4', extra: ['mustache'] };

// ── drawings ──
const section = (g, w, h) => { // cut-away: low village ground | dike | the higher sea
  g.fillStyle = '#7A5A3A'; g.fillRect(0, h * 0.62, w, h * 0.38);                         // soil
  g.fillStyle = '#8CC063'; g.fillRect(0, h * 0.6, w * 0.56, h * 0.04);                     // grass on the low land
  g.fillStyle = '#5E9A44'; g.beginPath(); g.moveTo(w * 0.5, h * 0.62); g.lineTo(w * 0.58, h * 0.3); g.lineTo(w * 0.64, h * 0.3); g.lineTo(w * 0.72, h * 0.62); g.closePath(); g.fill();   // dike
  g.fillStyle = '#4F8FC4'; g.beginPath(); g.moveTo(w * 0.66, h * 0.37); g.lineTo(w, h * 0.37); g.lineTo(w, h * 0.66); g.lineTo(w * 0.71, h * 0.6); g.closePath(); g.fill();                                // the sea
  g.fillStyle = '#6A4A2C'; g.fillRect(w * 0.66, h * 0.62, w * 0.34, h * 0.06);
  g.strokeStyle = '#FBF3E2'; g.lineWidth = 6; g.setLineDash([26, 18]); g.beginPath(); g.moveTo(0, h * 0.37); g.lineTo(w, h * 0.37); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.035}px Caladea`; g.textAlign = 'left'; g.fillText('SEA LEVEL', w * 0.04, h * 0.355);
};
const gabled = (col, seed) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, h * 0.22, w, h * 0.78); const st = 4; for (let k = 0; k < st; k++) { const sw = w * (1 - (k + 1) / (st + 1)), sx = (w - sw) / 2; g.fillRect(sx, h * 0.22 - (k + 1) * h * 0.05, sw, h * 0.05 + 1); } g.fillStyle = '#F4EFE4'; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { g.fillRect(w * (0.16 + c * 0.42), h * (0.28 + r * 0.17), w * 0.26, h * 0.12); g.fillStyle = '#3E4A5A'; g.fillRect(w * (0.19 + c * 0.42), h * (0.29 + r * 0.17), w * 0.2, h * 0.1); g.fillStyle = '#F4EFE4'; } g.fillStyle = '#5A3A22'; g.fillRect(w * 0.4, h * 0.86, w * 0.2, h * 0.14); g.fillStyle = '#F4EFE4'; g.fillRect(w * 0.47, h * 0.02, 6, h * 0.04); };
const millBody = (g, w, h) => { g.fillStyle = '#6A5A4A'; g.beginPath(); g.moveTo(w * 0.2, h); g.lineTo(w * 0.32, h * 0.18); g.lineTo(w * 0.68, h * 0.18); g.lineTo(w * 0.8, h); g.fill(); g.fillStyle = '#3E4A5A'; g.beginPath(); g.moveTo(w * 0.26, h * 0.2); g.quadraticCurveTo(w * 0.5, -h * 0.02, w * 0.74, h * 0.2); g.fill(); g.fillStyle = '#F4EFE4'; g.fillRect(w * 0.42, h * 0.78, w * 0.16, h * 0.22); g.fillRect(w * 0.44, h * 0.4, w * 0.12, h * 0.1); };
const millSails = (g, w, h) => { g.save(); g.translate(w / 2, h / 2); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.fillStyle = '#8A5A34'; g.fillRect(-8, 0, 16, h * 0.48); g.fillStyle = '#F4EFE4'; g.fillRect(10, h * 0.08, w * 0.12, h * 0.38); g.strokeStyle = '#8A5A34'; g.lineWidth = 3; for (let j = 0; j < 6; j++) { g.beginPath(); g.moveTo(10, h * 0.1 + j * h * 0.06); g.lineTo(10 + w * 0.12, h * 0.1 + j * h * 0.06); g.stroke(); } } g.fillStyle = '#3E2C1E'; g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.restore(); };
const polderS = (seed) => (g, w, h) => { g.fillStyle = '#E8D29A'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.06, h * 0.3); g.lineTo(w * 0.94, h * 0.3); g.lineTo(w, h); g.fill(); for (let k = 0; k < 6; k++) { g.fillStyle = ['#9CC46A', '#6FA552', '#F2C230', '#8CC063', '#E58AA0'][(k + seed) % 5]; g.fillRect(w * (0.08 + k * 0.14), h * 0.32, w * 0.13, h * 0.5); } g.fillStyle = '#4F8FC4'; g.fillRect(w * 0.06, h * 0.8, w * 0.88, 8); };
const polder = (seed) => (g, w, h) => { g.fillStyle = '#7EB04A'; g.fillRect(0, 0, w, h); for (let k = 0; k < 7; k++) { g.fillStyle = ['#9CC46A', '#6FA552', '#F2C230', '#8CC063'][(k + seed) % 4]; g.fillRect(0, k * h / 7, w, h / 14); } g.fillStyle = '#4F8FC4'; g.fillRect(w * 0.48, 0, 10, h); };
const drop = (g, w, h) => { g.fillStyle = '#5FA6D6'; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w, h * 0.7, w / 2, h); g.quadraticCurveTo(0, h * 0.7, w / 2, 0); g.fill(); };
const bike = (col) => (g, w, h) => { g.strokeStyle = INK; g.lineWidth = 10; [[0.2, 0.7], [0.8, 0.7]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, h * 0.28, 0, 7); g.stroke(); }); g.strokeStyle = col; g.lineWidth = 12; g.beginPath(); g.moveTo(w * 0.2, h * 0.7); g.lineTo(w * 0.42, h * 0.3); g.lineTo(w * 0.7, h * 0.3); g.lineTo(w * 0.8, h * 0.7); g.moveTo(w * 0.42, h * 0.3); g.lineTo(w * 0.5, h * 0.7); g.lineTo(w * 0.7, h * 0.3); g.moveTo(w * 0.7, h * 0.3); g.lineTo(w * 0.72, h * 0.08); g.stroke(); g.fillStyle = INK; g.fillRect(w * 0.36, h * 0.24, w * 0.1, 10); };
const tulip = (col) => (g, w, h) => { g.strokeStyle = '#3E8A34'; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, h * 0.35); g.stroke(); g.fillStyle = '#4E9A3C'; g.beginPath(); g.ellipse(w * 0.34, h * 0.68, w * 0.12, h * 0.2, -0.5, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(w * 0.22, h * 0.12); g.lineTo(w * 0.36, h * 0.2); g.lineTo(w * 0.5, h * 0.05); g.lineTo(w * 0.64, h * 0.2); g.lineTo(w * 0.78, h * 0.12); g.quadraticCurveTo(w * 0.8, h * 0.42, w / 2, h * 0.42); g.quadraticCurveTo(w * 0.2, h * 0.42, w * 0.22, h * 0.12); g.fill(); };
const tulipRow = (col) => (g, w, h) => { for (let x = 10; x < w; x += 34) { g.fillStyle = '#3E8A34'; g.fillRect(x + 12, h * 0.4, 6, h * 0.6); g.fillStyle = col; g.beginPath(); g.ellipse(x + 15, h * 0.32, 14, 20, 0, 0, 7); g.fill(); } g.fillStyle = '#4E9A3C'; g.fillRect(0, h * 0.8, w, h * 0.2); };
const rays = (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#F28A2E' : '#F7B46A'; g.beginPath(); g.moveTo(w / 2, h / 2); const a = k / 16 * 6.283, b = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * w); g.lineTo(w / 2 + Math.cos(b) * w, h / 2 + Math.sin(b) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the cut-away (village below the sea, dike, windmill pumping)
  const A = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#8CC063', hills: null, trees: null, bushes: 0, clouds: '#FFFFFF' }); A.floor.visible = false;
  A.put(F(section, 1600, 700, 16, { halo: 0.6, edge: 0, shadow: false, pad: 2 }), 0, -4, -1);       // ground top y = -1.34 · sea y = +0.41 · dike top y = +0.9
  const SEA = 0.41, LOW = -1.21, DIKE = 0.9;
  const vill = [['#C9603F', 0], ['#E8B4A0', 1], ['#9AB8D8', 2], ['#F2D37A', 3]].map(([c, i]) => A.put(F(gabled(c, i), 200, 420, 0.55, { halo: 0.6 }), -2.6 + i * 0.6, LOW, -0.85));
  const waves = [0, 1, 2].map((k) => A.put(F(D.wave(['#3F86C2', '#4F93C8', '#62A3D2'][k], k), 1000, 60, 7, { halo: 0.5, edge: 4, shadow: false, pad: 8 }), 6.0, SEA - 0.2, -0.95 + k * 0.02));
  const mill = A.put(F(millBody, 300, 600, 1.4, { halo: 0.8 }), 1.75, DIKE - 0.05, -0.82); const sails = centred(F(millSails, 500, 500, 2.4, { halo: 0.6 })); sails.position.set(1.75, DIKE + 2.4, -0.7); A.scene.add(sails);
  const drops = Array.from({ length: 8 }, () => { const d = F(drop, 60, 80, 0.22, { halo: 0, edge: 3, shadow: false }); A.scene.add(d); return d; });
  const aPip = person(PIP, { height: 1.1 }); A.scene.add(aPip.group);
  // B: polders rise out of the water
  const B = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#4F8FC4', hills: null, trees: null, bushes: 0, sea: { rows: 9, z0: -0.5, gap: 2.4, w: 80 } });
  const polders = [[-3, -4, 4], [2.2, -7, 5], [-1, -12, 6], [4.5, -15, 5], [-5, -17, 6]].map(([x, z, wd], i) => { const f = F(polderS(i), 500, 120, wd, { halo: 1, edge: 8 }); f.position.set(x, -0.8, z + 0.4); B.scene.add(f); return f; });
  const bMill = [-2.4, 3.4].map((x, i) => { const m = B.put(F(millBody, 300, 600, 1.2, { halo: 0.8 }), x, 0, -9 - i * 6); const s = centred(F(millSails, 500, 500, 2.0, { halo: 0.6 })); s.position.set(x, 2.05, -8.9 - i * 6); B.scene.add(s); return [m, s]; });
  // C: canal street + cyclists
  const C = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#B9A98C', road: { x: 0, col: '#C9603F', w: 3, rot: Math.PI / 2, z: -0.6 }, hills: null, trees: { n: 6, kind: 'tree', cols: ['#5E9A44'], z: [-8, -12] }, bushes: 0 });
  ['#C9603F', '#2E4E3F', '#E8B4A0', '#9AB8D8', '#F2D37A', '#6A4A3A', '#D96C4A', '#7A9A9A', '#C9603F', '#E9DCC0'].forEach((c, i) => C.put(F(gabled(c, i), 200, 520, 1.8, { halo: 1 }), -9 + i * 2, 0, -3.4));
  const riders = Array.from({ length: 7 }, (_, i) => { const g = new THREE.Group(), b = F(bike(['#D2312E', '#3C6FB6', '#F2C230', '#2E9A5A', '#F28A2E', '#8A5AA8', '#3E2C1E'][i]), 400, 240, 1.5, { halo: 0.6, edge: 5 }); g.add(b); const p = person(NL(i), { height: 1.5 }); p.group.position.set(-0.05, 0.42, 0.02); g.add(p.group); C.scene.add(g); return { g, b, p }; });
  // D: Amsterdam canal
  const Dm = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#B9A98C', hills: null, trees: { n: 8, kind: 'tree', cols: ['#5E9A44'], z: [-5, -6] }, bushes: 0 }); Dm.floor.position.y = 0;
  const canal = new THREE.Mesh(new THREE.PlaneGeometry(200, 3.2), PA.cardMat('#4F8FC4', [40, 1])); canal.rotation.x = -Math.PI / 2; canal.position.set(0, 0.015, -1.6); Dm.scene.add(canal);
  ['#C9603F', '#2E4E3F', '#E8B4A0', '#9AB8D8', '#F2D37A', '#6A4A3A', '#D96C4A', '#7A9A9A', '#C9603F', '#E9DCC0', '#2E4E3F', '#E8B4A0'].forEach((c, i) => Dm.put(F(gabled(c, i + 3), 200, 520, 1.9, { halo: 1 }), -11 + i * 2, 0, -4));
  const boat = new THREE.Group(); box(3.2, 0.4, 1.1, '#3E5F7A', 0, 0.2, 0, boat); box(2.4, 0.5, 0.9, '#F4EFE4', -0.2, 0.6, 0, boat); Dm.scene.add(boat);
  const boatPax = [0, 1, 2].map((i) => { const p = person(NL(i + 1), { height: 1.2 }); Dm.scene.add(p.group); return p; });
  // E: re-hook (orange rays) + 1637 tulip vs house
  const Ev = room(E, { wall: '#F7B46A', floor: '#E9DCC0' });
  const ray = centred(F(rays, 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); Ev.scene.add(ray);
  const ePip = person(PIP); Ev.scene.add(ePip.group);
  const scale = new THREE.Group(); box(0.18, 2.6, 0.18, '#8A5A34', 0, 1.3, 0, scale); box(1.2, 0.12, 0.8, '#6A4028', 0, 0.06, 0, scale); const beam = new THREE.Group(); beam.position.set(0, 2.6, 0); scale.add(beam); box(3.6, 0.1, 0.12, '#C8952F', 0, 0, 0, beam);
  const pans = [-1.7, 1.7].map((x) => { const p = new THREE.Group(); beam.add(p); p.position.set(x, 0, 0); [-0.35, 0.35].forEach((dx) => { const s = box(0.02, 1.1, 0.02, '#C8952F', dx, -0.55, 0, p); s.rotation.z = -dx * 0.4; }); box(1.0, 0.06, 0.7, '#C8952F', 0, -1.1, 0, p); return p; });
  const tulipBig = F(tulip('#D2312E'), 200, 300, 0.7, { halo: 0.6 }); pans[0].add(tulipBig); tulipBig.position.set(0, -1.07, 0);
  const houseSm = F(gabled('#C9603F', 1), 200, 420, 0.6, { halo: 0.6 }); pans[1].add(houseSm); houseSm.position.set(0, -1.07, 0);
  Ev.scene.add(scale); scale.position.set(0, 0, -1.6);
  const merchant = person(MERCHANT); Ev.scene.add(merchant.group);
  // F: CTA — tulip fields + windmill
  const G = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#6FA552', hills: [null, '#7EB04A', null, '#8E9AB0'], trees: null, bushes: 0 });
  ['#D2312E', '#F2C230', '#E58AA0', '#F28A2E', '#8A5AA8', '#F4EFE4', '#D2312E', '#F2C230'].forEach((c, i) => G.put(F(tulipRow(c), 2000, 70, 26, { halo: 0.6, edge: 4, pad: 10 }), 0, 0, -2 - i * 1.6));
  G.put(F(millBody, 300, 600, 2.6, { halo: 1 }), 3.5, 0, -16); const gSails = centred(F(millSails, 500, 500, 4.4, { halo: 0.8 })); gSails.position.set(3.5, 4.4, -15.8); G.scene.add(gSails);
  const friends = [0, 2, 3].map((i) => { const p = person(NL(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: a quarter of the country lies below sea level
  { const qu = Wd('quarter', 0), be = Wd('below', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: cut-away — a tiny village on low land, the sea higher than the rooftops held back by a green dike; SEA LEVEL dashed line; Pip looks up worried; 1/4 BELOW SEA LEVEL', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      waves.forEach((w, i) => { w.position.y = SEA - 0.22 + Math.sin(t * 2.4 + i) * 0.05; w.position.x = 6.0 + Math.sin(t * 1.3 + i) * 0.3; });
      sails.rotation.z = -t * 1.2; drops.forEach((d) => (d.visible = false));
      aPip.at(-0.6, LOW, -0.6); aPip.set(pipSt(t, t > be ? 'shock' : 'worried', { look: [0.6, -1], sweat: t > be ? 1 : 0 }));
      shoot(A.scene, [aPip], V3(1.2, 0.6, 15), V3(1.5, 0.3, 13.5), V3(1.2, -0.2, -1), null, k, LOOKS.wide, 15);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > qu - 0.1) sticker('1/4 BELOW SEA LEVEL!', 1530, pop(t, qu - 0.1), '#3C5FA8', 80, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(0.1, 'bubbles', { dur: 3, gain: 0.4 }); cue(qu - 0.1, 'pop'); cue(be, 'boing', { gain: 0.5 }); }

  // 2 · so the Dutch built their own land
  { const st = cut(1), bu = Wd('built', 1), la = Wd('land,', 1);
    add({ id: 'S02', at: st, note: 'paper sea: striped green fields (polders) rise up out of the water one after another; windmills pop up; NEW LAND', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d));
      polders.forEach((f, i) => { const p = eob(seg(t, bu - 0.3 + i * 0.22, bu + i * 0.22)); f.position.y = lerp(-1.2, 0.45, p); });
      bMill.forEach(([m, s], i) => { const p = eob(seg(t, la - 0.2 + i * 0.2, la + 0.1 + i * 0.2)); m.scale.setScalar(Math.max(0.01, p)); s.scale.setScalar(Math.max(0.01, p)); s.rotation.z = -t * 1.4; });
      shoot(B.scene, [], V3(0, 3.0, 7.5), V3(0, 4.6, 6.6), V3(0, 0.4, -6), V3(0, 0.2, -9), k, LOOKS.wide, 13);
      blit();
      if (t > bu - 0.1) sticker('THEY BUILT NEW LAND', 280, pop(t, bu - 0.1), '#2E7D4A', 84, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(bu - 0.3 + i * 0.22, 'plop', { gain: 0.5 }); cue(la, 'pop'); }

  // 3 · dikes hold back the sea, windmills pump the water out
  { const st = cut(2), di = Wd('dikes', 2), wi = Wd('windmills', 2);
    add({ id: 'S03', at: st, note: 'back at the cut-away: the windmill on the dike spins; water drops hop from the low fields up over the dike into the sea; DIKES + WINDMILLS', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      waves.forEach((w, i) => { w.position.y = SEA - 0.22 + Math.sin(t * 2.4 + i) * 0.05; });
      sails.rotation.z = -t * 3.2;
      drops.forEach((dr, i) => { const a = ((t * 0.7 + i / 8) % 1); dr.visible = t > wi - 0.3; dr.position.set(lerp(-1.2, 4.0, a), LOW + 0.1 + Math.sin(a * Math.PI) * 2.6 + a * 1.2, -0.6); });
      aPip.at(-1.3, LOW, -0.6); aPip.set(pipSt(t, 'happy', { armL: [120, -40] }));
      shoot(A.scene, [aPip], V3(1.0, 0.8, 9.0), V3(1.4, 1.2, 8.2), V3(1.0, 0.3, -1), V3(1.5, 0.9, -1), k, LOOKS.field, 8.5);
      blit();
      if (t > di - 0.1) sticker('DIKES', 260, pop(t, di - 0.1), '#2E7D4A', 92, -0.03);
      if (t > wi - 0.1) sticker('+ WINDMILLS', 420, pop(t, wi - 0.1), '#B8322D', 88, 0.03);
    } });
    cue(st, 'whoosh'); cue(di - 0.1, 'pop'); cue(wi - 0.1, 'pop'); cue(wi, 'bubbles', { dur: 1.6, gain: 0.4 }); }

  // 4 · more bikes than people
  { const st = cut(3), bi = Wd('bikes', 3);
    add({ id: 'S04', at: st, note: 'street of gabled canal houses; a stream of smiling cyclists rides past on a red bike lane; MORE BIKES THAN PEOPLE', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      riders.forEach(({ g, p }, i) => { const x = -6 + ((lt * 2.4 + i * 1.7) % 12); g.position.set(x, Math.abs(Math.sin(t * 9 + i)) * 0.03, -0.6 + (i % 2) * 0.5); p.set({ mood: 'laugh', legs: 'sit', armR: i % 3 === 0 ? [150, 20] : [60, -40], armL: [60, -40], blink: blink(t, i) }); p.face = () => {}; });
      shoot(C.scene, [], V3(0.3, 1.5, 6.8), V3(-0.3, 1.6, 6.2), V3(0, 1.3, -1), null, k);
      blit();
      if (t > bi - 0.2) sticker('MORE BIKES THAN PEOPLE', 300, pop(t, bi - 0.2), '#F28A2E', 76, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.2 + i * 0.4, 'ding', { gain: 0.25 }); cue(bi - 0.2, 'pop'); }

  // 5 · Amsterdam has 100+ km of canals
  { const st = cut(4), hu = Wd('hundred', 4);
    add({ id: 'S05', at: st, note: 'AMSTERDAM: a long canal lined with gabled houses; a canal boat with waving passengers glides along; counter to 100+ KM', draw(lt, d, t, blit) {
      Dm.tick(t); const k = eio(clamp(lt / d)), x = lerp(-3, 2.5, k);
      boat.position.set(x, Math.sin(t * 2) * 0.03, -1.6);
      boatPax.forEach((p, i) => { p.at(x - 0.9 + i * 0.75, 0.35, -1.25); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 12, 20], blink: blink(t, i) }); });
      shoot(Dm.scene, boatPax, V3(x * 0.6, 2.0, 7.2), V3(x * 0.6, 2.4, 6.5), V3(x * 0.7, 1.4, -2.5), null, k);
      blit();
      badge('AMSTERDAM', 540, 240, pop(lt, 0.05), 84);
      counter(t, hu - 0.3, hu + 1.0, 1, 100, (n) => `${n}+ KM OF CANALS`, 400, '#3C5FA8', 84);
    } });
    cue(st, 'whoosh'); cue(hu - 0.3, 'slide', { dur: 1.1, gain: 0.4 }); cue(hu + 0.8, 'ding', { gain: 0.5 }); }

  // 6 · RE-HOOK
  { const st = cut(5), wi = Wd('wild', 5);
    add({ id: 'S06', at: st, note: 'RE-HOOK: spinning orange paper rays; Pip leans in; THE WILD PART?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.visible = true; ray.rotation.z = t * 0.8; scale.visible = false; merchant.group.visible = false;
      ePip.group.visible = true; ePip.at(0, 0, 0.6); ePip.set(pipSt(t, t > wi ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(Ev.scene, [ePip, merchant], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > wi - 0.2) sticker("HERE'S THE WILD PART…", 300, pop(t, wi - 0.2), '#B8322D', 80, -0.04);
    } });
    cue(st, 'whoosh'); cue(wi - 0.2, 'slam', { gain: 0.8 }); }

  // 7 · 1637: one tulip bulb could cost as much as a house
  { const st = cut(6), si = Wd('sixteen', 6), tu = Wd('tulip', 6), ho = Wd('house.', 6);
    add({ id: 'S07', at: st, note: '1637: a golden balance scale — a single red tulip on one pan, a whole house on the other, and it balances; the merchant in a top hat gasps; 1 TULIP = 1 HOUSE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.visible = false; scale.visible = true; ePip.group.visible = false; merchant.group.visible = true;
      tulipBig.visible = t > tu - 0.2; houseSm.visible = t > ho - 0.4;
      const tilt = t < tu - 0.2 ? 0 : t < ho - 0.4 ? 0.25 : 0.25 * Math.cos((t - ho + 0.4) * 6) * Math.exp(-(t - ho + 0.4) * 2.5);
      beam.rotation.z = tilt; pans.forEach((p) => (p.rotation.z = -tilt));
      merchant.at(-0.9, 0, 1.6); merchant.set({ mood: t > ho ? 'shock' : 'sly', armR: t > ho ? [150, 40] : [40, 0], armL: t > ho ? [150, 40] : [20, 0], blink: blink(t), sweat: t > ho ? 1 : 0 });
      shoot(Ev.scene, [ePip, merchant], V3(0, 2.0, 11.5), V3(0, 2.0, 10.5), V3(0, 1.7, -1.4), null, k);
      blit();
      badge('1637', 540, 240, pop(t, si - 0.1), 96);
      if (t > ho - 0.2) sticker('1 TULIP = 1 HOUSE!', 1530, pop(t, ho - 0.2), '#B8322D', 88, 0.03);
    } });
    cue(st, 'whoosh'); cue(si - 0.1, 'ding', { gain: 0.5 }); cue(tu - 0.2, 'pop'); cue(ho - 0.4, 'thud', { gain: 0.7 }); cue(ho, 'boing', { gain: 0.5 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: striped tulip fields and a windmill; three friends and Pip wave; WHICH COUNTRY NEXT? COMMENT BELOW', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gSails.rotation.z = -t * 1.2;
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.6 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 0.9); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.1, 6.6), V3(0, 1.7, -1), V3(0, 2.3, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
