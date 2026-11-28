// SOUTH KOREA (Paper Diorama). Babies turned 1 at birth → everyone +1 on New Year's Day → a December baby is 2 days
// later → switched to international age in 2023 → the twist → King Sejong's Hangul → Hangul Day → CTA in Seoul.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter, cta } from './core/dio.js';

const KR = (i) => ({ body: ['#3C6FB6', '#E58AA0', '#D2312E', '#F4EFE4', '#7A9A4A', '#F2C230'][i % 6], pattern: ['plain', 'stripes', 'vest', 'plain', 'check', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['none', 'bun', 'cap', 'none', 'beanie', 'bow'][i % 6], hatCol: ['#1F1C1C', '#1F1C1C', '#3C6FB6', '#1F1C1C', '#D2312E', '#D2312E'][i % 6], extra: i === 3 ? ['glasses'] : [] });
const BABY = { body: '#F7E0A8', pattern: 'plain', hat: 'bow', hatCol: '#E58AA0', kid: true, extra: ['blush'] };
const KING = { body: '#C8282E', pattern: 'vest', patCol: '#E2B33C', hat: 'tophat', hatCol: '#1F1C1C', neck: 'collar', neckCol: '#E2B33C', extra: ['mustache'] };
const OFFICIAL = { body: '#3E4A5A', pattern: 'plain', hat: 'none', neck: 'tie', neckCol: '#3C6FB6', extra: ['glasses'] };
const AGE = (n) => { const f = (g, x, y) => { g.save(); g.translate(x, y - 60); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-56, -48, 112, 90, 10); g.fill(); g.stroke(); g.fillStyle = '#B8322D'; g.font = '700 64px Caladea'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 2); g.restore(); }; Object.defineProperty(f, 'name', { value: 'age' + n }); return f; };
const DOC = (g, x, y) => { g.save(); g.translate(x, y - 70); g.fillStyle = '#FBF6EA'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-60, -80, 120, 160); g.strokeRect(-60, -80, 120, 160); g.fillStyle = '#9B8A70'; for (let k = 0; k < 6; k++) g.fillRect(-44, -60 + k * 20, k === 0 ? 70 : 88, 6); g.restore(); };
const BOOK = PROPS.book('한', 1);

// ── drawings ──
const cake = (n) => (g, w, h) => { g.fillStyle = '#F4D8E0'; g.fillRect(w * 0.1, h * 0.55, w * 0.8, h * 0.45); g.fillStyle = '#FBF3E2'; g.beginPath(); g.moveTo(w * 0.1, h * 0.58); for (let k = 0; k <= 8; k++) g.lineTo(w * (0.1 + k * 0.1), h * (0.58 + (k % 2) * 0.06)); g.lineTo(w * 0.9, h * 0.5); g.lineTo(w * 0.1, h * 0.5); g.fill(); g.fillStyle = '#D2312E'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(w * (0.2 + k * 0.15), h * 0.52, 10, 0, 7); g.fill(); } g.fillStyle = '#3C6FB6'; g.font = `700 ${h * 0.42}px Caladea`; g.textAlign = 'center'; g.fillText(String(n), w / 2, h * 0.46); g.fillStyle = '#F2A23A'; g.beginPath(); g.ellipse(w / 2, h * 0.06, 9, 16, 0, 0, 7); g.fill(); };
const crib = (g, w, h) => { g.fillStyle = '#F4EFE4'; g.fillRect(0, h * 0.3, w, h * 0.5); g.fillStyle = '#E58AA0'; for (let k = 0; k < 9; k++) g.fillRect(k * w / 8.6, h * 0.1, 14, h * 0.75); g.fillRect(0, h * 0.08, w, 14); g.fillRect(0, h * 0.78, w, 14); };
const firework = (col) => (g, w, h) => { g.strokeStyle = col; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.15, h / 2 + Math.sin(a) * h * 0.15); g.lineTo(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45); g.stroke(); } };
const rays = (a, b) => (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? a : b; g.beginPath(); g.moveTo(w / 2, h / 2); const x = k / 16 * 6.283, y = (k + 1) / 16 * 6.283; g.lineTo(w / 2 + Math.cos(x) * w, h / 2 + Math.sin(x) * w); g.lineTo(w / 2 + Math.cos(y) * w, h / 2 + Math.sin(y) * w); g.fill(); } };
// Hangul jamo drawn as strokes (no font needed): ㄱ ㄴ ㄷ ㅁ ㅅ ㅇ ㅏ ㅗ
const JAMO = {
  g: (g, s) => { g.moveTo(-s, -s); g.lineTo(s, -s); g.lineTo(s, s); },
  n: (g, s) => { g.moveTo(-s, -s); g.lineTo(-s, s); g.lineTo(s, s); },
  d: (g, s) => { g.moveTo(s, -s); g.lineTo(-s, -s); g.lineTo(-s, s); g.lineTo(s, s); },
  m: (g, s) => { g.rect(-s, -s, 2 * s, 2 * s); },
  s: (g, s) => { g.moveTo(-s, s); g.lineTo(0, -s); g.lineTo(s, s); },
  o: (g, s) => { g.moveTo(s, 0); g.arc(0, 0, s, 0, 7); },
  a: (g, s) => { g.moveTo(-s * 0.3, -s); g.lineTo(-s * 0.3, s); g.moveTo(-s * 0.3, 0); g.lineTo(s * 0.7, 0); },
  oo: (g, s) => { g.moveTo(0, -s * 0.2); g.lineTo(0, s * 0.6); g.moveTo(-s, s * 0.6); g.lineTo(s, s * 0.6); },
};
const jamo = (k, col) => (g, w, h) => { g.fillStyle = PA.CREAM; g.beginPath(); g.roundRect(0, 0, w, h, 20); g.fill(); g.save(); g.translate(w / 2, h / 2); g.strokeStyle = col; g.lineWidth = w * 0.11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); JAMO[k](g, w * 0.28); g.stroke(); g.restore(); };
const skyline = (g, w, h) => { const cols = ['#C9D4E0', '#E8D2B0', '#B8C8D8', '#E0C0C0', '#D0D8C0']; for (let k = 0; k < 12; k++) { const bw = w / 12, bh = h * (0.3 + rnd(k) * 0.4); g.fillStyle = cols[k % 5]; g.fillRect(k * bw + 2, h - bh, bw - 6, bh); g.fillStyle = '#7A90A8'; for (let r = 0; r < bh / 40 - 1; r++) for (let c = 0; c < 2; c++) g.fillRect(k * bw + 12 + c * bw / 2.4, h - bh + 14 + r * 40, bw / 5, 18); } g.fillStyle = '#6FA552'; g.beginPath(); g.moveTo(w * 0.55, h); g.quadraticCurveTo(w * 0.7, h * 0.45, w * 0.85, h); g.fill(); g.fillStyle = '#E9E4D8'; g.fillRect(w * 0.694, h * 0.12, 12, h * 0.42); g.beginPath(); g.ellipse(w * 0.7, h * 0.22, 26, 14, 0, 0, 7); g.fill(); g.fillRect(w * 0.697, 0, 4, h * 0.12); };
const hanok = (g, w, h) => { g.fillStyle = '#6A4028'; g.fillRect(w * 0.12, h * 0.45, w * 0.76, h * 0.55); g.fillStyle = '#F4EFE4'; for (let k = 0; k < 4; k++) g.fillRect(w * (0.16 + k * 0.18), h * 0.52, w * 0.14, h * 0.36); g.fillStyle = '#3E4A5A'; g.beginPath(); g.moveTo(0, h * 0.28); g.quadraticCurveTo(w * 0.15, h * 0.42, w * 0.3, h * 0.36); g.lineTo(w * 0.7, h * 0.36); g.quadraticCurveTo(w * 0.85, h * 0.42, w, h * 0.28); g.lineTo(w * 0.94, h * 0.48); g.lineTo(w * 0.06, h * 0.48); g.closePath(); g.fill(); g.fillStyle = '#2E3A4A'; g.fillRect(w * 0.3, h * 0.2, w * 0.4, h * 0.18); };
const centred = (f) => { f.mesh.geometry.center(); return f; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the nursery
  const A = room(E, { wall: '#FBE8E0', floor: '#D9C4A8' });
  A.put(F(crib, 400, 260, 1.6, { halo: 0.8 }), 0, 0, -1.2);
  const baby = person(BABY, { height: 0.8 }); A.scene.add(baby.group);
  const parents = [person(KR(0)), person(KR(1))]; parents.forEach((p) => A.scene.add(p.group));
  const cakes = [1, 2].map((n) => { const c = F(cake(n), 260, 260, 0.75, { halo: 0.8 }); A.scene.add(c); return c; });
  // B: New Year night
  const B = stage(E, { sky: ['#1F2450', '#4A3A7A'], light: 'night', sunCol: null, moon: true, stars: true, ground: '#5A5A6A', hills: ['#3A3A5A', '#2E2E4A', null, null], trees: null, bushes: 0, clouds: null });
  B.put(F(skyline, 2000, 600, 40, { halo: 1.6, shadow: false }), 0, 0, -30);
  const fws = ['#F2C230', '#E58AA0', '#6FC4E8', '#D2312E', '#7ED08A'].map((c, i) => { const f = centred(F(firework(c), 300, 300, 3 + i * 0.4, { halo: 0, edge: 4, shadow: false })); B.scene.add(f); return f; });
  const crowd = [0, 1, 2, 3].map((i) => { const p = person(i === 0 ? BABY : KR(i + 1), { height: i === 0 ? 0.9 : 1.75 }); B.scene.add(p.group); return p; });
  // C: the office (international age)
  const C = room(E, { wall: '#E8EEF2', floor: '#B9B4A8' }); box(2.6, 0.9, 1.0, '#8A5A34', 0, 0.45, -1.4, C.scene);
  const docF = F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = `700 ${w * 0.08}px Caladea`; g.textAlign = 'center'; g.fillText('AGE LAW', w / 2, h * 0.14); g.fillStyle = '#9B8A70'; for (let k = 0; k < 7; k++) g.fillRect(w * 0.12, h * (0.24 + k * 0.08), w * (k === 6 ? 0.4 : 0.76), 8); }, 300, 400, 0.9, { halo: 0.6 }); docF.rotation.x = -1.1; docF.position.set(0, 0.92, -1.3); C.scene.add(docF);
  const seal = centred(F((g, w, h) => { g.strokeStyle = '#D2312E'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, 7); g.stroke(); g.fillStyle = '#D2312E'; g.font = `700 ${w * 0.13}px Caladea`; g.textAlign = 'center'; g.fillText('INTERNATIONAL', w / 2, h * 0.48); g.fillText('AGE', w / 2, h * 0.64); }, 300, 300, 0.7, { halo: 0, edge: 0, shadow: false })); C.scene.add(seal);
  const official = person(OFFICIAL), happy = [person(KR(2)), person(KR(4))]; [official, ...happy].forEach((p) => C.scene.add(p.group));
  // D: re-hook (red/blue)
  const R = room(E, { wall: '#3C6FB6', floor: '#E9DCC0' }); const ray = centred(F(rays('#D2312E', '#FBF3E2'), 600, 600, 16, { halo: 0, edge: 0, shadow: false, pad: 2 })); ray.position.set(0, 3, -3.9); R.scene.add(ray); const rPip = person(PIP); R.scene.add(rPip.group);
  // E: King Sejong's court + Hangul
  const K = stage(E, { sky: ['#8CC4E8', '#F6E8D0'], ground: '#C9B48A', hills: ['#8CB06A', '#6FA552', '#5A8C4A', '#8E9AB0'], trees: { n: 6, kind: 'pine', cols: ['#2E6A3A'], z: [-12, -20] }, bushes: 2 });
  K.put(F(hanok, 800, 420, 9, { halo: 1.6 }), 0, 0, -6);
  const king = person(KING); K.scene.add(king.group);
  const letters = ['g', 'n', 'd', 'm', 's', 'o', 'a', 'oo'].map((k, i) => { const f = centred(F(jamo(k, ['#D2312E', '#3C6FB6', INK][i % 3]), 200, 200, 0.7, { halo: 0.8 })); K.scene.add(f); return f; });
  const readers = [0, 1, 3].map((i) => { const p = person(KR(i)); K.scene.add(p.group); return p; });
  // F: CTA — Seoul
  const G = stage(E, { sky: ['#F4A27A', '#FBE8D0'], light: 'sunset', ground: '#C9B48A', hills: [null, '#9AA48A', null, null], trees: { n: 4, kind: 'pine', cols: ['#2E6A3A'], z: [-6, -8] }, bushes: 0 });
  G.put(F(skyline, 2000, 600, 40, { halo: 1.6, shadow: false }), 0, 0, -30); G.put(F(hanok, 800, 420, 8, { halo: 1.4 }), 0, 0, -4.2);
  const friends = [0, 1, 5].map((i) => { const p = person(KR(i)); G.scene.add(p.group); return p; }); const gPip = person(PIP); G.scene.add(gPip.group);

  // 1 · HOOK: you turned one the day you were born
  { const on = Wd('one', 0), bo = Wd('born?', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: a pink nursery; a newborn in a crib; a birthday cake with a big "1" slides in; the parents cheer; BORN 1 YEAR OLD!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), cs = eob(seg(t, on - 0.3, on + 0.1));
      baby.at(0, 0.3, -0.9); baby.set({ mood: t > bo ? 'laugh' : 'happy', legs: 'sit', armL: [110, 30], armR: [110, 30], blink: blink(t) });
      cakes[0].visible = true; cakes[1].visible = false; cakes[0].position.set(lerp(3, 0.75, cs), 0, -0.2);
      parents.forEach((p, i) => { p.at(i ? 0.85 : -0.85, 0, -0.2); p.set({ mood: t > on ? 'laugh' : 'happy', armL: t > on ? [150, 20] : [30, 0], armR: t > on ? [150, 20] : [30, 0], blink: blink(t, i) }); });
      shoot(A.scene, [baby, ...parents], V3(0.2, 1.6, 6.6), V3(0.1, 1.4, 5.4), V3(0, 1.0, -0.8), null, k);
      blit();
      sticker('DID YOU KNOW?', 230, pop(lt, 0), '#B8322D', 92);
      if (t > on - 0.1) sticker('BORN 1 YEAR OLD!', 400, pop(t, on - 0.1), '#3C6FB6', 88, 0.03);
    } });
    cue(0, 'slam', { gain: 0.7 }); cue(on - 0.3, 'slide', { dur: 0.4, gain: 0.5 }); cue(on, 'sparkle', { dur: 1 }); cue(bo, 'pop'); }

  // 2 · on New Year's Day, everyone got a year older together
  { const st = cut(1), ye = Wd('Year\'s', 1), ol = Wd('older', 1);
    add({ id: 'S02', at: st, note: 'New Year night: fireworks burst over the city; a baby, a kid, a mum and a grandpa hold up age cards; on "older" every card flips +1 at once; EVERYONE +1', draw(lt, d, t, blit) {
      B.tick(t); const k = eio(clamp(lt / d)), up = t > ol;
      fws.forEach((f, i) => { const a = ((t * 0.7 + i * 0.37) % 1); f.position.set(-3 + i * 1.5, 4.5 + i * 0.4, -8 - i); f.scale.setScalar(Math.max(0.01, eo(a))); f.mesh.material.opacity = 1 - a; f.mesh.material.transparent = true; });
      const ages = [1, 9, 34, 71]; crowd.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.4 - (i % 2) * 0.3); p.set({ mood: up ? 'laugh' : 'happy', armR: [150, 10], holdR: AGE(ages[i] + (up ? 1 : 0)), v: 'a' + (up ? 1 : 0), legs: i === 0 ? 'sit' : 'stand', blink: blink(t, i) }); });
      shoot(B.scene, crowd, V3(0.1, 1.7, 8.6), V3(0, 1.8, 7.6), V3(0, 1.6, -1), null, k);
      blit();
      if (t > ye - 0.2) sticker('NEW YEAR\'S DAY', 260, pop(t, ye - 0.2), '#E2B33C', 84, -0.03);
      if (t > ol - 0.1) sticker('EVERYONE +1!', 420, pop(t, ol - 0.1), '#B8322D', 92, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.3 + i * 0.6, 'pop', { gain: 0.4 }); cue(ol - 0.1, 'slam', { gain: 0.6 }); cue(ol, 'sparkle', { dur: 1.2 }); }

  // 3 · a baby born in December could be two just days later
  { const st = cut(2), de = Wd('December', 2), tw = Wd('two', 2);
    add({ id: 'S03', at: st, note: 'back in the nursery: the calendar flips DEC 31 → JAN 1; the "1" cake is swapped for a "2" cake; the baby looks shocked; 2 YEARS OLD?!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), sw = t > tw - 0.3;
      baby.at(0, 0.3, -0.9); baby.set({ mood: sw ? 'shock' : 'happy', legs: 'sit', armL: sw ? [150, 40] : [110, 30], armR: sw ? [150, 40] : [110, 30], sweat: sw ? 1 : 0, blink: blink(t) });
      cakes[0].visible = !sw; cakes[1].visible = sw; cakes.forEach((c) => c.position.set(0.75, 0, -0.2));
      parents.forEach((p) => (p.group.visible = false));
      shoot(A.scene, [baby], V3(0.3, 1.2, 4.4), V3(0.2, 1.1, 3.6), V3(0.2, 0.7, -0.8), null, k, LOOKS.close);
      parents.forEach((p) => (p.group.visible = true));
      blit();
      const fl = seg(t, de + 0.3, de + 0.7); ctx.save(); ctx.translate(820, 640); const cs = pop(lt, 0.05) * 0.8; ctx.scale(cs, cs); ctx.fillStyle = PA.CREAM; ctx.fillRect(-150, -190, 300, 380); ctx.fillStyle = '#D2312E'; ctx.fillRect(-150, -190, 300, 90); ctx.fillStyle = '#FBF3E2'; ctx.font = '700 56px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(fl < 1 ? 'DEC' : 'JAN', 0, -142); ctx.fillStyle = INK; ctx.font = '700 150px Caladea'; ctx.save(); ctx.scale(1, fl < 1 ? 1 - fl * 0.9 : 1); ctx.fillText(fl < 1 ? '31' : '1', 0, 50); ctx.restore(); ctx.restore();
      if (t > tw - 0.2) sticker('2 YEARS OLD?!', 300, pop(t, tw - 0.2), '#B8322D', 96, -0.04);
    } });
    cue(st, 'whoosh'); cue(de + 0.3, 'zip', { gain: 0.5 }); cue(tw - 0.3, 'slam', { gain: 0.7 }); cue(tw, 'boing', { gain: 0.5 }); }

  // 4 · switched to the international system in 2023
  { const st = cut(3), sw = Wd('switched', 3), tw = Wd('twenty', 3);
    add({ id: 'S04', at: st, note: 'an office: an official brings down a red INTERNATIONAL AGE stamp on the age law; two citizens cheer "younger!"; 2023', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), sl = seg(t, sw - 0.2, sw + 0.1);
      seal.visible = t > sw - 0.2; seal.position.set(0, lerp(2.0, 0.96, eio(sl)), -1.28); seal.rotation.x = -1.1; seal.scale.setScalar(t > sw + 0.1 ? 1 : 1.4 - eio(sl) * 0.4);
      official.at(-1.1, 0, -0.8); official.set({ mood: t > sw ? 'proud' : 'neutral', armR: [100 - eio(sl) * 40, 0], blink: blink(t) });
      happy.forEach((p, i) => { p.at(0.9 + i * 0.9, 0, -0.4 - i * 0.3); p.set({ mood: t > sw + 0.2 ? 'laugh' : 'happy', armL: t > sw + 0.2 ? [150, 20] : [20, 0], armR: t > sw + 0.2 ? [150, 20] : [20, 0], blink: blink(t, i) }); });
      shoot(C.scene, [official, ...happy], V3(0.1, 2.0, 6.4), V3(0, 2.1, 5.6), V3(0, 1.2, -1), null, k);
      blit();
      badge('2023', 540, 240, pop(t, tw - 0.1), 96);
      if (t > sw + 0.3) bubble('YOUNGER!', null, 760, 560, pop(t, sw + 0.3), [-60, 170], 64);
    } });
    cue(st, 'whoosh'); cue(sw - 0.05, 'stamp', { gain: 0.9 }); cue(sw + 0.3, 'pop'); cue(tw - 0.1, 'ding', { gain: 0.5 }); }

  // 5 · RE-HOOK
  { const st = cut(4), tw = Wd('twist.', 4);
    add({ id: 'S05', at: st, note: 'RE-HOOK: spinning red and white rays on blue; Pip leans in; THE TWIST?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); ray.rotation.z = t * 0.8;
      rPip.at(0, 0, 0.6); rPip.set(pipSt(t, t > tw ? 'shock' : 'sly', { lean: 10, armL: [140, 40] }));
      shoot(R.scene, [rPip], V3(0, 1.5, 6.2), V3(0, 1.5, 5.0), V3(0, 1.4, -1), null, k, LOOKS.close);
      blit();
      if (t > tw - 0.3) sticker("HERE'S THE TWIST…", 300, pop(t, tw - 0.3), '#B8322D', 90, -0.04);
    } });
    cue(st, 'whoosh'); cue(tw - 0.3, 'slam', { gain: 0.8 }); }

  // 6 · Hangul was invented by a king so everyone could learn to read
  { const st = cut(5), ha = Wd('Hangul,', 5), ki = Wd('king,', 5), re = Wd('read.', 5);
    add({ id: 'S06', at: st, note: 'King Sejong in red robes in front of a hanok; paper Hangul letters pop up around him one by one; villagers open books and read; HANGUL · BY A KING', draw(lt, d, t, blit) {
      K.tick(t); const k = eio(clamp(lt / d));
      king.at(0, 0, -1.2); king.set({ mood: 'proud', armR: [140, 0], armL: [40, 0], talk: talk(t, t < ki + 1) * 0.5, blink: blink(t) });
      letters.forEach((f, i) => { const p = eob(seg(t, ha - 0.2 + i * 0.15, ha + i * 0.15)), a = -Math.PI * 0.95 + i / 7 * Math.PI * 0.9; f.position.set(Math.cos(a) * 1.6, 2.2 - Math.sin(a) * 0.9 + Math.sin(t * 3 + i) * 0.05, -1.0); f.scale.setScalar(Math.max(0.01, p)); f.rotation.z = Math.sin(t * 2 + i) * 0.1; });
      readers.forEach((p, i) => { p.group.visible = t > re - 1.2; p.at(-1.2 + i * 1.2, 0, 0.9 + (i % 2) * 0.3); p.set({ mood: t > re ? 'laugh' : 'happy', armR: [70, -70], holdR: BOOK, v: 'b', blink: blink(t, i) }); });
      shoot(K.scene, [king, ...readers], V3(0.1, 1.8, 7.6), V3(0, 2.0, 6.4), V3(0, 1.7, -1), null, k);
      blit();
      badge('KING SEJONG · 1443', 540, 240, pop(t, ki - 0.2), 72);
      if (t > re - 0.2) sticker('SO EVERYONE COULD READ', 1530, pop(t, re - 0.2), '#3C6FB6', 72, 0.03);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(ha - 0.2 + i * 0.15, 'pop', { gain: 0.35 }); cue(ki - 0.2, 'ding', { gain: 0.5 }); cue(re, 'sparkle', { dur: 1 }); }

  // 7 · a national holiday just to celebrate it
  { const st = cut(6), ho = Wd('holiday', 6);
    add({ id: 'S07', at: st, note: 'confetti; villagers hold up the giant paper letters and cheer; calendar OCT 9; HANGUL DAY', draw(lt, d, t, blit) {
      K.tick(t); const k = eio(clamp(lt / d));
      king.at(0, 0, -1.2); king.set({ mood: 'laugh', armR: [150, 20], armL: [150, 20], blink: blink(t) });
      letters.forEach((f, i) => { f.scale.setScalar(1); f.position.set(-2.1 + i * 0.6, 2.0 + Math.abs(Math.sin(t * 8 + i)) * 0.2, 0.6); });
      readers.forEach((p, i) => { p.group.visible = true; p.at(-1.2 + i * 1.2, 0, 0.9 + (i % 2) * 0.3); p.set({ mood: 'laugh', armL: [165, 10], armR: [165, 10], blink: blink(t, i), bob: Math.abs(Math.sin(t * 8 + i)) * 8 }); });
      shoot(K.scene, [king, ...readers], V3(0.1, 1.8, 7.6), V3(0, 2.0, 7.0), V3(0, 1.7, -1), null, k);
      blit();
      ctx.save(); ctx.translate(820, 560); const cs = pop(lt, 0.05) * 0.7; ctx.scale(cs, cs); ctx.fillStyle = PA.CREAM; ctx.fillRect(-150, -190, 300, 380); ctx.fillStyle = '#3C6FB6'; ctx.fillRect(-150, -190, 300, 90); ctx.fillStyle = '#FBF3E2'; ctx.font = '700 56px Caladea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OCT', 0, -142); ctx.fillStyle = INK; ctx.font = '700 150px Caladea'; ctx.fillText('9', 0, 50); ctx.restore();
      if (t > ho - 0.2) sticker('HANGUL DAY!', 300, pop(t, ho - 0.2), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(ho - 0.2, 'slam', { gain: 0.6 }); cue(ho, 'sparkle', { dur: 1.4 }); }

  // 8 · CTA
  { const st = cut(7), co = Wd('country', 7), cm = Wd('comments.', 7);
    add({ id: 'S08', at: st, note: 'CTA: Seoul skyline with the tower on its hill behind a hanok roof at sunset; three friends and Pip wave', draw(lt, d, t, blit) {
      G.tick(t); const k = eio(clamp(lt / d));
      friends.forEach((p, i) => { p.at(-1.2 + i * 0.8, 0, -0.6 - (i % 2) * 0.4); p.set({ mood: 'laugh', armL: [150 + Math.sin(t * 8 + i) * 14, 20], blink: blink(t, i) }); });
      gPip.at(0.95, 0, 0.9); gPip.set(pipSt(t, 'laugh', { armL: [150 + Math.sin(t * 9) * 14, 20] }));
      shoot(G.scene, [...friends, gPip], V3(0.1, 1.7, 7.4), V3(0, 2.0, 6.6), V3(0, 1.8, -1), V3(0, 2.2, -2), k);
      blit();
      if (t > co - 0.2) sticker('WHICH COUNTRY NEXT?', 260, pop(t, co - 0.2), '#B8322D', 84, -0.03);
      if (t > cm - 0.3) sticker('COMMENT BELOW 👇', 420, pop(t, cm - 0.3), INK, 72, 0.03);
    } });
    cue(st, 'whoosh'); cue(co - 0.2, 'pop'); cue(cm - 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
