// USA (Paper Diorama, Germany standard). May Pierstorff, 5, mailed to her grandma in Idaho (19 Feb 1914).
// 5 cores: character (May) → goal (visit grandma) → conflict (ticket too dear) → turning point (parcel post, under 50 lb)
// → resolution (delivered to grandma's door) → aftermath (mailing kids stopped).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { PROPS, INK } from './core/toon.js';
import { rnd, V3, talk, blink, pop, F, D, PA, PIP, person, pipSt, stage, room, rig, box, cyl, sticker, badge, bubble, likeSub } from './core/dio.js';

const LK = {
  may: { body: '#C8453A', pattern: 'plain', hat: 'bow', hatCol: '#3C6FB6', neck: 'collar', neckCol: '#FBF3E2', kid: true, extra: ['freckles', 'blush'] },
  dad: { body: '#6A8AB0', pattern: 'overalls', patCol: '#3E5A7A', hat: 'cap', hatCol: '#6A4028', extra: ['mustache'] },
  mom: { body: '#5A8A6A', pattern: 'apron', patCol: '#F4EFE4', hat: 'bun', hatCol: '#6B4A3A' },
  gran: { body: '#8A5A8A', pattern: 'plain', hat: 'bun', hatCol: '#D8D4CC', neck: 'collar', neckCol: '#FBF3E2', extra: ['glasses', 'blush'] },
  clerk: { body: '#3E4A6A', pattern: 'vest', patCol: '#2E3A55', hat: 'mailcap', hatCol: '#3E4A6A', band: '#E2B33C', neck: 'bowtie', neckCol: '#D2312E', extra: ['glasses'] },
  cousin: { body: '#4A5A7A', pattern: 'vest', patCol: '#34405A', hat: 'mailcap', hatCol: '#4A5A7A', band: '#E2B33C', neck: 'tie', neckCol: '#2E8A5A', extra: ['mustache'] },
  agent: { body: '#7A6A5A', pattern: 'vest', patCol: '#5A4A3A', hat: 'visor', hatCol: '#2E8A5A', neck: 'bowtie', neckCol: '#3E2C1E', extra: ['glasses'] },
  man: { body: '#8A6A4A', pattern: 'check', patCol: '#F4EFE4', hat: 'bowler', hatCol: '#3E2C1E', extra: ['mustache'] },
  baby: { body: '#F2C230', pattern: 'stamps', stamps: 3, hat: 'beanie', hatCol: '#E58AA0', kid: true },
};
const COINS = (g, x, y) => { g.save(); g.translate(x, y - 20); [[-14, 0], [10, -6], [0, -18]].forEach(([dx, dy]) => { g.fillStyle = '#E2B33C'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(dx, dy, 18, 12, 0, 0, 7); g.fill(); g.stroke(); }); g.restore(); };
const STAMP1 = (g, x, y) => { g.save(); g.translate(x, y - 34); g.rotate(-0.2); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-26, -32, 52, 64); g.fill(); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(-18, -24, 36, 38); g.fillStyle = '#FFFDF4'; g.font = '900 16px Inter'; g.textAlign = 'center'; g.fillText('5¢', 0, 26); g.restore(); };
const TAG = (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(0.15); g.fillStyle = '#F2D37A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-50, -30); g.lineTo(40, -30); g.lineTo(60, 0); g.lineTo(40, 30); g.lineTo(-50, 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 22px Inter'; g.textAlign = 'center'; g.fillText('MAIL', -6, 8); g.restore(); };
const LETTERS = PROPS.letters;

// ── drawings ──
const centred = (f) => { f.mesh.geometry.center(); return f; };
const portrait = (g, w, h) => { g.fillStyle = '#C8953F'; g.fillRect(0, 0, w, h); g.fillStyle = '#F4E8D0'; g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.84); g.fillStyle = '#D8D4CC'; g.beginPath(); g.arc(w / 2, h * 0.3, w * 0.2, 0, 7); g.fill(); g.fillStyle = '#F7F7FA'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h * 0.42, w * 0.22, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; [-1, 1].forEach((s) => { g.beginPath(); g.arc(w / 2 + s * w * 0.08, h * 0.41, 5, 0, 7); g.fill(); g.beginPath(); g.arc(w / 2 + s * w * 0.08, h * 0.41, 14, 0, 7); g.stroke(); }); g.beginPath(); g.arc(w / 2, h * 0.47, w * 0.07, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = '#8A5A8A'; g.fillRect(w * 0.22, h * 0.66, w * 0.56, h * 0.26); g.fillStyle = INK; g.font = `700 ${w * 0.11}px Caladea`; g.textAlign = 'center'; g.fillText('GRANDMA', w / 2, h * 0.86); };
const map = (g, w, h) => { g.fillStyle = '#EADCB8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8A6A48'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#B9CF8A'; g.beginPath(); g.moveTo(w * 0.25, h * 0.08); g.lineTo(w * 0.45, h * 0.08); g.lineTo(w * 0.5, h * 0.4); g.lineTo(w * 0.85, h * 0.5); g.lineTo(w * 0.85, h * 0.92); g.lineTo(w * 0.2, h * 0.92); g.lineTo(w * 0.25, h * 0.5); g.closePath(); g.fill(); g.fillStyle = INK; g.font = `700 ${w * 0.08}px Caladea`; g.textAlign = 'center'; g.fillText('IDAHO', w * 0.55, h * 0.8);
  const a = [w * 0.42, h * 0.5], b = [w * 0.3, h * 0.25]; g.setLineDash([16, 12]); g.strokeStyle = '#B8322D'; g.lineWidth = 8; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(w * 0.5, h * 0.33, ...b); g.stroke(); g.setLineDash([]); g.fillStyle = '#B8322D'; [a, b].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); }); g.fillStyle = INK; g.font = `700 ${w * 0.055}px Caladea`; g.fillText('Grangeville', a[0] + w * 0.08, a[1] + 44); g.fillText('Lewiston', b[0] + w * 0.04, b[1] - 24); };
const priceCard = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = INK; g.textAlign = 'center'; g.font = `700 ${h * 0.2}px Caladea`; g.fillText('TO LEWISTON', w / 2, h * 0.32); g.fillStyle = '#B8322D'; g.font = `700 ${h * 0.4}px Caladea`; g.fillText('$ $ $', w / 2, h * 0.78); };
const rule = (g, w, h) => { g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.textAlign = 'center'; g.font = `700 ${w * 0.08}px Caladea`; g.fillText('U.S. POST OFFICE', w / 2, h * 0.12); g.fillRect(w * 0.12, h * 0.15, w * 0.76, 4); g.font = `700 ${w * 0.065}px Caladea`; ['PARCEL POST RULES', '', 'Rule 1: no live', 'animals…', 'Rule 2: no', 'PEOPLE.'].forEach((l, i) => { g.fillStyle = i === 5 ? '#B8322D' : INK; g.fillText(l, w / 2, h * (0.26 + i * 0.1)); }); g.fillStyle = '#9B8A70'; for (let k = 0; k < 2; k++) g.fillRect(w * 0.14, h * (0.86 + k * 0.045), w * 0.6, 7); };
const stampMark = (g, w, h) => { g.strokeStyle = '#D2312E'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#D2312E'; g.font = `700 ${h * 0.3}px Caladea`; g.textAlign = 'center'; g.fillText('NO', w / 2, h * 0.45); g.fillText('PEOPLE!', w / 2, h * 0.8); };
function liveTex(w, h, drawFn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; let key = ''; return { tex, set(...a) { const k = JSON.stringify(a.map((v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v))); if (k === key) return; key = k; drawFn(g, w, h, ...a); tex.needsUpdate = true; } }; }
const dialDraw = (g, w, h, lb) => { g.clearRect(0, 0, w, h); g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.49, 0, 7); g.fill(); g.fillStyle = '#FBF6EA'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.43, 0, 7); g.fill();
  g.strokeStyle = INK; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${w * 0.07}px Caladea`; const ang = (v) => -Math.PI * 1.25 + (v / 60) * Math.PI * 1.5;
  for (let v = 0; v <= 60; v += 10) { const a = ang(v); g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.34, h / 2 + Math.sin(a) * h * 0.34); g.lineTo(w / 2 + Math.cos(a) * w * 0.41, h / 2 + Math.sin(a) * h * 0.41); g.stroke(); g.fillText(String(v), w / 2 + Math.cos(a) * w * 0.27, h / 2 + Math.sin(a) * h * 0.27); }
  const a50 = ang(50); g.strokeStyle = '#D2312E'; g.lineWidth = 16; g.beginPath(); g.arc(w / 2, h / 2, w * 0.38, a50, ang(60)); g.stroke();
  const a = ang(lb); g.strokeStyle = '#B8322D'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(a) * w * 0.36, h / 2 + Math.sin(a) * h * 0.36); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(w / 2, h / 2, 14, 0, 7); g.fill();
  g.font = `700 ${w * 0.08}px Caladea`; g.fillText('LB', w / 2, h * 0.7); };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const { shoot, LOOKS } = rig(E);
  const P0 = 0.15; // lead added to the raw voice times
  const stampsOn = (p, n) => { const want = n > 0 ? { pattern: 'stamps', stamps: n } : { pattern: 'plain', stamps: undefined }; if (p.look.pattern !== want.pattern || p.look.stamps !== want.stamps) p.restyle(want); };

  // ── H: May's home (Grangeville) ──
  const H = room(E, { wall: '#C99A6A', floor: '#8A6A48' });
  const pic = H.put(F(portrait, 300, 380, 0.75, { halo: 0.8 }), -0.9, 2.2, -3.9);
  const mp = H.put(F(map, 520, 520, 1.3, { halo: 0.8 }), 1.0, 2.1, -3.9);
  H.put(F((g, w, h) => { g.fillStyle = '#8A6A48'; g.fillRect(0, 0, w, h); g.fillStyle = '#BFE0F0'; g.fillRect(14, 14, w - 28, h - 28); g.fillStyle = '#FBF6EA'; g.fillRect(w / 2 - 6, 0, 12, h); g.fillRect(0, h / 2 - 6, w, 12); }, 300, 300, 0.9, { halo: 0.6 }), -2.6, 2.3, -3.9);
  box(1.6, 0.8, 0.9, '#7A5238', 2.4, 0.4, -3.2, H.scene); box(1.7, 0.06, 1.0, '#9A6A48', 2.4, 0.82, -3.2, H.scene);
  const lampH = new THREE.PointLight('#FFD9A0', 6, 9, 1.5); lampH.position.set(0, 3.4, -1); H.scene.add(lampH);
  const hMay = person(LK.may), hDad = person(LK.dad), hMom = person(LK.mom); [hMay, hDad, hMom].forEach((p) => H.scene.add(p.group));
  const hPip = person(PIP); H.scene.add(hPip.group);

  // ── P: Grangeville depot: ticket window (left) + parcel post counter with a platform scale (right) ──
  const P = room(E, { wall: '#E6D3B0', floor: '#9A7A55' });
  P.put(F(D.sign('GRANGEVILLE DEPOT', { bg: '#3E2C1E', fg: '#F2D37A', post: false }), 1000, 200, 3.6, { halo: 1 }), 0, 3.7, -3.9);
  box(1.8, 1.1, 0.8, '#7A5238', -2.2, 0.55, -2.6, P.scene); box(1.9, 0.06, 0.9, '#9A6A48', -2.2, 1.12, -2.6, P.scene);
  box(1.9, 0.12, 0.1, '#5A3A22', -2.2, 2.5, -2.3, P.scene); [-3.1, -1.3].forEach((x) => box(0.1, 1.4, 0.1, '#5A3A22', x, 1.8, -2.3, P.scene));
  P.put(F(D.sign('TICKETS', { bg: '#2E5E3A', fg: '#FBF3E2', post: false }), 600, 200, 1.6, { halo: 0.8 }), -2.2, 2.95, -2.28);
  const price = P.put(centred(F(priceCard, 400, 240, 0.7, { halo: 0.5 })), -2.75, 1.45, -2.2);
  box(2.0, 1.1, 0.8, '#6A4A34', 2.0, 0.55, -2.6, P.scene); box(2.1, 0.06, 0.9, '#8A6040', 2.0, 1.12, -2.6, P.scene);
  P.put(F(D.sign('PARCEL POST · UP TO 50 LB', { bg: '#2E5FB0', fg: '#FBF3E2', post: false }), 900, 200, 2.4, { halo: 0.8 }), 2.0, 2.9, -3.9);
  // mail slots on the back wall behind the post counter
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) box(0.26, 0.2, 0.08, rnd(r * 7 + c) > 0.5 ? '#E9DCC0' : '#5A3A22', 1.35 + c * 0.27, 1.6 + r * 0.22, -3.92, P.scene);
  // platform scale (on the floor between the counters)
  const scale = new THREE.Group(); box(0.95, 0.12, 0.75, '#4A4A55', 0, 0.06, 0, scale); box(0.85, 0.04, 0.65, '#8A8A94', 0, 0.14, 0, scale); cyl(0.05, 1.75, '#4A4A55', 0, 1.0, -0.32, scale, 10);
  const DIAL = liveTex(400, 400, dialDraw); const dial = new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), new THREE.MeshBasicMaterial({ map: DIAL.tex, toneMapped: false, transparent: true })); dial.position.set(0, 1.95, -0.29); scale.add(dial);
  scale.position.set(0.5, 0, -1.2); P.scene.add(scale);
  const parcel = box(0.5, 0.35, 0.4, '#C8935A', 0.5, 0.33, -1.15, P.scene); box(0.52, 0.06, 0.42, '#E9D7A5', 0.5, 0.33, -1.15, P.scene).visible = false; parcel.visible = false;
  const spotP = new THREE.SpotLight('#FFF0D8', 40, 14, 0.6, 0.6, 1.2); spotP.position.set(1.0, 5.0, 4.0); spotP.target.position.set(0, 0.8, -1.5); spotP.castShadow = true; spotP.shadow.mapSize.set(1024, 1024); P.scene.add(spotP, spotP.target);
  [-2, 0, 2].forEach((x) => { const sh = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.35, 16, 1, true), PA.cardMat('#D8C8A0')); sh.position.set(x, 4.5, -1.5); P.scene.add(sh); const pl = new THREE.PointLight('#FFE2B0', 4, 7, 1.6); pl.position.set(x, 4.2, -1.5); P.scene.add(pl); });
  const pMay = person(LK.may), pDad = person(LK.dad), pMom = person(LK.mom), agent = person(LK.agent), clerk = person(LK.clerk), man = person(LK.man), baby = person(LK.baby), pPip = person(PIP);
  const allP = [pMay, pDad, pMom, agent, clerk, man, baby, pPip]; allP.forEach((p) => P.scene.add(p.group));
  const ruleCard = centred(F(rule, 600, 800, 1.35, { halo: 0.8 })); P.scene.add(ruleCard);
  const stampC = centred(F(stampMark, 500, 300, 1.0, { halo: 0, edge: 0, shadow: false })); P.scene.add(stampC);
  const LS = likeSub(P.scene, -0.5, 0, 1.8);
  const pReset = () => { parcel.visible = false; scale.visible = true; allP.forEach((p) => (p.group.visible = false)); ruleCard.visible = stampC.visible = false; LS.hide(); price.visible = true; };

  // ── T: the mail train through the Idaho hills ──
  const Tg = stage(E, { sky: ['#8EC0E6', '#F4E2C0'], ground: '#B5C77A', hills: ['#A8C070', '#8EAA5E', '#7A9A6A', '#8A96B0'], peaks: [[-30, -110, 50, 26, '#8A96B0', 0.25], [25, -120, 60, 30, '#7E8AA8', 0.3]], trees: { n: 10, kind: 'pine', cols: ['#3F7A44', '#4E8A50'] }, bushes: 6 });
  for (let k = 0; k < 60; k++) box(0.25, 0.06, 2.0, '#6A4A30', -30 + k, 0.03, -2.0, Tg.scene); [-2.6, -1.4].forEach((z) => box(60, 0.08, 0.08, '#8A8A94', 0, 0.1, z, Tg.scene));
  const train = new THREE.Group();
  { const loco = new THREE.Group(); const boiler = cyl(0.62, 3.0, '#2A2A33', 0.6, 1.35, 0, loco, 20); boiler.rotation.z = Math.PI / 2; box(1.5, 2.2, 1.7, '#2A2A33', -1.4, 1.5, 0, loco); box(1.7, 0.15, 1.9, '#B8322D', -1.4, 2.65, 0, loco); box(1.0, 0.6, 0.05, '#F2D37A', -1.4, 1.95, 0.86, loco); cyl(0.2, 0.9, '#2A2A33', 1.7, 2.3, 0, loco, 14); cyl(0.32, 0.15, '#2A2A33', 1.7, 2.8, 0, loco, 14);
    box(3.6, 0.3, 1.6, '#4A4A55', 0, 0.55, 0, loco); [-1.4, -0.3, 0.8].forEach((x) => [-0.85, 0.85].forEach((z) => { const w = cyl(0.42, 0.12, '#B8322D', x, 0.48, z, loco, 18); w.rotation.x = Math.PI / 2; })); const lamp = cyl(0.16, 0.2, '#F2D37A', 2.1, 1.6, 0, loco, 12); lamp.rotation.z = Math.PI / 2; train.add(loco); loco.position.x = 4.2; }
  { const car = new THREE.Group(); box(4.2, 2.0, 1.8, '#8A3A2A', 0, 1.6, 0, car); box(4.3, 0.15, 1.9, '#5A2A1A', 0, 2.65, 0, car); box(4.2, 0.3, 1.6, '#4A4A55', 0, 0.55, 0, car); [-1.5, 1.5].forEach((x) => [-0.8, 0.8].forEach((z) => { const w = cyl(0.3, 0.12, '#2A2A33', x, 0.4, z, car, 16); w.rotation.x = Math.PI / 2; }));
    const lab = F(D.sign('U.S. MAIL', { bg: '#8A3A2A', fg: '#F2D37A', post: false }), 700, 200, 2.6, { halo: 0, edge: 0, shadow: false }); lab.position.set(0, 1.2, 0.91); car.add(lab); box(0.5, 0.4, 0.02, '#F2D37A', 1.6, 1.9, 0.91, car); train.add(car); }
  { const car = new THREE.Group(); box(4.2, 2.0, 1.8, '#3E6A4A', 0, 1.6, 0, car); box(4.3, 0.15, 1.9, '#2A4A34', 0, 2.65, 0, car); box(4.2, 0.3, 1.6, '#4A4A55', 0, 0.55, 0, car); for (let k = 0; k < 4; k++) box(0.6, 0.5, 0.02, '#F2D37A', -1.5 + k, 1.9, 0.91, car); [-1.5, 1.5].forEach((x) => [-0.8, 0.8].forEach((z) => { const w = cyl(0.3, 0.12, '#2A2A33', x, 0.4, z, car, 16); w.rotation.x = Math.PI / 2; })); car.position.x = -4.5; train.add(car); }
  Tg.scene.add(train);
  const puffs = Array.from({ length: 8 }, (_, i) => { const f = centred(F(D.cloud('#F4F0E8'), 300, 160, 1.4, { halo: 0.6, shadow: false })); f.mesh.material.transparent = true; Tg.scene.add(f); return f; });

  // ── M: inside the mail car ──
  const M = room(E, { wall: '#9A7A55', floor: '#6A5038', back: -3 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) box(0.36, 0.3, 0.1, rnd(r * 11 + c) > 0.4 ? '#E9DCC0' : '#4A3420', -1.8 + c * 0.4, 1.4 + r * 0.33, -2.92, M.scene);
  const sacks = [[-1.6, -1.6], [-0.9, -1.9], [1.3, -1.7], [1.9, -1.3], [0.2, -0.9]].map(([x, z], i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), PA.cardMat(i % 2 ? '#C9B48A' : '#B8A070')); s.scale.set(1, 0.75, 0.9); s.position.set(x, 0.36, z); s.castShadow = s.receiveShadow = true; M.scene.add(s); return s; });
  const lampM = new THREE.PointLight('#FFD9A0', 7, 8, 1.5); lampM.position.set(0, 3.0, 0); M.scene.add(lampM);
  const winM = M.put(F((g, w, h) => { g.fillStyle = '#5A3A22'; g.fillRect(0, 0, w, h); g.fillStyle = '#9CC8E8'; g.fillRect(12, 12, w - 24, h - 24); g.fillStyle = '#9AB86A'; g.beginPath(); g.moveTo(12, h * 0.7); g.quadraticCurveTo(w * 0.5, h * 0.45, w - 12, h * 0.65); g.lineTo(w - 12, h - 12); g.lineTo(12, h - 12); g.fill(); }, 300, 220, 0.9, { halo: 0.4 }), 2.6, 2.4, -2.95);
  const mMay = person(LK.may), cousin = person(LK.cousin); [mMay, cousin].forEach((p) => M.scene.add(p.group));
  const flyers = Array.from({ length: 8 }, (_, i) => { const f = centred(F((g, w, h) => { g.fillStyle = '#FFFDF4'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); g.beginPath(); g.moveTo(2, 2); g.lineTo(w / 2, h * 0.55); g.lineTo(w - 2, 2); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(w - 26, 8, 16, 18); }, 120, 80, 0.32, { halo: 0.3, edge: 2, shadow: false })); M.scene.add(f); return f; });

  // ── G: grandma's house in Lewiston (evening) ──
  const G = stage(E, { sky: ['#6A7AB8', '#F4B48A'], sunCol: '#FFC07A', light: 'sunset', ground: '#9AAA6A', hills: ['#8A9A6A', '#7A8A6A', '#6A7A6A', '#7A7AA0'], trees: { n: 6, kind: 'tree', cols: ['#5E8A44', '#4E7A3C'] }, clouds: '#FBE8E0', bushes: 6 });
  const house = new THREE.Group(); box(5.4, 3.2, 3.0, '#E9D8B8', 0, 1.6, 0, house); const r1 = box(3.4, 0.15, 3.4, '#8A4A3A', -1.3, 3.75, 0, house); r1.rotation.z = 0.55; const r2 = box(3.4, 0.15, 3.4, '#8A4A3A', 1.3, 3.75, 0, house); r2.rotation.z = -0.55;
  [-1.8, 1.8].forEach((x) => { box(0.9, 0.9, 0.06, '#FFD98A', x, 1.9, 1.52, house); box(1.0, 0.08, 0.08, '#FBF6EA', x, 1.9, 1.56, house); box(0.08, 1.0, 0.08, '#FBF6EA', x, 1.9, 1.56, house); });
  box(1.3, 2.3, 0.04, '#3A2A1E', 0, 1.15, 1.51, house); // the doorway (dark inside)
  const door = new THREE.Group(); door.position.set(-0.55, 0, 1.56); box(1.1, 2.2, 0.08, '#7A3A2A', 0.55, 1.1, 0, door); cyl(0.05, 0.05, '#E2B33C', 0.95, 1.1, 0.06, door, 8); house.add(door);
  box(2.4, 0.2, 1.2, '#A8906A', 0, 0.1, 2.1, house); box(2.0, 0.2, 0.5, '#A8906A', 0, 0.3, 1.8, house);
  house.position.set(0, 0, -3.2); G.scene.add(house);
  const porchL = new THREE.PointLight('#FFD08A', 8, 6, 1.5); porchL.position.set(0, 2.8, -1.0); G.scene.add(porchL);
  const gMay = person(LK.may), gran = person(LK.gran), gCousin = person(LK.cousin); [gMay, gran, gCousin].forEach((p) => G.scene.add(p.group));
  const heart = F(D.heart('#D2312E'), 200, 180, 0.6, { halo: 0.8 }); G.scene.add(heart);
  const allG = [gMay, gran, gCousin];
  const gReset = () => { allG.forEach((p) => (p.group.visible = false)); heart.visible = false; door.rotation.y = 0; };

  // ── helpers ──
  const beat = (t, end, list) => { let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++; const [s0, from, to, at, at2, look, focus] = list[i], s1 = i < list.length - 1 ? list[i + 1][0] : end; window.BEAT_LT = t - s0; window.BEAT_I = i; return { k: eio(clamp((t - s0) / Math.max(0.3, s1 - s0))), i, from, to, at, at2, look, focus }; };
  const run = (scene, actors, b) => shoot(scene, actors, b.from, b.to, b.at, b.at2 || null, b.k, b.look || LOOKS.field, b.focus);
  const BIG = (text, s, col = '#B8322D', y = 280, size = 130, rot = -0.03) => sticker(text, y, s, col, size, rot);
  const bulb = (s, x, y) => { if (s <= 0 || window.NO_OVERLAY) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#F2C230'; ctx.lineWidth = 10; for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * 0.35; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 95, Math.sin(a) * 95); ctx.lineTo(Math.cos(a) * 130, Math.sin(a) * 130); ctx.stroke(); } ctx.fillStyle = '#FFE680'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9A9AA4'; ctx.fillRect(-32, 62, 64, 40); ctx.strokeRect(-32, 62, 64, 40); ctx.restore(); };
  const grandmaDoor = (t, open0, mayIn = 0) => { // door swings open, grandma inside, May on the step
    const op = eio(seg(t, open0, open0 + 0.5)); door.rotation.y = -op * 1.8;
    gMay.group.visible = true; gMay.at(0.3, 0.4, -0.95 + mayIn); gran.group.visible = op > 0.3; gran.at(-0.5, 0.0, -1.5);
  };

  // 1 · COLD OPEN + HOOK: grandma opens the door to a stamp-covered May; REWIND; Pip finds May standing on the parcel scale
  { const rw = Wd('girl', 0) - 0.1, ma = Wd('mail?', 0);
    add({ id: 'S01', at: 0, note: 'COLD OPEN: grandma opens her front door at dusk and finds May covered in stamps, with a mail clerk tipping his cap (FEB 19, 1914); REWIND; then at the post office Pip walks past the parcel scale, sees a girl covered in stamps standing on it, and jumps on "mail"', draw(lt, d, t, blit) {
      if (t < rw) {
        gReset(); grandmaDoor(t, -1); stampsOn(gMay, 8); gMay.set({ mood: 'laugh', armL: [150, 20], armR: [70, -60], holdR: TAG, v: 't', blink: 0 });
        gran.set({ mood: 'shock', armL: [150, 40], armR: [150, 40], blink: 0 }); gCousin.group.visible = true; gCousin.at(1.0, 0.4, -0.7); gCousin.set({ mood: 'proud', armR: [165, 20], flip: true, look: [-0.5, 0] });
        const b = beat(t, rw, [[0, V3(0.6, 1.5, 3.6), V3(0.4, 1.5, 3.2), V3(0.3, 1.3, -1.2)]]); run(G.scene, allG, b); window.SHAKE = 3;
        blit(); BIG('FEB 19, 1914', pop(t, 0.05), INK, 280, 120);
        const rr = seg(t, rw - 0.35, rw); if (rr > 0) { ctx.save(); ctx.globalAlpha = 0.5 * rr; for (let y = 0; y < 1920; y += 24) { ctx.fillStyle = (y / 24) % 2 ? '#FFFFFF' : '#000000'; ctx.fillRect(Math.sin(y * 0.3 + t * 40) * 60 * rr, y, 1080, 6); } ctx.restore(); BIG('◀◀ REWIND', pop(t, rw - 0.35), '#2E5FB0', 1560, 110, 0); }
        return;
      }
      pReset(); DIAL.set(48.5);
      pMay.group.visible = true; pMay.at(0.5, 0.16, -1.15); stampsOn(pMay, 8); pMay.set({ mood: 'happy', armR: [70, -60], holdR: TAG, v: 't', blink: blink(t) });
      const walk = clamp((t - rw) / 1.1), jumped = t > ma - 0.15;
      pPip.group.visible = true; pPip.at(lerp(-2.4, -0.6, eo(walk)), 0, -0.4);
      pPip.set(pipSt(t, jumped ? 'shock' : 'happy', { legs: walk < 1 ? 'walk' : jumped && t < ma + 0.35 ? 'jump' : 'stand', phase: t * 7, look: jumped ? [0.5, 0] : [-0.2, 0], armL: jumped ? [150, 40] : [20, 0], sweat: jumped ? 1 : 0 }));
      const b = beat(t, d, [[rw, V3(-0.6, 1.6, 4.8), V3(-0.3, 1.6, 4.3), V3(-0.1, 1.2, -1)], [ma - 0.15, V3(-0.05, 1.3, 2.9), V3(0, 1.3, 2.6), V3(-0.05, 1.15, -0.8), null, LOOKS.close]]);
      run(P.scene, allP, b); if (jumped && t < ma + 0.3) window.SHAKE = 7;
      blit();
      if (b.i === 0) BIG('WAIT…', pop(t, rw + 0.2), INK, 280, 140); else BIG('BY MAIL?!', pop(t, ma - 0.15), '#B8322D', 280, 150);
    } });
    cue(0, 'whoosh', { gain: 0.6 }); cue(0.05, 'gulp', { gain: 0.7 }); cue(0.1, 'sparkle', { dur: 0.8 }); cue(Wd('girl', 0) - 0.5, 'slide', { dur: 0.4, gain: 0.7 }); for (let i = 0; i < 4; i++) cue(Wd('girl', 0) - 0.05 + i * 0.25, 'tock', { gain: 0.3 }); cue(Wd('mail?', 0) - 0.15, 'boing', { gain: 0.7 }); }

  // 2 · CHARACTER + GOAL: 1914, Idaho; May, 5, gazes at grandma's picture; 73 miles on the map
  { const st = cut(1), fy = 5.15 + P0 + 1.25, gm = Wd('grandma,', 1), se = Wd('seventy-three', 1);
    add({ id: 'S02', at: st, note: 'beat 1: wide, a cosy farmhouse room; dad reads, mom knits, 1914 / IDAHO; beat 2: May hugs herself in front of grandma\'s portrait, little hearts; beat 3: close on the wall map: a red dotted line Grangeville → Lewiston, 73 MILES', draw(lt, d, t, blit) {
      [hMay, hDad, hMom, hPip].forEach((p) => (p.group.visible = true)); hPip.group.visible = false;
      hDad.at(1.3, 0, -2.0); hDad.set({ mood: 'neutral', armR: [70, -60], holdR: PROPS.paper('NEWS'), v: 'n', blink: blink(t, 1) });
      hMom.at(0.6, 0, -1.6); hMom.set({ mood: 'happy', armL: [40, 60], armR: [40, 60], blink: blink(t, 2) });
      hMay.at(-0.9, 0, -2.4); hMay.set({ mood: t > fy ? 'happy' : 'neutral', look: [0, -0.8], armL: t > fy ? [60, 100] : [10, 5], armR: t > fy ? [60, 100] : [10, 5], bob: Math.abs(Math.sin(t * 3)) * 5, flip: false, blink: blink(t) });
      const b = beat(t, st + d, [[st, V3(0.3, 2.0, 4.2), V3(0.1, 1.95, 3.7), V3(0.1, 1.5, -2.5)], [fy - 0.1, V3(-0.75, 1.75, 1.6), V3(-0.8, 1.75, 1.2), V3(-0.85, 1.65, -3.0), null, LOOKS.close, 3.8], [se - 0.25, V3(1.0, 2.1, 0.6), V3(1.0, 2.1, 0.2), V3(1.0, 2.1, -3.9), null, LOOKS.close, 4.2]]);
      if (b.i === 2) [hDad, hMom].forEach((p) => (p.group.visible = false));
      run(H.scene, [hMay, hDad, hMom], b);
      blit();
      if (b.i === 0) { badge('1914', 540, 300, pop(t, st + 0.1), 110); if (t > Wd('Idaho', 1) - 0.1) BIG('IDAHO', pop(t, Wd('Idaho', 1) - 0.1), '#2E5FB0', 470, 110, 0.03); }
      else if (b.i === 1) { BIG('MAY, AGE 5', pop(t, fy - 0.1), '#B8322D', 280, 120); if (t > gm - 0.1) { const s = pop(t, gm - 0.1); for (let k = 0; k < 3; k++) { const y = 900 - ((t * 120 + k * 120) % 360); ctx.save(); ctx.globalAlpha = 0.9; ctx.translate(430 + k * 110, y); ctx.scale(s * 0.6, s * 0.6); ctx.fillStyle = '#D2312E'; ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-60, 0, -30, -40, 0, -12); ctx.bezierCurveTo(30, -40, 60, 0, 0, 40); ctx.fill(); ctx.restore(); } } }
      else BIG('73 MILES', pop(t, se - 0.25), '#B8322D', 1560, 140);
    } });
    cue(st, 'whoosh'); cue(st + 0.1, 'chirp', { dur: 1.4, gain: 0.35 }); cue(5.15 + P0 + 1.15, 'pop'); cue(Wd('grandma,', 1), 'sparkle', { dur: 1.0 }); cue(Wd('seventy-three', 1) - 0.25, 'whoosh', { gain: 0.6 }); cue(Wd('seventy-three', 1) + 0.1, 'stamp', { gain: 0.5 }); }

  // 3 · CONFLICT: the ticket costs too much
  { const st = cut(2), tk = Wd('ticket', 2), tm = Wd('too', 2);
    add({ id: 'S03', at: st, note: 'beat 1: at the TICKETS window dad pours his coins on the counter, the agent taps the $$$ price card; beat 2: close on dad and May, faces fall', draw(lt, d, t, blit) {
      pReset(); DIAL.set(0); scale.visible = true;
      agent.group.visible = true; agent.at(-2.2, 0, -3.1); agent.set({ mood: t > tm ? 'sad' : 'neutral', armR: t > tk ? [100, -40] : [20, 0], look: [0.3, 0.3], blink: blink(t, 3) });
      pDad.group.visible = true; pDad.at(-2.0, 0, -1.4); pDad.set({ mood: t > tm ? 'sad' : 'worried', armR: [90, -60], holdR: COINS, v: 'c', flip: true, look: [-0.4, -0.5], sweat: t > tm ? 1 : 0, blink: blink(t) });
      pMay.group.visible = true; pMay.at(-1.2, 0, -1.0); stampsOn(pMay, 0); pMay.set({ mood: t > tm ? 'sad' : 'neutral', look: [-0.6, -0.3], flip: true, blink: blink(t, 2) });
      const b = beat(t, st + d, [[st, V3(-1.0, 1.8, 3.6), V3(-1.3, 1.85, 3.1), V3(-2.0, 1.3, -2.0), null, LOOKS.close], [tm - 0.2, V3(-1.35, 1.5, 2.2), V3(-1.4, 1.45, 1.9), V3(-1.55, 1.25, -1.2), null, LOOKS.close]]);
      run(P.scene, allP, b);
      blit();
      if (b.i === 0) BIG('TICKET?', pop(t, tk - 0.1), INK, 280, 140); else BIG('TOO MUCH!', pop(t, tm - 0.2), '#B8322D', 280, 150);
    } });
    cue(st, 'whoosh'); cue(Wd('ticket', 2) - 0.1, 'ding', { gain: 0.5 }); for (let i = 0; i < 4; i++) cue(st + 0.3 + i * 0.12, 'tock', { gain: 0.3 }); cue(Wd('too', 2) - 0.2, 'gulp', { gain: 0.8 }); }

  // 4 · TURNING POINT: parcel post up to 50 lb — May weighs less
  { const st = cut(3), po = 15.82 + P0 + 0.45, ma = 19.42 + P0 + 0.3, we = Wd('weighs', 3);
    add({ id: 'S04', at: st, note: 'beat 1: mom and dad turn their heads toward the PARCEL POST sign — a lightbulb pops; beat 2: close on the sign: UP TO 50 LB; beat 3: May hops onto the platform scale, the needle swings to 48½ — under the red 50 mark; everyone cheers', draw(lt, d, t, blit) {
      pReset(); scale.visible = true; const sw = seg(t, ma + 0.2, ma + 1.0), pk = t > 17.9 && t < ma - 0.3; parcel.visible = pk; DIAL.set(pk ? 22 * eob(seg(t, 17.9, 18.5)) : t < ma ? 0 : 48.5 * eob(sw));
      pDad.group.visible = true; pDad.at(-1.2, 0, -0.9); pMom.group.visible = true; pMom.at(-0.5, 0, -0.6);
      const look = t > st + 0.4; const idea = t > st + 0.9;
      pDad.set({ mood: t > ma + 1 ? 'laugh' : idea ? 'sly' : 'neutral', flip: !look, look: look ? [0.7, -0.3] : [-0.5, 0], armL: t > ma + 1 ? [150, 30] : [10, 5], armR: t > ma + 1 ? [150, 30] : [10, 5], blink: blink(t) });
      pMom.set({ mood: t > ma + 1 ? 'laugh' : idea ? 'happy' : 'neutral', look: look ? [0.7, -0.3] : [0, 0], armR: idea && t < po ? [150, 20] : [10, 5], blink: blink(t, 2) });
      const hop = seg(t, ma - 0.2, ma + 0.3); pMay.group.visible = true; stampsOn(pMay, 0); pMay.at(lerp(-0.2, 0.5, eo(hop)), 0.16 * eo(hop) + Math.sin(hop * Math.PI) * 0.35, lerp(-0.6, -1.15, eo(hop)));
      pMay.set({ mood: t > ma + 1 ? 'laugh' : 'happy', legs: hop > 0 && hop < 1 ? 'jump' : 'stand', armL: t > ma + 1 ? [150, 30] : [20, 0], armR: t > ma + 1 ? [150, 30] : [20, 0], blink: blink(t, 3) });
      clerk.group.visible = true; clerk.at(2.0, 0, -3.1); clerk.set({ mood: t > ma + 1 ? 'shock' : 'neutral', look: [-0.6, 0.2], blink: blink(t, 4) });
      const b = beat(t, st + d, [[st, V3(-0.6, 1.7, 3.0), V3(-0.8, 1.7, 2.7), V3(-0.8, 1.5, -0.8), null, LOOKS.close], [po - 0.1, V3(2.0, 2.4, 4.6), V3(2.0, 2.5, 4.0), V3(2.0, 2.6, -3.9), null, LOOKS.close, 7.0], [17.9, V3(0.9, 1.6, 2.6), V3(0.8, 1.6, 2.2), V3(0.6, 1.2, -1.3), null, LOOKS.close], [ma - 0.3, V3(-0.2, 1.6, 3.6), V3(0.1, 1.55, 3.2), V3(0.3, 1.1, -1.1), null, LOOKS.close], [we + 0.4, V3(0.5, 1.95, 0.0), V3(0.5, 1.92, -0.2), V3(0.5, 1.82, -1.49), null, LOOKS.close, 1.4]]);
      run(P.scene, allP, b);
      blit();
      if (b.i === 0) { bulb(pop(t, st + 0.9), 540, 560); if (t > st + 0.9) BIG('HMM…', pop(t, st + 0.9), INK, 280, 140); }
      else if (b.i === 1) BIG('50 LB LIMIT', pop(t, po), '#2E5FB0', 1560, 130);
      else if (b.i === 2) BIG('PACKAGES', pop(t, 17.9), '#2E5FB0', 280, 130);
      else if (b.i === 3) BIG('MAY: ?', pop(t, ma - 0.2), INK, 280, 130);
      else BIG('48½ LB!', pop(t, we + 0.4), '#2E7D4A', 1560, 150);
    } });
    cue(st, 'whoosh'); cue(cut(3) + 0.9, 'ding', { gain: 0.8 }); cue(15.82 + P0 + 0.35, 'whoosh', { gain: 0.6 }); cue(19.42 + P0 + 0.1, 'boing', { gain: 0.7 }); cue(19.42 + P0 + 0.4, 'slide', { dur: 0.7, gain: 0.5 }); cue(Wd('weighs', 3) + 0.4, 'pop'); cue(Wd('weighs', 3) + 0.5, 'cheer', { dur: 1.2, gain: 0.6 }); }

  // 5 · ACTION: 53 cents of stamps on her coat — and they mail her
  { const st = cut(4), sp = Wd('stamps', 4), mh = 24.17 + P0 + 0.25;
    add({ id: 'S05', at: st, note: 'beat 1: the clerk licks stamps and slaps them on May\'s coat one by one (each with a little shake), 53¢; beat 2: he hangs a MAIL tag on her and bangs the counter bell; parents wave', draw(lt, d, t, blit) {
      pReset(); DIAL.set(48.5); const n = Math.min(10, Math.max(0, Math.floor((t - st - 0.3) / 0.22)));
      pMay.group.visible = true; pMay.at(0.5, 0.16, -1.15); stampsOn(pMay, n); pMay.set({ mood: t > mh ? 'laugh' : 'happy', armR: t > mh ? [70, -60] : [20, 0], holdR: t > mh ? TAG : null, v: 't' + (t > mh), armL: t > mh ? [150, 20] : [20, 0], blink: blink(t) });
      clerk.group.visible = true; clerk.at(1.25, 0, -1.0); const lick = Math.floor((t - st) / 0.22) % 2; clerk.set({ mood: t > mh ? 'proud' : 'happy', flip: true, armR: t < mh ? [lick ? 120 : 80, -30] : [165, 20], holdR: t < mh ? STAMP1 : null, v: 's' + (t < mh), look: [-0.6, 0.2], talk: t < mh && lick ? 0.6 : 0, blink: blink(t, 4) });
      [pDad, pMom].forEach((p, i) => { p.group.visible = true; p.at(-0.9 - i * 0.7, 0, -0.7 + i * 0.2); p.set({ mood: 'laugh', armR: t > mh ? [150 + Math.sin(t * 9 + i) * 20, 20] : [10, 5], look: [0.6, 0], blink: blink(t, i) }); });
      const b = beat(t, st + d, [[st, V3(0.9, 1.35, 2.1), V3(0.85, 1.35, 1.8), V3(0.75, 1.15, -1.1), null, LOOKS.close], [mh - 0.1, V3(-0.4, 1.7, 3.8), V3(-0.2, 1.7, 3.4), V3(-0.1, 1.2, -1.0)]]);
      run(P.scene, allP, b); if (b.i === 0 && ((t - st - 0.3) % 0.22) < 0.05 && n > 0 && n < 10) window.SHAKE = 3;
      blit();
      if (b.i === 0) { if (t > sp - 0.2) BIG('53¢', pop(t, sp - 0.2), '#B8322D', 280, 160); } else BIG('MAILED!', pop(t, mh), '#2E5FB0', 280, 150);
    } });
    { const st = cut(4), mh = 24.17 + P0 + 0.25; cue(st, 'whoosh'); for (let i = 1; i < 10; i++) { const tt = st + 0.3 + i * 0.22; if (tt < mh - 0.1) cue(tt, 'stamp', { gain: 0.35 }); } cue(mh, 'ding', { gain: 0.9 }); cue(mh + 0.1, 'cheer', { dur: 1.0, gain: 0.6 }); } }

  // 6 · the journey: mail train across the hills, then inside the mail car with a relative
  { const st = cut(5), wa = 27.27 + P0 + 0.2;
    add({ id: 'S06', at: st, note: 'beat 1: wide, a black steam engine pulls the red U.S. MAIL car through green Idaho hills, smoke puffs; beat 2: inside the rocking mail car, May sits on the mail sacks while letters fly into the slots; her relative, the mail clerk, winks and tips his cap', draw(lt, d, t, blit) {
      Tg.tick(t); const x = lerp(-7, 3, (t - st) / 2.0); train.position.set(x, 0.05, -2.0);
      puffs.forEach((f, i) => { const a = ((t * 1.2 + i / puffs.length) % 1); f.visible = true; f.position.set(x + 5.9 - a * 5, 3.3 + a * 2.2, -2.0); f.scale.setScalar(0.4 + a * 1.2); f.mesh.material.opacity = 1 - a; });
      mMay.group.visible = true; mMay.at(0.2, 0.55, -0.85); stampsOn(mMay, 10); mMay.set({ mood: 'laugh', legs: 'sit', armL: [150 + Math.sin(t * 6) * 15, 20], armR: [70, -60], holdR: TAG, v: 't', blink: blink(t) });
      cousin.group.visible = true; cousin.at(-0.65, 0, -1.2); cousin.set({ mood: t > wa + 0.3 ? 'proud' : 'happy', armR: t > wa + 0.3 && t < wa + 1.1 ? [165, 20] : [90, -60], holdR: t > wa + 0.3 && t < wa + 1.1 ? null : LETTERS, v: 'l' + (t > wa), look: [0.6, 0], blink: t > wa + 0.4 && t < wa + 0.7 ? 1 : blink(t, 3) });
      flyers.forEach((f, i) => { const a = ((t * 0.9 + i * 0.13) % 1); f.position.set(-1.5 + a * 3.4, 1.0 + Math.sin(a * Math.PI) * 1.4 + i * 0.06, -2.0 + i * 0.1); f.rotation.z = a * 6 + i; });
      const b = beat(t, st + d, [[st, V3(-1.0, 3.6, 15.5), V3(1.5, 3.4, 14.5), V3(-0.5, 1.8, -2.0), V3(1.5, 1.8, -2.0), LOOKS.wide], [wa - 0.25, V3(-0.4, 1.5, 3.0), V3(-0.3, 1.5, 2.6), V3(-0.3, 1.05, -1.0), null, LOOKS.close]]);
      if (b.i === 0) { mMay.group.visible = cousin.group.visible = false; run(Tg.scene, [], b); } else { window.SHAKE = 1.5; run(M.scene, [mMay, cousin], b); }
      blit();
      if (b.i === 0) BIG('THE MAIL TRAIN', pop(t, st + 0.15), '#B8322D', 280, 120); else BIG('SAFE & SOUND', pop(t, wa - 0.2), '#2E7D4A', 280, 120);
    } });
    cue(st, 'whoosh'); cue(st, 'chug', { dur: 2.0, gain: 0.9 }); cue(st + 0.6, 'honk', { gain: 0.5 }); cue(27.27 + P0, 'slide', { dur: 0.3, gain: 0.4 }); for (let i = 0; i < 6; i++) cue(27.27 + P0 + 0.2 + i * 0.25, 'plop', { gain: 0.35 }); cue(27.27 + P0 + 0.45, 'sparkle', { dur: 0.6 }); }

  // 7 · RESOLUTION: delivered to grandma's door — knock, door opens, the hug
  { const st = cut(6), de = 30.36 + P0 + 0.2, dr = Wd('door.', 6);
    add({ id: 'S07', at: st, note: 'beat 1: dusk; the mail clerk walks May up grandma\'s porch steps and knocks; beat 2: the door swings open, grandma gasps, then scoops May into a hug, a paper heart pops', draw(lt, d, t, blit) {
      gReset(); const up = clamp((t - st) / 0.9); const open0 = de - 0.2;
      grandmaDoor(t, open0, 0); gMay.at(lerp(0.6, 0.3, eo(up)), lerp(0, 0.4, eo(up)), lerp(0.6, -0.95, eo(up))); stampsOn(gMay, 10);
      const hug = t > dr - 0.2; gMay.set({ mood: t > open0 + 0.3 ? 'laugh' : 'happy', legs: up < 1 ? 'walk' : 'stand', phase: t * 7, armL: hug ? [110, 60] : [20, 0], armR: hug ? [110, 60] : [70, -60], holdR: hug ? null : TAG, v: 't' + hug, blink: blink(t) });
      if (hug) gran.at(-0.3, 0.0, -1.2);
      gran.set({ mood: hug ? 'laugh' : 'shock', armL: hug ? [100, 70] : [150, 40], armR: hug ? [100, 70] : [150, 40], tears: hug ? 1 : 0, blink: 0 });
      gCousin.group.visible = true; gCousin.at(lerp(1.3, 1.0, eo(up)), 0.2, lerp(0.8, -0.5, eo(up))); gCousin.set({ mood: 'proud', legs: up < 1 ? 'walk' : 'stand', phase: t * 7, flip: true, armR: t > st + 1.0 && t < open0 ? [120 + Math.sin(t * 20) * 25, -60] : t > dr ? [165, 20] : [20, 0], look: [-0.5, 0], blink: blink(t, 3) });
      heart.visible = t > dr; heart.position.set(0.05, 2.1 + seg(t, dr, dr + 1.5) * 0.5, -0.8); heart.scale.setScalar(Math.max(0.01, eob(clamp((t - dr) * 3))));
      const b = beat(t, st + d, [[st, V3(2.4, 2.0, 5.2), V3(1.8, 1.9, 4.6), V3(0.3, 1.3, -1.2)], [open0 - 0.1, V3(0.2, 1.5, 2.6), V3(0.1, 1.5, 2.3), V3(0.05, 1.3, -1.3), null, LOOKS.close]]);
      run(G.scene, allG, b);
      blit();
      if (b.i === 0) BIG('KNOCK KNOCK', pop(t, st + 1.0), INK, 280, 120); else BIG('DELIVERED!', pop(t, de), '#2E7D4A', 280, 150);
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + 1.0 + i * 0.22, 'thud', { gain: 0.6 }); cue(30.36 + P0 - 0.2, 'slide', { dur: 0.5, gain: 0.5 }); cue(30.36 + P0 + 0.1, 'gulp', { gain: 0.5 }); cue(Wd('door.', 6) - 0.1, 'sparkle', { dur: 1.4 }); cue(Wd('door.', 6), 'pop'); }

  // 8 · AFTERMATH: mailing kids stopped for good
  { const st = cut(7), mk = 33.91 + P0 + 0.25, sp = Wd('stopped', 7);
    add({ id: 'S08', at: st, note: 'beat 1: close on the post office rule card; a giant red NO PEOPLE! stamp slams down (shake); beat 2: a man in a bowler hat holds up a stamp-covered baby at the counter — the clerk crosses his arms and points at the door; Pip shrugs', draw(lt, d, t, blit) {
      pReset(); DIAL.set(0); scale.visible = false;
      ruleCard.visible = true; ruleCard.position.set(0, 1.85, 0.8); ruleCard.scale.setScalar(1); ruleCard.rotation.set(0, 0, -0.03);
      const sl = seg(t, st + 0.4, st + 0.65); stampC.visible = t > st + 0.4; stampC.position.set(0.05, 1.7, lerp(2.6, 0.83, eio(sl))); stampC.rotation.set(0, 0, -0.18); stampC.scale.setScalar(lerp(1.6, 1, eio(sl)));
      clerk.group.visible = true; clerk.at(1.3, 0, -1.4); clerk.set({ mood: 'angry', flip: true, armL: [100, 100], armR: t > sp ? [120, 0] : [100, 100], look: [-0.6, 0], blink: blink(t, 4) });
      man.group.visible = true; man.at(0.0, 0, -1.0); man.set({ mood: t > sp ? 'worried' : 'happy', armL: [150, 30], armR: [150, 30], look: [0.6, -0.3], sweat: t > sp ? 1 : 0, blink: blink(t, 1) });
      baby.group.visible = true; baby.at(0.42, 0.7, -0.85); baby.set({ mood: 'laugh', armL: [150, 20], armR: [150, 20], blink: blink(t, 5) });
      pPip.group.visible = true; pPip.at(-0.85, 0, -0.3); pPip.set(pipSt(t, 'happy', { armL: t > sp ? [70, 80] : [20, 0], armR: t > sp ? [70, 80] : [60, -60], look: [0.5, 0] }));
      const b = beat(t, st + d, [[st, V3(0, 1.95, 5.4), V3(0, 1.9, 5.0), V3(0, 1.75, 0.8), null, LOOKS.close, 4.4], [mk + 0.3, V3(0.4, 1.8, 5.4), V3(0.3, 1.8, 4.9), V3(0.3, 1.2, -1.0)]]);
      if (b.i === 1) { ruleCard.visible = stampC.visible = false; } else [clerk, man, baby, pPip].forEach((p) => (p.group.visible = false));
      run(P.scene, allP, b); if (t > st + 0.62 && t < st + 0.95) window.SHAKE = 10;
      blit();
      if (b.i === 0) BIG('NEW RULE', pop(t, st + 0.1), '#2E5FB0', 280, 130); else BIG('STOPPED!', pop(t, sp - 0.1), '#B8322D', 280, 150);
    } });
    cue(st, 'whoosh'); cue(cut(7) + 0.62, 'slam', { gain: 1.0 }); cue(33.91 + P0 + 0.2, 'boing', { gain: 0.5 }); cue(Wd('stopped', 7) - 0.1, 'stamp', { gain: 0.8 }); }

  // 9 · CTA in the post office
  { const st = cut(8), mo = Wd('more', 8), li = Wd('Like', 8), su = Wd('subscribe!', 8);
    add({ id: 'S09', at: st, note: 'CTA: Pip in the depot; giant paper LIKE and SUBSCRIBE buttons pop up and he slaps them; WANT MORE?', draw(lt, d, t, blit) {
      pReset(); DIAL.set(0); const k = eio(clamp(lt / d));
      pPip.group.visible = true; pPip.at(-0.5, 0, 1.8); pPip.set(LS.pip(t, li, su)); LS.update(t, mo, li, su);
      shoot(P.scene, [pPip], V3(0.15, 2.7, 8.2), V3(0.1, 2.7, 7.6), V3(0.15, 2.6, -0.5), null, k);
      blit();
      if (t > mo - 0.4) BIG('WANT MORE?', pop(t, mo - 0.4), '#B8322D', 280, 120, -0.04);
    } });
    cue(st, 'whoosh'); cue(mo - 0.3, 'pop'); cue(li + 0.15, 'pop', { gain: 0.8 }); cue(su + 0.25, 'ding', { gain: 0.8 }); cue(su + 0.3, 'sparkle', { dur: 1.2 }); }

  return { shots: S, cues: CUES };
}
