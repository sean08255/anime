// PHILIPPINES 15 s (Paper Diorama). Not one island → 7,000+ → across the Pacific → named after a Spanish king →
// 100+ million people → 170+ languages → "not bad for one island".
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta, likeSub } from './core/dio.js';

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

  const PRINCE = { ...KING, hat: 'none', extra: [] };
  const prince = person(PRINCE); B.scene.add(prince.group); const crown = F((g, w, h) => { g.fillStyle = '#E2B33C'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.3); g.lineTo(w * 0.25, h * 0.6); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.75, h * 0.6); g.lineTo(w, h * 0.3); g.lineTo(w, h); g.fill(); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w / 2, h * 0.75, w * 0.08, 0, 7); g.fill(); }, 200, 140, 0.42, { halo: 0.6 }); B.scene.add(crown);
  const post = F((g, w, h) => { g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#5FA6D6'; g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.6); g.fillStyle = '#5EAE48'; [[0.3, 0.5, 0.14], [0.6, 0.42, 0.18], [0.8, 0.56, 0.1]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(w * x, h * y, w * r, h * 0.1, 0, 0, 7); g.fill(); }); g.fillStyle = INK; g.font = `700 ${h * 0.12}px Caladea`; g.textAlign = 'center'; g.fillText('GREETINGS FROM', w / 2, h * 0.8); g.fillText('LAS FILIPINAS', w / 2, h * 0.93); }, 400, 300, 1.4, { halo: 0.8 }); B.scene.add(post);
  const LS = likeSub(C.scene, -0.5, 0, 1.8); const cPip = person(PIP); C.scene.add(cPip.group);
  const flag = F((g, w, h) => { g.fillStyle = '#7A4A2C'; g.fillRect(0, 0, 10, h); g.fillStyle = '#E2B33C'; g.fillRect(12, 4, w - 12, h * 0.45); g.fillStyle = '#D2312E'; g.fillRect(12, 4 + h * 0.1, w - 12, h * 0.08); g.fillRect(12, 4 + h * 0.27, w - 12, h * 0.08); }, 200, 300, 0.7, { halo: 0.4 }); A.scene.add(flag);

  // 1 · HOOK: named after a prince who never visited
  { const pr = Wd('prince', 0), vi = Wd('visited?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: a red palace stage; a young Spanish prince poses grandly; DID YOU KNOW? → NAMED AFTER A PRINCE… WHO NEVER VISITED?!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); king.group.visible = false; crown.visible = false; post.visible = false; ban.visible = true; ban.scale.set(1, 1, 1);
      prince.at(0, 0.4, -1.6); prince.set({ mood: t > vi - 0.4 ? 'sly' : 'proud', armR: [140, -20], armL: [30, 0], blink: blink(t) });
      shoot(B.scene, [prince], V3(0.2, 2.2, 5.8), V3(0, 2.3, 5.0), V3(0, 2.2, -2), null, k);
      blit();
      if (t < pr - 0.2) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else if (t < vi - 0.6) sticker('NAMED AFTER A PRINCE…', 260, pop(t, pr - 0.2), '#B8322D', 84, -0.03);
      else sticker('…WHO NEVER VISITED?!', 260, pop(t, vi - 0.6), INK, 84, 0.03);
    } });
    cue(0, 'slam', { gain: 0.6 }); cue(pr - 0.2, 'ding', { gain: 0.5 }); cue(vi - 0.6, 'boing', { gain: 0.5 }); }

  // 2 · 1543: an explorer named some islands after Prince Philip
  { const st = cut(1), fi = Wd('fifteen', 1), ph = Wd('Philip', 1);
    add({ id: 'S02', at: st, note: 'a Spanish sailing ship arrives among green islands; a flag is planted on the beach; LAS ISLAS FILIPINAS; 1543', draw(lt, d, t, blit) {
      A.tick(t); const k = eio(clamp(lt / d)); aPip.group.visible = false; home.visible = false;
      isl.forEach((f, i) => { const [x, z] = f.userData.p; f.visible = i < 5; f.position.set(x, -0.15, z); });
      ship.position.set(lerp(-4, -0.8, eo(k)), Math.sin(t * 2) * 0.06, -2.5); flag.visible = t > ph - 0.4; flag.position.set(1.0, lerp(-0.6, 0.3, eob(seg(t, ph - 0.4, ph))), 0.7);
      shoot(A.scene, [], V3(0.2, 2.0, 7.0), V3(0, 2.4, 6.2), V3(0, 1.0, -2), null, k, LOOKS.wide, 8);
      blit();
      if (t < ph - 0.4) badge('1543', 540, 260, pop(t, fi - 0.1), 100);
      else sticker('"LAS ISLAS FILIPINAS"', 260, pop(t, ph - 0.4), '#B8322D', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(fi - 0.1, 'ding', { gain: 0.5 }); cue(ph - 0.3, 'thud', { gain: 0.5 }); }

  // 3 · he became king; the name spread to 7,000+ islands
  { const st = cut(2), ki = Wd('king,', 2), se = Wd('seven', 2);
    add({ id: 'S03', at: st, note: 'a golden crown drops onto Philip\'s head — KING PHILIP II; then over the sea island after island pops up under the name; counter to 7,641 ISLANDS', draw(lt, d, t, blit) {
      if (t < se - 0.6) {
        const k = eio(clamp(lt / (se - 0.6 - st))); king.group.visible = false; post.visible = false; crown.visible = true;
        prince.at(0, 0.4, -1.6); prince.set({ mood: 'proud', armR: [40, 0], armL: [40, 0], blink: blink(t) }); crown.position.set(0, lerp(4, 2.02, eob(seg(t, ki - 0.4, ki))), -1.55);
        shoot(B.scene, [prince], V3(0.1, 2.2, 5.2), V3(0, 2.3, 4.6), V3(0, 2.0, -2), null, k);
        blit();
        if (t > ki - 0.2) sticker('KING PHILIP II', 260, pop(t, ki - 0.2), '#E2A020', 96, -0.03);
      } else {
        A.tick(t); const k = eio(clamp((t - se + 0.6) / (st + d - se + 0.6))); aPip.group.visible = false; home.visible = false; flag.visible = true;
        isl.forEach((f, i) => { const p = eob(seg(t, se - 0.6 + i * 0.07, se - 0.35 + i * 0.07)); const [x, z] = f.userData.p; f.visible = p > 0 || i < 5; f.position.set(x, i < 5 ? -0.15 : lerp(-2.5, -0.15, p), z); });
        ship.position.set(-0.8, Math.sin(t * 2) * 0.06, -2.5);
        shoot(A.scene, [], V3(0, 3.0, 7.5), V3(0, 6.5, 6.6), V3(0, 0.6, -6), V3(0, 0.2, -10), k, LOOKS.wide, 13);
        blit();
        counter(t, se - 0.6, se + 0.8, 1, 7641, (n) => `${n.toLocaleString('en-US')} ISLANDS`, 260, '#3C5FA8', 84);
      }
    } });
    cue(st, 'whoosh'); cue(Wd('king,', 2) - 0.4, 'ding', { gain: 0.7 }); cue(Wd('seven', 2) - 0.6, 'whoosh'); for (let i = 0; i < 8; i++) cue(Wd('seven', 2) - 0.6 + i * 0.14, 'pop', { gain: 0.3 }); }

  // 4 · but he never set foot there. Not once.
  { const st = cut(3), ne = Wd('never', 3), no = Wd('Not', 3);
    add({ id: 'S04', at: st, note: 'back in the palace the crowned king holds a postcard "Greetings from Las Filipinas", looks at it, and shrugs with a cheeky grin: "Never been!"; NOT ONCE', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); king.group.visible = false; crown.visible = true; post.visible = true; post.position.set(0.9, 1.6, -1.2);
      prince.at(-0.3, 0.4, -1.6); crown.position.set(-0.3, 2.02, -1.55); prince.set({ mood: t > no ? 'laugh' : 'sly', armL: t > ne ? [60, 90] : [20, 0], armR: t > ne ? [60, 90] : [70, -40], blink: blink(t) });
      shoot(B.scene, [prince], V3(0.2, 2.2, 5.6), V3(0, 2.2, 5.0), V3(0.2, 2.0, -1.6), null, k);
      blit();
      if (t > ne - 0.1) bubble('Never been!', null, 420, 520, pop(t, ne - 0.1), [60, 170], 70);
      if (t > no - 0.2) sticker('NOT ONCE!', 260, pop(t, no - 0.2), '#B8322D', 110, -0.04);
    } });
    cue(st, 'whoosh'); cue(ne - 0.1, 'pop'); cue(no - 0.2, 'boing', { gain: 0.6 }); }

  // 5 · CTA
  { const st = cut(4), mo = Wd('more', 4), li = Wd('Like', 4), su = Wd('subscribe!', 4);
    add({ id: 'S05', at: st, note: 'CTA: Pip in a palm-lined town plaza; giant LIKE and SUBSCRIBE buttons — he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      C.tick(t); const k = eio(clamp(lt / d)); crowd.forEach((p) => (p.group.visible = false));
      cPip.at(-0.5, 0, 1.8); cPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(C.scene, [cPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 260, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
