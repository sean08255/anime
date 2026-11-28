// MEXICO (Paper Diorama). Mexico City sinks up to 50 cm a year → built on an ancient lake → Tenochtitlan on an island →
// corn first grown here ~9,000 years ago → the twist → a clap at Chichén Itzá echoes like a bird's chirp → CTA.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const MX = (i) => ({ body: ['#2E9A5A', '#D2312E', '#F2C230', '#E58AA0', '#3C6FB6', '#F28A2E'][i % 6], pattern: ['plain', 'stripes', 'vest', 'plain', 'check', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['boater', 'none', 'bun', 'flower', 'cap', 'none'][i % 6], hatCol: ['#E9C77A', '#3E2C1E', '#1F1C1C', '#D2312E', '#2E9A5A', '#3E2C1E'][i % 6], band: '#D2312E' });
const FARM = { body: '#F4EFE4', pattern: 'plain', hat: 'boater', hatCol: '#D9B26A', band: '#8A5A2B', neck: 'scarf', neckCol: '#D2312E', extra: ['mustache'] };

// ── drawings ──
const skyline = (g, w, h) => { const cols = ['#C9D4E0', '#E8D2B0', '#B8C8D8', '#E0C0C0', '#D0D8C0', '#F2D37A']; for (let k = 0; k < 10; k++) { const bw = w / 10, bh = h * (0.35 + rnd(k + 3) * 0.6); g.fillStyle = cols[k % 6]; g.fillRect(k * bw + 2, h - bh, bw - 6, bh); g.fillStyle = '#7A90A8'; for (let r = 0; r < bh / 44 - 1; r++) for (let c = 0; c < 3; c++) g.fillRect(k * bw + 10 + c * bw / 3.4, h - bh + 16 + r * 44, bw / 6, 22); } };
const angel = (g, w, h) => { g.fillStyle = '#E9DCC0'; g.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.82); g.fillStyle = '#D9CFB8'; for (let k = 0; k < 6; k++) g.fillRect(w * 0.4, h * (0.3 + k * 0.1), w * 0.2, 8); g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(w / 2, h * 0.08, w * 0.1, 0, 7); g.fill(); g.beginPath(); g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.15, h * 0.02); g.lineTo(w * 0.35, h * 0.14); g.closePath(); g.fill(); g.beginPath(); g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.85, h * 0.02); g.lineTo(w * 0.65, h * 0.14); g.closePath(); g.fill(); g.fillRect(w * 0.45, h * 0.1, w * 0.1, h * 0.09); };
const steps = (g, w, h) => { g.fillStyle = '#D9CFB8'; for (let k = 0; k < 8; k++) g.fillRect(w * (0.06 * k * 0.5), h - (k + 1) * h / 8, w * (1 - 0.06 * k), h / 8 - 4); };
const ruler = (g, w, h) => { g.fillStyle = '#F2C230'; g.fillRect(0, 0, w, h); g.fillStyle = INK; for (let k = 0; k <= 20; k++) g.fillRect(0, k * h / 20, k % 5 ? w * 0.35 : w * 0.65, 4); g.font = `700 ${w * 0.4}px Caladea`; g.fillText('cm', w * 0.2, h * 0.98); };
const clay = (g, w, h) => { g.fillStyle = '#7A8A94'; g.fillRect(0, 0, w, h); for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? 'rgba(80,110,130,0.5)' : 'rgba(150,170,180,0.4)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (0.1 + k * 0.15) + Math.sin(x / 70 + k) * 10); g.lineTo(w, h); g.fill(); } g.fillStyle = 'rgba(90,150,200,0.35)'; for (let k = 0; k < 30; k++) { g.beginPath(); g.arc(rnd(k) * w, h * (0.3 + rnd(k + 3) * 0.6), 6 + rnd(k * 2) * 8, 0, 7); g.fill(); } };
const lakeGhost = (g, w, h) => { g.fillStyle = 'rgba(80,150,210,0.55)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; for (let k = 0; k < 5; k++) { g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, h * (0.15 + k * 0.18) + Math.sin(x / 40 + k) * 8); g.stroke(); } };
const templo = (g, w, h) => { // twin-temple pyramid of Tenochtitlan
  g.fillStyle = '#E2C8A0'; for (let k = 0; k < 5; k++) { const sw = w * (0.9 - k * 0.14); g.fillRect((w - sw) / 2, h * (0.9 - k * 0.14), sw, h * 0.14 + 1); } g.fillStyle = '#C9A878'; g.fillRect(w * 0.4, h * 0.34, w * 0.2, h * 0.66);
  [[0.34, '#3C6FB6'], [0.66, '#D2312E']].forEach(([x, c]) => { g.fillStyle = c; g.fillRect(w * x - w * 0.08, h * 0.12, w * 0.16, h * 0.22); g.fillStyle = '#F4EFE4'; g.fillRect(w * x - w * 0.03, h * 0.24, w * 0.06, h * 0.1); g.fillStyle = c; g.beginPath(); g.moveTo(w * x - w * 0.09, h * 0.12); g.lineTo(w * x, h * 0.02); g.lineTo(w * x + w * 0.09, h * 0.12); g.fill(); });
};
const island = (g, w, h) => { g.fillStyle = '#B8A070'; g.beginPath(); g.ellipse(w / 2, h * 0.8, w * 0.48, h * 0.2, 0, 0, 7); g.fill(); g.fillStyle = '#7EB04A'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(w * (0.08 + k * 0.105), h * 0.66, 30, 0, 7); g.fill(); } g.fillStyle = '#F4EFE4'; for (let k = 0; k < 8; k++) g.fillRect(w * (0.1 + k * 0.1), h * 0.62, 40, 34); };
const canoe = (g, w, h) => { g.fillStyle = '#8A5A34'; g.beginPath(); g.moveTo(0, h * 0.3); g.quadraticCurveTo(w / 2, h * 1.3, w, h * 0.3); g.closePath(); g.fill(); };
const corn = (g, w, h) => { g.strokeStyle = '#4E9A3C'; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, h * 0.05); g.stroke(); g.fillStyle = '#5EAE48'; [[0.7, -0.7], [0.5, 0.8], [0.35, -0.6]].forEach(([y, a]) => { g.save(); g.translate(w / 2, h * y); g.rotate(a); g.beginPath(); g.ellipse(0, -h * 0.12, 10, h * 0.14, 0, 0, 7); g.fill(); g.restore(); }); g.fillStyle = '#F2C230'; g.beginPath(); g.ellipse(w * 0.62, h * 0.42, 16, 42, 0.3, 0, 7); g.fill(); g.fillStyle = '#E9DCC0'; g.fillRect(w / 2 - 3, 0, 6, h * 0.06); };
const castillo = (g, w, h) => { g.fillStyle = '#D9C8A0'; for (let k = 0; k < 9; k++) { const sw = w * (0.98 - k * 0.075); g.fillRect((w - sw) / 2, h * (0.92 - k * 0.085), sw, h * 0.085 + 1); g.fillStyle = 'rgba(120,90,50,0.25)'; g.fillRect((w - sw) / 2, h * (0.92 - k * 0.085) + h * 0.07, sw, 6); g.fillStyle = '#D9C8A0'; }
  g.fillStyle = '#C9B48A'; g.beginPath(); g.moveTo(w * 0.4, h); g.lineTo(w * 0.45, h * 0.2); g.lineTo(w * 0.55, h * 0.2); g.lineTo(w * 0.6, h); g.fill(); g.fillStyle = 'rgba(80,60,30,0.3)'; for (let k = 0; k < 24; k++) g.fillRect(w * 0.42, h * (0.22 + k * 0.032), w * 0.16, 4);
  g.fillStyle = '#D9C8A0'; g.fillRect(w * 0.38, h * 0.08, w * 0.24, h * 0.13); g.fillStyle = '#5A4A3A'; g.fillRect(w * 0.46, h * 0.13, w * 0.08, h * 0.08); };
const ring = (g, w, h) => { g.strokeStyle = '#FBF3E2'; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); };
const quetzal = (g, w, h) => { g.fillStyle = '#2E9A5A'; g.beginPath(); g.ellipse(w * 0.32, h * 0.4, w * 0.16, h * 0.14, -0.2, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * 0.42, h * 0.45); g.quadraticCurveTo(w * 0.8, h * 0.5, w, h * 0.9); g.quadraticCurveTo(w * 0.7, h * 0.6, w * 0.4, h * 0.52); g.fill(); g.fillStyle = '#D2312E'; g.beginPath(); g.ellipse(w * 0.3, h * 0.5, w * 0.08, h * 0.07, 0, 0, 7); g.fill(); g.fillStyle = '#2E9A5A'; g.beginPath(); g.arc(w * 0.18, h * 0.3, w * 0.08, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(w * 0.1, h * 0.29); g.lineTo(w * 0.02, h * 0.32); g.lineTo(w * 0.1, h * 0.34); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.16, h * 0.28, 5, 0, 7); g.fill(); };
const picado = (cols) => (g, w, h) => { g.strokeStyle = '#3E2C1E'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 6); g.lineTo(w, 6); g.stroke(); const n = cols.length, fw = w / n; cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(i * fw + 6, 6); g.lineTo((i + 1) * fw - 6, 6); g.lineTo((i + 1) * fw - 6, h * 0.8); for (let k = 0; k < 5; k++) g.lineTo((i + 1) * fw - 6 - (k + 0.5) * (fw - 12) / 5, h * (k % 2 ? 0.8 : 1)); g.lineTo(i * fw + 6, h * 0.8); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; [[0.3, 0.3], [0.7, 0.3], [0.5, 0.55]].forEach(([a, b]) => { g.beginPath(); g.arc(i * fw + fw * a, h * b, fw * 0.08, 0, 7); g.fill(); }); g.globalCompositeOperation = 'source-over'; }); };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // A: Mexico City on a cut-away block of wet clay
  const A = stage(E, { sky: ['#8CC4E8', '#F6E2BE'], ground: '#B9A98C', hills: [null, '#9AA48A', '#8A9480', '#8E9AB0'], trees: null, bushes: 0, peaks: [[-20, -80, 40, 22, '#8A9AB8', 0.25], [22, -90, 46, 26, '#7C8AA8', 0.28]] }); A.floor.visible = false;
  const city = new THREE.Group(); A.scene.add(city);
  const blk = box(16, 4, 8, '#9A8A70', 0, -2, -2, city); const clayF = F(clay, 1600, 400, 16, { halo: 0, edge: 0, shadow: false, pad: 2 }); clayF.position.set(0, -4, 2.02); city.add(clayF);
  const sky1 = F(skyline, 1600, 600, 12, { halo: 1.4 }); sky1.position.set(0, 0, -4); city.add(sky1);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), PA.cardMat('#B9A98C', [6, 3])); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.005, -2); top.receiveShadow = true; city.add(top);
  const angelF = A.put(F(angel, 200, 700, 0.9, { halo: 1 }), 0.6, 0, -0.6); const stepsF = A.put(F(steps, 300, 160, 1.3, { halo: 0.6, edge: 4 }), 0.6, 0, -0.65);
  const rul = A.put(F(ruler, 80, 600, 0.3, { halo: 0.6 }), -1.4, -0.8, 1.5);
  const ghost = F(lakeGhost, 1200, 300, 16, { halo: 0, edge: 0, shadow: false, pad: 2 }); ghost.mesh.material.transparent = true; ghost.position.set(0, -0.3, 1.0); A.scene.add(ghost);
  const aPip = person(PIP); A.scene.add(aPip.group);
  // E: CTA with papel picado
  const G = stage(E, { sky: ['#F4A27A', '#FBE8D0'], light: 'sunset', ground: '#E9C88A', hills: [null, '#D9A86A', '#C99868', null], trees: null, bushes: 0 });
  [[3.4, -1.6, ['#E58AA0', '#F2C230', '#2E9A5A', '#3C6FB6', '#D2312E', '#F28A2E', '#8A5AA8']], [2.7, -0.4, ['#F2C230', '#D2312E', '#3C6FB6', '#E58AA0', '#2E9A5A', '#F28A2E']]].forEach(([y, z, cols]) => G.put(F(picado(cols), 1400, 160, 7, { halo: 0.6, edge: 4, shadow: false }), 0, y, z));
  const friends = [0, 1, 3].map((i) => { const p = person(MX(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);
  const drop = (g, w, h) => { g.fillStyle = '#5FA6D6'; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w, h * 0.7, w / 2, h); g.quadraticCurveTo(0, h * 0.7, w / 2, 0); g.fill(); };
  const pipe = cyl(0.12, 4.2, '#8E9AA8', -1.0, -1.8, 2.15, A.scene); const pump = box(0.6, 0.5, 0.5, '#4E5E7A', -1.0, 0.25, 2.1, A.scene);
  const drops = Array.from({ length: 6 }, () => { const f = F(drop, 40, 60, 0.18, { halo: 0, edge: 2, shadow: false }); A.scene.add(f); return f; });
  const piles = [0.3, 0.6, 0.9].map((x) => { const p = box(0.12, 3.8, 0.06, '#7A6A5A', x, -1.9, 2.1); A.scene.add(p); return p; });
  const LS = likeSub(G.scene, -0.5, 0, 1.8);
  const aReset = () => { ghost.visible = false; rul.visible = false; pipe.visible = pump.visible = false; drops.forEach((d) => (d.visible = false)); piles.forEach((p) => (p.visible = false)); city.position.y = 0; city.scale.y = 1; clayF.visible = true; };
  const sink = (s) => { city.position.y = -s; stepsF.position.y = -s; stepsF.scale.y = Math.max(0.01, s / 0.69); aPip.at(-0.6, -s, 1.2); aPip.group.visible = true; };

  // 1 · HOOK: a monument keeps getting new steps because the city is sinking
  { const st2 = Wd('steps,', 0), si = Wd('sinking?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: the golden Angel column in Mexico City; the street around it slowly sinks and new steps appear under the column; Pip stares at them; NEW STEPS?! → THE CITY IS SINKING!', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(eio(seg(t, st2 - 0.6, d)) * 0.7);
      aPip.set(pipSt(t, t > st2 ? 'shock' : 'happy', { look: [0.6, 0], armL: t > si - 0.3 ? [150, 40] : [20, 0] }));
      shoot(A.scene, [aPip], V3(0.3, 1.5, 8.6), V3(0.2, 1.0, 7.6), V3(0.2, 1.0, -1), V3(0.2, 0.4, -1), k, LOOKS.field, 8.5);
      blit();
      if (t < st2 - 0.2) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else if (t < si - 0.4) sticker('NEW STEPS?!', 260, pop(t, st2 - 0.2), INK, 100, 0.03);
      else sticker('THE CITY IS SINKING!', 260, pop(t, si - 0.4), '#B8322D', 88, -0.03);
    } });
    cue(0, 'slam', { gain: 0.6 }); cue(st2 - 0.6, 'slide', { dur: 3, gain: 0.4 }); cue(st2 - 0.2, 'pop'); cue(si - 0.4, 'boing', { gain: 0.6 }); }

  // 2 · built on an old lake, full of soft wet clay
  { const st = cut(1), la = Wd('lake,', 1), cl = Wd('clay.', 1);
    add({ id: 'S02', at: st, note: 'the camera drops below street level into the cut-away: grey, wet clay; a ghostly blue lake fades in over the whole city; BUILT ON AN OLD LAKE', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(0); aPip.group.visible = false;
      const gl = seg(t, la - 0.5, la + 0.4) * (1 - seg(t, cl - 0.2, cl + 0.6)); ghost.visible = gl > 0; ghost.mesh.material.opacity = gl * 0.9;
      shoot(A.scene, [aPip], V3(0.2, 1.0, 12.5), V3(0, -0.8, 11.5), V3(0, 0.2, -1), V3(0, -1.2, -1), k, LOOKS.wide, 12);
      aPip.group.visible = true;
      blit();
      if (t < cl - 0.3) { if (t > la - 0.4) sticker('BUILT ON AN OLD LAKE', 260, pop(t, la - 0.4), '#3C5FA8', 80, -0.03); }
      else sticker('SOFT, WET CLAY', 260, pop(t, cl - 0.3), '#6A7A84', 88, 0.03);
    } });
    cue(st, 'whoosh'); cue(la - 0.5, 'bubbles', { dur: 1.4, gain: 0.5 }); cue(cl - 0.3, 'plop', { gain: 0.6 }); }

  // 3 · pumping water out — the clay squeezes like a sponge
  { const st = cut(2), pu = Wd('pumps', 2), sq = Wd('squeezes', 2);
    add({ id: 'S03', at: st, note: 'cut-away: a pump pulls water up a pipe out of the clay (drops race upward); the clay block squashes flatter; a paper sponge gets squeezed; LIKE A SPONGE', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(0); pipe.visible = pump.visible = true; aPip.group.visible = false;
      drops.forEach((dr, i) => { const a = ((t * 0.8 + i / 6) % 1); dr.visible = t > pu - 0.2; dr.position.set(-1.0, -3.6 + a * 4.0, 2.3); });
      const sqz = eio(seg(t, sq - 0.4, sq + 0.8)); city.scale.y = 1 - sqz * 0.15; city.position.y = 0;
      shoot(A.scene, [aPip], V3(-0.6, -0.4, 9.0), V3(-0.4, -0.6, 8.2), V3(-0.6, -1.2, 0), null, k, LOOKS.field, 8);
      blit();
      if (t > sq - 0.3) { const s = pop(t, sq - 0.3); ctx.save(); ctx.translate(640, 820); ctx.scale(s * 1.6, s * 1.6); const sq2 = 1 - 0.35 * eio(seg(t, sq, sq + 0.6)); ctx.fillStyle = '#F2C230'; ctx.shadowColor = 'rgba(50,25,8,0.4)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-110, -70 * sq2, 220, 140 * sq2, 18); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#D9A020'; for (let k2 = 0; k2 < 9; k2++) { ctx.beginPath(); ctx.arc(-80 + (k2 % 3) * 80, (-40 + Math.floor(k2 / 3) * 40) * sq2, 12, 0, 7); ctx.fill(); } ctx.restore(); }
      if (t > sq - 0.3) sticker('IT SQUEEZES LIKE A SPONGE', 260, pop(t, sq - 0.3), '#B8322D', 72, -0.03);
      else if (t > pu - 0.2) sticker('PUMPING OUT WATER', 260, pop(t, pu - 0.2), '#3C5FA8', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(pu - 0.2, 'gulp', { gain: 0.5 }); cue(pu + 0.6, 'gulp', { gain: 0.4 }); cue(sq, 'plop', { gain: 0.7 }); }

  // 4 · in places the ground drops up to half a metre a year
  { const st = cut(3), ha = Wd('half', 3);
    add({ id: 'S04', at: st, note: 'street level: a yellow ruler stands by the road as the whole street block sinks past it; Pip clutches his hat; UP TO 50 CM A YEAR', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); const s = eio(seg(t, st + 0.2, st + d)) * 0.5; sink(s); rul.visible = true; rul.position.set(-1.5, 0.0, 1.6);
      aPip.set(pipSt(t, 'shock', { armL: [160, 30], sweat: 1 }));
      shoot(A.scene, [aPip], V3(-0.6, 1.4, 6.8), V3(-0.7, 1.2, 6.0), V3(-0.8, 0.6, 0), null, k);
      blit();
      counter(t, ha - 0.3, ha + 0.8, 0, 50, (n) => `UP TO ${n} CM A YEAR`, 260, '#B8322D', 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 3, gain: 0.4 }); cue(ha + 0.8, 'thud', { gain: 0.6 }); }

  // 5 · the Angel stands on deep foundations, so it barely moves
  { const st = cut(4), an = Wd('Angel', 4), de = Wd('deep', 4);
    add({ id: 'S05', at: st, note: 'the Angel of Independence, golden on its column; the cut-away reveals long piles under it reaching deep through the clay; DEEP FOUNDATIONS', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(0.4); aPip.group.visible = false;
      piles.forEach((p) => { p.visible = t > de - 0.3; p.scale.y = Math.max(0.01, eio(seg(t, de - 0.3, de + 0.5))); p.position.y = -p.scale.y * 1.9; });
      shoot(A.scene, [aPip], V3(0.6, 3.6, 7.4), V3(0.6, -0.6, 8.6), V3(0.6, 3.2, -0.6), V3(0.6, -1.4, 0), k, LOOKS.field, 8);
      aPip.group.visible = true;
      blit();
      if (t < de - 0.3) { if (t > an - 0.1) badge('ANGEL OF INDEPENDENCE', 540, 260, pop(t, an - 0.1), 66); }
      else sticker('DEEP FOUNDATIONS', 260, pop(t, de - 0.3), '#8A5A34', 90, 0.03);
    } });
    cue(st, 'whoosh'); cue(an - 0.1, 'sparkle', { dur: 1 }); cue(de - 0.3, 'slide', { dur: 0.8, gain: 0.5 }); }

  // 6 · as the streets sank, builders added 14 new steps
  { const st = cut(5), fo = Wd('fourteen', 5);
    add({ id: 'S06', at: st, note: 'the street sinks again and new steps grow under the column one by one, counter +14 STEPS; little builders cheer', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(lerp(0.2, 0.7, eio(seg(t, st, st + d))));
      aPip.set(pipSt(t, t > fo ? 'laugh' : 'happy', { look: [0.6, -0.2] }));
      shoot(A.scene, [aPip], V3(0.6, 1.2, 5.6), V3(0.5, 1.0, 5.0), V3(0.4, 0.3, -0.6), null, k, LOOKS.close, 5.4);
      blit();
      counter(t, fo - 0.4, fo + 0.8, 0, 14, (n) => `+${n} STEPS`, 260, INK, 100);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 7; i++) cue(st + 0.3 + i * 0.5, 'tock', { gain: 0.4 }); cue(fo + 0.8, 'ding', { gain: 0.6 }); }

  // 7 · the monument isn't growing — the city is going down
  { const st = cut(6), gr = Wd('growing.', 6), do2 = Wd('down.', 6);
    add({ id: 'S07', at: st, note: 'Pip holds a tape measure up to the column, shrugs (NOT GROWING…), then points down as the whole city block drops another notch; THE CITY IS GOING DOWN!', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aReset(); sink(0.7 + eob(seg(t, do2 - 0.6, do2)) * 0.15);
      aPip.set(pipSt(t, t > do2 - 0.6 ? 'shock' : 'sly', { armL: t < gr ? [60, 90] : [10, 0], armR: t > do2 - 0.6 ? [20, -10] : [60, -60] }));
      shoot(A.scene, [aPip], V3(0.1, 1.4, 7.6), V3(0, 1.2, 6.8), V3(0, 0.6, -0.6), null, k);
      blit();
      if (t < do2 - 0.8) sticker("IT'S NOT GROWING…", 260, pop(t, st + 0.2), INK, 88, -0.03);
      else sticker('THE CITY IS GOING DOWN!', 260, pop(t, do2 - 0.8), '#B8322D', 80, 0.03);
    } });
    cue(st, 'whoosh'); cue(do2 - 0.6, 'slide', { dur: 0.5, gain: 0.6 }); cue(do2, 'thud', { gain: 0.8 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip under colourful papel picado; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d)); friends.forEach((p) => (p.group.visible = false));
      gPip.at(-0.5, 0, 1.8); gPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(G.scene, [gPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
