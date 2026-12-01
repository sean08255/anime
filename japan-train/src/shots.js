// JAPAN (Paper Diorama, Germany standard). The train that left 20 seconds early (Tsukuba Express, 14 Nov 2017)
// → nobody complained → the company apologised anyway → the world couldn't believe it → in Japan every second counts.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, likeSub } from './core/dio.js';

const LK = {
  crew: { body: '#2E3E6A', pattern: 'vest', patCol: '#1F2A4A', hat: 'mailcap', hatCol: '#2E3E6A', band: '#E2B33C', neck: 'tie', neckCol: '#D2312E', extra: ['glasses'] },
  boss: (i) => ({ body: ['#3E4A5A', '#2E2E44', '#4A4A55'][i % 3], pattern: 'plain', hat: 'none', neck: 'tie', neckCol: ['#D2312E', '#3C6FB6', '#2E9A5A'][i % 3], extra: i === 1 ? ['glasses'] : i === 2 ? ['mustache'] : [] }),
  pax: (i) => ({ body: ['#D96C4A', '#7A9A4A', '#F2C230', '#8A5AA8', '#3C6FB6', '#E58AA0', '#5A8A8A', '#B5553C'][i % 8], pattern: ['plain', 'stripes', 'check', 'plain', 'vest', 'plain'][i % 6], patCol: '#F4EFE4', hat: ['none', 'beanie', 'bun', 'cap', 'none', 'bow'][i % 6], hatCol: ['#3E2C1E', '#3C6FB6', '#3E2C1E', '#D2312E', '#3E2C1E', '#D2312E'][i % 6], neck: i % 2 ? 'tie' : 'none', neckCol: '#3E2C1E', kid: i === 5 }),
  rep: (i) => ({ body: ['#5A6A7A', '#8A5A3A', '#3C6FB6', '#6A7A4A'][i % 4], pattern: ['plain', 'check', 'vest', 'plain'][i % 4], patCol: '#F4EFE4', hat: ['none', 'beanie', 'none', 'cap'][i % 4], hatCol: '#3E2C1E', neck: i % 2 ? 'tie' : 'none', neckCol: '#D2312E' }),
};
const WATCH = (g, x, y) => { g.save(); g.translate(x, y - 10); g.fillStyle = '#FBF3E2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -18); g.moveTo(0, 0); g.lineTo(12, 4); g.stroke(); g.restore(); };
const CUP = PROPS.cup, NEWS = PROPS.paper('NEWS'), PAD = PROPS.paper('PRESS');
const PHONE = (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.15); g.fillStyle = '#2A2A33'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-22, -38, 44, 76, 8); g.fill(); g.stroke(); g.fillStyle = '#9CD0F2'; g.fillRect(-16, -30, 32, 56); g.restore(); };

// ── drawings ──
const centred = (f) => { f.mesh.geometry.center(); return f; };
const letter = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.textAlign = 'center'; g.font = `700 ${w * 0.085}px Caladea`; g.fillText('OFFICIAL APOLOGY', w / 2, h * 0.12); g.fillRect(w * 0.12, h * 0.15, w * 0.76, 4); g.font = `700 ${w * 0.062}px Caladea`; ['We deeply apologise', 'for the', 'SEVERE', 'INCONVENIENCE', 'caused to our', 'passengers.'].forEach((l, i) => { g.fillStyle = i === 2 || i === 3 ? '#B8322D' : INK; g.fillText(l, w / 2, h * (0.27 + i * 0.105)); }); g.fillStyle = '#9B8A70'; for (let k = 0; k < 2; k++) g.fillRect(w * 0.14, h * (0.9 + k * 0.04), w * 0.5, 7); g.strokeStyle = '#D2312E'; g.lineWidth = 8; g.beginPath(); g.arc(w * 0.8, h * 0.91, w * 0.07, 0, 7); g.stroke(); };
const globe = (g, w, h) => { g.fillStyle = '#4F8FC4'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill(); g.fillStyle = '#7EB04A'; [[0.3, 0.32, 0.16, 0.12], [0.66, 0.3, 0.18, 0.12], [0.6, 0.62, 0.1, 0.16], [0.3, 0.66, 0.12, 0.1], [0.8, 0.5, 0.06, 0.08]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(w * x, h * y, w * a, h * b, 0.4, 0, 7); g.fill(); }); g.fillStyle = '#D2312E'; g.beginPath(); g.arc(w * 0.82, h * 0.36, w * 0.025, 0, 7); g.fill(); };
const flagJP = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#C8102E'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.3, 0, 7); g.fill(); };
// live canvas texture (the departure board, the office monitor): redrawn only when its text changes
function liveTex(w, h, drawFn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; let key = ''; return { tex, set(...a) { const k = JSON.stringify(a); if (k === key) return; key = k; drawFn(g, w, h, ...a); tex.needsUpdate = true; } }; }
const boardDraw = (g, w, h, now, st) => { // st: 'wait' | 'early' | 'gone' | 'ontime'
  g.fillStyle = '#1F2430'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3A4050'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#9CD0F2'; g.font = `700 ${h * 0.12}px Caladea`; g.fillText('DEPARTS', w * 0.27, h * 0.16); g.fillText('NOW', w * 0.73, h * 0.16);
  g.fillStyle = '#F2A23A'; g.font = `700 ${h * 0.24}px Caladea`; g.fillText('9:44:40', w * 0.27, h * 0.42);
  g.fillStyle = st === 'early' ? '#FF5A4A' : st === 'ontime' ? '#6FE08A' : '#FBF3E2'; g.fillText(now, w * 0.73, h * 0.42);
  g.fillStyle = st === 'early' ? '#FF5A4A' : st === 'ontime' ? '#6FE08A' : st === 'gone' ? '#FF5A4A' : '#9CD0F2'; g.font = `700 ${h * 0.15}px Caladea`;
  g.fillText({ wait: 'LOCAL · FOR TSUKUBA', early: 'DOORS CLOSING', gone: '20 SECONDS EARLY', ontime: 'ON TIME ✓' }[st], w / 2, h * 0.76);
};
const clk = (s) => `9:44:${String(Math.max(0, Math.min(59, Math.floor(s)))).padStart(2, '0')}`;
const monDraw = (g, w, h, mode) => { g.fillStyle = '#E8F1F8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2E5FB0'; g.fillRect(0, 0, w, h * 0.16); g.fillStyle = '#FBF3E2'; g.font = `700 ${h * 0.1}px Caladea`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RAILWAY NEWS', w / 2, h * 0.08);
  if (mode === 'news') { g.fillStyle = INK; g.font = `700 ${h * 0.12}px Caladea`; g.fillText('9:44 train left', w / 2, h * 0.4); g.fillStyle = '#B8322D'; g.fillText('20 SECONDS EARLY', w / 2, h * 0.58); g.fillStyle = '#9B8A70'; for (let k = 0; k < 3; k++) g.fillRect(w * 0.15, h * (0.72 + k * 0.08), w * 0.7, 8); }
  else { g.fillStyle = '#B8322D'; g.font = `700 ${h * 0.14}px Caladea`; g.fillText('WE APOLOGISE', w / 2, h * 0.42); g.fillStyle = INK; g.font = `700 ${h * 0.08}px Caladea`; g.fillText('for the severe inconvenience', w / 2, h * 0.6); g.fillStyle = '#9B8A70'; for (let k = 0; k < 2; k++) g.fillRect(w * 0.15, h * (0.74 + k * 0.08), w * 0.7, 8); } };

function commuterTrain() { // a 3-car commuter train along x, doors on the +z (platform) side
  const g = new THREE.Group(), doors = [];
  for (let c = 0; c < 3; c++) { const x = (c - 1) * 5.3; box(5.2, 2.5, 2.1, '#E8E8EC', x, 1.55, 0, g); box(5.22, 0.22, 2.12, '#D2312E', x, 0.95, 0, g); box(5.22, 0.08, 2.12, '#2E5FB0', x, 1.12, 0, g); box(5.22, 0.08, 2.12, '#C8C8D0', x, 2.84, 0, g);
    [-1.7, 1.7].forEach((dx) => box(1.1, 0.6, 2.13, '#3E4A5A', x + dx, 2.05, 0, g)); }
  box(0.3, 2.3, 2.0, '#D8D8E0', 8.0, 1.5, 0, g); box(0.31, 0.7, 1.4, '#3E4A5A', 8.0, 2.0, 0, g); // cab front
  [-1, 1].forEach((sd) => { const d = box(0.6, 1.95, 0.06, '#D8D8E0', 0.3 * sd, 1.32, 1.07, g); const w = box(0.4, 0.7, 0.02, '#3E4A5A', 0, 0.35, 0.04, d); doors.push(d); });
  box(1.26, 1.97, 0.02, '#2A2A33', 0, 1.32, 1.055, g);
  for (let c = 0; c < 3; c++) [-1.6, 1.6].forEach((dx) => { if (c === 1) return; const x = (c - 1) * 5.3 + dx * 0.5; box(1.2, 1.95, 0.03, '#C8C8D0', x, 1.32, 1.07, g); });
  g.doors = doors; return g;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const bow = (p, a) => { p.mesh.rotation.x = a; }; // tip the card toward the camera (a real 3D bow)

  // ── A: the platform (Minami-Nagareyama, morning) ──
  const A = room(E, { wall: '#CFD8E2', floor: '#B9B4A8', back: -7 });
  box(30, 0.04, 0.35, '#F2C230', 0, 0.02, -1.05, A.scene);                     // yellow safety line
  for (let k = 0; k < 30; k++) box(0.28, 0.025, 0.28, '#E2B33C', -14.5 + k, 0.03, -1.05, A.scene);
  const pit = box(30, 0.05, 3.0, '#6A6A72', 0, -0.01, -3.0, A.scene); // track bed (darker)
  [-2.6, -3.4].forEach((z) => box(30, 0.08, 0.1, '#8A8A94', 0, 0.06, z, A.scene));
  box(30, 0.25, 9, '#9AA4B0', 0, 4.6, -2.0, A.scene);                           // canopy
  [-6, -2, 2, 6].forEach((x) => { cyl(0.16, 4.5, '#8A94A0', x, 2.25, 0.4, A.scene, 16); const pl = new THREE.PointLight('#FFF0D8', 3, 7, 1.6); pl.position.set(x, 4.2, 0.4); A.scene.add(pl); box(1.4, 0.08, 0.3, '#FFF6DC', x, 4.42, 0.4, A.scene); });
  A.put(F(D.sign('MINAMI-NAGAREYAMA', { bg: '#2E5FB0', fg: '#FBF3E2', post: false }), 1100, 200, 4.2, { halo: 1 }), -4.5, 3.6, -6.9);
  A.put(F(flagJP, 300, 200, 0.9, { halo: 0.6 }), 2.4, 3.6, -6.9);
  const spotA = new THREE.SpotLight('#FFF4E0', 40, 22, 0.6, 0.6, 1.2); spotA.position.set(4, 7, 7); spotA.target.position.set(0, 0, -1); spotA.castShadow = true; spotA.shadow.mapSize.set(1024, 1024); spotA.shadow.bias = -0.0005; A.scene.add(spotA, spotA.target);
  const train = commuterTrain(); A.scene.add(train);
  const BRD = liveTex(640, 320, boardDraw); const brd = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), new THREE.MeshBasicMaterial({ map: BRD.tex, toneMapped: false })); brd.position.set(-1.3, 3.35, 0.6); A.scene.add(brd);
  cyl(0.02, 0.6, '#5A5A66', -2.0, 4.1, 0.6, A.scene, 6); cyl(0.02, 0.6, '#5A5A66', -0.6, 4.1, 0.6, A.scene, 6);
  const crew = person(LK.crew); A.scene.add(crew.group);
  const pax = Array.from({ length: 6 }, (_, i) => { const p = person(LK.pax(i)); A.scene.add(p.group); return p; });
  const aPip = person(PIP); A.scene.add(aPip.group);
  const tt = centred(F((g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = `700 ${w * 0.13}px Caladea`; g.textAlign = 'center'; g.fillText('TIMETABLE', w / 2, h * 0.14); for (let k = 0; k < 7; k++) { g.fillStyle = k === 3 ? '#B8322D' : '#9B8A70'; g.fillRect(w * 0.12, h * (0.26 + k * 0.095), w * 0.76, k === 3 ? 16 : 10); } }, 220, 300, 0.55, { halo: 0.6 })); A.scene.add(tt);
  const LS = likeSub(A.scene, -0.5, 0, 1.8);
  const allA = [crew, ...pax, aPip];
  const aReset = () => { brd.visible = true; allA.forEach((p) => { p.group.visible = false; bow(p, 0); }); LS.hide(); tt.visible = false; };
  const doors = (open) => train.doors.forEach((d, i) => (d.position.x = (i ? 1 : -1) * (0.3 + 0.62 * open)));

  // ── B: company HQ (news on the monitor, the apology, the bow) ──
  const B = room(E, { wall: '#E9E2D2', floor: '#8A7A64' });
  B.put(F(D.sign('RAILWAY COMPANY · HQ', { bg: '#2E5FB0', fg: '#FBF3E2', post: false }), 1000, 200, 3.8, { halo: 1 }), 0, 3.5, -3.9);
  box(4.0, 0.9, 1.1, '#6A4A34', 0, 0.45, -2.3, B.scene); box(4.1, 0.06, 1.2, '#8A6040', 0, 0.92, -2.3, B.scene);
  const MON = liveTex(480, 300, monDraw); const mon = new THREE.Group(); box(0.95, 0.62, 0.06, '#2A2A33', 0, 0.42, 0, mon); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.54), new THREE.MeshBasicMaterial({ map: MON.tex, toneMapped: false })); scr.position.set(0, 0.42, 0.035); mon.add(scr); box(0.08, 0.12, 0.08, '#2A2A33', 0, 0.06, 0, mon); box(0.4, 0.03, 0.25, '#2A2A33', 0, 0.015, 0, mon); mon.position.set(1.1, 0.96, -2.4); mon.rotation.y = -0.25; B.scene.add(mon);
  box(0.8, 0.05, 0.3, '#3A3A44', 1.0, 0.97, -1.95, B.scene); // keyboard
  [-2, 0, 2].forEach((x) => { const sh = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.4, 16, 1, true), PA.cardMat('#D8C8A0')); sh.position.set(x, 4.6, -1.5); B.scene.add(sh); const pl = new THREE.PointLight('#FFE2B0', 5, 8, 1.6); pl.position.set(x, 4.3, -1.5); B.scene.add(pl); });
  const spotB = new THREE.SpotLight('#FFF0D8', 40, 14, 0.5, 0.6, 1.2); spotB.position.set(1.5, 4.8, 3.5); spotB.target.position.set(0, 1.2, -2.6); spotB.castShadow = true; spotB.shadow.mapSize.set(1024, 1024); B.scene.add(spotB, spotB.target);
  const bosses = [0, 1, 2].map((i) => { const p = person(LK.boss(i)); B.scene.add(p.group); return p; });
  const reps = [0, 1, 2, 3].map((i) => { const p = person(LK.rep(i), { height: 1.3 }); B.scene.add(p.group); return p; });
  const ltr = centred(F(letter, 600, 800, 1.35, { halo: 0.8 })); B.scene.add(ltr);
  const allB = [...bosses, ...reps];
  const bReset = () => { allB.forEach((p) => { p.group.visible = false; bow(p, 0); }); ltr.visible = false; };
  const bowLine = (t, t0, bossMood = 'sad') => bosses.forEach((p, i) => { const a = eio(seg(t, t0 + i * 0.06, t0 + 0.5 + i * 0.06)); p.group.visible = true; p.at(-0.85 + i * 0.85, 0, -1.2 + (i === 1 ? 0.15 : 0)); bow(p, a * 0.75); p.set({ mood: a > 0.5 ? bossMood : 'worried', blink: a > 0.5 ? 1 : blink(t, i), look: [0, a > 0.5 ? 0.8 : 0], armL: [6, 0], armR: [6, 0], bob: a * 70, sweat: a > 0.5 ? 1 : 0 }); });

  // ── C: the world reacts (paper globe + people popping up) ──
  const C = room(E, { wall: '#2A3060', floor: '#3A3A5A', light: 'night' });
  for (let k = 0; k < 40; k++) { const s = F(D.star('#FFF4C8'), 60, 60, 0.15, { halo: 0, edge: 2, shadow: false }); s.position.set((rnd(k) - 0.5) * 10, 1 + rnd(k + 3) * 5, -3.9); C.scene.add(s); }
  const gl = centred(F(globe, 600, 600, 2.8, { halo: 1.4 })); gl.position.set(0, 2.6, -2.4); C.scene.add(gl);
  const world = Array.from({ length: 6 }, (_, i) => { const p = person(LK.pax(i + 2), { height: 1.4 }); C.scene.add(p.group); return p; });
  const WHAT = ['WHAT?!', '¿QUÉ?', 'QUOI ?!', 'WAS?!', 'COSA?!', 'O QUÊ?!'];
  const spotC = new THREE.SpotLight('#FFE8C0', 30, 14, 0.6, 0.6, 1.2); spotC.position.set(0, 5, 4); spotC.target.position.set(0, 1.5, -2.4); spotC.castShadow = true; C.scene.add(spotC, spotC.target);

  // ── beat(): several camera angles inside one shot ──
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);
  const flashes = (t, rate = 2.3) => { const f = (t * rate) % 1; if (f < 0.08) { ctx.save(); ctx.globalAlpha = 0.45 * (1 - f / 0.08); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); } };
  const paxStand = (t, mood = 'neutral', o = {}) => pax.forEach((p, i) => { p.group.visible = true; p.at([-3.4, -2.6, 2.2, 3.0, 3.8, -1.8][i], 0, [0.2, 0.7, 0.3, 0.8, 0.1, 1.0][i]); p.set({ mood, blink: blink(t, i), armR: i === 0 ? [70, -60] : i === 2 ? [80, -80] : [10, 5], holdR: i === 0 ? NEWS : i === 2 ? PHONE : null, v: 'p' + i, look: i === 2 ? [0.2, 0.6] : [0, 0], ...o }); });

  // 1 · COLD OPEN + HOOK: the bosses bowing to the cameras (payoff), REWIND, then Pip on the platform
  { const rw = Wd('company', 0) - 0.1, so = Wd('sorry', 0), tw = Wd('twenty', 0);
    add({ id: 'S01', at: 0, note: 'COLD OPEN: flash of the payoff — three railway bosses bow deeply to flashing press cameras (NOV 14, 2017); VHS REWIND; then Pip strolls along the platform, hears "sorry", jumps; close on the departure board ticking', draw(lt, d, t, blit) {
      if (t < rw) {
        bReset(); bowLine(t, 0.0); reps.forEach((p, i) => { p.group.visible = true; p.at([-2.5, -1.9, 1.9, 2.5][i], 0, 0.4 + (i % 2) * 0.4); p.set({ mood: 'shock', armR: [80, -70], holdR: PAD, v: 'r', flip: i < 2, look: [i < 2 ? 0.5 : -0.5, -0.3], blink: 0 }); });
        const b = beat(t, rw, [[0, V3(0.2, 1.8, 5.6), V3(0, 1.75, 5.0), V3(0, 1.1, -1.2)]]); run(B.scene, allB, b); window.SHAKE = 3;
        blit(); flashes(t, 4); BIG('NOV 14, 2017', pop(t, 0.05), INK, 280, 120);
        const rr = seg(t, rw - 0.35, rw); if (rr > 0) { ctx.save(); ctx.globalAlpha = 0.5 * rr; for (let y = 0; y < 1920; y += 24) { ctx.fillStyle = (y / 24) % 2 ? '#FFFFFF' : '#000000'; ctx.fillRect(Math.sin(y * 0.3 + t * 40) * 60 * rr, y, 1080, 6); } ctx.restore(); BIG('◀◀ REWIND', pop(t, rw - 0.35), '#2E5FB0', 1560, 110, 0); }
        return;
      }
      aReset(); train.visible = false; BRD.set(clk(5 + (t - rw) * 1.2), 'wait');
      const walk = clamp((t - rw) / 1.2), jumped = t > so - 0.15;
      aPip.group.visible = true; aPip.at(lerp(-3.0, -0.6, eo(walk)), 0, 0.8);
      aPip.set(pipSt(t, jumped ? 'shock' : 'happy', { legs: walk < 1 ? 'walk' : jumped && t < so + 0.35 ? 'jump' : 'stand', phase: t * 7, armR: [100, -90], holdR: WATCH, v: 'w', look: jumped ? [0, 0] : [0.5, -0.6], sweat: jumped ? 1 : 0, armL: jumped ? [150, 40] : [20, 0] }));
      paxStand(t); pax.forEach((p, i) => (p.group.visible = i < 3));
      const b = beat(t, d, [[rw, V3(-1.2, 1.8, 6.6), V3(-0.7, 1.9, 6.0), V3(-0.9, 1.5, -1)], [so - 0.15, V3(-0.5, 1.6, 3.3), V3(-0.55, 1.6, 3.0), V3(-0.6, 1.5, 0.8), null, LOOKS.close], [tw - 0.1, V3(-1.3, 3.3, 6.9), V3(-1.3, 3.35, 6.4), V3(-1.3, 3.3, 0.6), null, LOOKS.close, 5.9]]);
      run(A.scene, allA, b); if (jumped && t < so + 0.3) window.SHAKE = 7;
      blit();
      if (b.i === 0) BIG('JAPAN', pop(t, rw + 0.1), '#B8322D', 280, 140); else if (b.i === 1) BIG('SORRY?!', pop(t, so - 0.15), '#B8322D', 280, 150); else BIG('20 SECONDS!', pop(t, tw - 0.1), INK, 1500, 130);
    } });
    cue(0, 'flash', { gain: 0.8 }); cue(0.05, 'crowd', { dur: 1.2, gain: 0.8 }); for (let i = 0; i < 4; i++) cue(0.1 + i * 0.25, 'flash', { gain: 0.5 }); cue(Wd('company', 0) - 0.5, 'slide', { dur: 0.4, gain: 0.7 }); for (let i = 0; i < 4; i++) cue(Wd('company', 0) - 0.05 + i * 0.25, 'tock', { gain: 0.3 }); cue(Wd('sorry', 0) - 0.15, 'boing', { gain: 0.7 }); cue(Wd('twenty', 0) - 0.1, 'whoosh', { gain: 0.6 }); for (let i = 0; i < 4; i++) cue(Wd('twenty', 0) + i * 0.33, 'tock', { gain: 0.35 }); }

  // 2 · 2017, near Tokyo: the train pulls in, people wait, the board says 9:44:40
  { const st = cut(1), to = Wd('Tokyo', 1), ni = Wd('nine', 1);
    add({ id: 'S02', at: st, note: 'beat 1: wide, the white-and-red commuter train glides into the platform and stops; beat 2: passengers wait calmly (newspaper, phone, tea), Pip checks his watch; beat 3: close on the departure board: DEPARTS 9:44:40', draw(lt, d, t, blit) {
      aReset(); train.visible = true; const arr = eo(clamp((t - st) / 2.2)); train.position.set(lerp(16, 0, arr), 0.05, -3.0); doors(seg(t, st + 2.3, st + 2.8));
      BRD.set(clk(20 + (t - st) * 1.6), 'wait');
      paxStand(t, 'neutral'); pax.forEach((p, i) => { if (i === 4) p.set({ mood: 'happy', armR: [80, -70], holdR: CUP, v: 'c', blink: blink(t, i) }); });
      aPip.group.visible = true; aPip.at(-0.6, 0, 0.8); aPip.set(pipSt(t, 'happy', { armR: [100, -90], holdR: WATCH, v: 'w', look: [0.5, -0.6] }));
      const b = beat(t, st + d, [[st, V3(3.0, 2.6, 9.0), V3(1.8, 2.4, 8.2), V3(0, 1.4, -2.5), null, LOOKS.wide], [to - 0.2, V3(2.6, 1.7, 4.4), V3(2.2, 1.75, 4.0), V3(2.4, 1.4, 0.3), null, LOOKS.close], [ni - 0.2, V3(-1.3, 3.3, 6.9), V3(-1.3, 3.35, 6.4), V3(-1.3, 3.3, 0.6), null, LOOKS.close, 5.9]]);
      if (b.i === 2) pax.forEach((p) => (p.group.visible = false));
      run(A.scene, allA, b);
      blit();
      if (b.i === 0) BIG('2017', pop(t, st + 0.2), INK, 280, 160); else if (b.i === 1) BIG('NEAR TOKYO', pop(t, to - 0.2), '#2E5FB0', 280, 120); else BIG('9:44:40', pop(t, ni - 0.2), '#B8322D', 1500, 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'chug', { dur: 2.0, gain: 0.7 }); cue(st + 2.3, 'slide', { dur: 0.5, gain: 0.5 }); cue(st + 2.4, 'ding', { gain: 0.5 }); cue(to - 0.2, 'crowd', { dur: 2.0, gain: 0.4 }); cue(Wd('nine', 1) - 0.2, 'pop'); for (let i = 0; i < 5; i++) cue(Wd('nine', 1) + i * 0.4, 'tock', { gain: 0.3 }); }

  // 3 · the crew doesn't check the timetable — doors close at 9:44:20
  { const st = cut(2), ch = Wd('check', 2), cl = Wd('closed', 2), ni = Wd('nine', 2);
    add({ id: 'S03', at: st, note: 'beat 1: the conductor, whistling, turns his back on the timetable card (it hangs right beside him); beat 2: he presses the button — the doors SLAM shut (shake); beat 3: close on the board: NOW 9:44:20 in red', draw(lt, d, t, blit) {
      aReset(); train.visible = true; train.position.set(0, 0.05, -3.0); const shut = eio(seg(t, cl - 0.1, cl + 0.25)); doors(1 - shut);
      BRD.set(t > ni - 0.3 ? '9:44:20' : clk(14 + (t - st) * 1.2), t > ni - 0.3 ? 'early' : 'wait');
      crew.group.visible = true; crew.at(t > cl - 0.2 ? 0.55 : 0.9, 0, -0.4); tt.visible = true; tt.position.set(1.9, 1.5, -0.6); tt.rotation.set(0, -0.2, 0.05);
      const away = t > ch - 0.4; crew.set({ mood: t > cl ? 'proud' : away ? 'sly' : 'happy', flip: away, look: away ? [-0.7, -0.3] : [0.4, 0], armR: t > cl - 0.3 && t < cl + 0.5 ? [100, 20] : [70, -60], armL: [10, 5], blink: blink(t), talk: 0 });
      aPip.group.visible = true; aPip.at(t > cl - 0.2 ? -0.75 : -1.8, 0, 0.9); aPip.set(pipSt(t, t > cl ? 'shock' : 'neutral', { armR: [100, -90], holdR: WATCH, v: 'w', look: [0.6, -0.5], sweat: t > cl ? 1 : 0 }));
      const b = beat(t, st + d, [[st, V3(1.8, 1.8, 3.4), V3(1.5, 1.8, 3.0), V3(1.3, 1.5, -0.4), null, LOOKS.close], [cl - 0.2, V3(-0.2, 1.7, 5.6), V3(-0.1, 1.7, 5.0), V3(-0.1, 1.3, -1.2)], [ni - 0.3, V3(-1.3, 3.3, 6.9), V3(-1.3, 3.35, 6.4), V3(-1.3, 3.3, 0.6), null, LOOKS.close, 5.9]]);
      run(A.scene, allA, b); if (t > cl + 0.1 && t < cl + 0.45) window.SHAKE = 9;
      blit();
      if (b.i === 0) { if (t > ch - 0.4) BIG('NO CHECK!', pop(t, ch - 0.4), '#B8322D', 280, 130); } else if (b.i === 1) BIG('SLAM!', pop(t, cl + 0.1), INK, 280, 150); else BIG('9:44:20!', pop(t, ni - 0.3), '#B8322D', 1500, 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'chirp', { dur: 1.4, gain: 0.5 }); cue(Wd('check', 2) - 0.4, 'boing', { gain: 0.4 }); cue(Wd('closed', 2) - 0.1, 'ding', { gain: 0.5 }); cue(Wd('closed', 2) + 0.2, 'slam', { gain: 0.9 }); cue(Wd('nine', 2) - 0.3, 'alarm', { dur: 0.9, gain: 0.4 }); }

  // 4 · twenty seconds early — and nobody complained
  { const st = cut(3), no = 18.5;
    add({ id: 'S04', at: st, note: 'beat 1: wide, the train slides out of the station 20 seconds early, the board flashes 20 SECONDS EARLY; beat 2: the passengers just shrug, sip tea, scroll their phones — Pip shrugs too', draw(lt, d, t, blit) {
      aReset(); train.visible = true; doors(0); const go = eio(clamp((t - st) / 2.0)); train.position.set(lerp(0, -18, go * go), 0.05, -3.0); BRD.set('9:44:2' + Math.min(9, Math.floor(t - st)), 'gone');
      paxStand(t, t > no - 0.1 ? 'happy' : 'neutral'); if (t > no - 0.1) pax.forEach((p, i) => { p.group.visible = i !== 0 && i !== 2; p.at({ 1: -1.6, 3: 0.8, 4: 0.05, 5: 1.5 }[i] ?? 0, 0, { 1: 0.3, 3: 0.2, 4: -0.1, 5: 0.9 }[i] ?? 0); }); const shrug = t > no - 0.1 && t < no + 1.2;
      pax.forEach((p, i) => { if (shrug && (i === 1 || i === 3 || i === 5)) p.set({ mood: 'happy', armL: [70, 80], armR: [70, 80], blink: blink(t, i) }); if (i === 4) p.set({ mood: 'happy', armR: [95 + Math.sin(t * 3) * 10, -80], holdR: CUP, v: 'c', blink: t > no ? 1 : 0 }); });
      aPip.group.visible = true; aPip.at(-0.6, 0, 0.8); aPip.set(pipSt(t, t > no ? 'happy' : 'shock', { armL: shrug ? [70, 80] : [20, 0], armR: shrug ? [70, 80] : [100, -90], holdR: shrug ? null : WATCH, v: 'w' + shrug, look: [0, 0] }));
      const b = beat(t, st + d, [[st, V3(0.4, 2.4, 8.8), V3(0.2, 2.6, 8.0), V3(-1, 1.6, -2.5), null, LOOKS.wide], [no - 0.1, V3(0.0, 1.8, 7.4), V3(0.0, 1.85, 6.8), V3(0, 1.2, 0.3), null, LOOKS.wide]]);
      run(A.scene, allA, b);
      blit();
      if (b.i === 0) BIG('20 SEC EARLY', pop(t, st + 0.15), '#B8322D', 280, 130); else BIG('NO COMPLAINTS', pop(t, no - 0.1), '#2E7D4A', 280, 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'chug', { dur: 1.8, gain: 0.7 }); cue(18.4, 'boing', { gain: 0.5 }); cue(18.6, 'chirp', { dur: 1.2, gain: 0.4 }); }

  // 5 · BUT the company posts an official apology
  { const st = cut(4), of = Wd('official', 4);
    add({ id: 'S05', at: st, note: 'beat 1: HQ office, the bosses lean in to the monitor: "20 SECONDS EARLY" — they gasp; beat 2: close on the screen as the apology appears, keys clacking', draw(lt, d, t, blit) {
      bReset(); MON.set(t > of - 0.2 ? 'sorry' : 'news');
      bosses.forEach((p, i) => { p.group.visible = true; p.at(0.2 + i * 0.75, 0, -1.4 + (i === 1 ? 0.25 : 0)); p.set({ mood: t > st + 0.5 ? 'shock' : 'neutral', look: [0.6, -0.3], flip: true, sweat: t > st + 0.6 ? 1 : 0, armL: t > st + 0.5 ? [150, 40] : [10, 5], armR: t > st + 0.5 ? [150, 40] : [10, 5], legs: t > st + 0.5 && t < st + 0.8 ? 'jump' : 'stand', blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(-0.6, 1.8, 3.2), V3(-0.4, 1.85, 2.8), V3(0.8, 1.4, -1.6), null, LOOKS.close], [of - 0.3, V3(0.75, 1.45, 0.2), V3(0.8, 1.42, -0.2), V3(1.1, 1.36, -2.4), null, LOOKS.close, 2.2]]);
      if (b.i === 1) bosses.forEach((p) => (p.group.visible = false));
      run(B.scene, allB, b); if (t > st + 0.5 && t < st + 0.8) window.SHAKE = 6;
      blit();
      if (b.i === 0) BIG('BUT…', pop(t, st + 0.4), INK, 280, 150); else BIG('OFFICIAL APOLOGY', pop(t, of - 0.3), '#B8322D', 280, 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.5, 'gulp', { gain: 0.8 }); cue(Wd('official', 4) - 0.4, 'typewriter', { dur: 1.3 }); cue(Wd('official', 4) - 0.2, 'ding', { gain: 0.6 }); }

  // 6 · sorry for the "severe inconvenience" — the bosses bow, the letter lands
  { const st = cut(5), se = Wd('severe', 5);
    add({ id: 'S06', at: st, note: 'beat 1: the three bosses bow deeply in unison in front of the desk, press flashes; beat 2: close on the apology letter: SEVERE INCONVENIENCE', draw(lt, d, t, blit) {
      bReset(); MON.set('sorry'); bowLine(t, st + 0.05);
      reps.forEach((p, i) => { p.group.visible = true; p.at([-2.5, -1.9, 1.9, 2.5][i], 0, 0.4 + (i % 2) * 0.4); p.set({ mood: 'shock', armR: [80, -70], holdR: PAD, v: 'r', flip: i < 2, look: [i < 2 ? 0.5 : -0.5, -0.3], blink: blink(t, i) }); });
      ltr.visible = b0(t, se); const lp = eob(seg(t, se - 0.35, se)); ltr.position.set(0, 1.85, 0.8); ltr.scale.setScalar(Math.max(0.01, lp)); ltr.rotation.set(0, 0, (1 - lp) * 0.6 - 0.04);
      const b = beat(t, st + d, [[st, V3(0.3, 1.8, 5.8), V3(0, 1.85, 5.3), V3(0, 1.1, -1.2)], [se - 0.35, V3(0, 2.0, 6.2), V3(0, 1.95, 5.8), V3(0, 1.75, 0.8), null, LOOKS.close, 5.0]]);
      if (b.i === 1) reps.forEach((p) => (p.group.visible = false));
      run(B.scene, allB, b);
      blit(); if (b.i === 0) flashes(t, 3.5);
      if (b.i === 0) BIG('SO SORRY!', pop(t, st + 0.3), '#B8322D', 280, 140); else BIG('SEVERE?!', pop(t, se + 0.1), INK, 280, 140);
    } });
    const b0 = (t, se) => t > se - 0.35;
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.15 + i * 0.29, 'flash', { gain: 0.5 }); cue(st + 0.1, 'crowd', { dur: 1.6, gain: 0.6 }); cue(Wd('severe', 5) - 0.3, 'stamp', { gain: 0.9 }); }

  // 7 · the story goes around the world
  { const st = cut(6), pe = Wd('people', 6);
    add({ id: 'S07', at: st, note: 'beat 1: a paper globe spins; people pop up all around it, each shouting WHAT?! in their own language; beat 2: close on two of them, one laughing, one with jaw dropped', draw(lt, d, t, blit) {
      gl.rotation.z = Math.sin(t * 2) * 0.08; gl.scale.setScalar(1 + Math.sin(t * 6) * 0.01);
      world.forEach((p, i) => { const a = eob(seg(t, st + 0.2 + i * 0.25, st + 0.5 + i * 0.25)); p.group.visible = a > 0; const ang = -1.25 + i * 0.5; p.at(Math.sin(ang) * 2.6, 0, -1.0 + Math.cos(ang) * 0.9 - 0.3); p.group.scale.setScalar(Math.max(0.01, a)); p.set({ mood: i % 2 ? 'shock' : 'laugh', armL: [150, 30], armR: i % 2 ? [150, 30] : [60, -60], holdR: i % 2 ? null : NEWS, v: 'n' + i, legs: (Math.floor(t * 5) + i) % 3 === 0 ? 'jump' : 'stand', blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0, 2.6, 7.6), V3(0, 2.5, 6.6), V3(0, 2.0, -1.8), null, LOOKS.wide], [pe - 0.2, V3(-1.3, 1.3, 4.0), V3(-1.2, 1.35, 3.6), V3(-1.2, 1.05, -0.5), null, LOOKS.close]]);
      run(C.scene, world, b);
      blit();
      if (b.i === 0) { world.forEach((p, i) => { const s = pop(t, st + 0.35 + i * 0.25); if (s > 0 && t < pe - 0.2) sticker(WHAT[i], 560 + (i % 3) * 300, s * 0.7, ['#B8322D', '#2E5FB0', INK][i % 3], 70, (i % 2 ? 0.08 : -0.08), i % 2 ? 780 : 300); }); BIG('WORLD NEWS', pop(t, st + 0.1), INK, 280, 130); }
      else BIG('NO WAY!', pop(t, pe - 0.2), '#B8322D', 280, 150);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(cut(6) + 0.35 + i * 0.25, 'pop', { gain: 0.7 }); cue(Wd('people', 6) - 0.2, 'cheer', { dur: 1.6, gain: 0.6 }); }

  // 8 · in Japan, even twenty seconds matters — next day, the train leaves at exactly 9:44:40, conductor and Pip bow
  { const st = cut(7), ev = Wd('even', 7), ma = Wd('matters.', 7);
    add({ id: 'S08', at: st, note: 'beat 1: close on the board: NOW 9:44:40 — ON TIME ✓ in green; beat 2: on the platform the conductor bows to Pip, Pip bows back (both cards tip forward); the train waits behind', draw(lt, d, t, blit) {
      aReset(); train.visible = true; train.position.set(0, 0.05, -3.0); doors(t > ma ? 1 - seg(t, ma, ma + 0.4) : 1);
      BRD.set(clk(Math.min(40, 37 + (t - st) * 1.5)), t - st > 2 ? 'ontime' : 'wait');
      crew.group.visible = true; crew.at(0.55, 0, 0.0); aPip.group.visible = true; aPip.at(-0.45, 0, 0.6);
      const bw = eio(seg(t, ev, ev + 0.5)) * (1 - eio(seg(t, ma + 0.2, ma + 0.7)));
      bow(crew, bw * 0.5); crew.set({ mood: 'proud', flip: true, blink: bw > 0.5 ? 1 : blink(t), look: [-0.4, bw > 0.5 ? 0.8 : 0], armL: [6, 0], armR: [6, 0] });
      const bp = eio(seg(t, ev + 0.4, ev + 0.9)) * (1 - eio(seg(t, ma + 0.3, ma + 0.8))); bow(aPip, bp * 0.45); aPip.set(pipSt(t, 'happy', { blink: bp > 0.5 ? 1 : blink(t, 2), look: [0.4, bp > 0.5 ? 0.8 : 0] }));
      const b = beat(t, st + d, [[st, V3(-1.3, 3.3, 6.9), V3(-1.3, 3.35, 6.4), V3(-1.3, 3.3, 0.6), null, LOOKS.close, 5.9], [ev - 0.1, V3(0.2, 1.8, 5.4), V3(0, 1.85, 4.8), V3(0, 1.2, 0.2), null, LOOKS.close]]);
      run(A.scene, allA, b);
      blit();
      if (b.i === 0) BIG('EVERY SECOND', pop(t, st + 0.15), '#2E7D4A', 1500, 120); else BIG('MATTERS!', pop(t, ma - 0.2), '#B8322D', 280, 150);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(cut(7) + 0.1 + i * 0.5, 'tock', { gain: 0.4 }); cue(Wd('even', 7) + 0.1, 'ding', { gain: 0.6 }); cue(Wd('matters.', 7), 'sparkle', { dur: 1.0 }); }

  // 9 · CTA
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe!', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip on the platform in front of the train; giant paper LIKE and SUBSCRIBE buttons pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      aReset(); train.visible = true; train.position.set(0, 0.05, -3.0); doors(0); brd.visible = false; const k = eio(clamp(lt / d));
      aPip.group.visible = true; aPip.at(-0.5, 0, 1.8); aPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(A.scene, [aPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
