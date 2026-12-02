// The world: Monte Carlo casino hall (origin), sea terrace (z > 14), Yorkshire cotton mill (x ≈ 100).
// Everything except the characters is real 3D geometry so the ink pass outlines it.
import * as P from './paint.js';

export const HALL = { x0: -11, x1: 11, z0: -14, z1: 14, h: 7.5 };
export const TABLES = [ // table centres (long axis along x). Index 3 = the biased wheel's table at the start.
  [-4.4, -6], [0, -6], [4.4, -6], [-4.4, 0.5], [0, 0.5], [4.4, 0.5],
];
export const TH = 0.72;            // table height
export const WHEEL_DX = 0.78;      // wheel centre offset from the table centre (+x end)
export const WR = 0.36;            // wheel radius
export const MILL = { x: 100, z: 0 };
export const DESK = [-8.6, 0, -10.6];
export const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
export const NINE = [7, 8, 9, 17, 18, 19, 22, 28, 29];
const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

export function buildWorld(THREE, scene, T) {
  const grad = (() => { const d = new Uint8Array([120, 120, 120, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
  const texM = (c, rx = 1, ry = 1, extra = {}) => toon({ map: P.tex(c, rx, ry), ...extra });
  const glow = (color) => new THREE.MeshBasicMaterial({ color, fog: false });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, o = {}) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r0, r1, h, n = 20) => new THREE.CylinderGeometry(r0, r1, h, n);
  const tbox = (w, h, d, t = 2) => { const g = box(w, h, d), uv = g.attributes.uv; const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); } return g; };
  const group = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const R = P.rng(77);

  // ---------- painted textures ----------
  const carpet = (() => { const [c, g] = cv(512, 512); g.fillStyle = '#9e2531'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128 + 64, y = j * 128 + 64;
      g.fillStyle = '#7c1a26'; g.beginPath(); g.moveTo(x, y - 54); g.lineTo(x + 54, y); g.lineTo(x, y + 54); g.lineTo(x - 54, y); g.closePath(); g.fill();
      g.strokeStyle = '#e2b04a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#e2b04a'; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill();
      g.fillStyle = '#2d5d74'; for (const [dx, dy] of [[64, 0], [0, 64]]) { g.beginPath(); g.arc(x + dx, y + dy, 7, 0, 7); g.fill(); } }
    const r = P.rng(3); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,220,200' : '40,0,10'},.05)`; g.fillRect(r() * 512, r() * 512, 2, 2); } return c; })();
  const wallpaper = (() => { const [c, g] = cv(256, 512); g.fillStyle = '#e8d3a6'; g.fillRect(0, 0, 256, 512);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x = i * 128 + (j % 2) * 64 + 32, y = j * 128 + 64; g.fillStyle = '#d4b77c';
      g.beginPath(); g.ellipse(x, y, 22, 40, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y - 44, 10, 14, 0, 0, 7); g.fill(); g.strokeStyle = '#c3a062'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 30, y + 30); g.quadraticCurveTo(x, y + 60, x + 30, y + 30); g.stroke(); }
    for (let x = 0; x < 256; x += 32) { g.fillStyle = 'rgba(160,120,60,.12)'; g.fillRect(x, 0, 3, 512); } return c; })();
  const felt = (() => { const [c, g] = cv(1024, 512); g.fillStyle = '#2f7d4f'; g.fillRect(0, 0, 1024, 512);
    const r = P.rng(9); for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,30,10'},.05)`; g.fillRect(r() * 1024, r() * 512, 2, 2); }
    g.strokeStyle = '#f3ecd6'; g.lineWidth = 4; g.font = 'bold 26px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const x0 = 120, y0 = 120, cw = 50, ch = 80;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 70, y0 + 120); g.lineTo(x0, y0 + 240); g.closePath(); g.fillStyle = '#2f9a5f'; g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillText('0', x0 - 30, y0 + 120);
    for (let col = 0; col < 12; col++) for (let row = 0; row < 3; row++) { const n = col * 3 + (3 - row), x = x0 + col * cw, y = y0 + row * ch;
      g.strokeRect(x, y, cw, ch); g.fillStyle = REDS.has(n) ? '#c0262f' : '#1d1a1c'; g.beginPath(); g.ellipse(x + cw / 2, y + ch / 2, 19, 24, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(String(n), x + cw / 2, y + ch / 2 + 1); }
    g.font = 'bold 30px Georgia'; ['1st 12', '2nd 12', '3rd 12'].forEach((t, i) => { g.strokeRect(x0 + i * 200, y0 + 240, 200, 60); g.fillStyle = '#f3ecd6'; g.fillText(t, x0 + i * 200 + 100, y0 + 272); });
    ['1-18', 'EVEN', '◆', '◆', 'ODD', '19-36'].forEach((t, i) => { g.strokeRect(x0 + i * 100, y0 + 300, 100, 60); g.fillStyle = i === 2 ? '#c0262f' : i === 3 ? '#1d1a1c' : '#f3ecd6'; g.fillText(t, x0 + i * 100 + 50, y0 + 332); });
    return c; })();
  const wheelFace = (() => { const [c, g] = cv(1024, 1024); const cx = 512, cy = 512;
    // UV: x right = local +x, canvas y down = local -y  -> pocket angle θ drawn at (cos θ, -sin θ)
    const n = 37, R0 = 360, R1 = 500;
    g.fillStyle = '#6b3f22'; g.beginPath(); g.arc(cx, cy, 512, 0, 7); g.fill();
    for (let i = 0; i < n; i++) { const a0 = (i - 0.5) / n * Math.PI * 2, a1 = (i + 0.5) / n * Math.PI * 2, num = ORDER[i];
      g.fillStyle = num === 0 ? '#1f8a4c' : REDS.has(num) ? '#c4262f' : '#1d1a1c';
      g.beginPath(); g.arc(cx, cy, R1, -a1, -a0); g.arc(cx, cy, R0, -a0, -a1, true); g.closePath(); g.fill();
      g.save(); g.translate(cx + Math.cos(-((a0 + a1) / 2)) * 440, cy + Math.sin(-((a0 + a1) / 2)) * 440); g.rotate(-((a0 + a1) / 2) + Math.PI / 2);
      g.fillStyle = '#fff'; g.font = 'bold 34px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), 0, 0); g.restore();
      g.fillStyle = '#d8c7a0'; g.beginPath(); g.arc(cx, cy, R0, -a1, -a0); g.arc(cx, cy, R0 - 70, -a0, -a1, true); g.closePath(); g.fill();
      g.strokeStyle = '#8a6a3a'; g.lineWidth = 2; g.stroke(); }
    const gr = g.createRadialGradient(cx, cy, 20, cx, cy, 290); gr.addColorStop(0, '#d9a458'); gr.addColorStop(1, '#7a4a26'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 290, 0, 7); g.fill();
    g.strokeStyle = '#4a2a14'; g.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 290, cy + Math.sin(a) * 290); g.stroke(); }
    return c; })();
  const signTex = (lines, { w = 1024, h = 256, bg = '#1d3b5c', fg = '#f2d27a', border = '#e2b04a', font = 'Georgia', size = 120, italic = false } = {}) => {
    const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.lineWidth = 4; g.strokeRect(30, 30, w - 60, h - 60); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const L = Array.isArray(lines) ? lines : [lines];
    L.forEach((t, i) => { let s = size; g.font = `${italic ? 'italic ' : ''}bold ${s}px ${font}`; while (g.measureText(t).width > w - 100 && s > 10) { s -= 4; g.font = `${italic ? 'italic ' : ''}bold ${s}px ${font}`; } g.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * size * 1.05); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const signMat = (lines, o) => [toon({ color: '#6b4a24' }), toon({ color: '#6b4a24' }), toon({ color: '#6b4a24' }), toon({ color: '#6b4a24' }), new THREE.MeshToonMaterial({ gradientMap: grad, map: signTex(lines, o) }), toon({ color: '#6b4a24' })];
  const sign = (lines, w, h, x, y, z, ry = 0, o = {}, parent = scene) => { const m = add(box(w, h, 0.08), signMat(lines, o), x, y, z, parent); m.rotation.y = ry; return m; };

  const M = {
    carpet: texM(carpet, 6, 7), wall: texM(wallpaper, 1, 1), gold: toon({ color: '#d9a640' }), goldD: toon({ color: '#a8782a' }),
    wood: toon({ color: '#6e3f22' }), woodL: toon({ color: '#9a6236' }), woodD: toon({ color: '#4a2a16' }), cream: toon({ color: '#f1e6cc' }),
    marble: texM(P.marble(10), 1, 1), red: toon({ color: '#b3242f' }), redD: toon({ color: '#7e1822' }), felt: texM(felt), green: toon({ color: '#2f7d4f' }),
    ceil: toon({ color: '#f0e2c0' }), white: toon({ color: '#fbf7ee' }), iron: toon({ color: '#55565c' }), steel: toon({ color: '#b9c0c8' }),
    brick: texM(P.stone(21, 12, 46, 46, 96, 40), 1, 1), plank: texM(P.planks(5), 4, 4), plaster: texM(P.plaster(8), 1, 1),
    stone: texM(P.stone(4), 1, 1), palm: toon({ color: '#4f8a3a' }), trunk: toon({ color: '#8a6440' }), glass: toon({ color: '#9fc6e6' }),
    paper: toon({ color: '#fbf6e6' }), coin: toon({ color: '#f2c24e' }), coinD: toon({ color: '#c8922e' }), black: toon({ color: '#26232b' }),
    belt: toon({ color: '#3a2a20' }), cotton: toon({ color: '#fbfaf3' }), terr: texM(P.stone(14, 30, 20, 74, 64, 64), 8, 8),
  };
  M.brick.map.repeat.set(1, 1);
  const chipCols = ['#c0262f', '#2f6fb5', '#f2c24e', '#2f8f5a', '#efe9dc', '#7b3f8c'].map((c) => toon({ color: c }));
  const H = HALL;

  // ================= CASINO HALL =================
  const hall = group();
  const floor = add(new THREE.PlaneGeometry(H.x1 - H.x0, H.z1 - H.z0), M.carpet, 0, 0, 0, hall, { cast: false }); floor.rotation.x = -Math.PI / 2;
  // marble border strip
  for (const s of [-1, 1]) { add(box(0.9, 0.02, H.z1 - H.z0), M.marble, s * (H.x1 - 0.45), 0.01, 0, hall, { cast: false }); add(box(H.x1 - H.x0, 0.02, 0.9), M.marble, 0, 0.01, s > 0 ? H.z1 - 0.45 : H.z0 + 0.45, hall, { cast: false }); }
  const ceil = add(new THREE.PlaneGeometry(H.x1 - H.x0, H.z1 - H.z0), M.ceil, 0, H.h, 0, hall, { cast: false }); ceil.rotation.x = Math.PI / 2;
  // coffered ceiling beams
  for (let x = -9; x <= 9; x += 4.5) add(box(0.35, 0.4, H.z1 - H.z0), M.gold, x, H.h - 0.2, 0, hall, { cast: false });
  for (let z = -12; z <= 12; z += 4) add(box(H.x1 - H.x0, 0.4, 0.35), M.gold, 0, H.h - 0.2, z, hall, { cast: false });
  // walls with wainscot, pilasters, arched windows
  const wall = (len, x, z, ry, doorGap = 0) => {
    const g = group(x, 0, z, hall); g.rotation.y = ry;
    const segs = doorGap ? [[-len / 2, -doorGap / 2], [doorGap / 2, len / 2]] : [[-len / 2, len / 2]];
    for (const [a, b] of segs) { const w = b - a, cx = (a + b) / 2;
      add(tbox(w, H.h, 0.3, 2.4), M.wall, cx, H.h / 2, 0, g, { cast: false });
      add(box(w, 1.1, 0.36), M.woodD, cx, 0.55, 0.04, g, { cast: false }); add(box(w, 0.1, 0.42), M.gold, cx, 1.12, 0.05, g, { cast: false });
      add(box(w, 0.35, 0.42), M.cream, cx, H.h - 0.6, 0.05, g, { cast: false }); add(box(w, 0.08, 0.46), M.gold, cx, H.h - 0.8, 0.07, g, { cast: false }); }
    if (doorGap) { add(box(doorGap, H.h - 4.2, 0.3), M.wall, 0, 4.2 + (H.h - 4.2) / 2, 0, g, { cast: false }); }
    return g; };
  const wB = wall(H.x1 - H.x0, 0, H.z0, 0), wF = wall(H.x1 - H.x0, 0, H.z1, Math.PI, 3.2);
  const wL = wall(H.z1 - H.z0, H.x0, 0, Math.PI / 2), wR = wall(H.z1 - H.z0, H.x1, 0, -Math.PI / 2);
  // pilasters + windows on side walls
  const winMat = new THREE.MeshBasicMaterial({ color: '#8fb8e6', fog: false });
  const windows = [];
  for (const [g, len] of [[wL, H.z1 - H.z0], [wR, H.z1 - H.z0]]) {
    for (let u = -len / 2 + 2; u <= len / 2 - 2; u += 4) {
      add(box(0.55, H.h - 0.9, 0.3), M.cream, u, (H.h - 0.9) / 2, 0.2, g, { cast: false }); add(box(0.75, 0.35, 0.36), M.gold, u, H.h - 1.05, 0.22, g, { cast: false });
      add(box(0.7, 0.3, 0.36), M.gold, u, 0.15, 0.22, g, { cast: false });
      if (u + 2 < len / 2 - 1) { const wx = u + 2; const sh = new THREE.Shape(); sh.moveTo(-0.8, 0); sh.lineTo(0.8, 0); sh.lineTo(0.8, 2.6); sh.absarc(0, 2.6, 0.8, 0, Math.PI, false); sh.lineTo(-0.8, 0);
        const wm = add(new THREE.ShapeGeometry(sh), winMat, wx, 1.6, 0.17, g, { cast: false }); wm.userData.ndSkip = false; windows.push(wm);
        add(box(0.08, 3.4, 0.1), M.gold, wx, 3.3, 0.2, g, { cast: false }); add(box(1.6, 0.08, 0.1), M.gold, wx, 2.9, 0.2, g, { cast: false });
        // velvet curtains (swaying)
        for (const s of [-1, 1]) { const c = add(new THREE.CylinderGeometry(0.22, 0.34, 4.6, 10, 4), M.red, wx + s * 1.0, 2.3 + 0.9, 0.35, g); c.userData.sway = R() * 6; c.scale.z = 0.5; }
        add(box(2.6, 0.45, 0.4), M.redD, wx, 5.7, 0.38, g); } } }
  // back wall: grand sign + "THE HOUSE ALWAYS WINS" plaques + clock
  sign(['CASINO DE MONTE-CARLO'], 9, 1.3, 0, 5.6, H.z0 + 0.32, 0, { size: 110 });
  const houseSign = group(0, 3.4, H.z0 + 0.35, hall);
  const words = ['THE HOUSE', 'ALWAYS', 'WINS'], plaques = [];
  words.forEach((w, i) => { const pg = group((i - 1) * 2.35, 0, 0, houseSign); const m = add(box(2.2, 0.75, 0.1), signMat([w], { w: 768, h: 256, bg: '#7e1822', fg: '#f7e3a1', size: 100 }), 0, 0, 0, pg); plaques.push(pg); pg.userData.base = pg.position.clone(); });
  const clock = group(-6.5, 4.6, H.z0 + 0.3, hall); add(cyl(0.55, 0.55, 0.12, 32), M.gold, 0, 0, 0, clock).rotation.x = Math.PI / 2;
  add(cyl(0.46, 0.46, 0.13, 32), M.cream, 0, 0, 0.01, clock).rotation.x = Math.PI / 2;
  const handH = add(box(0.05, 0.28, 0.02), M.black, 0, 0.12, 0.09, clock), handM = add(box(0.035, 0.4, 0.02), M.black, 0, 0.18, 0.1, clock);
  // potted palms + statues along the walls (clutter)
  const potPalm = (x, z, s = 1, parent = hall) => { const g = group(x, 0, z, parent); g.scale.setScalar(s); add(cyl(0.32, 0.24, 0.6, 16), M.gold, 0, 0.3, 0, g); add(cyl(0.06, 0.08, 1.3, 8), M.trunk, 0, 1.2, 0, g);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, l = add(new THREE.ConeGeometry(0.16, 1.1, 5), M.palm, Math.cos(a) * 0.35, 1.85, Math.sin(a) * 0.35, g); l.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); l.userData.leaf = a; l.scale.z = 0.35; } return g; };
  const palms = [];
  for (const [x, z] of [[-10, -12.6], [10, -12.6], [-10, 12.4], [10, 12.4], [-10, -3], [10, -3], [-10, 5], [10, 5]]) palms.push(potPalm(x, z, 1.1));
  // chandeliers
  const chand = [];
  const flameMat = glow('#ffe7a0');
  for (const [x, z] of [[0, -9], [0, -2.8], [0, 3.6], [-6, -2.8], [6, -2.8]]) {
    const g = group(x, H.h - 0.4, z, hall); add(cyl(0.02, 0.02, 1.0, 6), M.goldD, 0, -0.5, 0, g, { cast: false });
    add(new THREE.SphereGeometry(0.22, 16, 12), M.gold, 0, -1.1, 0, g, { cast: false });
    const ring = add(new THREE.TorusGeometry(0.75, 0.05, 8, 32), M.gold, 0, -1.25, 0, g, { cast: false }); ring.rotation.x = Math.PI / 2;
    const ring2 = add(new THREE.TorusGeometry(0.42, 0.04, 8, 28), M.gold, 0, -0.95, 0, g, { cast: false }); ring2.rotation.x = Math.PI / 2;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = i % 2 ? 0.42 : 0.75, y = i % 2 ? -0.95 : -1.25;
      add(cyl(0.035, 0.035, 0.16, 8), M.cream, Math.cos(a) * r, y + 0.1, Math.sin(a) * r, g, { cast: false });
      const fl = add(new THREE.SphereGeometry(0.045, 8, 6), flameMat, Math.cos(a) * r, y + 0.22, Math.sin(a) * r, g, { cast: false }); fl.scale.y = 1.7; fl.userData.flick = i * 1.7 + x; chand.push(fl);
      const crys = add(new THREE.OctahedronGeometry(0.05), M.glass, Math.cos(a + 0.3) * r, y - 0.18, Math.sin(a + 0.3) * r, g, { cast: false }); crys.scale.y = 2; }
  }
  const hallLights = [new THREE.PointLight('#ffd9a0', 6, 14, 1.6), new THREE.PointLight('#ffd9a0', 6, 14, 1.6)];
  hallLights[0].position.set(0, 5.6, -5.5); hallLights[1].position.set(0, 5.6, 2.5); hallLights.forEach((l) => scene.add(l));
  // front doors
  const doorG = group(0, 0, H.z1 - 0.1, hall); const doors = [];
  for (const s of [-1, 1]) { const piv = group(s * 1.55, 0, 0, doorG); const d = add(box(1.5, 4.1, 0.12), M.woodL, -s * 0.75, 2.05, 0, piv);
    add(box(1.1, 1.4, 0.14), M.wood, -s * 0.75, 2.9, 0, piv); add(box(1.1, 1.2, 0.14), M.wood, -s * 0.75, 1.1, 0, piv); add(new THREE.SphereGeometry(0.06, 8, 6), M.gold, -s * 1.35, 1.9, 0.1, piv); doors.push([piv, s]); }
  add(box(3.6, 0.5, 0.5), M.gold, 0, 4.35, 0, doorG);
  sign(['CASINO'], 2.6, 0.55, 0, 4.75, 0.9, 0, { size: 150, bg: '#1d3b5c' }, doorG);

  // ---------- roulette tables + wheels ----------
  const layoutGeo = new THREE.PlaneGeometry(1.5, 0.75);
  const faceTex = P.tex(wheelFace); faceTex.wrapS = faceTex.wrapT = THREE.ClampToEdgeWrapping;
  const faceMat = toon({ map: faceTex });
  const ballMat = toon({ color: '#ffffff' });
  const nineGlow = new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0, fog: false, depthWrite: false });
  const scratchMat = new THREE.MeshBasicMaterial({ color: '#fff8e0', fog: false });
  const makeWheel = (biased) => {
    const w = new THREE.Group();
    // bowl (lathe): outer wooden rim + inclined ball track
    const prof = [[WR * 0.98, 0], [WR * 1.28, 0.0], [WR * 1.34, 0.06], [WR * 1.3, 0.13], [WR * 1.16, 0.12], [WR * 1.02, 0.07], [WR * 0.98, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
    add(new THREE.LatheGeometry(prof, 48), M.woodL, 0, 0, 0, w);
    add(cyl(WR * 1.28, WR * 1.2, 0.1, 40), M.woodD, 0, -0.03, 0, w);
    const face = new THREE.Group(); face.position.y = 0.045; face.rotation.x = -Math.PI / 2; w.add(face);
    add(new THREE.CircleGeometry(WR, 64), faceMat, 0, 0, 0, face, { cast: false });
    // centre turret
    const tur = add(new THREE.ConeGeometry(WR * 0.45, 0.07, 24), M.woodL, 0, 0, 0.035, face); tur.rotation.x = Math.PI / 2;
    const spin = add(cyl(0.018, 0.022, 0.16, 10), M.gold, 0, 0, 0.11, face); spin.rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2, arm = add(cyl(0.008, 0.008, 0.11, 6), M.gold, Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0.16, face); arm.rotation.z = a + Math.PI / 2; add(new THREE.SphereGeometry(0.014, 8, 6), M.gold, Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.16, face); }
    // metal dividers (frets) between pockets
    const frets = [];
    for (let i = 0; i < 37; i++) { const a = (i + 0.5) / 37 * Math.PI * 2; const fm = add(box(0.004, WR * 0.28, 0.026), M.steel, Math.cos(a) * WR * 0.84, Math.sin(a) * WR * 0.84, 0.013, face, { cast: false }); fm.rotation.z = a - Math.PI / 2; fm.userData.a = a; frets.push(fm); }
    // nine glowing pockets (only meaningful on the biased wheel)
    const glows = [];
    for (const n of NINE) { const i = ORDER.indexOf(n), a0 = (i - 0.5) / 37 * Math.PI * 2; const gm = add(new THREE.RingGeometry(WR * 0.7, WR * 0.98, 6, 1, a0, Math.PI * 2 / 37), nineGlow.clone(), 0, 0, 0.004, face, { cast: false }); gm.userData.ndSkip = true; gm.visible = false; glows.push(gm); }
    // the tiny scratch: a pale gouge on the wooden rim of the biased wheel + glint star
    let scratch = null, glint = null;
    if (biased) { scratch = new THREE.Group(); w.add(scratch); for (let k = 0; k < 3; k++) { const s = add(box(0.13 - k * 0.03, 0.009, 0.012), scratchMat, 0, 0.125, WR * 1.27, scratch, { cast: false }); s.position.x = k * 0.016 - 0.02; s.position.y = 0.118 - k * 0.014; s.rotation.z = 0.35; s.rotation.x = -0.6; }
      glint = add(new THREE.OctahedronGeometry(0.01), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 0.02, 0.16, WR * 1.3, w, { cast: false }); glint.visible = false; }
    const ball = add(new THREE.SphereGeometry(0.016, 12, 10), ballMat, 0, 0, 0, w);
    return { g: w, face, frets, glows, ball, scratch, glint };
  };
  const tables = [], wheels = [];
  TABLES.forEach(([x, z], i) => {
    const g = group(x, 0, z, hall);
    add(box(2.3, 0.12, 1.2), M.wood, 0, TH - 0.06, 0, g); add(box(2.2, 0.03, 1.1), M.felt, 0, TH + 0.005, 0, g, { cast: false });
    const lay = add(layoutGeo, M.felt, -0.35, TH + 0.022, 0, g, { cast: false }); lay.rotation.x = -Math.PI / 2;
    add(box(2.4, 0.07, 0.1), M.woodD, 0, TH + 0.03, 0.62, g); add(box(2.4, 0.07, 0.1), M.woodD, 0, TH + 0.03, -0.62, g); add(box(0.1, 0.07, 1.3), M.woodD, -1.18, TH + 0.03, 0, g); add(box(0.1, 0.07, 1.3), M.woodD, 1.18, TH + 0.03, 0, g);
    for (const [lx, lz] of [[-1, -0.5], [1, -0.5], [-1, 0.5], [1, 0.5]]) add(cyl(0.05, 0.04, TH - 0.12, 8), M.woodD, lx, (TH - 0.12) / 2, lz, g);
    sign([`TABLE ${i + 1}`], 0.5, 0.18, -0.9, TH + 0.02, 0.68, 0, { w: 512, h: 160, size: 90, bg: '#1d3b5c' }, g);
    // stools on the player side
    for (const sx of [-0.7, 0.1]) { const st = group(sx, 0, 0.95, g); add(cyl(0.2, 0.2, 0.07, 16), M.red, 0, 0.4, 0, st); add(cyl(0.03, 0.03, 0.38, 6), M.gold, 0, 0.19, 0, st); add(cyl(0.16, 0.18, 0.03, 12), M.goldD, 0, 0.015, 0, st); }
    // chip racks + decor stacks
    for (let k = 0; k < 5; k++) { const st = group(-0.9 + k * 0.12, TH + 0.02, -0.42, g); const n = 3 + ((i * 3 + k) % 4); for (let j = 0; j < n; j++) add(cyl(0.045, 0.045, 0.018, 16), chipCols[k % chipCols.length], 0, j * 0.019 + 0.01, 0, st, { cast: false }); }
    const wh = makeWheel(i === 3); wh.g.position.set(x + WHEEL_DX, TH + 0.02, z); hall.add(wh.g); wh.home = wh.g.position.clone();
    tables.push(g); wheels.push(wh);
  });
  // Jagger's chip piles (pool) on the player side of tables 4 and 3
  const pileGroups = [];
  const makePile = () => { const g = group(0, 0, 0, hall); const stacks = []; for (let k = 0; k < 10; k++) { const st = group((k % 5) * 0.11 - 0.22, 0, Math.floor(k / 5) * 0.11, g); const ch = []; for (let j = 0; j < 14; j++) { const m = add(cyl(0.045, 0.045, 0.018, 14), chipCols[(k + j) % 4], 0, j * 0.019 + 0.01, 0, st, { cast: false }); ch.push(m); } stacks.push(ch); } g.userData.stacks = stacks; return g; };
  pileGroups.push(makePile(), makePile());
  // bet chips placed on the nine numbers (table 4 layout & table 3 layout)
  const betChips = [];
  const makeBets = () => { const g = group(0, 0, 0, hall); const list = []; NINE.forEach((n, i) => { const col = Math.floor((n - 1) / 3), row = 2 - ((n - 1) % 3);
    const u = (120 + col * 50 + 25) / 1024, v = (120 + row * 80 + 40) / 512; const st = group(-0.35 - 0.75 + u * 1.5, TH + 0.025, -0.375 + v * 0.75, g);
    for (let j = 0; j < 3; j++) add(cyl(0.03, 0.03, 0.012, 12), chipCols[(i + j) % 5], 0, j * 0.013, 0, st, { cast: false }); list.push(st); }); g.userData.list = list; return g; };
  betChips.push(makeBets(), makeBets());

  // ---------- writing desk corner (notebooks pile up) ----------
  const desk = group(...DESK, hall);
  add(box(1.6, 0.06, 0.8), M.wood, 0, 0.72, 0, desk); for (const [lx, lz] of [[-0.7, -0.32], [0.7, -0.32], [-0.7, 0.32], [0.7, 0.32]]) add(cyl(0.04, 0.03, 0.7, 8), M.woodD, lx, 0.35, lz, desk);
  add(box(1.6, 0.4, 0.06), M.woodD, 0, 0.5, -0.37, desk);
  const lamp = group(0.55, 0.75, -0.15, desk); add(cyl(0.08, 0.1, 0.05, 12), M.gold, 0, 0.02, 0, lamp); add(cyl(0.015, 0.015, 0.36, 6), M.gold, 0, 0.2, 0, lamp); add(new THREE.ConeGeometry(0.16, 0.16, 16, 1, true), toon({ color: '#3c8a5a', side: THREE.DoubleSide }), 0, 0.42, 0, lamp);
  add(new THREE.SphereGeometry(0.05, 10, 8), flameMat, 0, 0.36, 0, lamp, { cast: false });
  const books = []; const bookCols = ['#7a2430', '#2f4f57', '#3d4a63', '#634a2c', '#4f5d3a', '#5a3d4a'].map((c) => toon({ color: c }));
  for (let i = 0; i < 30; i++) { const col = i % 3, lvl = Math.floor(i / 3); const b = add(box(0.3, 0.045, 0.22), bookCols[i % 6], -0.45 + col * 0.33 + ((i * 7) % 5 - 2) * 0.01, 0.775 + lvl * 0.046, 0.05 + ((i * 3) % 5 - 2) * 0.012, desk); b.rotation.y = ((i * 13) % 7 - 3) * 0.04; add(box(0.28, 0.035, 0.205), M.paper, 0.012, 0, 0, b, { cast: false }); b.visible = false; books.push(b); }
  // open notebook with tally marks + magnifier
  const tallyTex = (() => { const [c, g] = cv(512, 256); g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#9db0d0'; for (let y = 30; y < 256; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    g.fillStyle = '#2a2a3a'; g.font = 'bold 22px Georgia'; const r = P.rng(5); for (let row = 0; row < 8; row++) for (let k = 0; k < 9; k++) { const n = NINE.includes(row * 4 + k) ? 1 : 0; g.fillStyle = n ? '#c0262f' : '#2a2a3a'; g.fillText(String(Math.floor(r() * 37)), 14 + k * 54 + (k > 4 ? 18 : 0), 26 + row * 26); }
    g.strokeStyle = '#c0262f'; g.lineWidth = 4; g.beginPath(); g.ellipse(380, 120, 60, 30, 0, 0, 7); g.stroke(); return P.tex(c); })();
  const openBook = add(box(0.62, 0.012, 0.32), toon({ map: tallyTex }), -0.2, 0.76, 0.18, desk, { cast: false });
  // wall calendar with flipping pages
  const cal = group(DESK[0] + 0.1, 2.1, H.z0 + 0.3, hall); add(box(0.7, 0.9, 0.04), M.cream, 0, 0, 0, cal);
  const calTexs = []; for (let d = 1; d <= 9; d++) { const [c, g] = cv(256, 320); g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#c0262f'; g.fillRect(0, 0, 256, 70); g.fillStyle = '#fff'; g.font = 'bold 44px Georgia'; g.textAlign = 'center'; g.fillText('JULY 1873', 128, 50); g.fillStyle = '#26232b'; g.font = 'bold 170px Georgia'; g.fillText(String(6 + d), 128, 250); calTexs.push(P.tex(c)); }
  const calPage = add(new THREE.PlaneGeometry(0.62, 0.8), toon({ map: calTexs[0] }), 0, 0, 0.03, cal, { cast: false });
  const calFlip = group(0, 0.4, 0.035, cal); const calFlipPage = add(new THREE.PlaneGeometry(0.62, 0.8), toon({ map: calTexs[0], side: THREE.DoubleSide }), 0, -0.4, 0, calFlip, { cast: false });

  // ---------- exterior terrace + sea (seen through the doors and in the hook) ----------
  const ext = group(0, 0, 0);
  const terr = add(new THREE.PlaneGeometry(60, 30), M.terr, 0, -0.01, H.z1 + 15, ext, { cast: false }); terr.rotation.x = -Math.PI / 2;
  for (let k = 0; k < 3; k++) add(box(6 - k * 0.0, 0.18, 0.5), M.marble, 0, -0.06 - k * 0.0, H.z1 + 6.2 + k * 0.5, ext);
  // façade outside the front wall
  for (const s of [-1, 1]) add(tbox(13.4, 12, 0.6, 3), M.plaster, s * 8.3, 6, H.z1 + 0.35, ext, { cast: false });
  add(tbox(3.2, 7.8, 0.6, 3), M.plaster, 0, 4.2 + 3.9, H.z1 + 0.35, ext, { cast: false });
  for (let x = -12; x <= 12; x += 3) if (Math.abs(x) > 2) { add(cyl(0.3, 0.34, 6, 16), M.cream, x, 3, H.z1 + 1.0, ext); add(box(0.8, 0.3, 0.8), M.cream, x, 6.1, H.z1 + 1.0, ext); }
  add(box(30, 0.6, 1.4), M.cream, 0, 6.5, H.z1 + 1.0, ext); add(box(30, 0.2, 1.5), M.gold, 0, 6.85, H.z1 + 1.0, ext);
  // façade arched windows lit warm
  const warm = new THREE.MeshBasicMaterial({ color: '#ffd27a', fog: false });
  for (let x = -10.5; x <= 10.5; x += 3) if (Math.abs(x) > 2) add(box(1.1, 2.4, 0.05), warm, x, 3.4, H.z1 + 0.68, ext, { cast: false });
  // balustrade
  for (let x = -14; x <= 14; x += 0.45) { const b = add(cyl(0.07, 0.11, 0.8, 8), M.cream, x, 0.4, H.z1 + 16, ext); }
  add(box(28.5, 0.14, 0.35), M.cream, 0, 0.86, H.z1 + 16, ext);
  // lamp posts with glowing globes
  const globes = [];
  for (const x of [-4.5, 4.5]) for (const zz of [6, 13]) { const lp = group(x, 0, H.z1 + zz, ext); add(cyl(0.07, 0.11, 3.2, 10), M.black, 0, 1.6, 0, lp); add(box(0.7, 0.06, 0.06), M.black, 0, 3.1, 0, lp); for (const s of [-1, 1]) globes.push(add(new THREE.SphereGeometry(0.16, 12, 10), warm, s * 0.35, 3.3, 0, lp, { cast: false })); }
  // palms + flowerbeds
  const bigPalm = (x, z, h = 5) => { const g = group(x, 0, z, ext); const t = add(cyl(0.12, 0.2, h, 8), M.trunk, 0, h / 2, 0, g); t.rotation.z = 0.06; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, l = add(new THREE.ConeGeometry(0.3, 2.4, 5), M.palm, Math.cos(a) * 0.9, h + 0.1, Math.sin(a) * 0.9, g); l.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); l.scale.z = 0.3; l.userData.leaf = a; } palms.push(g); return g; };
  for (const [x, z, h] of [[-8, 5, 5.5], [8, 5.5, 5], [-11, 11, 6], [11, 12, 6.2], [-6.5, 14, 4.6], [6.5, 14.5, 4.8]]) bigPalm(x, H.z1 + z, h);
  for (const [x, z] of [[-7, 9], [7, 9]]) { add(cyl(1.4, 1.5, 0.35, 20), M.stone, x, 0.17, H.z1 + z, ext); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; add(new THREE.SphereGeometry(0.22, 8, 6), toon({ color: ['#e2453c', '#f2c14e', '#e58ab8'][i % 3] }), x + Math.cos(a) * 1.0, 0.45, H.z1 + z + Math.sin(a) * 1.0, ext); } }
  // sea + boats + far hills
  const seaU = { t: { value: 0 }, a: { value: new THREE.Color('#2f6f9f') }, b: { value: new THREE.Color('#6fb3cf') } };
  const sea = add(new THREE.PlaneGeometry(1200, 800), new THREE.ShaderMaterial({ uniforms: seaU, vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float t; uniform vec3 a,b; varying vec3 vW; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ vec2 p=vW.xz*vec2(.15,.4)+vec2(t*.2,t*.1); float k=n(p)*.6+n(p*2.7)*.4; vec3 c=mix(a,b,k*.7+smoothstep(80.,400.,vW.z)*.3); c=mix(c,vec3(1.),smoothstep(.78,.84,n(vW.xz*vec2(.3,1.2)+vec2(t*.5,0.)))*.6); gl_FragColor=vec4(c,1.);} ` }), 0, -3, H.z1 + 420, ext, { cast: false });
  sea.rotation.x = -Math.PI / 2; sea.userData.nd = new THREE.ShaderMaterial({ vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`, fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }` });
  const boats = [];
  for (const [x, z, s] of [[-30, 70, 1], [25, 110, 1.4], [60, 160, 1.6], [-70, 200, 2]]) { const g = group(x, -3, H.z1 + z, ext); g.scale.setScalar(s); add(box(4, 0.8, 1.4), M.white, 0, 0.3, 0, g); add(cyl(0.06, 0.06, 4, 6), M.woodD, 0, 2.4, 0, g); const sl = add(new THREE.ConeGeometry(1.2, 3.2, 3), M.cream, 0.7, 2.3, 0, g); sl.scale.z = 0.1; boats.push(g); }
  for (let i = 0; i < 6; i++) { const h = add(new THREE.SphereGeometry(60 + i * 10, 18, 10), toon({ color: i % 2 ? '#7f9e6a' : '#8fae78' }), -260 + i * 110, -30, H.z1 + 520 + (i % 2) * 60, ext, { cast: false }); h.scale.y = 0.5; }
  // gulls (3D, inked)
  const gulls = []; for (let i = 0; i < 5; i++) { const g = group(0, 0, 0, ext); for (const s of [-1, 1]) { const w = add(box(0.5, 0.03, 0.14), M.white, s * 0.25, 0, 0, g, { cast: false }); w.userData.s = s; } add(new THREE.SphereGeometry(0.08, 8, 6), M.white, 0, 0, 0, g, { cast: false }); g.userData.i = i; gulls.push(g); }

  // ---------- handcart full of money ----------
  const cart = group(0, 0, 0, scene); cart.visible = false;
  add(box(1.0, 0.45, 0.7), M.woodL, 0, 0.55, 0, cart); add(box(1.04, 0.06, 0.74), M.woodD, 0, 0.8, 0, cart);
  for (const s of [-1, 1]) { const wh = add(cyl(0.3, 0.3, 0.07, 18), M.woodD, -0.1, 0.3, s * 0.4, cart); wh.rotation.x = Math.PI / 2; wh.userData.wheel = true; add(cyl(0.03, 0.03, 1.1, 6), M.woodD, -0.95, 0.75, s * 0.25, cart).rotation.z = Math.PI / 2 - 0.25; }
  const cartPile = []; for (let i = 0; i < 26; i++) { const r = P.rng(i + 3); const c = add(cyl(0.07, 0.07, 0.02, 14), i % 3 ? M.coin : M.coinD, (r() - 0.5) * 0.85, 0.83 + r() * 0.22, (r() - 0.5) * 0.55, cart, { cast: false }); c.rotation.set(r() - 0.5, 0, r() - 0.5); cartPile.push(c); }
  add(new THREE.SphereGeometry(0.42, 14, 10), M.coin, 0, 0.82, 0, cart).scale.set(1.1, 0.45, 0.8);
  for (const [x, z] of [[-0.25, -0.12], [0.22, 0.1]]) { const bag = add(new THREE.SphereGeometry(0.2, 12, 10), M.cream, x, 1.0, z, cart); bag.scale.y = 1.2; add(cyl(0.05, 0.08, 0.1, 8), M.cream, x, 1.24, z, cart); }
  sign(['₣ 2,000,000'], 0.66, 0.26, 0.53, 0.55, 0, Math.PI / 2, { w: 640, h: 208, bg: '#f7e3a1', fg: '#7e1822', size: 120 }, cart);

  // ---------- coin pool (3D coins for bursts and showers) ----------
  const coins = []; for (let i = 0; i < 140; i++) { const c = add(cyl(0.055, 0.055, 0.014, 14), i % 4 ? M.coin : M.coinD, 0, -50, 0, scene, { cast: false }); c.visible = false; coins.push(c); }
  // sparkles (3D stars) pool
  const spMat = new THREE.MeshBasicMaterial({ color: '#fff3b0', fog: false }); const sparks = []; for (let i = 0; i < 24; i++) { const s = add(new THREE.OctahedronGeometry(0.02), spMat, 0, -50, 0, scene, { cast: false }); s.scale.y = 2.2; s.visible = false; sparks.push(s); }
  // smoke puffs (cigar) pool
  const smokeMat = toon({ color: '#e9e6f0', transparent: true, opacity: 0.85 }); const smoke = []; for (let i = 0; i < 8; i++) { const s = add(new THREE.SphereGeometry(0.06, 10, 8), smokeMat, 0, -50, 0, scene, { cast: false }); smoke.push(s); }
  // sweat drops (3D)
  const dropMat = toon({ color: '#8fd0f5' }); const drops = []; for (let i = 0; i < 4; i++) { const d = add(new THREE.SphereGeometry(0.035, 10, 8), dropMat, 0, -50, 0, scene, { cast: false }); d.scale.y = 1.5; drops.push(d); }
  // "?" and "!" marks as 3D extruded text-like shapes (simple geometry)
  const markMat = toon({ color: '#f2c14e' });
  const qMark = group(0, -50, 0); { const t = add(new THREE.TorusGeometry(0.08, 0.025, 8, 16, Math.PI * 1.3), markMat, 0, 0.12, 0, qMark); t.rotation.z = -0.6; add(cyl(0.025, 0.025, 0.08, 8), markMat, 0.0, 0.0, 0, qMark); add(new THREE.SphereGeometry(0.03, 8, 6), markMat, 0, -0.08, 0, qMark); }
  const exMark = group(0, -50, 0); { add(cyl(0.035, 0.02, 0.2, 8), toon({ color: '#e2453c' }), 0, 0.05, 0, exMark); add(new THREE.SphereGeometry(0.03, 8, 6), toon({ color: '#e2453c' }), 0, -0.1, 0, exMark); }

  // ================= YORKSHIRE COTTON MILL =================
  const mill = group(MILL.x, 0, MILL.z);
  const mf = add(new THREE.PlaneGeometry(18, 12), M.plank, 0, 0, 0, mill, { cast: false }); mf.rotation.x = -Math.PI / 2;
  const mc = add(new THREE.PlaneGeometry(18, 12), M.woodD, 0, 5.2, 0, mill, { cast: false }); mc.rotation.x = Math.PI / 2;
  for (let x = -8; x <= 8; x += 2.6) add(box(0.3, 0.35, 12), M.wood, x, 5.0, 0, mill, { cast: false });
  const brickW = (w, x, z, ry) => { const g = group(x, 0, z, mill); g.rotation.y = ry; add(tbox(w, 5.2, 0.4, 1.6), M.brick, 0, 2.6, 0, g, { cast: false }); return g; };
  const mB = brickW(18, 0, -6, 0); brickW(18, 0, 6, Math.PI); brickW(12, -9, 0, Math.PI / 2); brickW(12, 9, 0, -Math.PI / 2);
  const millWin = new THREE.MeshBasicMaterial({ color: '#cfe1f0', fog: false });
  for (let x = -7; x <= 7; x += 3.5) { add(box(2.0, 2.4, 0.05), millWin, x, 2.9, 0.22, mB, { cast: false }); for (let k = -1; k <= 1; k++) add(box(0.05, 2.4, 0.08), M.iron, x + k * 0.66, 2.9, 0.25, mB, { cast: false }); for (let k = -1; k <= 1; k++) add(box(2.0, 0.05, 0.08), M.iron, x, 2.9 + k * 0.8, 0.25, mB, { cast: false }); add(box(2.3, 0.15, 0.3), M.stone, x, 1.62, 0.3, mB); }
  sign(['JAGGER & SONS · COTTON SPINNERS · YORKSHIRE'], 6.5, 0.6, 0, 4.4, -5.7, 0, { w: 1600, h: 160, bg: '#2f3d2a', fg: '#f2e2b8', size: 80 }, mill);
  // spinning frames: long iron frames with rows of spindles + bobbins, overhead line shaft + belts
  const spindles = [], shafts = [], belts = [];
  const frame = (z, flip) => { const g = group(0, 0, z, mill);
    add(box(12, 0.9, 0.7), M.iron, 0, 0.75, 0, g); add(box(12, 0.08, 0.9), M.woodD, 0, 1.24, 0, g); for (let x = -5.8; x <= 5.8; x += 2.9) add(box(0.2, 1.2, 0.8), M.iron, x, 0.6, 0, g);
    add(box(12, 0.06, 0.9), M.woodD, 0, 1.75, 0, g);
    for (let i = 0; i < 40; i++) { const x = -5.6 + i * 0.29; const sp = group(x, 1.28, flip * 0.18, g); add(cyl(0.012, 0.012, 0.42, 6), M.steel, 0, 0.21, 0, sp, { cast: false }); const bob = add(cyl(0.05, 0.07, 0.24, 10), M.cotton, 0, 0.2, 0, sp, { cast: false }); add(cyl(0.075, 0.075, 0.03, 10), M.woodL, 0, 0.02, 0, sp, { cast: false }); sp.userData.i = i; spindles.push(sp);
      const th = add(cyl(0.003, 0.003, 0.5, 3), M.cotton, 0, 0.62, -flip * 0.12, sp, { cast: false }); th.rotation.x = flip * 0.5; }
    for (let i = 0; i < 12; i++) add(cyl(0.12, 0.12, 0.6, 12), M.cotton, -5.5 + i * 1.0, 1.95, -flip * 0.05, g).rotation.z = Math.PI / 2;
    return g; };
  frame(-2.6, 1); frame(1.2, -1);
  for (const z of [-2.6, 1.2]) { const sh = add(cyl(0.07, 0.07, 17, 10), M.steel, 0, 4.4, z, mill); sh.rotation.z = Math.PI / 2; shafts.push(sh);
    for (let x = -6; x <= 6; x += 3) { const pul = add(cyl(0.32, 0.32, 0.14, 16), M.iron, x, 4.4, z, mill); pul.rotation.z = Math.PI / 2; shafts.push(pul); add(box(0.03, 2.6, 0.12), M.belt, x - 0.3, 3.1, z, mill); add(box(0.03, 2.6, 0.12), M.belt, x + 0.3, 3.1, z, mill);
      for (let k = 0; k < 6; k++) { const b = add(box(0.05, 0.08, 0.13), toon({ color: '#c9b089' }), x - 0.3, 2 + k * 0.45, z, mill, { cast: false }); b.userData.bx = x; b.userData.k = k; belts.push(b); } } }
  // the wobbly spindle (close to the camera, at the front of frame 1)
  const wob = group(-1.1, 1.3, -2.12, mill); add(cyl(0.02, 0.02, 0.6, 8), M.steel, 0, 0.3, 0, wob, { cast: false }); const wobBob = add(cyl(0.08, 0.11, 0.36, 14), M.cotton, 0, 0.3, 0, wob, { cast: false }); add(cyl(0.11, 0.11, 0.04, 14), toon({ color: '#c0262f' }), 0, 0.03, 0, wob, { cast: false });
  // workbench + tools + crates + steam pipe
  const bench = group(6.6, 0, 4.6, mill); add(box(2.2, 0.08, 0.8), M.woodL, 0, 0.8, 0, bench); for (const [lx, lz] of [[-1, -0.3], [1, -0.3], [-1, 0.3], [1, 0.3]]) add(box(0.08, 0.8, 0.08), M.woodD, lx, 0.4, lz, bench);
  for (let i = 0; i < 5; i++) add(box(0.25, 0.06, 0.08), M.steel, -0.8 + i * 0.35, 0.87, -0.2, bench);
  for (const [x, z, s] of [[-7.6, 4.6, 1], [-6.8, 4.9, 0.8], [-7.4, 3.6, 0.9], [7.6, -4.6, 1]]) add(tbox(s, s, s, 1), M.woodL, x, s / 2, z, mill);
  for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.35, 10, 8), M.cotton, -6 + (i % 3) * 0.5, 0.3 + Math.floor(i / 3) * 0.4, 4.6, mill).scale.y = 0.8;
  const pipe = add(cyl(0.09, 0.09, 12, 10), M.iron, 0, 4.9, 5.5, mill); pipe.rotation.z = Math.PI / 2;
  const steam = []; for (let i = 0; i < 6; i++) { const s = add(new THREE.SphereGeometry(0.14, 10, 8), smokeMat, 3, 4.9, 5.4, mill, { cast: false }); steam.push(s); }
  const millLight = new THREE.PointLight('#fff1d8', 5, 16, 1.5); millLight.position.set(MILL.x, 4.4, MILL.z); scene.add(millLight);
  // floating cotton fluff (3D bits)
  const fluff = []; for (let i = 0; i < 26; i++) { const r = P.rng(i * 11 + 1); const f = add(new THREE.IcosahedronGeometry(0.025 + r() * 0.02), M.cotton, 0, 0, 0, mill, { cast: false }); f.userData.p = [r() * 12 - 6, r() * 3.5 + 0.5, r() * 8 - 4, r() * 6]; fluff.push(f); }

  // ---------- the short-leg table (analogy) in the mill ----------
  const ATAB = [MILL.x + 3.2, 0, 3.6];
  const atab = group(...ATAB); const atabTop = group(0, 0, 0, atab);
  add(box(1.3, 0.06, 0.8), M.woodL, 0, 0.74, 0, atabTop);
  for (const [lx, lz, short] of [[-0.58, -0.33, 0], [0.58, -0.33, 0], [-0.58, 0.33, 0], [0.58, 0.33, 1]]) { const h = short ? 0.6 : 0.71; add(box(0.07, h, 0.07), M.woodD, lx, 0.71 - h / 2, lz, atabTop); }
  sign(['SHORT LEG!'], 0.42, 0.14, 0.58, 0.05, 0.42, 0, { w: 512, h: 170, bg: '#f7e3a1', fg: '#7e1822', size: 90 }, atab);
  atabTop.rotation.set(0.12, 0, -0.08); // leans down toward the short leg (+x, +z)
  atabTop.position.y = -0.04;
  const marbles = []; const marbleCols = ['#3d8fd6', '#e2453c', '#57b46a'].map((c) => toon({ color: c }));
  for (let i = 0; i < 3; i++) { const m = add(new THREE.SphereGeometry(0.045, 14, 10), marbleCols[i], 0, 0, 0, atabTop); m.visible = false; marbles.push(m); }

  // ---------- update ----------
  const ang = (a) => a;
  const tmp = new THREE.Vector3();
  let calShown = -1;
  return {
    wheels, tables, coins, ATAB,
    update(W, f, L, cam) {
      const t = f / 30;
      // hall life: curtains sway, palms rustle, chandelier flicker, clock ticking
      hall.traverse((o) => { if (o.userData.sway != null) { o.rotation.z = Math.sin(t * 0.9 + o.userData.sway) * 0.03; } });
      for (const p of palms) p.children.forEach((l) => { if (l.userData.leaf != null) l.rotation.y = Math.sin(t * 1.3 + l.userData.leaf * 3) * 0.06; });
      for (const fl of chand) fl.scale.set(1, 1.5 + 0.35 * Math.sin(t * 13 + fl.userData.flick) + 0.2 * Math.sin(t * 7.3 + fl.userData.flick * 2), 1);
      handM.rotation.z = -t * 0.6; handH.rotation.z = -t * 0.05; handM.position.set(Math.sin(t * 0.6) * 0.18, Math.cos(t * 0.6) * 0.18, 0.1); handM.rotation.z = -t * 0.6;
      hallLights.forEach((l, i) => { l.intensity = (W.night ? 2.5 : 6) * (1 + 0.05 * Math.sin(t * 11 + i)); });
      winMat.color.set(W.night ? '#3b5aa8' : '#9cc4ec');
      seaU.t.value = t; boats.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.1 + i) * 0.05; b.position.y = -3 + Math.sin(t * 0.9 + i) * 0.12; });
      gulls.forEach((g) => { const i = g.userData.i, a = t * 0.25 + i * 1.3; g.position.set(Math.cos(a) * (8 + i * 2), 7 + i * 0.6 + Math.sin(t + i) * 0.4, H.z1 + 14 + Math.sin(a) * (5 + i)); g.rotation.y = -a; g.children.forEach((w) => { if (w.userData.s) w.rotation.x = w.userData.s * Math.sin(t * 9 + i) * 0.5; }); });
      // doors
      const dO = W.doorOpen ?? 0; doors.forEach(([piv, s]) => { piv.rotation.y = s * dO * 1.4; });
      // wheels: spin + ball
      wheels.forEach((wh, i) => {
        const S = (W.wheels && W.wheels[i]) || {};
        wh.face.rotation.z = (S.rot ?? (t * (0.9 + i * 0.13) + i * 2));
        if (S.pos) wh.g.position.set(...S.pos); else wh.g.position.copy(wh.home);
        wh.g.rotation.set(S.tilt || 0, S.yaw || 0, 0);
        // ball: on the track (world angle) or settled in a pocket
        if (S.ball === 'pocket') { const a = wh.face.rotation.z + (ORDER.indexOf(S.pocket) / 37) * Math.PI * 2; wh.ball.position.set(Math.cos(a) * WR * 0.84, 0.065, -Math.sin(a) * WR * 0.84); wh.ball.visible = true; }
        else if (S.ball === 'track') { const a = S.ballAng; const r = S.ballR ?? WR * 1.12; wh.ball.position.set(Math.cos(a) * r, 0.1 - (WR * 1.12 - r) * 0.4, -Math.sin(a) * r); wh.ball.visible = true; }
        else wh.ball.visible = false;
        // frets shuffle (dividers moved)
        wh.frets.forEach((fm, k) => { const off = S.fretJitter ? Math.sin(k * 3.7 + S.fretJitter * 6) * 0.06 * Math.min(1, S.fretJitter) : 0; const a = fm.userData.a + off; fm.position.set(Math.cos(a) * WR * 0.84, Math.sin(a) * WR * 0.84, 0.013); fm.rotation.z = a - Math.PI / 2; });
        wh.glows.forEach((gm, k) => { const v = S.glow ? Math.max(0, Math.min(1, S.glow * 9 - k)) : 0; gm.visible = v > 0.01; gm.material.opacity = v * (0.6 + 0.3 * Math.sin(t * 8 + k)); });
        if (wh.glint) { wh.glint.visible = !!S.glint; if (S.glint) { const s = 0.25 + 0.35 * Math.abs(Math.sin(t * 9)); wh.glint.scale.set(s, s * 2.2, s); wh.glint.rotation.y = t * 4; } }
      });
      // chip piles (count = chips per stack, 0..14) at table positions
      pileGroups.forEach((pg, k) => { const S = (W.piles || [])[k]; pg.visible = !!S; if (!S) return; pg.position.set(...S.pos);
        pg.userData.stacks.forEach((st, j) => st.forEach((ch, q) => { ch.visible = q < Math.round(S.n * (0.65 + 0.35 * ((j * 7) % 5) / 4)); })); });
      betChips.forEach((bg, k) => { const S = (W.bets || [])[k]; bg.visible = !!S; if (!S) return; bg.position.set(...S.pos); bg.userData.list.forEach((st, j) => { const v = Math.max(0, Math.min(1, (S.t ?? 1) * 9 - j)); st.visible = v > 0; st.position.y = TH + 0.025 + (1 - v) * 0.25; }); });
      // notebooks
      const nb = W.books ?? 0; books.forEach((b, i) => { b.visible = i < nb; });
      const day = Math.min(8, W.day ?? 0); if (day !== calShown) { calPage.material.map = calTexs[day]; calPage.material.needsUpdate = true; calFlipPage.material.map = calTexs[Math.max(0, day - 1)]; calFlipPage.material.needsUpdate = true; calShown = day; }
      calFlip.rotation.x = -(W.dayFrac ?? 1) * 2.6; calFlip.visible = (W.dayFrac ?? 1) < 0.99;
      // house sign: "ALWAYS" falls at the end
      plaques.forEach((pg, i) => { pg.position.copy(pg.userData.base); pg.rotation.set(0, 0, 0); });
      if (W.signFall > 0) { const k = W.signFall, pg = plaques[1]; pg.rotation.z = Math.min(k * 3, 1) * 0.45 + Math.max(0, k - 0.4) * 2.2; pg.position.y -= Math.max(0, k - 0.35) ** 2 * 9; pg.position.x += Math.max(0, k - 0.35) * 0.6; pg.visible = pg.position.y > -3.6; plaques[2].rotation.z = -Math.min(k * 2, 1) * 0.12; }
      // cart
      cart.visible = !!W.cart; if (W.cart) { cart.position.set(...W.cart.pos); cart.rotation.y = W.cart.yaw || 0; cart.children.forEach((c) => { if (c.userData.wheel) c.rotation.y = -(W.cart.roll || 0); }); }
      // coin bursts: [{o:[x,y,z], age (s), n, seed, up, spread, floor}]
      let ci = 0;
      for (const B of W.coins || []) { const r = P.rng(B.seed || 1); for (let k = 0; k < B.n && ci < coins.length; k++, ci++) { const c = coins[ci]; const delay = r() * (B.stagger ?? 0.3), a = Math.max(0, B.age - delay);
        const vx = (r() - 0.5) * (B.spread ?? 2), vz = (r() - 0.5) * (B.spread ?? 2), vy = (B.up ?? 3) * (0.6 + r() * 0.6); let y = B.o[1] + vy * a - 4.9 * a * a; const fl = B.floor ?? 0;
        const land = y < fl; if (land) y = fl + 0.008; const tt = land ? (vy + Math.sqrt(vy * vy + 19.6 * Math.max(0, B.o[1] - fl))) / 9.8 : a;
        c.visible = B.age > delay; c.position.set(B.o[0] + vx * tt * 0.6, y, B.o[2] + vz * tt * 0.6); c.rotation.set(land ? 0 : a * 9 + k, k, land ? 0 : a * 7); } }
      for (; ci < coins.length; ci++) coins[ci].visible = false;
      // sparkles: [{x,y,z,age}]
      let si = 0; for (const s of W.sparks || []) { for (let k = 0; k < 6 && si < sparks.length; k++, si++) { const sp = sparks[si], a = s.age, d = 0.06 + a * 0.5, an = k / 6 * Math.PI * 2 + s.x;
        sp.visible = a < 0.7; sp.position.set(s.x + Math.cos(an) * d, s.y + Math.sin(an) * d, s.z + Math.sin(an * 1.3) * d * 0.5); const sc = Math.max(0, 1 - a / 0.7) * (s.s || 1); sp.scale.set(sc, sc * 2.2, sc); sp.rotation.y = a * 6; } }
      for (; si < sparks.length; si++) sparks[si].visible = false;
      // cigar smoke from a point
      smoke.forEach((s, i) => { if (!W.smoke) { s.visible = false; return; } const ph = (t * 0.45 + i / smoke.length) % 1; s.visible = true; s.position.set(W.smoke[0] + Math.sin(ph * 5 + i) * 0.05, W.smoke[1] + ph * 0.6, W.smoke[2]); s.scale.setScalar(0.5 + ph * 1.6); s.material.opacity = 0.85; });
      drops.forEach((d, i) => { if (!W.sweat) { d.visible = false; return; } const ph = (t * 1.4 + i / drops.length) % 1; d.visible = true; d.position.set(W.sweat[0] + (i % 2 ? 0.16 : -0.16), W.sweat[1] - ph * 0.35, W.sweat[2]); });
      qMark.position.set(...(W.qmark || [0, -50, 0])); qMark.rotation.z = Math.sin(t * 5) * 0.2; qMark.scale.setScalar(W.qmarkS ?? 1);
      exMark.position.set(...(W.exmark || [0, -50, 0])); exMark.rotation.z = Math.sin(t * 7) * 0.15; exMark.scale.setScalar(W.exmarkS ?? 1);
      // mill life
      spindles.forEach((sp) => { sp.rotation.y = t * 14 + sp.userData.i; });
      shafts.forEach((s) => { s.rotation.x = t * 6; });
      belts.forEach((b) => { b.position.y = 2 + ((b.userData.k * 0.45 + t * 1.6) % 2.6); });
      const wa = W.wobble ?? 0.12; wob.rotation.set(Math.sin(t * 15) * wa, t * 15, Math.cos(t * 15) * wa); wobBob.position.x = Math.sin(t * 15) * wa * 0.25;
      steam.forEach((s, i) => { const ph = (t * 0.35 + i / steam.length) % 1; s.position.set(3 + ph * 0.8, 4.9 - ph * 0.3 + ph * ph * 0.8, 5.35 - ph * 0.5); s.scale.setScalar(0.6 + ph * 2.2); });
      fluff.forEach((fl) => { const [x, y, z, s] = fl.userData.p; fl.position.set(x + Math.sin(t * 0.4 + s) * 0.6, y + Math.sin(t * 0.7 + s * 2) * 0.3, z + Math.cos(t * 0.3 + s) * 0.5); fl.rotation.set(t + s, t * 0.7, 0); });
      millLight.intensity = 5;
      // marbles: [{t}] t = seconds since drop. path: from drop point to the low corner
      marbles.forEach((m, i) => { const S = (W.marbles || [])[i]; m.visible = !!S && S.t >= 0; if (!m.visible) return;
        const a = S.t; const p0 = [-0.3 + i * 0.05, 0.82 + 0.5, -0.1 + i * 0.04], c = [0.55 - i * 0.07, 0.815, 0.3 - (i % 2) * 0.06];
        if (a < 0.25) { const k = a / 0.25; m.position.set(p0[0], p0[1] - (p0[1] - 0.815) * k * k, p0[2]); }
        else { const k = Math.min(1, (a - 0.25) / 0.9), e = k * k * (3 - 2 * k); m.position.set(p0[0] + (c[0] - p0[0]) * e, 0.815 + (k < 1 ? Math.abs(Math.sin(k * 9)) * 0.03 * (1 - k) : 0), p0[2] + (c[2] - p0[2]) * e); m.rotation.z = -e * 12; } });
    },
  };
}
