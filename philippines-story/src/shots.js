// PHILIPPINES (Paper Diorama). 7,000+ islands → western Pacific → Ifugao rice terraces → still farmed → Bohol hills
// turn brown → Chocolate Hills → jeepneys → neighbours carry a house → bayanihan.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

const PH = (i) => ({ body: ['#D96C4A', '#3C6FB6', '#F2C230', '#2E9A5A', '#E58AA0', '#F4EFE4', '#8A5AA8', '#D2312E'][i % 8], pattern: ['plain', 'stripes', 'check', 'plain', 'vest'][i % 5], patCol: '#F4EFE4', hat: ['boater', 'none', 'cap', 'none', 'bun', 'boater', 'none', 'beanie'][i % 8], hatCol: ['#D9B26A', '#3E2C1E', '#3C6FB6', '#3E2C1E', '#3E2C1E', '#E9C77A', '#3E2C1E', '#D2312E'][i % 8], kid: i === 6 });
const FARMER = (i) => ({ body: ['#3C6FB6', '#D96C4A', '#2E7D4A'][i % 3], pattern: 'plain', hat: 'boater', hatCol: '#D9B26A', band: '#8A5A2B', neck: 'scarf', neckCol: ['#D2312E', '#F2C230', '#F4EFE4'][i % 3] });
const HOE = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.5); g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-6, -40, 12, 230); g.strokeRect(-6, -40, 12, 230); g.fillStyle = '#9AA4B0'; g.beginPath(); g.moveTo(-6, 180); g.lineTo(-60, 200); g.lineTo(-56, 235); g.lineTo(-6, 210); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const SPROUT = (g, x, y) => { g.save(); g.translate(x, y - 20); g.fillStyle = '#5EAE48'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = -1; k <= 1; k++) { g.beginPath(); g.ellipse(k * 16, -30, 8, 34, k * 0.4, 0, 7); g.fill(); g.stroke(); } g.restore(); };

// ── drawings ──
const island = (seed) => (g, w, h) => { g.fillStyle = '#E8D29A'; g.beginPath(); g.ellipse(w / 2, h * 0.92, w * 0.48, h * 0.1, 0, 0, 7); g.fill(); g.fillStyle = ['#5EAE48', '#4E9A3C', '#6FBA54'][seed % 3]; g.beginPath(); g.moveTo(w * 0.08, h * 0.9); g.quadraticCurveTo(w * (0.3 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.25), w * 0.92, h * 0.9); g.fill(); D.palm('#3E8A34')(g, w * 0.55, h * 0.7); };
const terrace = (col) => (g, w, h) => { g.fillStyle = col; g.fillRect(0, h * 0.25, w, h * 0.75); g.fillStyle = '#7FB8D8'; g.fillRect(0, h * 0.12, w, h * 0.16); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, h * 0.12, w, 5); g.fillStyle = '#6A4A2C'; g.fillRect(0, h * 0.25, w, 6); };
const cone = (col) => (g, w, h) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w * 0.25, h * 0.2, w * 0.4, 0, w * 0.5, 0); g.bezierCurveTo(w * 0.6, 0, w * 0.75, h * 0.2, w, h); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.ellipse(w * 0.4, h * 0.3, w * 0.08, h * 0.2, 0.3, 0, 7); g.fill(); };
const hut = (g, w, h) => { // bahay kubo: bamboo stilts, woven walls, thatched roof
  g.fillStyle = '#8A6A3A'; [0.18, 0.4, 0.6, 0.82].forEach((x) => g.fillRect(w * x - 10, h * 0.66, 20, h * 0.34));
  g.fillStyle = '#D9B878'; g.fillRect(w * 0.12, h * 0.36, w * 0.76, h * 0.32); g.strokeStyle = 'rgba(120,80,30,0.35)'; g.lineWidth = 5; for (let y = h * 0.38; y < h * 0.68; y += 14) { g.beginPath(); g.moveTo(w * 0.12, y); g.lineTo(w * 0.88, y); g.stroke(); }
  g.fillStyle = '#5A3A22'; g.fillRect(w * 0.2, h * 0.44, w * 0.16, h * 0.14); g.fillRect(w * 0.64, h * 0.44, w * 0.16, h * 0.14); g.fillStyle = '#6A4028'; g.fillRect(w * 0.44, h * 0.44, w * 0.12, h * 0.24);
  g.fillStyle = '#B8923F'; g.beginPath(); g.moveTo(0, h * 0.4); g.lineTo(w * 0.5, 0); g.lineTo(w, h * 0.4); g.closePath(); g.fill(); g.strokeStyle = 'rgba(110,70,20,0.45)'; g.lineWidth = 4; for (let k = 1; k < 18; k++) { g.beginPath(); g.moveTo(w * 0.5, 4); g.lineTo(k / 18 * w, h * 0.4); g.stroke(); }
  g.fillStyle = '#8A6A3A'; g.fillRect(w * 0.06, h * 0.66, w * 0.88, 14);
};
const shop = (col, sign) => (g, w, h) => { D.building({ col, rows: 3, cols: 3, win: '#4E6E8A', roof: 'flat' })(g, w, h); g.fillStyle = '#D2312E'; g.fillRect(w * 0.05, h * 0.62, w * 0.9, h * 0.1); g.fillStyle = '#FBF3E2'; g.font = `700 ${w * 0.1}px Caladea`; g.textAlign = 'center'; g.fillText(sign, w / 2, h * 0.695); };

function jeepney() {
  const g = new THREE.Group();
  box(1.7, 0.9, 4.6, '#E8E2D2', 0, 1.25, 0, g); box(1.72, 0.18, 4.62, '#D2312E', 0, 0.95, 0, g); box(1.72, 0.12, 4.62, '#3C6FB6', 0, 1.6, 0, g);
  box(1.8, 0.1, 4.8, '#9AA4B0', 0, 1.75, 0, g); box(1.6, 0.7, 1.3, '#D2312E', 0, 0.95, 2.8, g); box(1.5, 0.08, 0.1, '#9AA4B0', 0, 1.35, 3.46, g);
  box(1.2, 0.36, 0.06, '#F2C230', 0, 1.95, 2.3, g); // sign board
  const horse = box(0.12, 0.3, 0.3, '#C8C8C8', 0, 1.44, 3.3, g); horse.rotation.x = -0.3; // the hood ornament horse (simplified)
  [-1, 1].forEach((sd) => { for (let k = 0; k < 4; k++) box(0.04, 0.4, 0.7, '#2A2A33', sd * 0.86, 1.35, -1.6 + k * 1.05, g); });
  [[-0.85, 2.7], [0.85, 2.7], [-0.85, -1.5], [0.85, -1.5]].forEach(([x, z]) => { const w = cyl(0.4, 0.28, '#2A2A33', x, 0.4, z, g); w.rotation.z = Math.PI / 2; cyl(0.2, 0.3, '#C8C8C8', x * 1.02, 0.4, z, g).rotation.z = Math.PI / 2; });
  return g;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  // E: bayanihan — neighbours carry a bahay kubo
  const Bh = stage(E, { sky: ['#6FB4E4', '#F6E2BE'], ground: '#8CB45A', hills: ['#7EB04A', '#5E9A44', '#4E8A3C', '#7E8FA8'], trees: { n: 10, kind: 'palm', cols: ['#3E8A34', '#4E9A3C'] }, bushes: 6 });
  const house = new THREE.Group(); const hutF = F(hut, 600, 520, 3.4, { halo: 1.6 }); hutF.position.set(0, 0, 0); house.add(hutF);
  const poles = [-0.55, 0.55].map((z) => box(4.8, 0.09, 0.09, '#C9A35A', 0, 0.55, z * 0.5 + 0.05, house)); Bh.scene.add(house);
  const carriers = Array.from({ length: 6 }, (_, i) => { const p = person(PH(i)); Bh.scene.add(p.group); return p; });
  const bhPip = person(PIP); Bh.scene.add(bhPip.group);
  const heart = F(D.heart('#D2312E'), 200, 180, 0.6, { halo: 0.8 }); Bh.scene.add(heart);
  const BOXP = (g, x, y) => { g.save(); g.translate(x, y - 50); g.fillStyle = '#C8935A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(-60, -50, 120, 90); g.fill(); g.stroke(); g.fillStyle = '#E9D7A5'; g.fillRect(-8, -50, 16, 90); g.restore(); };
  const food = (g, w, h) => { g.fillStyle = '#4E9A3C'; g.beginPath(); g.ellipse(w / 2, h * 0.6, w * 0.48, h * 0.36, 0, 0, 7); g.fill(); g.fillStyle = '#FBF3E2'; g.beginPath(); g.ellipse(w * 0.35, h * 0.55, w * 0.18, h * 0.2, 0, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.ellipse(w * 0.65, h * 0.5, w * 0.12, h * 0.06, 0.4, 0, 7); g.fill(); g.ellipse(w * 0.68, h * 0.62, w * 0.12, h * 0.06, 0.4, 0, 7); g.fill(); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w * 0.52, h * 0.72, w * 0.06, 0, 7); g.fill(); };
  const fam = [person(PH(1)), person(PH(4)), person(PH(6), { height: 1.2 })]; fam.forEach((p) => Bh.scene.add(p.group));
  const table = box(3.2, 0.7, 1.0, '#8A5A2B', 0, 0.35, 0.2, Bh.scene); const dishes = Array.from({ length: 5 }, (_, i) => { const f = F(food, 200, 140, 0.5, { halo: 0.4, edge: 4 }); f.rotation.x = -0.6; f.position.set(-1.2 + i * 0.6, 0.72, 0.2); Bh.scene.add(f); return f; });
  const LS = likeSub(Bh.scene, -0.5, 0, 1.8);
  const reset = () => { carriers.forEach((p) => (p.group.visible = false)); fam.forEach((p) => (p.group.visible = false)); bhPip.group.visible = false; heart.visible = false; table.visible = false; dishes.forEach((d) => (d.visible = false)); LS.hide(); poles.forEach((p) => (p.visible = true)); house.position.set(0, 0, -1.2); };
  const carry = (t, x, lift, walk) => { house.position.set(x, lift * 1.35 + (walk ? Math.abs(Math.sin(t * 8)) * 0.05 : 0), -1.2); carriers.forEach((p, i) => { p.group.visible = true; const sd = i % 2 ? 0.6 : -0.6, px = x - 1.9 + Math.floor(i / 2) * 1.9; p.at(px, 0, -1.2 + sd * 0.4); p.set({ mood: walk ? 'laugh' : 'happy', armL: [165, 10], armR: [165, 10], legs: walk ? 'walk' : 'stand', phase: t * 7 + i, sweat: walk ? 1 : 0, blink: blink(t, i) }); }); };

  // 1 · HOOK: neighbours carried a whole house down the road
  { const ca = Wd('carry', 0), ho = Wd('house', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: a bamboo house on poles walks along the road on a dozen legs — neighbours carrying it; Pip stares, jaw dropped; THEY CARRIED A WHOLE HOUSE?!', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); carry(t, lerp(2.2, -1.2, clamp(lt / d)), 1, true);
      bhPip.group.visible = true; bhPip.at(1.0, 0, 1.8); bhPip.set(pipSt(t, t > ho - 0.4 ? 'shock' : 'happy', { armL: t > ho ? [150, 40] : [20, 0], flip: true }));
      shoot(Bh.scene, [...carriers, bhPip], V3(0.4, 1.9, 8.8), V3(0, 2.0, 7.8), V3(0, 1.7, -1.2), null, k);
      blit();
      if (t < ho - 0.4) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else sticker('THEY CARRIED A WHOLE HOUSE?!', 260, pop(t, ho - 0.4), '#B8322D', 70, 0.03);
    } });
    cue(0, 'whoosh'); for (let i = 0; i < 8; i++) cue(0.2 + i * 0.5, 'tock', { gain: 0.3 }); cue(ho - 0.4, 'boing', { gain: 0.5 }); }

  // 2 · many families lived in a bahay kubo of bamboo and palm leaves
  { const st = cut(1), ba = Wd('bahay', 1), bm = Wd('bamboo', 1);
    add({ id: 'S02', at: st, note: 'the little house on its stilts among palms; the family of three waves from in front; BAHAY KUBO · BAMBOO + PALM LEAVES', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset();
      fam.forEach((p, i) => { p.group.visible = true; p.at(-0.8 + i * 0.8, 0, 0.6); p.set({ mood: 'happy', armL: [150 + Math.sin(t * 6 + i) * 12, 20], blink: blink(t, i) }); });
      shoot(Bh.scene, fam, V3(0.1, 1.6, 7.0), V3(0, 2.0, 6.2), V3(0, 1.4, -1), V3(0, 1.8, -1.2), k);
      blit();
      if (t < bm - 0.2) { if (t > ba - 0.1) badge('BAHAY KUBO', 540, 260, pop(t, ba - 0.1), 92); }
      else sticker('BAMBOO + PALM LEAVES', 260, pop(t, bm - 0.2), '#2E7D4A', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(ba - 0.1, 'ding', { gain: 0.5 }); cue(bm - 0.2, 'pop'); }

  // 3 · they didn't pack boxes — they moved the entire house
  { const st = cut(2), bo = Wd('boxes.', 2), en = Wd('entire', 2);
    add({ id: 'S03', at: st, note: 'the dad holds up a cardboard moving box, shrugs, tosses it away and points at the whole house; NO BOXES… → MOVE THE HOUSE!', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); const tossed = t > bo + 0.2;
      fam.forEach((p, i) => { p.group.visible = i === 0; }); const dad = fam[0]; dad.at(0.6, 0, 1.0);
      dad.set({ mood: tossed ? 'laugh' : 'sly', armR: tossed ? [110, -10] : [120, -60], holdR: tossed ? null : BOXP, v: tossed ? 'n' : 'b', armL: t > bo - 0.5 && !tossed ? [60, 90] : [20, 0], flip: tossed, blink: blink(t) });
      shoot(Bh.scene, [dad], V3(0.4, 1.7, 6.6), V3(0.2, 1.8, 6.0), V3(0.2, 1.5, -0.5), null, k);
      blit();
      if (t < en - 0.3) { if (t > bo - 0.4) sticker('NO BOXES…', 260, pop(t, bo - 0.4), INK, 96, -0.03); }
      else sticker('MOVE THE WHOLE HOUSE!', 260, pop(t, en - 0.3), '#B8322D', 84, 0.03);
    } });
    cue(st, 'whoosh'); cue(bo + 0.2, 'boing', { gain: 0.5 }); cue(en - 0.3, 'pop'); }

  // 4 · neighbours slid long bamboo poles underneath
  { const st = cut(3), po = Wd('poles', 3);
    add({ id: 'S04', at: st, note: 'neighbours arrive and slide two long bamboo poles under the house from the side; BAMBOO POLES', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); const sl = eio(seg(t, st + 0.2, po + 0.4));
      poles.forEach((p, i) => (p.position.x = lerp(6, 0, sl)));
      carriers.forEach((p, i) => { p.group.visible = true; p.at(-2.3 + i * 0.95, 0, 0.8 + (i % 2) * 0.4); p.set({ mood: 'happy', armL: [60, 0], blink: blink(t, i) }); });
      shoot(Bh.scene, carriers, V3(0.4, 1.8, 8.0), V3(0.2, 1.8, 7.2), V3(0, 1.0, -1.2), null, k);
      blit();
      if (t > po - 0.3) sticker('LONG BAMBOO POLES', 260, pop(t, po - 0.3), '#8A5A34', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.4, gain: 0.5 }); cue(po + 0.4, 'thud', { gain: 0.5 }); }

  // 5 · dozens lifted it onto their shoulders and walked it to its new spot
  { const st = cut(4), li = Wd('lifted', 4), wa = Wd('walked', 4);
    add({ id: 'S05', at: st, note: '"1, 2, 3 — LIFT!": the neighbours heave the house onto their shoulders and walk it across the field to its new spot; Pip cheers them on', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); const lift = eob(seg(t, li - 0.3, li + 0.3)), walk = Math.max(0, t - wa + 0.3), x = lerp(0, -2.4, clamp(walk / 2.2));
      carry(t, x, lift, walk > 0); bhPip.group.visible = true; bhPip.at(1.2, 0, 1.8); bhPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(Bh.scene, [...carriers, bhPip], V3(0.2, 1.8, 8.6), V3(-0.4, 2.0, 7.6), V3(0.2, 1.7, -1.2), V3(-0.6, 1.8, -1.2), k);
      blit();
      if (t < wa - 0.3) sticker('1, 2, 3… LIFT!', 260, pop(t, li - 0.4), '#B8322D', 96, -0.03);
      else sticker('TO ITS NEW SPOT!', 260, pop(t, wa - 0.3), '#2E7D4A', 92, 0.03);
    } });
    cue(st, 'whoosh'); cue(li - 0.3, 'boing', { gain: 0.6 }); for (let i = 0; i < 6; i++) cue(wa + i * 0.3, 'tock', { gain: 0.35 }); }

  // 6 · the family thanked everyone with a feast
  { const st = cut(5), fe = Wd('feast.', 5);
    add({ id: 'S06', at: st, note: 'a long table laid with banana leaves, rice, bananas and fruit; everyone eats and laughs; a paper heart floats up; THANK-YOU FEAST!', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); house.position.set(-2.4, 0, -2.6); table.visible = true;
      dishes.forEach((dd, i) => { dd.visible = true; dd.scale.setScalar(Math.max(0.01, eob(seg(t, st + 0.1 + i * 0.15, st + 0.3 + i * 0.15)))); });
      [...fam, ...carriers.slice(0, 3)].forEach((p, i) => { p.group.visible = true; p.at(-1.5 + i * 0.6, 0, -0.6 - (i % 2) * 0.2); p.set({ mood: 'laugh', armR: [90 + Math.sin(t * 7 + i) * 30, -40], talk: talk(t + i), blink: blink(t, i) }); });
      heart.visible = t > fe - 0.3; heart.position.set(0, 2.3 + seg(t, fe - 0.3, fe + 1.2) * 0.6, -0.2); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - fe + 0.3) * 3))));
      shoot(Bh.scene, [...fam, ...carriers], V3(0.1, 2.2, 6.4), V3(0, 2.2, 5.6), V3(0, 1.2, -0.4), null, k);
      blit();
      if (t > fe - 0.3) sticker('A THANK-YOU FEAST!', 260, pop(t, fe - 0.3), '#E2A020', 88, -0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.1 + i * 0.15, 'pop', { gain: 0.3 }); cue(fe, 'sparkle', { dur: 1.2 }); }

  // 7 · this spirit is called bayanihan
  { const st = cut(6), ba = Wd('bayanihan,', 6), st2 = Wd('still', 6);
    add({ id: 'S07', at: st, note: 'the whole neighbourhood cheers together with arms in the air in front of the moved house; Pip in the middle; BAYANIHAN = HELPING EACH OTHER', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); house.position.set(-0.4, 0, -2.6);
      [...carriers, ...fam].forEach((p, i) => { p.group.visible = true; p.at(-2.4 + (i % 9) * 0.6, 0, -0.8 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [160, 10], armR: [160, 10], legs: (Math.floor(t * 5) + i) % 3 === 0 ? 'jump' : 'stand', blink: blink(t, i) }); });
      bhPip.group.visible = true; bhPip.at(0, 0, 1.2); bhPip.set(pipSt(t, 'laugh', { armL: [160, 10], bob: Math.abs(Math.sin(t * 10)) * 8 }));
      shoot(Bh.scene, [...carriers, ...fam, bhPip], V3(0.1, 2.0, 8.4), V3(0, 2.4, 7.6), V3(0, 1.8, -1), null, k);
      blit();
      if (t < st2 - 0.2) { if (t > ba - 0.3) sticker('BAYANIHAN', 260, pop(t, ba - 0.3), '#B8322D', 110, -0.03); }
      else sticker('= HELPING EACH OTHER', 260, pop(t, st2 - 0.2), '#2E7D4A', 84, 0.03);
    } });
    cue(st, 'whoosh'); cue(ba - 0.3, 'slam', { gain: 0.6 }); cue(ba, 'sparkle', { dur: 1.4 }); }

  // 8 · CTA
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip in front of the bahay kubo; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      Bh.tick(t); const k = eio(clamp(lt / d)); reset(); house.position.set(1.6, 0, -3.4);
      bhPip.group.visible = true; bhPip.at(-0.5, 0, 1.8); bhPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(Bh.scene, [bhPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
