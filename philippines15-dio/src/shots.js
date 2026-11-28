// PHILIPPINES 15 s (Paper Diorama). Not one island → 7,000+ → across the Pacific → named after a Spanish king →
// 100+ million people → 170+ languages → "not bad for one island".
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const PH = (i) => ({ body: ['#D96C4A', '#3C6FB6', '#F2C230', '#2E9A5A', '#E58AA0', '#F4EFE4', '#8A5AA8', '#D2312E'][i % 8], pattern: ['plain', 'stripes', 'check', 'plain', 'vest'][i % 5], patCol: '#F4EFE4', hat: ['boater', 'none', 'cap', 'none', 'bun', 'flower', 'none', 'beanie'][i % 8], hatCol: ['#D9B26A', '#3E2C1E', '#3C6FB6', '#3E2C1E', '#3E2C1E', '#E58AA0', '#3E2C1E', '#D2312E'][i % 8], kid: i % 5 === 4 });
const KING = { body: '#1F1C33', pattern: 'vest', patCol: '#E2B33C', hat: 'bowler', hatCol: '#E2B33C', neck: 'collar', neckCol: '#FBF3E2', extra: ['mustache'] };
const island = (seed) => (g, w, h) => { g.fillStyle = '#E8D29A'; g.beginPath(); g.ellipse(w / 2, h * 0.92, w * 0.48, h * 0.1, 0, 0, 7); g.fill(); g.fillStyle = ['#5EAE48', '#4E9A3C', '#6FBA54'][seed % 3]; g.beginPath(); g.moveTo(w * 0.08, h * 0.9); g.quadraticCurveTo(w * (0.3 + rnd(seed) * 0.2), h * (0.2 + rnd(seed + 1) * 0.25), w * 0.92, h * 0.9); g.fill(); D.palm('#3E8A34')(g, w * 0.55, h * 0.7); };
const banner = (g, w, h) => { g.fillStyle = '#E2B33C'; g.fillRect(0, 0, w, h); g.fillStyle = '#B8322D'; g.fillRect(0, h * 0.1, w, h * 0.8); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.38}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LAS ISLAS FILIPINAS', w / 2, h * 0.53); };
const HELLO = ['Kumusta!', 'Maayong adlaw!', 'Mabuhay!', 'Naimbag nga aldaw!', 'Maupay nga aga!', 'Marhay na aldaw!'];
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the paper sea
  const A = stage(E, { sky: ['#5FB0E8', '#F4E6C2'], ground: '#4F93C8', hills: null, trees: null, bushes: 0, sea: { rows: 10, z0: -1.2, gap: 2.4, w: 80 } }); A.floor.visible = false;
  const home = F(island(1), 500, 300, 4.2, { halo: 1 }); home.position.set(0, -0.6, 0.6); A.scene.add(home);
  const isl = Array.from({ length: 16 }, (_, i) => { const f = F(island(i + 2), 500, 300, 2.4 + rnd(i) * 2.4, { halo: 1 }); f.userData.p = [(rnd(i * 3.3) - 0.5) * (8 + i * 1.6), -2.2 - Math.floor(rnd(i * 1.7) * 9) * 2.4 - 1.2]; A.scene.add(f); return f; });
  const ship = F(D.boat({ hull: '#8A4A2C', sail: '#F7F0E0', sail2: '#D2312E' }), 400, 420, 2.4, { halo: 1 }); A.scene.add(ship);
  const aPip = person(PIP); A.scene.add(aPip.group);
  // B: the king (a little palace stage)
  const B = room(E, { wall: '#B8322D', floor: '#E2C08A' });
  const ban = centred(F(banner, 900, 160, 4.2, { halo: 1 })); ban.position.set(0, 3.2, -3.8); B.scene.add(ban);
  const king = person(KING); B.scene.add(king.group); box(1.6, 0.4, 1.0, '#E2B33C', 0, 0.2, -1.6, B.scene);
  // C: the crowd + languages (a town plaza)
  const C = stage(E, { sky: ['#6FB4E4', '#F6E2BE'], ground: '#C9B48A', hills: ['#7EB04A', '#5E9A44', null, '#7E8FA8'], trees: { n: 8, kind: 'palm', cols: ['#3E8A34'], z: [-6, -14] }, bushes: 0 });
  const crowd = Array.from({ length: 15 }, (_, i) => { const p = person(PH(i), { height: 1.5 + rnd(i) * 0.3 }); C.scene.add(p.group); p.at(-2.4 + (i % 5) * 1.2 + (Math.floor(i / 5) % 2) * 0.6, 0, -0.4 - Math.floor(i / 5) * 1.1); return p; });

  // 1 · HOOK
  { const on = Wd('one', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: Pip stands on one little palm island in a paper sea; NOT ONE ISLAND', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f) => (f.visible = false)); ship.visible = false; home.position.y = -0.6 + Math.sin(t * 2) * 0.03;
      aPip.at(0.2, 0.2, 1.3); aPip.set(pipSt(t, 'sly', { armL: t > on ? [150, 30] : [20, 0] }));
      shoot(A.scene, [aPip], V3(0.2, 1.8, 6.4), V3(0.1, 1.9, 5.4), V3(0, 1.3, 0), null, k);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > on - 0.1) sticker("IT'S NOT ONE ISLAND", 400, pop(t, on - 0.1), '#3C5FA8', 80, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(on - 0.1, 'pop'); }

  // 2 · it's over seven thousand
  { const st = cut(1), se = Wd('seven', 1);
    add({ id: 'S02', at: st, note: 'islands pop up out of the waves all around Pip; counter to 7,641', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f, i) => { const p = eob(seg(t, st + i * 0.06, st + 0.25 + i * 0.06)); const [x, z] = f.userData.p; f.position.set(x, lerp(-2.5, -0.15, p), z); f.visible = p > 0; });
      aPip.at(0.2, 0.2, 1.3); aPip.set(pipSt(t, 'shock', { armL: [150, 40] }));
      shoot(A.scene, [aPip], V3(0.1, 1.9, 5.4), V3(0, 3.2, 6.6), V3(0, 1.3, 0), V3(0, 0.6, -5), k, LOOKS.wide, 9);
      blit();
      counter(t, st + 0.1, st + d - 0.1, 1, 7641, (n) => `${n.toLocaleString('en-US')} ISLANDS`, 300, '#3C5FA8', 88);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 16; i += 2) cue(st + i * 0.06, 'pop', { gain: 0.35 }); }

  // 3 · scattered across the Pacific
  { const st = cut(2), pa = Wd('Pacific,', 2);
    add({ id: 'S03', at: st, note: 'high crane over the island-dotted paper sea; a sailboat crosses; ACROSS THE PACIFIC', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d));
      isl.forEach((f, i) => { const [x, z] = f.userData.p; f.visible = true; f.position.set(x, -0.15 + Math.sin(t * 2 + i) * 0.03, z); });
      ship.visible = true; ship.position.set(lerp(-4, 2, k), Math.sin(t * 2) * 0.06, -5.5);
      shoot(A.scene, [aPip], V3(0, 4.0, 7.5), V3(0, 8.0, 6.5), V3(0, 0.3, -6), V3(0, 0, -12), k, LOOKS.wide, 13);
      blit();
      if (t > pa - 0.4) sticker('ACROSS THE PACIFIC', 300, pop(t, pa - 0.4), '#3C5FA8', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(pa - 0.4, 'pop'); }

  // 4 · named after a Spanish king
  { const st = cut(3), ki = Wd('king.', 3);
    add({ id: 'S04', at: st, note: 'a red palace stage: King Philip II steps up on a gold dais; a banner unrolls LAS ISLAS FILIPINAS; NAMED AFTER KING PHILIP II', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ban.scale.set(Math.max(0.01, eio(seg(t, st, st + 0.6))), 1, 1);
      king.at(0, 0.4, -1.6); king.set({ mood: 'proud', armR: [130, 0], armL: [30, 0], blink: blink(t) });
      shoot(B.scene, [king], V3(0.2, 2.2, 5.6), V3(0, 2.3, 4.8), V3(0, 2.2, -2), null, k);
      blit();
      if (t > ki - 0.3) sticker('NAMED AFTER KING PHILIP II', 1530, pop(t, ki - 0.3), '#B8322D', 70, 0.03);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.6, gain: 0.5 }); cue(ki - 0.3, 'ding', { gain: 0.6 }); }

  // 5 · over a hundred million people
  { const st = cut(4), hu = Wd('hundred', 4);
    add({ id: 'S05', at: st, note: 'a town plaza fills row by row with smiling people; counter to 112 MILLION', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      crowd.forEach((p, i) => { const q = eob(seg(t, st + (14 - i) * 0.06, st + 0.25 + (14 - i) * 0.06)); p.group.scale.setScalar(Math.max(0.01, q)); p.set({ mood: 'laugh', armL: i % 3 ? [30, 0] : [150, 20], blink: blink(t, i), talk: 0 }); });
      shoot(C.scene, crowd, V3(0.2, 2.2, 8.4), V3(0, 2.6, 7.6), V3(0, 1.3, -1.4), null, k);
      blit();
      counter(t, hu - 0.4, hu + 1.0, 1, 112, (n) => `${n} MILLION PEOPLE`, 300, '#B8322D', 84);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + i * 0.12, 'pop', { gain: 0.25 }); cue(hu - 0.4, 'slide', { dur: 1, gain: 0.4 }); }

  // 6 · speaking 170+ languages
  { const st = cut(5), la = Wd('languages.', 5);
    add({ id: 'S06', at: st, note: 'speech bubbles pop over the crowd, each a different greeting (Kumusta! Mabuhay! Maayong adlaw!…); counter 170+ LANGUAGES', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d));
      crowd.forEach((p, i) => { p.group.scale.setScalar(1); p.set({ mood: 'happy', talk: talk(t + i, 1), armL: [30, 0], blink: blink(t, i) }); });
      shoot(C.scene, crowd, V3(0, 2.6, 7.6), V3(-0.2, 2.4, 7.0), V3(0, 1.3, -1.4), null, k);
      blit();
      HELLO.forEach((h, i) => { const a = st + 0.1 + i * 0.25; if (t > a) bubble(h, null, [300, 780, 250, 820, 420, 680][i], [560, 640, 760, 820, 950, 1040][i], pop(t, a) * 1.15, [i % 2 ? -40 : 40, 120], 46); });
      counter(t, st + 0.1, la, 1, 170, (n) => `${n}+ LANGUAGES`, 300, '#2E7D4A', 84);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.25, 'pop', { gain: 0.35 }); }

  // 7 · not bad for one island
  { const st = cut(6), on = Wd('one', 6);
    add({ id: 'S07', at: st, note: 'back on Pip\'s little island among thousands of others; Pip laughs and winks; NOT BAD FOR ONE ISLAND; comment prompt', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); ship.visible = false;
      isl.forEach((f, i) => { const [x, z] = f.userData.p; f.visible = true; f.position.set(x, -0.15 + Math.sin(t * 2 + i) * 0.03, z); });
      aPip.at(0.2, 0.2, 1.3); aPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20], bob: Math.abs(Math.sin(t * 10)) * 6 }));
      shoot(A.scene, [aPip], V3(0.2, 2.0, 6.6), V3(0.1, 1.9, 5.6), V3(0, 1.4, 0), null, k);
      blit();
      if (t > on - 0.4) sticker('NOT BAD FOR "ONE ISLAND"', 300, pop(t, on - 0.4), '#B8322D', 72, -0.03);
      cta(t, on + 0.3, 460);
    } });
    cue(st, 'whoosh'); cue(on - 0.4, 'boing', { gain: 0.5 }); cue(on + 0.3, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
