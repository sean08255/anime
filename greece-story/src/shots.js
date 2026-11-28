// GREECE (Paper Diorama). ~6,000 islands, only ~200 inhabited → first Olympics ~3,000 years ago → marathon named after a
// town → the twist → the Parthenon has almost no straight lines → columns lean and bulge so they look straight → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const GR = (i) => ({ body: ['#3C6FB6', '#F4EFE4', '#D96C4A', '#7A9A4A', '#E58AA0', '#F2C230'][i % 6], pattern: ['plain', 'stripes', 'plain', 'vest', 'plain', 'check'][i % 6], patCol: ['#F4EFE4', '#3C6FB6', '#F4EFE4', '#F4EFE4', '#F4EFE4', '#F4EFE4'][i % 6], hat: ['none', 'cap', 'bun', 'none', 'flower', 'boater'][i % 6], hatCol: ['#3E2C1E', '#3C6FB6', '#3E2C1E', '#3E2C1E', '#3C6FB6', '#E9C77A'][i % 6] });
const RUN = (i) => ({ body: ['#F4EFE4', '#E9DCC0', '#F2E6CF'][i % 3], pattern: 'plain', hat: 'none', neck: 'scarf', neckCol: ['#3C6FB6', '#D2312E', '#2E9A5A'][i % 3] });
const WREATH = (g, x, y) => { g.save(); g.translate(x, y - 20); g.strokeStyle = '#5E8A3C'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 40, 0.3, Math.PI - 0.3, true); g.stroke(); g.fillStyle = '#6FA552'; for (let k = 0; k < 10; k++) { const a = Math.PI + 0.3 + k / 9 * (Math.PI - 0.6); g.beginPath(); g.ellipse(Math.cos(a) * 40, Math.sin(a) * 40, 12, 6, a + 1, 0, 7); g.fill(); } g.restore(); };

// ── drawings ──
const islet = (seed, lived) => (g, w, h) => { g.fillStyle = '#C9B48A'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * (0.2 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.3), w * 0.55, h * 0.35); g.quadraticCurveTo(w * 0.85, h * 0.45, w, h); g.fill(); g.fillStyle = '#9AAE6A'; g.beginPath(); g.ellipse(w * 0.5, h * 0.62, w * 0.3, h * 0.1, 0, 0, 7); g.fill();
  if (lived) { for (let k = 0; k < 6; k++) { const x = w * (0.22 + k * 0.1), y = h * (0.45 + (k % 2) * 0.12); g.fillStyle = '#FFFFFF'; g.fillRect(x, y, 34, 28); if (k % 3 === 1) { g.fillStyle = '#2E5FB0'; g.beginPath(); g.arc(x + 17, y, 15, Math.PI, 0); g.fill(); } else { g.fillStyle = '#5FA6D6'; g.fillRect(x + 10, y + 10, 12, 18); } } } };
const track = (g, w, h) => { g.fillStyle = '#D9B88A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FBF3E2'; g.lineWidth = 6; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(0, k * h / 4); g.lineTo(w, k * h / 4); g.stroke(); } };
const stoa = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(0, h * 0.1, w, h * 0.1); for (let k = 0; k < 12; k++) g.fillRect(k * w / 11.6, h * 0.2, w * 0.03, h * 0.72); g.fillRect(0, h * 0.9, w, h * 0.1); g.fillStyle = '#C9603F'; g.beginPath(); g.moveTo(0, h * 0.1); g.lineTo(w / 2, 0); g.lineTo(w, h * 0.1); g.fill(); };
const olive = (g, w, h) => { g.strokeStyle = '#7A5A3A'; g.lineWidth = 22; g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w * 0.35, h * 0.6, w * 0.5, h * 0.4); g.stroke(); g.fillStyle = '#8EA06A'; [[0.5, 0.3, 0.32], [0.28, 0.38, 0.2], [0.72, 0.36, 0.22]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }); };
const parthenon = (lean) => (g, w, h) => { // lean 0..1 exaggerates the real curves
  const base = (x) => h * 0.92 - Math.sin(x / w * Math.PI) * h * 0.04 * lean;
  g.fillStyle = '#E9DCC0'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, base(0)); for (let x = 0; x <= w; x += 10) g.lineTo(x, base(x)); g.lineTo(w, h); g.fill();
  const n = 8; for (let k = 0; k < n; k++) { const cx = w * (0.08 + k * 0.84 / (n - 1)), tilt = (cx - w / 2) / w * -0.3 * lean, bw = w * 0.05, bulge = 1 + 0.7 * lean; g.save(); g.translate(cx, base(cx)); g.rotate(tilt); g.fillStyle = '#F2E8D4'; g.beginPath(); g.moveTo(-bw / 2, 0); g.quadraticCurveTo(-bw / 2 * bulge * 1.1, -h * 0.3, -bw * 0.42, -h * 0.6); g.lineTo(bw * 0.42, -h * 0.6); g.quadraticCurveTo(bw / 2 * bulge * 1.1, -h * 0.3, bw / 2, 0); g.fill(); g.fillStyle = 'rgba(150,130,100,0.25)'; g.fillRect(-2, -h * 0.6, 4, h * 0.6); g.restore(); }
  g.fillStyle = '#E9DCC0'; g.fillRect(w * 0.02, h * 0.2, w * 0.96, h * 0.14); g.fillStyle = '#D9CFB8'; for (let k = 0; k < 16; k++) g.fillRect(w * (0.03 + k * 0.06), h * 0.22, w * 0.03, h * 0.08);
  g.fillStyle = '#E9DCC0'; g.beginPath(); g.moveTo(0, h * 0.2); g.lineTo(w / 2, h * 0.03); g.lineTo(w, h * 0.2); g.fill(); };
const acropolis = (g, w, h) => { g.fillStyle = '#B8A88A'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.08, h * 0.2); g.lineTo(w * 0.92, h * 0.15); g.lineTo(w, h); g.fill(); g.fillStyle = '#9AAE6A'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * 0.1, h * 0.6, w * 0.2, h); g.fill(); g.beginPath(); g.moveTo(w * 0.8, h); g.quadraticCurveTo(w * 0.9, h * 0.6, w, h); g.fill(); };
const line = (g, w, h) => { g.fillStyle = '#D2312E'; g.fillRect(0, h * 0.3, w, h * 0.4); };
const cliffTown = (g, w, h) => { g.fillStyle = '#A8806A'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.3); g.quadraticCurveTo(w * 0.5, h * 0.1, w, h * 0.35); g.lineTo(w, h); g.fill(); for (let k = 0; k < 26; k++) { const x = (k * 97 % 100) / 100 * w * 0.94, y = h * (0.22 + ((k * 37) % 50) / 100); g.fillStyle = '#FFFFFF'; g.fillRect(x, y, 46, 36); if (k % 4 === 0) { g.fillStyle = '#2E5FB0'; g.beginPath(); g.arc(x + 23, y, 20, Math.PI, 0); g.fill(); } else { g.fillStyle = '#5FA6D6'; g.fillRect(x + 16, y + 14, 14, 22); } } };
const sign = (g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(w * 0.1, h * 0.4, 16, h * 0.6); g.fillStyle = '#2E5FB0'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.86, 0); g.lineTo(w, h * 0.2); g.lineTo(w * 0.86, h * 0.4); g.lineTo(0, h * 0.4); g.fill(); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.2}px Caladea`; g.textBaseline = 'middle'; g.fillText('MARATHON', w * 0.06, h * 0.21); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // B: ancient Olympia
  const B = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#C9B48A', hills: ['#9CB86A', '#7E9A5A', '#6A8A4A', '#8E9AB0'], trees: { n: 6, kind: 'cypress', cols: ['#3F6E3A'], z: [-12, -20] }, bushes: 0 });
  const tr = F(track, 1600, 300, 30, { halo: 0, edge: 0, shadow: false, pad: 2 }); tr.rotation.x = -Math.PI / 2; tr.position.set(0, 0.015, 0.6); B.scene.add(tr);
  B.put(F(stoa, 1200, 380, 12, { halo: 1.6 }), 0, 0, -7); [-4, 4.5].forEach((x) => B.put(F(olive, 300, 360, 2.4, { halo: 1 }), x, 0, -3.5));
  const runners = [0, 1, 2].map((i) => { const p = person(RUN(i)); B.scene.add(p.group); return p; });
  const judge = person({ body: '#F4EFE4', pattern: 'plain', hat: 'none', neck: 'scarf', neckCol: '#8A5AA8', extra: ['mustache'] }); B.scene.add(judge.group);
  const mSign = B.put(F(sign, 500, 300, 1.8, { halo: 0.8 }), 1.2, 0, -1.0);
  // D: the Parthenon on the Acropolis
  const P = stage(E, { sky: ['#7DB5E0', '#F6E8D0'], ground: '#9AAE6A', hills: ['#8CB06A', '#7E9A5A', null, '#8E9AB0'], trees: null, bushes: 5 });
  [-9, -7.5, 7.5, 9.5].forEach((x, i) => P.put(F(D.cypress('#3F6E3A'), 300, 600, 1.6, { halo: 1 }), x, 0, -10 - i));
  P.put(F(acropolis, 1200, 300, 22, { halo: 1.6, shadow: false }), 0, 0, -16);
  const par = [P.put(F(parthenon(0), 900, 420, 12, { halo: 1.6 }), 0, 4.6, -15.6), P.put(F(parthenon(1), 900, 420, 12, { halo: 1.6 }), 0, 4.6, -15.6)];
  const ruler = F(line, 600, 40, 7, { halo: 0.6, edge: 4, shadow: false }); P.scene.add(ruler);
  const visitors = [0, 1].map((i) => { const p = person(GR(i + 2)); P.scene.add(p.group); return p; }); const pPip = person(PIP); P.scene.add(pPip.group);
  // E: CTA — Santorini
  const G = stage(E, { sky: ['#6FB4E8', '#F4EAD0'], ground: '#E9DCC0', hills: null, trees: null, bushes: 0, sea: { rows: 6, z0: -3, gap: 2.5, w: 80, cols: ['#2E6FB0', '#3F86C2', '#4F93C8'] } });
  G.put(F(cliffTown, 1200, 700, 20, { halo: 2, shadow: false }), -2, -1, -22);
  G.floor.visible = false; const terrace = box(30, 0.3, 4, '#FBF3E2', 0, -0.15, 0.5, G.scene);
  const friends = [0, 1, 4].map((i) => { const p = person(GR(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const HOP = { body: '#B8322D', pattern: 'vest', patCol: '#C8952F', hat: 'cap', hatCol: '#C8952F', band: '#B8322D' };
  const PER = (i) => ({ body: ['#5A3A8A', '#3C5FA8', '#8A5AA8'][i % 3], pattern: 'stripes', patCol: '#F2C230', hat: 'bun', hatCol: '#F2C230' });
  const GEN = { body: '#B8322D', pattern: 'vest', patCol: '#C8952F', hat: 'cap', hatCol: '#C8952F', band: '#F4EFE4', extra: ['mustache'] };
  const SHIELD = (g, x, y) => { g.save(); g.translate(x, y - 60); g.fillStyle = '#C8952F'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 58, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#B8322D'; g.beginPath(); g.moveTo(0, -30); g.lineTo(26, 20); g.lineTo(-26, 20); g.closePath(); g.fill(); g.restore(); };
  const SCROLL = (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-18, -44, 36, 88); g.strokeRect(-18, -44, 36, 88); g.fillStyle = '#B8322D'; g.fillRect(-20, -6, 40, 10); g.restore(); };
  const athens = (g, w, h) => { g.fillStyle = '#7DB5E0'; g.fillRect(0, 0, 0, 0); g.fillStyle = '#4F93C8'; g.fillRect(0, h * 0.2, w, h * 0.5); g.fillStyle = '#2E5FB0'; g.font = `700 ${h * 0.2}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FBF3E2'; g.fillText('ATHENS → 40 km', w / 2, h * 0.45); g.fillStyle = '#7A4A2C'; g.fillRect(w * 0.47, h * 0.7, w * 0.06, h * 0.3); };
  const Rd = stage(E, { sky: ['#8CC4E8', '#F6E8D0'], ground: '#C9B48A', road: { x: 0, col: '#E2CBA0', w: 3, rot: Math.PI / 2, z: 0 }, hills: ['#9CB86A', '#7E9A5A', '#6A8A4A', '#8E9AB0'], trees: { n: 12, kind: 'cypress', cols: ['#3F6E3A'], x: [-30, 30], z: [-3, -12] }, bushes: 6 });
  const runner = person(RUN(1)); Rd.scene.add(runner.group); const roadSign = Rd.put(F(athens, 600, 300, 2.2, { halo: 0.8 }), 0, 0, -1.6);
  const hops = [0, 1, 2].map(() => { const p = person(HOP); Rd.scene.add(p.group); return p; }); const pers = [0, 1, 2].map((i) => { const p = person(PER(i)); Rd.scene.add(p.group); return p; });
  const gen = person(GEN); Rd.scene.add(gen.group);
  const athCrowd = [0, 1, 2, 3].map((i) => { const p = person(GR(i)); P.scene.add(p.group); return p; }); const pRunner = person(RUN(1)); P.scene.add(pRunner.group);
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const rdReset = () => { [runner, gen, ...hops, ...pers].forEach((p) => (p.group.visible = false)); roadSign.visible = false; };

  // 1 · HOOK: the marathon is named after a legendary run — and the runner didn't survive it
  { const le = Wd('legendary', 0), su = Wd('survive', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: side tracking shot — an ancient Greek messenger sprints down a dusty road past cypress trees, sweating; DID YOU KNOW? → …AND HE DIDN\'T SURVIVE?!', draw(lt, d, t, blit) {
      Rd.tick(t); const k = clamp(lt / d), x = lerp(-6, 6, k); rdReset();
      runner.group.visible = true; runner.at(x, 0, 0); runner.set({ mood: t > su - 0.3 ? 'tired' : 'proud', legs: 'run', phase: t * 12, armL: [60, 60], armR: [60, 60], sweat: 1, blink: blink(t) });
      shoot(Rd.scene, [runner], V3(x + 0.3, 1.6, 6.4), V3(x + 0.6, 1.6, 6.2), V3(x, 1.2, 0), null, k);
      blit();
      if (t < su - 0.5) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker("…AND HE DIDN'T SURVIVE?!", 260, pop(t, su - 0.5), '#B8322D', 82, 0.03);
    } });
    cue(0, 'whoosh'); for (let i = 0; i < 10; i++) cue(0.2 + i * 0.5, 'tock', { gain: 0.25 }); cue(su - 0.5, 'boing', { gain: 0.5 }); }

  // 2 · 490 BC: the Greeks beat a huge Persian army near Marathon
  { const st = cut(1), be = Wd('beat', 1), ma = Wd('Marathon.', 1);
    add({ id: 'S02', at: st, note: 'the plain of Marathon: red-cloaked Greek soldiers with bronze shields charge; the purple Persian army turns and flees off-screen; 490 BC · THE GREEKS WIN!', draw(lt, d, t, blit) {
      Rd.tick(t); const k = eio(clamp(lt / d)); rdReset(); const ch = clamp((t - be + 0.4) / 2);
      hops.forEach((p, i) => { p.group.visible = true; p.at(lerp(-3.2, -0.6, ch) + i * 0.7, 0, 0.4 + (i % 2) * 0.5); p.set({ mood: 'angry', legs: ch > 0 && ch < 1 ? 'run' : 'stand', phase: t * 10 + i, armL: [80, -20], holdL: SHIELD, armR: [150, 20], v: 's', blink: blink(t, i) }); });
      pers.forEach((p, i) => { p.group.visible = true; p.at(lerp(1.2, 6, ch) + i * 0.7, 0, 0.2 + (i % 2) * 0.5); p.set({ mood: ch > 0 ? 'shock' : 'neutral', legs: ch > 0 ? 'run' : 'stand', phase: t * 12 + i, flip: ch > 0, armL: [150, 40], armR: [150, 40], sweat: 1, blink: 0 }); });
      shoot(Rd.scene, [...hops, ...pers], V3(0.6, 2.2, 8.4), V3(0.8, 2.4, 7.6), V3(0.4, 1.3, 0), null, k);
      blit();
      if (t < be - 0.2) badge('490 BC · MARATHON', 540, 260, pop(lt, 0.1), 80);
      else sticker('THE GREEKS WIN!', 260, pop(t, be - 0.2), '#B8322D', 96, -0.03);
    } });
    cue(st, 'whoosh'); cue(be - 0.4, 'slide', { dur: 1, gain: 0.5 }); for (let i = 0; i < 5; i++) cue(be + i * 0.25, 'thud', { gain: 0.4 }); cue(ma, 'sparkle', { dur: 1 }); }

  // 3 · legend says a messenger, Pheidippides, carried the news to Athens
  { const st = cut(2), ph = Wd('Pheidippides', 2), at = Wd('Athens.', 2);
    add({ id: 'S03', at: st, note: 'the general hands a scroll to a young messenger, who salutes and turns to run; LEGEND: PHEIDIPPIDES', draw(lt, d, t, blit) {
      Rd.tick(t); const k = eio(clamp(lt / d)); rdReset();
      gen.group.visible = runner.group.visible = true; gen.at(-0.6, 0, 0.4); runner.at(0.6, 0, 0.6);
      const handed = t > ph + 0.6;
      gen.set({ mood: 'proud', armR: [90, 0], holdR: handed ? null : SCROLL, v: handed ? 'n' : 'sc', talk: talk(t, t < ph), blink: blink(t) });
      runner.set({ mood: 'proud', armL: [90, 0], holdL: handed ? SCROLL : null, armR: t > at - 0.6 ? [160, -100] : [20, 0], v: handed ? 'sc' : 'n', flip: true, blink: blink(t, 1) });
      shoot(Rd.scene, [gen, runner], V3(0.1, 1.6, 5.4), V3(0, 1.6, 4.6), V3(0, 1.4, 0), null, k, LOOKS.close);
      blit();
      if (t > ph - 0.2) sticker('LEGEND: PHEIDIPPIDES', 260, pop(t, ph - 0.2), '#3C5FA8', 80, -0.03);
    } });
    cue(st, 'whoosh'); cue(ph + 0.6, 'pop'); cue(at - 0.6, 'ding', { gain: 0.4 }); }

  // 4 · he ran about 40 km without stopping
  { const st = cut(3), fo = Wd('forty', 3);
    add({ id: 'S04', at: st, note: 'he races past a road sign ATHENS → 40 KM, sweating, legs a blur; a km counter spins up to 40', draw(lt, d, t, blit) {
      Rd.tick(t); const k = clamp(lt / d), x = lerp(-4, 4, k); rdReset(); roadSign.visible = true;
      runner.group.visible = true; runner.at(x, 0, 0); runner.set({ mood: 'tired', legs: 'run', phase: t * 14, armL: [60, 60], armR: [60, 60], holdL: SCROLL, v: 'sc', sweat: 1, blink: blink(t) });
      shoot(Rd.scene, [runner], V3(x * 0.6, 1.7, 6.8), V3(x * 0.6 + 0.4, 1.6, 6.4), V3(x * 0.8, 1.2, 0), null, k);
      blit();
      counter(t, st + 0.1, st + d - 0.2, 0, 40, (n) => `${n} KM`, 260, '#B8322D', 110, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.1 + i * 0.35, 'tock', { gain: 0.3 }); }

  // 5 · he burst into the city and shouted: Victory!
  { const st = cut(4), vi = Wd('Victory!', 4);
    add({ id: 'S05', at: st, note: 'Athens, the Acropolis behind: the messenger bursts in among townspeople, throws up his arms and shouts "NIKI! — VICTORY!"; the crowd cheers', draw(lt, d, t, blit) {
      P.tick(t); const k = eio(clamp(lt / d)); visitors.forEach((p) => (p.group.visible = false)); pPip.group.visible = false; ruler.visible = false; par[1].visible = false;
      pRunner.group.visible = true; pRunner.at(lerp(-3, 0, eo(clamp(lt / 1.2))), 0, 1.4); pRunner.lean = 0; pRunner.set({ mood: t > vi ? 'laugh' : 'tired', legs: lt < 1.2 ? 'run' : 'stand', phase: t * 12, armL: t > vi - 0.2 ? [165, 10] : [60, 60], armR: t > vi - 0.2 ? [165, 10] : [60, 60], sweat: 1, blink: blink(t) });
      athCrowd.forEach((p, i) => { p.group.visible = true; p.at(-1.8 + i * 1.2, 0, -0.4 - (i % 2) * 0.4); p.set({ mood: t > vi ? 'laugh' : 'shock', armL: t > vi ? [150, 20] : [30, 0], armR: t > vi ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(P.scene, [pRunner, ...athCrowd], V3(0.2, 2.2, 9.0), V3(0, 2.4, 8.2), V3(0, 2.8, -3), null, k);
      blit();
      if (t > vi - 0.2) bubble('NIKI!', '(VICTORY!)', 540, 420, pop(t, vi - 0.2), [-40, 190], 72);
    } });
    cue(st, 'whoosh'); cue(vi - 0.2, 'slam', { gain: 0.7 }); cue(vi, 'sparkle', { dur: 1.4 }); }

  // 6 · then, the story goes, he collapsed from exhaustion
  { const st = cut(5), co = Wd('collapsed', 5);
    add({ id: 'S06', at: st, note: 'the messenger wobbles, dizzy, and slowly topples over; the crowd gasps and rushes in; …THEN HE COLLAPSED', draw(lt, d, t, blit) {
      P.tick(t); const k = eio(clamp(lt / d)); const f = eio(seg(t, co - 0.4, co + 0.5)); visitors.forEach((p) => (p.group.visible = false)); pPip.group.visible = false; ruler.visible = false; par[1].visible = false; pRunner.group.visible = true; athCrowd.forEach((p, i) => { p.group.visible = true; p.at(-1.8 + i * 1.2, 0, -0.4 - (i % 2) * 0.4); });
      pRunner.at(0, -f * 0.2, 1.4); pRunner.set({ mood: f > 0.3 ? 'dizzy' : 'tired', lean: f * 30, squash: f * 0.25, armL: [30, 0], armR: [30, 0], sweat: 1, blink: f > 0.8 ? 1 : 0 });
      athCrowd.forEach((p, i) => p.set({ mood: t > co ? 'shock' : 'laugh', armL: t > co ? [150, 40] : [150, 20], armR: t > co ? [150, 40] : [150, 20], blink: 0 }));
      shoot(P.scene, [pRunner, ...athCrowd], V3(0.2, 1.9, 7.0), V3(0.1, 1.7, 6.2), V3(0, 1.4, -0.5), null, k);
      blit();
      if (t > co - 0.2) sticker('…THEN HE COLLAPSED', 260, pop(t, co - 0.2), INK, 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(co, 'thud', { gain: 0.7 }); }

  // 7 · 2,000+ years later the first modern Olympics turned it into the marathon
  { const st = cut(6), ol = Wd('Olympics', 6), ma = Wd('marathon.', 6);
    add({ id: 'S07', at: st, note: 'Olympic stadium track: modern runners with number bibs race past a cheering crowd and a judge; ATHENS 1896 · THE MARATHON!', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)); mSign.visible = false;
      runners.forEach((p, i) => { p.group.visible = true; p.at(lerp(-5, 3, clamp(lt / d)) - i * 0.9, 0, 0.2 + i * 0.5); p.set({ mood: 'laugh', legs: 'run', phase: t * 12 + i, armL: [60, 50], armR: [60, 50], sweat: 1, blink: blink(t, i) }); });
      judge.group.visible = true; judge.at(2.0, 0, -0.4); judge.set({ mood: 'proud', armR: [140, 0], blink: blink(t, 1) });
      shoot(B.scene, [...runners, judge], V3(0.4, 1.7, 8.0), V3(0.8, 1.8, 7.2), V3(0, 1.2, -0.5), null, k);
      blit();
      if (t < ma - 0.3) badge('ATHENS 1896 · OLYMPICS', 540, 260, pop(t, ol - 0.2), 72);
      else sticker('THE MARATHON!', 260, pop(t, ma - 0.3), '#2E5FB0', 100, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 10; i++) cue(st + 0.1 + i * 0.4, 'tock', { gain: 0.25 }); cue(ma - 0.3, 'ding', { gain: 0.6 }); cue(ma, 'sparkle', { dur: 1.2 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip on a white Santorini terrace; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false));
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
