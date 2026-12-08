// Living layer: flag-colored banderitas, drifting clouds, birds, butterflies, chickens. All real 3D.
import { KAWIT } from './world.js';
export function buildLife(THREE, scene) {
  const grad = (() => { const d = new Uint8Array([125, 125, 125, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = false) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
  const group = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const rnd = (s) => { const x = Math.sin(s * 91.7) * 43758.5; return x - Math.floor(x); };
  const flagCols = ['#1f3f9a', '#c4202f', '#fbf8f0', '#f2c14e'].map((c) => toon({ color: c, side: THREE.DoubleSide }));
  const strM = toon({ color: '#3a2a20' }), bambooM = toon({ color: '#c9a55a' }), flags = [];
  const triGeo = (() => { const s = new THREE.Shape(); s.moveTo(-0.13, 0); s.lineTo(0.13, 0); s.lineTo(0, -0.3); s.closePath(); return new THREE.ShapeGeometry(s); })();
  const bunting = (a, b, sag = 0.5, n = 16) => { for (let i = 0; i <= n; i++) { const t = i / n, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
      if (i < n) { const t2 = (i + 1) / n, q = [a[0] + (b[0] - a[0]) * t2, a[1] + (b[1] - a[1]) * t2 - Math.sin(t2 * Math.PI) * sag, a[2] + (b[2] - a[2]) * t2]; const L = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); const s = add(new THREE.CylinderGeometry(0.008, 0.008, L, 4), strM, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); s.lookAt(q[0], q[1], q[2]); s.rotateX(Math.PI / 2); }
      if (i > 0 && i < n) { const g = group(p[0], p[1], p[2]); g.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2; add(triGeo, flagCols[(i + flags.length) % flagCols.length], 0, 0, 0, g); g.userData.ph = i * 0.9 + flags.length; flags.push(g); } } };
  const pole = (x, z, h) => add(new THREE.CylinderGeometry(0.06, 0.07, h, 8), bambooM, x, h / 2, z, scene, true);
  // Taal: poles + strings over the street, up to the house
  pole(-3.4, 2.6, 3.8); pole(3.8, 2.6, 3.8);
  bunting([-3.4, 3.7, 2.6], [3.8, 3.7, 2.6], 0.6, 18); bunting([-3.4, 3.7, 2.6], [-5.2, 6.0, -3.5], 0.5, 14); bunting([3.8, 3.7, 2.6], [5.4, 6.0, -3.5], 0.5, 14);
  bunting([-3.4, 3.7, 2.6], [-9.5, 3.4, 1.0], 0.4, 10); bunting([3.8, 3.7, 2.6], [9.6, 3.4, 1.0], 0.4, 10);
  // Kawit fiesta strings: arch to the house
  bunting([KAWIT[0] - 1.8, 5.0, 6.5], [KAWIT[0] - 7.2, 6.4, -4.4], 0.9, 18); bunting([KAWIT[0] + 1.8, 5.0, 6.5], [KAWIT[0] + 7.2, 6.4, -4.4], 0.9, 18);
  bunting([KAWIT[0] - 1.8, 5.0, 6.5], [KAWIT[0] - 12, 4.6, 4], 0.6, 12); bunting([KAWIT[0] + 1.8, 5.0, 6.5], [KAWIT[0] + 12, 4.6, 4], 0.6, 12);
  bunting([KAWIT[0] - 7.2, 6.4, -4.4], [KAWIT[0] + 7.2, 6.4, -4.4], 0.5, 22);
  // clouds
  const cloudM = toon({ color: '#ffffff' }), clouds = [];
  for (let i = 0; i < 26; i++) { const g = group(-350 + rnd(i) * 700, 45 + rnd(i + 9) * 35, -120 - rnd(i + 3) * 250); for (let k = 0; k < 5; k++) { const s = add(new THREE.SphereGeometry(1, 12, 8), cloudM, (k - 2) * 5 + rnd(i * 7 + k) * 3, rnd(k + i) * 3, rnd(k * 3 + i) * 3, g); s.scale.setScalar(4 + rnd(i + k * 5) * 4); s.scale.y *= 0.7; } g.userData.x0 = g.position.x; g.userData.sp = 0.6 + rnd(i + 2); clouds.push(g); }
  // birds (maya-brown + white egrets)
  const birds = []; for (let i = 0; i < 9; i++) { const m = toon({ color: i % 3 ? '#8a6a4a' : '#fbfbf6' }); const g = group(0, -100, 0); add(new THREE.SphereGeometry(0.14, 10, 8), m, 0, 0, 0, g).scale.set(1.6, 0.8, 0.8); add(new THREE.SphereGeometry(0.08, 8, 6), m, 0.22, 0.07, 0, g);
    const wings = []; for (const s of [-1, 1]) { const w = group(0, 0.02, s * 0.05, g); add(new THREE.BoxGeometry(0.2, 0.02, 0.42), m, 0, 0, s * 0.21, w); wings.push([w, s]); } g.userData = { i, wings }; birds.push(g); }
  // butterflies
  const bflyM = [toon({ color: '#f2c14e', side: THREE.DoubleSide }), toon({ color: '#e58ab8', side: THREE.DoubleSide }), toon({ color: '#5ab8e2', side: THREE.DoubleSide })], bflies = [];
  for (let i = 0; i < 8; i++) { const g = group(0, -100, 0); const ws = []; for (const s of [-1, 1]) { const w = group(0, 0, 0, g); add(new THREE.CircleGeometry(0.07, 8), bflyM[i % 3], 0, 0, s * 0.07, w).rotation.x = Math.PI / 2; ws.push([w, s]); } g.userData = { i, ws }; bflies.push(g); }
  // chickens pecking in the kapihan yard
  const henM = toon({ color: '#f4efe4' }), henB = toon({ color: '#a8743f' }), beakM = toon({ color: '#f2c14e' }), henR = toon({ color: '#c0392b' }), hens = [];
  for (let i = 0; i < 5; i++) { const g = group(0, 0, 0); const m = i % 2 ? henM : henB; add(new THREE.SphereGeometry(0.16, 10, 8), m, 0, 0.2, 0, g).scale.set(1.3, 1, 0.9); const head = group(0.17, 0.32, 0, g); add(new THREE.SphereGeometry(0.07, 8, 6), m, 0, 0, 0, head); add(new THREE.ConeGeometry(0.025, 0.07, 5), beakM, 0.08, 0, 0, head).rotation.z = -Math.PI / 2; add(new THREE.BoxGeometry(0.06, 0.05, 0.02), henR, 0, 0.07, 0, head);
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 4), beakM, 0, 0.06, s * 0.05, g); g.userData = { i, head }; hens.push(g); }
  return {
    update(W, f) {
      const t = f / 30;
      flags.forEach((g) => { g.rotation.x = Math.sin(t * 3 + g.userData.ph) * 0.35; g.rotation.z = Math.sin(t * 2.2 + g.userData.ph * 1.3) * 0.08; });
      clouds.forEach((g) => { g.position.x = ((g.userData.x0 + t * g.userData.sp * 2 + 350) % 700) - 350; });
      birds.forEach((g) => { const { i, wings } = g.userData, B = W.birds; if (!B) { g.visible = false; return; } g.visible = true; const a = t * (0.35 + (i % 3) * 0.05) + i * 0.7, r = 6 + (i % 4) * 2.2; g.position.set(B[0] + Math.cos(a) * r, B[1] + Math.sin(t * 0.8 + i) * 0.6 + (i % 3) * 0.7, B[2] + Math.sin(a) * r * 0.6); g.rotation.set(0, -a - Math.PI / 2, Math.sin(t + i) * 0.15); wings.forEach(([w, s]) => { w.rotation.x = s * Math.sin(t * 11 + i) * 0.7; }); });
      bflies.forEach((g) => { const { i, ws } = g.userData, C = W.bflies; if (!C) { g.visible = false; return; } g.visible = true; const a = t * (0.6 + i * 0.07) + i * 1.9; g.position.set(C[0] + Math.cos(a) * (1.2 + (i % 3) * 0.6), C[1] + Math.sin(t * 2.1 + i) * 0.35 + (i % 2) * 0.4, C[2] + Math.sin(a * 1.3) * (1 + (i % 2) * 0.6)); g.rotation.y = -a; ws.forEach(([w, s]) => { w.rotation.x = s * (0.3 + Math.abs(Math.sin(t * 16 + i)) * 1.0); }); });
      hens.forEach((g) => { const { i, head } = g.userData, H = W.hens; if (!H) { g.visible = false; return; } g.visible = true; const a = t * 0.22 + i * 1.3, r = 1.6 + (i % 3) * 0.8; g.position.set(H[0] + Math.cos(a) * r, 0, H[2] + Math.sin(a) * r * 0.6); g.rotation.y = -a - Math.PI / 2 * Math.sin(t + i); head.position.y = 0.32 - Math.max(0, Math.sin(t * 5 + i * 2)) * 0.18; });
    },
  };
}
