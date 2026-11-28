// NETHERLANDS (Paper Diorama). A quarter below sea level → the Dutch built land → dikes + windmills → more bikes than
// people → 100+ km of canals → the wild part → 1637: one tulip bulb = a house → CTA in the tulip fields.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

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
  // C: canal street + cyclists
  const C = stage(E, { sky: ['#8CC4E8', '#F4EAD0'], ground: '#B9A98C', road: { x: 0, col: '#C9603F', w: 3, rot: Math.PI / 2, z: -0.6 }, hills: null, trees: { n: 6, kind: 'tree', cols: ['#5E9A44'], z: [-8, -12] }, bushes: 0 });
  ['#C9603F', '#2E4E3F', '#E8B4A0', '#9AB8D8', '#F2D37A', '#6A4A3A', '#D96C4A', '#7A9A9A', '#C9603F', '#E9DCC0'].forEach((c, i) => C.put(F(gabled(c, i), 200, 520, 1.8, { halo: 1 }), -9 + i * 2, 0, -3.4));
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
  const TRADER = (i) => ({ body: ['#2E2E44', '#5A3A22', '#3E4A5A', '#6A2A3A'][i % 4], pattern: 'vest', patCol: ['#1F1C33', '#3E2C1E', '#2E3A4A', '#4A1A2A'][i % 4], hat: ['tophat', 'bowler', 'tophat', 'bowler'][i % 4], hatCol: '#1F1C33', neck: 'collar', neckCol: '#F4EFE4', extra: i % 2 ? ['mustache'] : [] });
  const striped = (g, w, h) => { g.strokeStyle = '#3E8A34'; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, h * 0.38); g.stroke(); g.fillStyle = '#4E9A3C'; g.beginPath(); g.ellipse(w * 0.34, h * 0.7, w * 0.12, h * 0.2, -0.5, 0, 7); g.fill();
    g.save(); g.beginPath(); g.moveTo(w * 0.2, h * 0.08); g.lineTo(w * 0.36, h * 0.18); g.lineTo(w * 0.5, h * 0.02); g.lineTo(w * 0.64, h * 0.18); g.lineTo(w * 0.8, h * 0.08); g.quadraticCurveTo(w * 0.82, h * 0.44, w / 2, h * 0.44); g.quadraticCurveTo(w * 0.18, h * 0.44, w * 0.2, h * 0.08); g.clip(); g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#C8282E'; for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(w * (0.18 + k * 0.1), h * 0.44); g.quadraticCurveTo(w * (0.2 + k * 0.1), h * 0.2, w * (0.24 + k * 0.1), h * 0.0); g.lineTo(w * (0.26 + k * 0.1), h * 0.0); g.quadraticCurveTo(w * (0.24 + k * 0.1), h * 0.22, w * (0.22 + k * 0.1), h * 0.44); g.fill(); } g.restore(); };
  const CONTRACT = PROPS.paper('BULB');
  const giant = centred(F(striped, 300, 420, 1.6, { halo: 1 })); Ev.scene.add(giant);
  const chairs = []; for (let k = 0; k < 6; k++) { const c = new THREE.Group(); box(0.5, 0.06, 0.5, '#8A5A34', 0, 0.5, 0, c); box(0.5, 0.6, 0.06, '#8A5A34', 0, 0.8, -0.22, c); [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(([x, z]) => box(0.05, 0.5, 0.05, '#6A4028', x, 0.25, z, c)); c.position.set(-1.1 + (k % 3) * 1.1, 0, -1.1 + Math.floor(k / 3) * 0.8); Ev.scene.add(c); chairs.push(c); }
  const auctioneer = person(TRADER(1)); Ev.scene.add(auctioneer.group);
  const traders = [0, 1, 2, 3].map((i) => { const p = person(TRADER(i)); C.scene.add(p.group); return p; });
  const sad = [0, 2].map((i) => { const p = person(TRADER(i)); Ev.scene.add(p.group); return p; });
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const fans = [0, 2].map((i) => { const p = person(NL(i)); G.scene.add(p.group); return p; });
  const graph = (t, t0, t1, crash, y = 420) => { const s = pop(t, t0); if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.fillStyle = PA.CREAM; ctx.shadowColor = 'rgba(50,25,8,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; ctx.fillRect(-300, -160, 600, 320); ctx.shadowColor = 'transparent'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-260, -130); ctx.lineTo(-260, 130); ctx.lineTo(270, 130); ctx.stroke();
    const p = clamp((t - t0) / (t1 - t0)); ctx.strokeStyle = crash ? '#B8322D' : '#2E7D4A'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.beginPath(); const N = 40; for (let k = 0; k <= N * p; k++) { const a = k / N, x = -250 + a * 510; let yv = crash ? (a < 0.4 ? -110 + a * 20 : -100 + (a - 0.4) / 0.6 * 220) : 110 - Math.pow(a, 2.2) * 230; yv += Math.sin(k * 1.7) * 6; k ? ctx.lineTo(x, yv) : ctx.moveTo(x, yv); } ctx.stroke(); ctx.fillStyle = INK; ctx.font = '700 34px Caladea'; ctx.fillText('PRICE', -250, -170 + 20); ctx.restore(); };
  const evReset = () => { ray.visible = false; scale.visible = false; giant.visible = false; chairs.forEach((c) => (c.visible = false)); [ePip, merchant, auctioneer, ...sad].forEach((p) => (p.group.visible = false)); };

  // 1 · HOOK: a tulip bulb once cost as much as a house
  { const tu = Wd('tulip', 0), ho = Wd('house?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: a golden balance scale — a single red tulip on one pan, a whole house on the other, and they balance; a merchant in a top hat gasps; 1 TULIP = 1 HOUSE?!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); evReset(); scale.visible = true; merchant.group.visible = true;
      tulipBig.visible = t > tu - 0.3; houseSm.visible = t > ho - 0.6;
      const tilt = t < tu - 0.3 ? 0 : t < ho - 0.6 ? 0.25 : 0.25 * Math.cos((t - ho + 0.6) * 6) * Math.exp(-(t - ho + 0.6) * 2.5);
      beam.rotation.z = tilt; pans.forEach((p) => (p.rotation.z = -tilt));
      merchant.at(-0.9, 0, 1.6); merchant.set({ mood: t > ho - 0.2 ? 'shock' : 'sly', armR: t > ho - 0.2 ? [150, 40] : [40, 0], armL: t > ho - 0.2 ? [150, 40] : [20, 0], blink: blink(t), sweat: t > ho ? 1 : 0 });
      shoot(Ev.scene, [merchant], V3(0, 2.0, 11.0), V3(0, 2.0, 10.0), V3(0, 1.7, -1.4), null, k);
      blit();
      if (t < ho - 0.6) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('1 TULIP = 1 HOUSE?!', 260, pop(t, ho - 0.6), '#B8322D', 92, 0.03);
    } });
    cue(0, 'slam', { gain: 0.6 }); cue(tu - 0.3, 'pop'); cue(ho - 0.6, 'thud', { gain: 0.7 }); cue(ho, 'boing', { gain: 0.5 }); }

  // 2 · in the 1630s tulips were the hottest thing
  { const st = cut(1), si = Wd('sixteen-thirties,', 1), ho = Wd('hottest', 1);
    add({ id: 'S02', at: st, note: 'TULIP CRAZE: stripes of red, yellow and pink tulips to the windmill; two well-dressed fans swoon over them; 1630s', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gSails.rotation.z = -t * 1.2; friends.forEach((p) => (p.group.visible = false)); gPip.group.visible = false; LS.hide();
      fans.forEach((p, i) => { p.group.visible = true; p.at(i ? 0.7 : -0.7, 0, 0.6); p.set({ mood: 'laugh', armL: [150, 30], armR: [100, -60], holdR: (g, x, y) => tulip(i ? '#F2C230' : '#D2312E')(Object.assign(g), x - 50, y - 160) || 0, v: 't' + i, blink: blink(t, i), bob: Math.abs(Math.sin(t * 6 + i)) * 6 }); });
      shoot(G.scene, fans, V3(0.1, 1.5, 6.6), V3(0, 2.2, 6.0), V3(0, 1.3, -1), V3(0, 1.5, -4), k);
      blit();
      if (t < ho - 0.2) badge('THE 1630s', 540, 260, pop(t, si - 0.1), 88);
      else sticker('TULIP CRAZE!', 260, pop(t, ho - 0.2), '#B8322D', 100, -0.03);
    } });
    cue(st, 'whoosh'); cue(si - 0.1, 'ding', { gain: 0.4 }); cue(ho - 0.2, 'sparkle', { dur: 1.2 }); }

  // 3 · the rarest, flame-striped ones, were worth a fortune
  { const st = cut(2), fl = Wd('flame-striped', 2), fo = Wd('fortune.', 2);
    add({ id: 'S03', at: st, note: 'a spotlight on one giant flame-striped tulip turning slowly on a velvet stage; the merchant gasps; THE RAREST: FLAME-STRIPED · WORTH A FORTUNE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); evReset(); ray.visible = true; ray.rotation.z = t * 0.4; giant.visible = true; giant.position.set(0, 1.9, -1.0); giant.rotation.y = Math.sin(t * 1.5) * 0.4;
      merchant.group.visible = true; merchant.at(1.1, 0, 0.8); merchant.set({ mood: t > fo - 0.3 ? 'shock' : 'happy', armL: [150, 40], armR: [60, -40], blink: blink(t) });
      shoot(Ev.scene, [merchant], V3(0.3, 2.0, 6.0), V3(0.1, 2.0, 5.0), V3(0.2, 1.8, -1), null, k, LOOKS.close);
      blit();
      if (t < fo - 0.3) { if (t > fl - 0.2) sticker('THE RAREST: FLAME-STRIPED', 260, pop(t, fl - 0.2), '#C8282E', 72, -0.03); }
      else sticker('WORTH A FORTUNE!', 260, pop(t, fo - 0.3), '#2E7D4A', 92, 0.03);
    } });
    cue(st, 'whoosh'); cue(fl - 0.2, 'sparkle', { dur: 1.4 }); cue(fo - 0.3, 'ding', { gain: 0.6 }); }

  // 4 · people bought bulbs still in the ground, hoping to sell for more
  { const st = cut(3), gr = Wd('ground,', 3), mo = Wd('more.', 3);
    add({ id: 'S04', at: st, note: 'on a canal street traders in top hats wave paper contracts and shout prices; a price chart climbs and climbs; BUYING BULBS STILL IN THE GROUND', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      traders.forEach((p, i) => { p.at(-1.5 + i * 1.0, 0, -0.2 + (i % 2) * 0.4); p.set({ mood: i % 2 ? 'laugh' : 'sly', armR: [140 + Math.sin(t * 8 + i) * 20, 10], holdR: CONTRACT, v: 'c', talk: talk(t + i), blink: blink(t, i), legs: (Math.floor(t * 5) + i) % 3 === 0 ? 'jump' : 'stand' }); });
      shoot(C.scene, traders, V3(0.1, 1.6, 7.2), V3(0, 1.7, 6.4), V3(0, 1.4, -1), null, k);
      blit();
      if (t > gr - 0.4) sticker('BULBS STILL IN THE GROUND!', 260, pop(t, gr - 0.4), '#8A5A34', 70, -0.03);
      graph(t, st + 0.3, mo, false, 560);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.3 + i * 0.5, 'pop', { gain: 0.3 }); cue(st + 0.3, 'slide', { dur: 3, gain: 0.35 }); }

  // 5 · at the peak one bulb = a fine house in Amsterdam
  { const st = cut(4), pe = Wd('peak,', 4), am = Wd('Amsterdam.', 4);
    add({ id: 'S05', at: st, note: 'back at the scale: the striped bulb on one side, a tall Amsterdam canal house on the other — perfectly balanced; the merchant faints sideways; = A FINE HOUSE IN AMSTERDAM', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); evReset(); scale.visible = true; tulipBig.visible = houseSm.visible = true; merchant.group.visible = true;
      const tilt = 0.06 * Math.sin(t * 3) * Math.exp(-lt); beam.rotation.z = tilt; pans.forEach((p) => (p.rotation.z = -tilt));
      merchant.at(-0.9, 0, 1.6); merchant.set({ mood: t > am - 0.3 ? 'dizzy' : 'proud', lean: t > am - 0.3 ? -18 : 0, armL: [60, 0], armR: [60, 0], blink: blink(t) });
      shoot(Ev.scene, [merchant], V3(0.3, 2.2, 10.0), V3(0.1, 2.1, 8.8), V3(0, 1.7, -1.4), null, k);
      blit();
      if (t < am - 0.6) { if (t > pe - 0.1) badge('AT THE PEAK', 540, 260, pop(t, pe - 0.1), 84); }
      else sticker('= A HOUSE IN AMSTERDAM', 260, pop(t, am - 0.6), '#B8322D', 76, 0.03);
    } });
    cue(st, 'whoosh'); cue(pe - 0.1, 'ding', { gain: 0.5 }); cue(am - 0.3, 'boing', { gain: 0.5 }); }

  // 6 · Feb 1637: buyers stopped showing up
  { const st = cut(5), fe = Wd('February', 5), st2 = Wd('stopped', 5);
    add({ id: 'S06', at: st, note: 'an auction room: the auctioneer raises his hammer over a tulip… to rows of EMPTY chairs; crickets; FEB 1637 · NOBODY CAME', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); evReset(); chairs.forEach((c) => (c.visible = true)); giant.visible = true; giant.position.set(1.2, 1.4, -2.6); giant.rotation.y = 0; giant.scale.setScalar(0.7);
      auctioneer.group.visible = true; auctioneer.at(-0.1, 0, -2.2); auctioneer.set({ mood: t > st2 ? 'worried' : 'happy', armR: [150, 10], holdR: (g, x, y) => { g.save(); g.translate(x, y - 60); g.fillStyle = '#8A5A34'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, 0, 12, 90); g.strokeRect(-6, 0, 12, 90); g.fillRect(-36, -26, 72, 30); g.strokeRect(-36, -26, 72, 30); g.restore(); }, v: 'gavel', talk: t < st2 ? talk(t) : 0, sweat: t > st2 ? 1 : 0, blink: blink(t) });
      shoot(Ev.scene, [auctioneer], V3(0.1, 2.4, 6.4), V3(0, 2.2, 5.4), V3(0, 1.4, -1), null, k);
      blit();
      if (t < st2 - 0.2) badge('FEBRUARY 1637', 540, 260, pop(t, fe - 0.1), 80);
      else sticker('…NOBODY CAME', 260, pop(t, st2 - 0.2), INK, 92, -0.03);
    } });
    cue(st, 'whoosh'); cue(fe - 0.1, 'ding', { gain: 0.4 }); cue(st2, 'chirp', { dur: 1.8, gain: 0.5 }); }

  // 7 · prices crashed; traders left holding very expensive flowers
  { const st = cut(6), cr = Wd('crashed', 6), ho = Wd('holding', 6);
    add({ id: 'S07', at: st, note: 'the price chart plunges; two traders sit slumped on the empty chairs, each sadly holding a single tulip, tears falling; PRICES CRASHED!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); evReset(); giant.scale.setScalar(1);
      sad.forEach((p, i) => { p.group.visible = t > ho - 0.6; p.at(i ? 0.55 : -0.55, 0, 0.4 + i * 0.3); p.set({ mood: 'sad', tears: 1, armR: [70, -70], holdR: (g, x, y) => tulip('#D2312E')(g, x - 50, y - 160), v: 'tl', lean: i ? 6 : -6, blink: blink(t, i) }); });
      shoot(Ev.scene, sad, V3(0.1, 2.0, 7.2), V3(0, 1.9, 6.4), V3(0, 1.4, 0), null, k);
      blit();
      graph(t, st + 0.1, cr + 0.8, true, 380);
      if (t > ho - 0.4) sticker('VERY EXPENSIVE FLOWERS…', 1560, pop(t, ho - 0.4), '#B8322D', 72, -0.03);
    } });
    cue(st, 'whoosh'); cue(cr - 0.3, 'slide', { dur: 0.8, gain: 0.6 }); cue(cr + 0.5, 'thud', { gain: 0.8 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip in the tulip fields by the windmill; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); gSails.rotation.z = -t * 1.2; friends.forEach((p) => (p.group.visible = false)); fans.forEach((p) => (p.group.visible = false));
      gPip.group.visible = true; gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
