// JAPAN · ONE STORY (Paper Diorama). The train that left 20 seconds early — and the apology that went viral.
// Rules for this format: one story, one idea on screen at a time, characters react, comedy beats, CTA "like & subscribe".
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, counter } from './core/dio.js';

const LK = {
  crew: { body: '#2E3E6A', pattern: 'vest', patCol: '#1F2A4A', hat: 'mailcap', hatCol: '#2E3E6A', band: '#E2B33C', neck: 'tie', neckCol: '#D2312E' },
  boss: (i) => ({ body: ['#3E4A5A', '#2E2E44', '#4A4A55'][i % 3], pattern: 'plain', hat: 'none', neck: 'tie', neckCol: ['#D2312E', '#3C6FB6', '#2E9A5A'][i % 3], extra: i === 1 ? ['glasses'] : i === 2 ? ['mustache'] : [] }),
  pax: (i) => ({ body: ['#D96C4A', '#7A9A4A', '#F2C230', '#8A5AA8', '#3C6FB6', '#E58AA0'][i % 6], pattern: ['plain', 'stripes', 'check', 'plain', 'vest', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['none', 'beanie', 'bun', 'cap', 'none', 'bow'][i % 6], hatCol: ['#3E2C1E', '#3C6FB6', '#3E2C1E', '#D2312E', '#3E2C1E', '#D2312E'][i % 6], neck: i % 2 ? 'tie' : 'none', neckCol: '#3E2C1E' }),
};
const WATCH = (g, x, y) => { g.save(); g.translate(x, y - 10); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -16); g.moveTo(0, 0); g.lineTo(10, 4); g.stroke(); g.restore(); };
const NEWS = PROPS.paper('NEWS'), CUP = PROPS.cup;

// ── drawings ──
const board = (txt, sub, col = '#F2A23A') => (g, w, h) => { g.fillStyle = '#1F2430'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `700 ${h * 0.4}px Caladea`; g.textAlign = 'center'; g.fillText(txt, w / 2, h * 0.52); g.fillStyle = '#9CD0F2'; g.font = `700 ${h * 0.18}px Caladea`; g.fillText(sub, w / 2, h * 0.84); };
const paper = (g, w, h) => { g.fillStyle = '#F4EFE4'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = `700 ${w * 0.075}px Caladea`; g.textAlign = 'center'; g.fillText('THE WORLD TIMES', w / 2, h * 0.11); g.fillRect(w * 0.05, h * 0.14, w * 0.9, 5); g.fillStyle = '#B8322D'; g.font = `700 ${w * 0.085}px Caladea`; g.fillText('TRAIN LEAVES', w / 2, h * 0.27); g.fillText('20 SECONDS EARLY!', w / 2, h * 0.37); g.fillStyle = '#9B8A70'; for (let k = 0; k < 9; k++) g.fillRect(w * 0.08 + (k % 2) * w * 0.46, h * (0.46 + Math.floor(k / 2) * 0.1), w * 0.38, 10); g.fillStyle = '#C9BFA8'; g.fillRect(w * 0.54, h * 0.46, w * 0.38, h * 0.22); };
const letterTop = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = `700 ${w * 0.08}px Caladea`; g.textAlign = 'center'; g.fillText('OFFICIAL APOLOGY', w / 2, h * 0.14); g.font = `700 ${w * 0.058}px Caladea`; ['We deeply apologise', 'for the severe', 'inconvenience', 'caused to our', 'passengers…'].forEach((l, i) => g.fillText(l, w / 2, h * (0.3 + i * 0.12))); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w * 0.78, h * 0.9, w * 0.07, 0, 7); g.fill(); };
const letterBody = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#9B8A70'; for (let y = 30; y < h - 20; y += 34) g.fillRect(w * 0.12, y, w * (0.5 + rnd(y) * 0.26), 8); };
const globe = (g, w, h) => { g.fillStyle = '#4F8FC4'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill(); g.fillStyle = '#7EB04A'; [[0.3, 0.32, 0.16, 0.12], [0.66, 0.3, 0.18, 0.12], [0.6, 0.62, 0.1, 0.16], [0.3, 0.66, 0.12, 0.1], [0.8, 0.5, 0.06, 0.08]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(w * x, h * y, w * a, h * b, 0.4, 0, 7); g.fill(); }); };
const thumb = (on) => (g, w, h) => { g.fillStyle = on ? '#3C6FB6' : '#FBF3E2'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.2); g.fill(); g.fillStyle = on ? '#FBF3E2' : INK; g.beginPath(); g.roundRect(w * 0.22, h * 0.45, w * 0.14, h * 0.38, 6); g.fill(); g.beginPath(); g.moveTo(w * 0.4, h * 0.82); g.lineTo(w * 0.4, h * 0.45); g.lineTo(w * 0.52, h * 0.16); g.quadraticCurveTo(w * 0.62, h * 0.14, w * 0.6, h * 0.3); g.lineTo(w * 0.57, h * 0.42); g.lineTo(w * 0.76, h * 0.42); g.quadraticCurveTo(w * 0.84, h * 0.46, w * 0.78, h * 0.56); g.lineTo(w * 0.72, h * 0.8); g.quadraticCurveTo(w * 0.7, h * 0.84, w * 0.64, h * 0.84); g.closePath(); g.fill(); };
const subBtn = (on) => (g, w, h) => { g.fillStyle = on ? '#9AA0A8' : '#D2312E'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.25); g.fill(); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.42}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(on ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', w / 2, h * 0.54); };
const bell = (g, w, h) => { g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(w * 0.2, h * 0.78); g.quadraticCurveTo(w * 0.22, h * 0.2, w / 2, h * 0.16); g.quadraticCurveTo(w * 0.78, h * 0.2, w * 0.8, h * 0.78); g.closePath(); g.fill(); g.fillRect(w * 0.1, h * 0.74, w * 0.8, h * 0.08); g.beginPath(); g.arc(w / 2, h * 0.88, w * 0.08, 0, 7); g.fill(); };
const centred = (f) => { f.mesh.geometry.center(); return f; };
function commuterTrain() { const g = new THREE.Group(); const doors = []; for (let c = 0; c < 3; c++) { const z = -c * 5.2; box(2.0, 2.5, 5.0, '#E8E8EC', 0, 1.55, z, g); box(2.02, 0.25, 5.02, '#8A5AA8', 0, 1.0, z, g); box(2.02, 0.55, 4.2, '#3E4A5A', 0, 2.0, z, g); box(2.02, 0.1, 5.02, '#C8C8D0', 0, 2.85, z, g); }
  // one big door pair on the platform side (faces +z after the train is turned)
  const dl = box(0.05, 1.9, 0.6, '#D8D8E0', 1.03, 1.25, 0.3, g), dr = box(0.05, 1.9, 0.6, '#D8D8E0', 1.03, 1.25, -0.3, g); box(0.02, 1.9, 1.24, '#2A2A33', 1.01, 1.25, 0, g); doors.push(dl, dr); g.doors = doors; return g; }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);

  // A: the platform
  const A = room(E, { wall: '#DDE4EA', floor: '#B9B4A8', back: -7 });
  box(30, 0.9, 3.2, '#C8C2B4', 0, 0.45, 0.4, A.scene); box(30, 0.06, 0.3, '#F2C230', 0, 0.92, -1.0, A.scene);
  const train = commuterTrain(); train.rotation.y = -Math.PI / 2; A.scene.add(train);
  const brd = A.put(F(board('9:44:40', 'DEPARTS'), 400, 180, 1.4, { halo: 0.8 }), -0.75, 3.1, -1.4);
  const now = A.put(F(board('9:44:20', 'NOW', '#FF5A4A'), 400, 180, 1.4, { halo: 0.8 }), 0.8, 3.1, -1.4);
  const crew = person(LK.crew); A.scene.add(crew.group);
  const pax = [0, 1, 2].map((i) => { const p = person(LK.pax(i)); A.scene.add(p.group); return p; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  const tt = A.put(F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = `700 ${w * 0.12}px Caladea`; g.textAlign = 'center'; g.fillText('TIMETABLE', w / 2, h * 0.14); g.fillStyle = '#9B8A70'; for (let k = 0; k < 8; k++) g.fillRect(w * 0.12, h * (0.24 + k * 0.09), w * 0.76, 10); }, 200, 280, 0.6, { halo: 0.6 }), 2.4, 1.3, -1.2);
  const news = centred(F(paper, 500, 680, 1.5, { halo: 1 })); A.scene.add(news);
  // B: company HQ (the bow + the never-ending letter)
  const B = room(E, { wall: '#E9E2D2', floor: '#9A8A70' });
  B.put(F(D.sign('TSUKUBA EXPRESS · HQ', { bg: '#2E5FB0', fg: '#FBF3E2', post: false }), 900, 200, 3.6, { halo: 1 }), 0, 3.4, -3.9);
  const bosses = [0, 1, 2].map((i) => { const p = person(LK.boss(i)); B.scene.add(p.group); return p; });
  const ltop = centred(F(letterTop, 500, 600, 1.4, { halo: 0.8 })); B.scene.add(ltop);
  const lbody = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 500; c.height = 360; letterBody(c.getContext('2d'), 500, 360); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; return t; })(), toneMapped: false, side: THREE.DoubleSide })); B.scene.add(lbody);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.5, 16), PA.cardMat('#FBF6EA')); roll.rotation.z = Math.PI / 2; roll.castShadow = true; B.scene.add(roll);
  const bPip = person(PIP); B.scene.add(bPip.group);
  // C: the world reacts — a paper globe with people popping up around it
  const C = room(E, { wall: '#2A3060', floor: '#3A3A5A' });
  for (let k = 0; k < 40; k++) { const s = F(D.star('#FFF4C8'), 60, 60, 0.15, { halo: 0, edge: 2, shadow: false }); s.position.set((rnd(k) - 0.5) * 10, 1 + rnd(k + 3) * 5, -3.9); C.scene.add(s); }
  const gl = centred(F(globe, 600, 600, 3.0, { halo: 1.4 })); gl.position.set(0, 2.2, -2.2); C.scene.add(gl);
  const world = Array.from({ length: 6 }, (_, i) => { const p = person(LK.pax(i + 3), { height: 1.3 }); C.scene.add(p.group); return p; });
  const WHAT = ['WHAT?!', '¿QUÉ?', 'QUOI ?!', 'WAS?!', 'COSA?!', 'O QUÊ?!'];
  // D: CTA — Pip with giant paper LIKE / SUBSCRIBE buttons on the platform
  const likeOff = centred(F(thumb(false), 300, 300, 0.8, { halo: 1 })), likeOn = centred(F(thumb(true), 300, 300, 0.8, { halo: 1 }));
  const subOff = centred(F(subBtn(false), 600, 180, 1.4, { halo: 1 })), subOn = centred(F(subBtn(true), 600, 180, 1.4, { halo: 1 }));
  const bl = centred(F(bell, 200, 200, 0.6, { halo: 0.8 }));
  [likeOff, likeOn, subOff, subOn, bl].forEach((f) => A.scene.add(f));
  const ctaItems = [likeOff, likeOn, subOff, subOn, bl];
  const hideCta = () => ctaItems.forEach((f) => (f.visible = false));
  const allA = [crew, ...pax, aPip];

  // 1 · HOOK: left 20 seconds early — and it became world news
  { const tw = Wd('twenty', 0), wo = Wd('world', 0);
    add({ id: 'S01', at: 0, note: 'HOOK: platform; the purple train pulls out; Pip checks his watch, baffled; on "world news" a newspaper spins in like an old movie: TRAIN LEAVES 20 SECONDS EARLY!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), go = eio(seg(t, 0.2, tw + 0.6)), sp = seg(t, wo - 0.7, wo + 0.05);
      hideCta(); train.visible = true; train.position.set(lerp(1, -14, go), 0.05, -3.9); train.doors.forEach((dd, i) => (dd.position.z = (i ? -0.3 : 0.3)));
      brd.visible = now.visible = false; crew.group.visible = false; pax.forEach((p) => (p.group.visible = false)); tt.visible = false;
      aPip.group.visible = true; aPip.at(0.1, 0.9, 1.0); aPip.set(pipSt(t, t > tw ? 'shock' : 'neutral', { armR: [100, -90], holdR: WATCH, v: 'w', look: [-0.6, 0], sweat: t > tw ? 1 : 0 }));
      news.visible = sp > 0; news.position.set(0, 2.2, lerp(-6, 2.4, eo(sp))); news.rotation.z = (1 - eo(sp)) * 12; news.scale.setScalar(Math.max(0.01, eo(sp)));
      shoot(A.scene, allA, V3(0.3, 2.0, 7.0), V3(0.1, 2.0, 6.2), V3(0, 1.8, -1), null, k);
      blit();
      if (t < tw - 0.1) sticker('DID YOU KNOW?', 260, pop(lt, 0), '#B8322D', 96);
      else if (t < wo - 0.4) sticker('20 SECONDS EARLY?!', 260, pop(t, tw - 0.1), '#B8322D', 92, 0.03);
    } });
    cue(0, 'chug', { dur: 2, gain: 0.5 }); cue(tw - 0.1, 'boing', { gain: 0.6 }); cue(wo - 0.4, 'whoosh'); cue(wo + 0.3, 'slam', { gain: 0.8 }); }

  // 2 · 2017, near Tokyo, supposed to leave at 9:44:40
  { const st = cut(1), tw = Wd('twenty', 1), su = Wd('supposed', 1), fo = Wd('forty', 1);
    add({ id: 'S02', at: st, note: 'a calm morning on the platform: commuters wait (one reads the news, one sips coffee); the camera glides up to the departure board: 9:44:40', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), up = eio(seg(t, su - 0.3, su + 0.9));
      train.visible = true; train.position.set(1, 0.05, -3.9); train.doors.forEach((dd, i) => (dd.position.z = (i ? -0.9 : 0.9))); news.visible = false;
      brd.visible = true; now.visible = false; tt.visible = false; crew.group.visible = false;
      pax.forEach((p, i) => { p.group.visible = true; p.at(-1.4 + i * 1.0, 0.9, 0.6 + (i % 2) * 0.4); p.set({ mood: 'happy', armR: i === 0 ? [70, -70] : i === 2 ? [100, -90] : [10, 0], holdR: i === 0 ? NEWS : i === 2 ? CUP : null, v: 'p' + i, blink: blink(t, i) }); });
      aPip.at(1.5, 0.9, 1.1); aPip.set(pipSt(t, 'happy'));
      shoot(A.scene, allA, V3(0.2, 2.0, 8.6), V3(-0.6, 3.3, 5.0), V3(0, 1.8, -1), V3(-0.75, 3.2, -1.4), up);
      blit();
      if (t < su) badge('2017 · NEAR TOKYO', 540, 260, pop(t, tw - 0.1), 76);
      else if (t > fo - 0.3) sticker('DEPARTS 9:44:40', 260, pop(t, fo - 0.3), INK, 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(tw - 0.1, 'ding', { gain: 0.4 }); cue(su, 'slide', { dur: 1, gain: 0.3 }); cue(fo - 0.3, 'tock', { gain: 0.6 }); }

  // 3 · the crew didn't check the timetable; the doors closed at 9:44:20
  { const st = cut(2), ch = Wd('check', 2), cl = Wd('closed', 2), tw = Wd('twenty.', 2);
    add({ id: 'S03', at: st, note: 'the conductor yawns with his back to the timetable and hits the door button; the doors slam shut; the NOW board reads 9:44:20 — Pip spins round, jaw dropped', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), sh = eio(seg(t, cl - 0.2, cl + 0.15));
      train.position.set(1, 0.05, -3.9); train.doors.forEach((dd, i) => (dd.position.z = (i ? -1 : 1) * lerp(0.9, 0.3, sh)));
      brd.visible = true; now.visible = t > tw - 0.6; tt.visible = true;
      crew.group.visible = true; crew.at(1.25, 0.9, -0.2); crew.set({ mood: t < cl - 0.3 ? 'tired' : 'happy', talk: t < ch + 0.4 ? Math.abs(Math.sin(t * 2.2)) * 0.9 : 0, armR: t > cl - 0.4 ? [90, 0] : [20, 0], armL: [20, 0], blink: t < ch + 0.4 ? 1 : blink(t) });
      pax.forEach((p) => (p.group.visible = false));
      aPip.at(-0.35, 0.9, 0.9); aPip.set(pipSt(t, t > tw - 0.4 ? 'shock' : 'neutral', { armL: t > tw - 0.4 ? [150, 40] : [20, 0], look: t > cl ? [-0.8, 0] : [0.6, 0] }));
      shoot(A.scene, allA, V3(0.6, 2.1, 7.6), V3(0.4, 2.2, 6.8), V3(0.5, 1.9, -1), null, k);
      blit();
      if (t < cl - 0.2 && t > ch - 0.2) sticker("DIDN'T CHECK!", 260, pop(t, ch - 0.2), '#B8322D', 92, -0.04);
      else if (t > tw - 0.6) sticker('NOW: 9:44:20', 260, pop(t, tw - 0.6), '#B8322D', 92, 0.03);
    } });
    cue(st, 'whoosh'); cue(ch, 'inhale', { dur: 0.8, gain: 0.4 }); cue(cl, 'slam', { gain: 0.7 }); cue(tw - 0.6, 'ding', { gain: 0.6 }); }

  // 4 · twenty seconds early. Nobody complained.
  { const st = cut(3), no = Wd('Nobody', 3);
    add({ id: 'S04', at: st, note: 'the train glides off; the passengers left on the platform just shrug, sip coffee, read on — crickets; NOBODY COMPLAINED', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), go = eio(seg(t, st, st + d));
      train.position.set(lerp(1, -9, go), 0.05, -3.9); brd.visible = now.visible = false; tt.visible = false; crew.group.visible = false;
      pax.forEach((p, i) => { p.group.visible = true; p.at(-1.4 + i * 1.0, 0.9, 0.6 + (i % 2) * 0.4); p.set({ mood: 'neutral', armL: t > no ? [60, 90] : [10, 0], armR: i === 0 ? [70, -70] : i === 2 ? [100, -90] : (t > no ? [60, 90] : [10, 0]), holdR: i === 0 ? NEWS : i === 2 ? CUP : null, v: 'p' + i, blink: blink(t, i) }); });
      aPip.at(1.5, 0.9, 1.1); aPip.set(pipSt(t, t > no ? 'sly' : 'neutral', { armL: t > no ? [60, 90] : [20, 0] }));
      shoot(A.scene, allA, V3(0.2, 2.0, 8.2), V3(0.1, 2.0, 7.6), V3(0, 1.7, -1), null, k);
      blit();
      if (t > no - 0.1) sticker('NOBODY COMPLAINED', 260, pop(t, no - 0.1), INK, 84, -0.03);
    } });
    cue(st, 'chug', { dur: 1.2, gain: 0.3 }); cue(no, 'chirp', { dur: 1.6, gain: 0.5 }); }

  // 5 · but the company still posted an official apology
  { const st = cut(4), ap = Wd('apology,', 4);
    add({ id: 'S05', at: st, note: 'railway HQ: three managers bow; an official apology letter unrolls from the top… and keeps unrolling all the way to the floor; Pip peeks in from the side', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), un = eo(seg(t, ap - 0.6, ap + 1.6)), bow = eio(seg(t, st + 0.2, st + 0.8));
      bosses.forEach((p, i) => { p.at(-1.0 + i * 1.0, 0, 0.2); p.set({ mood: 'sad', lean: bow * 14, squash: bow * 0.12, armL: [8, 0], armR: [8, 0], blink: bow > 0.5 ? 1 : blink(t, i) }); });
      ltop.position.set(0, 3.0, -2.0); ltop.visible = true; const len = lerp(0.01, 2.6, un); lbody.scale.set(1, len, 1); lbody.position.set(0, 3.0 - 0.5 - len / 2 + 0.06, -2.01); lbody.material.map.repeat.set(1, len); roll.position.set(0, 3.0 - 0.5 - len, -1.95); roll.rotation.x = un * 12;
      bPip.at(1.25, 0, 1.9); bPip.set(pipSt(t, 'shock', { lean: -10 }));
      shoot(B.scene, [...bosses, bPip], V3(0.2, 2.0, 7.4), V3(0, 1.8, 6.6), V3(0, 1.8, -1), V3(0, 1.4, -1), k);
      blit();
      if (t > ap - 0.3) sticker('AN OFFICIAL APOLOGY', 260, pop(t, ap - 0.3), '#2E5FB0', 84, -0.03);
    } });
    cue(st, 'whoosh'); cue(ap - 0.6, 'slide', { dur: 2, gain: 0.5 }); }

  // 6 · sorry for the "severe inconvenience"
  { const st = cut(5), se = Wd('severe', 5);
    add({ id: 'S06', at: st, note: 'close-up: the letter reads "severe inconvenience"; Pip reads it with his nose against the paper, then turns to camera, jaw dropped; SEVERE?!', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); bosses.forEach((p) => (p.group.visible = false));
      lbody.scale.set(1, 2.6, 1); lbody.position.set(0, 3.0 - 0.5 - 1.3 + 0.06, -2.01); roll.position.set(0, -0.1, -1.95);
      bPip.at(0.7, 1.0, -1.4); bPip.set(pipSt(t, t > se ? 'shock' : 'neutral', { look: t > se ? [0, 0] : [-0.8, -0.3], armL: t > se + 0.3 ? [150, 40] : [20, 0] }));
      shoot(B.scene, [bPip], V3(0.2, 2.9, 2.8), V3(0.3, 2.8, 2.2), V3(0.15, 2.7, -2), null, k, LOOKS.close, 4.6);
      bosses.forEach((p) => (p.group.visible = true));
      blit();
      if (t > se) sticker('"SEVERE"?!', 260, pop(t, se), '#B8322D', 120, -0.05);
    } });
    cue(st, 'whoosh'); cue(se, 'boing', { gain: 0.7 }); }

  // 7 · people all over the world couldn't believe it
  { const st = cut(6), wo = Wd('world', 6);
    add({ id: 'S07', at: st, note: 'a paper globe spins in starry space; little people pop up all around it, each shouting WHAT?! in a different language', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)); gl.rotation.z = t * 0.4;
      world.forEach((p, i) => { const a = i / 6 * Math.PI * 2 + 0.5, q = eob(seg(t, wo - 0.3 + i * 0.18, wo - 0.1 + i * 0.18)); p.at(Math.cos(a) * 1.7, Math.max(0, 2.2 + Math.sin(a) * 1.7 - 0.6), -1.6); p.group.scale.setScalar(Math.max(0.01, q)); p.set({ mood: 'shock', armL: [150, 40], armR: [150, 40], blink: 0 }); });
      shoot(C.scene, world, V3(0, 2.4, 7.4), V3(0, 2.3, 6.6), V3(0, 2.2, -2), null, k);
      blit();
      WHAT.forEach((w, i) => { const a = wo - 0.2 + i * 0.18; if (t > a) bubble(w, null, [230, 850, 200, 880, 340, 740][i], [520, 560, 900, 940, 1180, 1220][i], pop(t, a) * 0.9, [i % 2 ? -40 : 40, 110], 50); });
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(wo - 0.2 + i * 0.18, 'pop', { gain: 0.4 }); }

  // 8 · CTA: want more stories like this? like and subscribe!
  { const st = cut(7), mo = Wd('more', 7), li = Wd('Like', 7), su = Wd('subscribe!', 7);
    add({ id: 'S08', at: st, note: 'CTA: Pip on the empty platform; giant paper buttons pop up — he slaps the LIKE thumb (it turns blue), then SUBSCRIBE (turns grey: SUBSCRIBED ✓) and the bell rings; WANT MORE?', draw(lt, d, t, blit) {
      const k = eio(clamp(lt / d)), lk = t > li + 0.15, sb = t > su + 0.25;
      train.visible = false; brd.visible = now.visible = tt.visible = false; crew.group.visible = false; pax.forEach((p) => (p.group.visible = false)); news.visible = false;
      likeOff.visible = !lk; likeOn.visible = lk; subOff.visible = !sb; subOn.visible = sb; bl.visible = t > su;
      const lp = eob(seg(t, mo - 0.3, mo)); [likeOff, likeOn].forEach((f) => { f.position.set(-0.3, 3.85, 0.4); f.scale.setScalar(Math.max(0.01, lp * (lk && t < li + 0.4 ? 1.2 : 1))); });
      const sp = eob(seg(t, li - 0.1, li + 0.2)); [subOff, subOn].forEach((f) => { f.position.set(0.35, 3.0, 0.4); f.scale.setScalar(Math.max(0.01, sp * (sb && t < su + 0.5 ? 1.12 : 1))); });
      bl.position.set(0.75, 3.85, 0.45); bl.rotation.z = Math.sin(t * 30) * 0.3 * Math.max(0, 1 - (t - su) * 1.2);
      aPip.group.visible = true; aPip.at(-0.5, 0.9, 1.8); aPip.set(pipSt(t, 'laugh', { armL: t > li - 0.1 && t < li + 0.4 ? [160, 10] : t > su && t < su + 0.6 ? [100, 10] : [40, 0], bob: Math.abs(Math.sin(t * 10)) * 6 }));
      shoot(A.scene, allA, V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) sticker('WANT MORE?', 1560, pop(t, mo - 0.4), '#B8322D', 100, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
