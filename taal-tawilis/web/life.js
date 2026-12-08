// Living layer for the Taal world: banderitas, clouds, egrets, jumping fish, bangkas crossing the lake, butterflies,
// 1754 chickens + cooking smoke + lava bombs with dust puffs, underwater sunbeams. All real 3D (inked), driven by W.
import { OLD, STALL } from './world.js';
export const boatAt = (i, t) => i === 0 ? { x: -45 + ((t * 1.3) % 90), z: -34, yaw: 0 } : { x: 45 - ((t * 1.0 + 40) % 90), z: -47, yaw: Math.PI };
export const jumpAt = (i, t) => { const P = 2.6 + i * 0.43, ph = ((t + i * 1.37) % P) / P, k = ph / 0.26; const x = -5 + ((i * 3.7) % 10), z = -22 - ((i * 2.9) % 8); return { on: ph < 0.26, k, x, z, start: t - ph * P }; };

export function buildLife(THREE, scene) {
  const grad = (() => { const d = new Uint8Array([125, 125, 125, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = false) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
  const group = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const flagCols = ['#e2453c', '#f2c14e', '#3d8fd6', '#2f8f5a', '#e58ab8', '#f4f1ea', '#8a5ac8'].map((c) => toon({ color: c, side: THREE.DoubleSide }));
  const strM = toon({ color: '#3a2a20' }), bambooM = toon({ color: '#c9a55a' });
  const flags = [];
  const triGeo = (() => { const s = new THREE.Shape(); s.moveTo(-0.13, 0); s.lineTo(0.13, 0); s.lineTo(0, -0.3); s.closePath(); return new THREE.ShapeGeometry(s); })();
  const bunting = (a, b, sag = 0.5, n = 16) => { for (let i = 0; i <= n; i++) { const t = i / n; const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
      if (i < n) { const t2 = (i + 1) / n, q = [a[0] + (b[0] - a[0]) * t2, a[1] + (b[1] - a[1]) * t2 - Math.sin(t2 * Math.PI) * sag, a[2] + (b[2] - a[2]) * t2]; const L = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        const s = add(new THREE.CylinderGeometry(0.008, 0.008, L, 4), strM, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); s.lookAt(q[0], q[1], q[2]); s.rotateX(Math.PI / 2); }
      if (i > 0 && i < n) { const g = group(p[0], p[1], p[2]); g.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2; const f = add(triGeo, flagCols[(i + flags.length) % flagCols.length], 0, 0, 0, g); g.userData.ph = i * 0.9 + flags.length; flags.push(g); } } };
  const pole = (x, z, h, y = 0) => add(new THREE.CylinderGeometry(0.06, 0.07, h, 8), bambooM, x, y + h / 2, z, scene, true);
  // pier: poles at the pier end, strings from the arch to the end and across
  pole(-2.7, -15.6, 4.2, -0.7); pole(2.7, -15.6, 4.2, -0.7); pole(-2.7, -20.0, 4.2, -0.7); pole(2.7, -20.0, 4.2, -0.7);
  bunting([-1.15, 3.3, 2.4], [-2.7, 3.4, -15.6], 0.9, 26); bunting([1.15, 3.3, 2.4], [2.7, 3.4, -15.6], 0.9, 26);
  bunting([-2.7, 3.4, -15.6], [2.7, 3.4, -15.6], 0.35, 10); bunting([-2.7, 3.4, -20.0], [2.7, 3.4, -20.0], 0.35, 10);
  bunting([-2.7, 3.4, -15.6], [-2.7, 3.4, -20.0], 0.3, 9); bunting([2.7, 3.4, -15.6], [2.7, 3.4, -20.0], 0.3, 9);
  // village + stall
  bunting([-12, 3.6, 10], [-1.15, 3.3, 2.4], 0.8, 18); bunting([1.15, 3.3, 2.4], [14, 3.6, 13], 0.8, 18); bunting([STALL[0] - 1.55, 2.6, STALL[2] - 0.6], [STALL[0] + 1.55, 2.6, STALL[2] - 0.6], 0.25, 9);
  // 1754 plaza fiesta strings
  pole(OLD[0] - 10, OLD[2] - 3, 4.5, OLD[1]); pole(OLD[0] + 10, OLD[2] - 3, 4.5, OLD[1]);
  bunting([OLD[0] - 10, OLD[1] + 4.4, OLD[2] - 3], [OLD[0] + 10, OLD[1] + 4.4, OLD[2] - 3], 0.9, 22);
  bunting([OLD[0] - 10, OLD[1] + 4.4, OLD[2] - 3], [OLD[0] - 4, OLD[1] + 9.5, OLD[2] + 15], 1.2, 20); bunting([OLD[0] + 10, OLD[1] + 4.4, OLD[2] - 3], [OLD[0] + 4, OLD[1] + 9.5, OLD[2] + 15], 1.2, 20);

  // clouds (3D puffs) drifting in the sky band
  const cloudM = toon({ color: '#ffffff' }), clouds = [];
  const rnd = (s) => { let x = Math.sin(s * 91.7) * 43758.5; return x - Math.floor(x); };
  for (let i = 0; i < 22; i++) { const g = group(-300 + rnd(i) * 600, 45 + rnd(i + 9) * 35, -120 - rnd(i + 3) * 260); for (let k = 0; k < 5; k++) { const s = add(new THREE.SphereGeometry(1, 12, 8), cloudM, (k - 2) * 5 + rnd(i * 7 + k) * 3, rnd(k + i) * 3, rnd(k * 3 + i) * 3, g); s.scale.setScalar(4 + rnd(i + k * 5) * 4); s.scale.y *= 0.7; } g.userData.x0 = g.position.x; g.userData.sp = 0.6 + rnd(i + 2); clouds.push(g); }
  // egrets
  const birdM = toon({ color: '#fbfbf6' }), beakM = toon({ color: '#f2c14e' }), birds = [];
  for (let i = 0; i < 9; i++) { const g = group(0, -100, 0); add(new THREE.SphereGeometry(0.16, 10, 8), birdM, 0, 0, 0, g).scale.set(1.6, 0.8, 0.8); add(new THREE.SphereGeometry(0.09, 8, 6), birdM, 0.25, 0.08, 0, g); add(new THREE.ConeGeometry(0.03, 0.18, 6), beakM, 0.4, 0.08, 0, g).rotation.z = -Math.PI / 2;
    const wings = []; for (const s of [-1, 1]) { const w = group(0, 0.02, s * 0.06, g); add(new THREE.BoxGeometry(0.22, 0.02, 0.5), birdM, 0, 0, s * 0.25, w); wings.push([w, s]); } g.userData = { i, wings }; birds.push(g); }
  // jumping fish around the pier + splash rings
  const silver = toon({ color: '#c9d6e0' }), silverD = toon({ color: '#7f97ad' }), eyeM = toon({ color: '#1d1a1c' });
  const jumpers = [], rings = [];
  for (let i = 0; i < 6; i++) { const g = group(0, -100, 0); add(new THREE.SphereGeometry(0.2, 12, 8), silver, 0, 0, 0, g).scale.set(1, 0.32, 0.26); add(new THREE.ConeGeometry(0.1, 0.16, 4), silverD, -0.22, 0, 0, g).rotation.z = Math.PI / 2; add(new THREE.SphereGeometry(0.025, 6, 4), eyeM, 0.13, 0.02, 0.05, g); jumpers.push(g);
    const r = add(new THREE.TorusGeometry(1, 0.025, 6, 24), toon({ color: '#eefaff' }), 0, -100, 0); r.rotation.x = Math.PI / 2; rings.push(r); }
  const drops = []; for (let i = 0; i < 36; i++) drops.push(add(new THREE.SphereGeometry(0.035, 6, 4), toon({ color: '#dff4ff' }), 0, -100, 0));
  // bangkas crossing the lake (fishermen cards are added by the story at boatAt())
  const boats = [];
  for (let i = 0; i < 2; i++) { const g = group(0, 0, 0); const hull = add(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: i ? '#e2453c' : '#2f8f5a' }), 0, 0.25, 0, g, true); hull.scale.set(2.6, 0.5, 0.5);
    add(new THREE.BoxGeometry(5, 0.08, 0.8), toon({ color: '#7a5434' }), 0, 0.27, 0, g); for (const s of [-1, 1]) { const b = add(new THREE.CylinderGeometry(0.05, 0.05, 5, 6), bambooM, 0, 0.1, s * 1.9, g); b.rotation.z = Math.PI / 2; for (const bx of [-1.2, 1.2]) { const a = add(new THREE.CylinderGeometry(0.035, 0.035, 2, 6), bambooM, bx, 0.33, s * 0.95, g); a.rotation.x = Math.PI / 2; } }
    const wake = add(new THREE.TorusGeometry(1, 0.03, 6, 20, Math.PI), toon({ color: '#eefaff' }), -2.4, 0.02, 0, g); wake.rotation.x = Math.PI / 2; wake.rotation.z = Math.PI / 2; g.userData.wake = wake; boats.push(g); }
  // butterflies
  const bflyM = [toon({ color: '#f2c14e', side: THREE.DoubleSide }), toon({ color: '#e58ab8', side: THREE.DoubleSide }), toon({ color: '#5ab8e2', side: THREE.DoubleSide })], bflies = [];
  for (let i = 0; i < 8; i++) { const g = group(0, -100, 0); const ws = []; for (const s of [-1, 1]) { const w = group(0, 0, 0, g); add(new THREE.CircleGeometry(0.07, 8), bflyM[i % 3], 0, 0, s * 0.07, w).rotation.x = Math.PI / 2; ws.push([w, s]); } g.userData = { i, ws }; bflies.push(g); }
  // 1754: chickens, cooking smoke, fruit baskets, lava bombs + dust puffs
  const henM = toon({ color: '#f4efe4' }), henR = toon({ color: '#c0392b' }), hens = [];
  for (let i = 0; i < 7; i++) { const g = group(0, OLD[1], 0); add(new THREE.SphereGeometry(0.16, 10, 8), i % 3 ? henM : toon({ color: '#a8743f' }), 0, 0.2, 0, g).scale.set(1.3, 1, 0.9); const head = group(0.17, 0.32, 0, g); add(new THREE.SphereGeometry(0.07, 8, 6), i % 3 ? henM : toon({ color: '#a8743f' }), 0, 0, 0, head); add(new THREE.ConeGeometry(0.025, 0.07, 5), beakM, 0.08, 0, 0, head).rotation.z = -Math.PI / 2; add(new THREE.BoxGeometry(0.06, 0.05, 0.02), henR, 0, 0.07, 0, head);
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 4), beakM, 0, 0.06, s * 0.05, g); g.userData = { i, head }; hens.push(g); }
  const smokeM = toon({ color: '#e9e6f0', transparent: true, opacity: 0.85 }), smoke = []; for (let i = 0; i < 8; i++) smoke.push(add(new THREE.SphereGeometry(0.2, 10, 8), smokeM, 0, -100, 0));
  const fruitStand = group(OLD[0] + 7, OLD[1], OLD[2] + 1); add(new THREE.BoxGeometry(2.2, 0.08, 0.9), toon({ color: '#7a5434' }), 0, 0.8, 0, fruitStand, true); for (const [lx, lz] of [[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]]) add(new THREE.BoxGeometry(0.07, 0.8, 0.07), toon({ color: '#4a2f1c' }), lx, 0.4, lz, fruitStand, true);
  const fruitM = [toon({ color: '#f2c14e' }), toon({ color: '#7fbf4a' }), toon({ color: '#e2453c' }), toon({ color: '#f29a3a' })];
  for (let i = 0; i < 30; i++) add(new THREE.SphereGeometry(0.08 + rnd(i) * 0.04, 8, 6), fruitM[i % 4], -0.9 + (i % 10) * 0.2, 0.92 + Math.floor(i / 10) * 0.08, -0.25 + rnd(i + 5) * 0.5, fruitStand);
  const lavaM = new THREE.MeshBasicMaterial({ color: '#ff7a2a', fog: false }), dustM = toon({ color: '#b8a898' }), bombs = [], puffs = [];
  for (let i = 0; i < 5; i++) { bombs.push(add(new THREE.SphereGeometry(0.22, 10, 8), lavaM, 0, -100, 0)); const pg = []; for (let k = 0; k < 6; k++) pg.push(add(new THREE.SphereGeometry(0.4, 8, 6), dustM, 0, -100, 0)); puffs.push(pg); }
  // underwater sunbeams
  const shaftM = new THREE.MeshBasicMaterial({ color: '#e8ffff', transparent: true, opacity: 0.12, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), shafts = [];
  for (let i = 0; i < 7; i++) { const s = add(new THREE.CylinderGeometry(0.25, 0.9, 8, 10, 1, true), shaftM, 0, -100, 0); s.userData.ndSkip = true; s.userData.i = i; shafts.push(s); }

  return {
    update(W, f) {
      const t = f / 30;
      flags.forEach((g) => { g.rotation.x = Math.sin(t * 3 + g.userData.ph) * 0.35; g.rotation.z = Math.sin(t * 2.2 + g.userData.ph * 1.3) * 0.08; });
      clouds.forEach((g) => { g.position.x = ((g.userData.x0 + t * g.userData.sp * 2 + 300) % 600) - 300; });
      birds.forEach((g) => { const { i, wings } = g.userData; const B = W.birds; if (!B) { g.visible = false; return; } g.visible = true;
        if (W.birdsFlee) { const k = W.birdsFlee, a = i * 0.7; g.position.set(B[0] + Math.cos(a) * (6 + k * 40), B[1] + k * 18 + i * 0.4, B[2] + Math.sin(a) * (4 + k * 30)); g.rotation.set(0, -a, 0.3); }
        else { const a = t * (0.35 + (i % 3) * 0.05) + i * 0.7, r = 7 + (i % 4) * 2.5; g.position.set(B[0] + Math.cos(a) * r, B[1] + Math.sin(t * 0.8 + i) * 0.6 + (i % 3) * 0.7, B[2] + Math.sin(a) * r * 0.6); g.rotation.set(0, -a - Math.PI / 2, Math.sin(t + i) * 0.15); }
        wings.forEach(([w, s]) => { w.rotation.x = s * Math.sin(t * 11 + i) * 0.7; }); });
      // jumping fish
      let di = 0;
      jumpers.forEach((g, i) => { const r = rings[i]; if (!W.jumpers) { g.visible = false; r.visible = false; return; } const J = jumpAt(i, t); g.visible = J.on; if (J.on) { const k = J.k; g.position.set(J.x + (k - 0.5) * 1.2, Math.sin(k * Math.PI) * 0.9 - 0.05, J.z); g.rotation.set(0, 0, (0.5 - k) * 2.4); }
        const age = J.on ? J.k * 0.7 : ((t - J.start) % 10); r.visible = age < 1.1; r.position.set(J.x + (J.on && J.k > 0.5 ? 0.6 : -0.6), 0.03, J.z); r.scale.setScalar(0.15 + age * 0.8);
        if (J.on && (J.k < 0.25 || J.k > 0.8)) { const e = J.k < 0.25 ? J.k / 0.25 : (J.k - 0.8) / 0.2; for (let d = 0; d < 6 && di < drops.length; d++, di++) { const a = d / 6 * Math.PI * 2; drops[di].position.set(J.x + (J.k < 0.5 ? -0.6 : 0.6) + Math.cos(a) * e * 0.3, Math.sin(e * Math.PI) * 0.35, J.z + Math.sin(a) * e * 0.3); drops[di].visible = true; } } });
      for (; di < drops.length; di++) drops[di].visible = false;
      boats.forEach((g, i) => { if (!W.boats) { g.visible = false; return; } g.visible = true; const B = boatAt(i, t); g.position.set(B.x, Math.sin(t * 1.3 + i) * 0.05, B.z); g.rotation.set(Math.sin(t * 1.1 + i) * 0.03, B.yaw, Math.sin(t * 0.9) * 0.02); g.userData.wake.scale.set(1, 1, 1 + Math.sin(t * 4) * 0.1); });
      bflies.forEach((g) => { const { i, ws } = g.userData; const C = W.bflies; if (!C) { g.visible = false; return; } g.visible = true; const a = t * (0.6 + i * 0.07) + i * 1.9; g.position.set(C[0] + Math.cos(a) * (1.2 + (i % 3) * 0.6), C[1] + Math.sin(t * 2.1 + i) * 0.35 + (i % 2) * 0.4, C[2] + Math.sin(a * 1.3) * (1 + (i % 2) * 0.6)); g.rotation.y = -a; ws.forEach(([w, s]) => { w.rotation.x = s * (0.3 + Math.abs(Math.sin(t * 16 + i)) * 1.0); }); });
      hens.forEach((g) => { const { i, head } = g.userData; if (!W.hens) { g.visible = false; return; } g.visible = true; const P = W.hensPanic || 0, a = t * (0.2 + P * 1.4) + i * 0.9, r = 3 + (i % 3) * 1.6;
        g.position.set(OLD[0] - 2 + Math.cos(a) * r, OLD[1] + (P ? Math.abs(Math.sin(t * 14 + i)) * 0.12 : 0), OLD[2] + 4 + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2 * (P ? 1 : Math.sin(t + i));
        head.position.y = 0.32 - (P ? 0 : Math.max(0, Math.sin(t * 5 + i * 2)) * 0.18); });
      smoke.forEach((s, i) => { if (!W.cookSmoke) { s.visible = false; return; } const ph = (t * 0.3 + i / smoke.length) % 1; s.visible = true; s.position.set(OLD[0] - 14 + Math.sin(ph * 6 + i) * 0.3, OLD[1] + 6.5 + ph * 5, OLD[2] + 8); s.scale.setScalar(0.8 + ph * 3); });
      bombs.forEach((b, i) => { const pg = puffs[i]; const C = W.bombs; if (!C) { b.visible = false; pg.forEach((p) => (p.visible = false)); return; } const P = 1.4 + i * 0.31, ph = ((t + i * 0.53) % P) / P, x = C[0] + Math.sin(i * 2.4) * 6, z = C[2] + Math.cos(i * 1.7) * 5;
        if (ph < 0.45) { const k = ph / 0.45; b.visible = true; b.position.set(x - (1 - k) * 6, OLD[1] + (1 - k) * 14, z - (1 - k) * 4); pg.forEach((p) => (p.visible = false)); }
        else { b.visible = false; const k = (ph - 0.45) / 0.55; pg.forEach((p, kk) => { const a = kk / pg.length * Math.PI * 2; p.visible = k < 0.9; p.position.set(x + Math.cos(a) * k * 1.4, OLD[1] + 0.3 + k * 0.6 + (kk % 2) * 0.3, z + Math.sin(a) * k * 1.4); p.scale.setScalar(0.5 + k * 1.6); }); } });
      shafts.forEach((s) => { const i = s.userData.i; if (!W.shafts) { s.visible = false; return; } s.visible = true; const C = W.shafts; s.position.set(C[0] - 4 + i * 1.4, -3.6, C[2] - 2 + Math.sin(i * 2.1) * 2); s.rotation.set(0.15 + Math.sin(t * 0.5 + i) * 0.05, 0, 0.12 + Math.sin(t * 0.4 + i * 1.3) * 0.06); s.material.opacity = 0.08 + 0.05 * Math.sin(t * 1.3 + i); });
    },
  };
}
