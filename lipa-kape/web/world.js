// Lipa coffee world: Lolo's kapihan + table map (origin), the coffee hills (x≈100), the rich 1880s town (x≈-120).
// Everything except the characters is inked 3D.
import * as P from './paint.js';

export const KAP = [0, 0, 0];         // kapihan (storyteller set)
export const MAPT = [4.6, 0, -0.6];   // table map next to the kapihan
export const FARM = [100, 0, 0];
export const TOWN = [-120, 0, 0];
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

export function buildWorld(THREE, scene) {
  const grad = (() => { const d = new Uint8Array([125, 125, 125, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
  const texM = (c, rx = 1, ry = 1, extra = {}) => toon({ map: P.tex(c, rx, ry), ...extra });
  const glow = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, fog: false, ...extra });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, o = {}) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r0, r1, h, n = 16) => new THREE.CylinderGeometry(r0, r1, h, n);
  const sph = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const tbox = (w, h, d, t = 2) => { const g = box(w, h, d), uv = g.attributes.uv; const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); } return g; };
  const group = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const R = P.rng(21);
  const signTex = (lines, { w = 1024, h = 256, bg = '#2f5d3a', fg = '#fbf2d0', border = '#e2b04a', size = 120, font = 'Georgia' } = {}) => {
    const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = Array.isArray(lines) ? lines : [lines];
    L.forEach((t, i) => { let s = size; g.font = `bold ${s}px ${font}`; while (g.measureText(t).width > w - 80 && s > 10) { s -= 4; g.font = `bold ${s}px ${font}`; } g.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * size * 1.1); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const woodM = toon({ color: '#7a5434' });
  const signMat = (lines, o) => [woodM, woodM, woodM, woodM, new THREE.MeshToonMaterial({ gradientMap: grad, map: signTex(lines, o) }), woodM];
  const sign = (lines, w, h, x, y, z, ry = 0, o = {}, parent = scene, post = true) => { const g = group(x, y, z, parent); g.rotation.y = ry; add(box(w, h, 0.08), signMat(lines, o), 0, 0, 0, g); if (post) for (const s of [-1, 1]) add(cyl(0.05, 0.05, y, 8), woodM, s * w * 0.42, -y / 2, -0.06, g); return g; };

  // ---------- textures / materials ----------
  const bamboo = (() => { const [c, g] = cv(64, 256); g.fillStyle = '#c9a55a'; g.fillRect(0, 0, 64, 256); for (let y = 0; y < 256; y += 64) { g.fillStyle = '#8a6a2a'; g.fillRect(0, y, 64, 6); } g.fillStyle = 'rgba(255,255,220,.25)'; g.fillRect(8, 0, 8, 256); return c; })();
  const thatch = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#a8864a'; g.fillRect(0, 0, 256, 256); const r = P.rng(4); for (let i = 0; i < 500; i++) { g.strokeStyle = `hsl(${36 + r() * 10},${40 + r() * 20}%,${30 + r() * 25}%)`; g.lineWidth = 2; const x = r() * 256, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 6 - 3, y + 20 + r() * 20); g.stroke(); } return c; })();
  const sawali = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#c8a56c'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#b38f55' : '#d9b97f'; g.fillRect(i * 16, j * 16, 16, 16); } return c; })();
  const beans = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#6a3f22'; g.fillRect(0, 0, 256, 256); const r = P.rng(8); for (let i = 0; i < 900; i++) { g.fillStyle = ['#4a2a16', '#7a4a2a', '#8a5a32', '#3a2010'][i % 4]; g.beginPath(); g.ellipse(r() * 256, r() * 256, 5, 3.5, r() * 3, 0, 7); g.fill(); } return c; })();
  const M = {
    grass: texM(P.grass(6), 80, 80), dirt: texM(P.dirt(7), 20, 20), bamboo: texM(bamboo, 1, 3), thatch: texM(thatch, 2, 2), sawali: texM(sawali, 3, 2),
    plank: texM(P.planks(5), 2, 2), wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a2f1c' }), stone: texM(P.stone(4), 1, 1), cobble: texM(P.stone(7, 30, 10, 62, 48, 48), 10, 10),
    plaster: texM(P.plaster(8, 38), 1, 1), roof: texM(P.roof(9), 2, 2), palm: toon({ color: '#4f8a3a' }), palmD: toon({ color: '#3f6f2e' }), trunk: toon({ color: '#8a6440' }),
    hill: toon({ color: '#6f9e4a' }), hillFar: toon({ color: '#86ad6a' }), mount: toon({ color: '#7f9a8a' }), white: toon({ color: '#fbf7ee' }), red: toon({ color: '#c0392b' }), gold: toon({ color: '#e2b04a' }),
    clay: toon({ color: '#b9653a' }), iron: toon({ color: '#3a3a40' }), tin: toon({ color: '#c9d0d6' }), sack: toon({ color: '#d9c08a' }), beans: texM(beans, 2, 2), church: texM(P.stone(15, 38, 22, 70, 80, 48), 1, 1),
    leaf: toon({ color: '#2f6b2e' }), leaf2: toon({ color: '#3f8a3a' }), cherry: toon({ color: '#d0262f' }), coffee: toon({ color: '#3a2010' }),
  };
  for (const m of [M.dirt, M.cobble]) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; }
  const capizM = toon({ color: '#f6efd8' });

  // ---------- ground + far hills + mountains ----------
  const ground = add(new THREE.PlaneGeometry(1200, 1200), M.grass, 0, -0.03, 0, scene, { cast: false }); ground.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, d = 260 + R() * 120; const h = add(sph(50 + R() * 50, 18, 10), i % 2 ? M.hill : M.hillFar, Math.cos(a) * d, -18, Math.sin(a) * d, scene, { cast: false }); h.scale.y = 0.6 + R() * 0.3; }
  for (const [x, z, s] of [[-60, -330, 1.3], [80, -360, 1.0], [220, -300, 1.1], [-250, -280, 0.9]]) { const g = group(x, -5, z); add(new THREE.ConeGeometry(120 * s, 150 * s, 8), M.mount, 0, 75 * s, 0, g, { cast: false }); }
  const palms = [];
  const palm = (x, z, h = 6, y = 0) => { const g = group(x, y, z); const t = add(cyl(0.14, 0.22, h, 8), M.trunk, 0, h / 2, 0, g); t.rotation.z = 0.06 * (R() - 0.5) * 4; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, l = add(new THREE.ConeGeometry(0.32, 2.8, 5), i % 2 ? M.palm : M.palmD, Math.cos(a) * 1.0, h + 0.05, Math.sin(a) * 1.0, g); l.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); l.scale.z = 0.28; l.userData.leaf = a; } palms.push(g); return g; };
  const hut = (x, z, ry = 0, s = 1, parent = scene) => { const g = group(x, 0, z, parent); g.rotation.y = ry; g.scale.setScalar(s);
    for (const [px, pz] of [[-1.4, -1.1], [1.4, -1.1], [-1.4, 1.1], [1.4, 1.1]]) add(cyl(0.08, 0.08, 1.0, 6), M.bamboo, px, 0.5, pz, g);
    add(box(3.0, 0.12, 2.4), M.bamboo, 0, 1.0, 0, g); add(tbox(2.9, 1.8, 2.3, 1.2), M.sawali, 0, 1.95, 0, g);
    const rf = new THREE.Shape(); rf.moveTo(-1.9, 0); rf.lineTo(1.9, 0); rf.lineTo(0, 1.6); rf.closePath(); add(new THREE.ExtrudeGeometry(rf, { depth: 3.2, bevelEnabled: false }), M.thatch, 0, 2.85, -1.6, g);
    add(box(0.8, 1.3, 0.06), M.woodD, 0.5, 1.75, 1.17, g); add(box(0.7, 0.6, 0.06), toon({ color: '#3a2a20' }), -0.8, 2.1, 1.17, g); return g; };

  // ---------- coffee shrubs (grow / rust / dry) ----------
  const shrubs = [];
  const shrub = (x, z, parent = scene, big = false) => { const g = group(x, 0, z, parent); const s = big ? 1.6 : 1; const trunk = add(cyl(0.04 * s, 0.06 * s, 0.6 * s, 6), M.trunk, 0, 0.3 * s, 0, g);
    const leaves = []; for (let k = 0; k < 4; k++) { const l = add(sph(0.38 * s, 10, 8), k % 2 ? M.leaf : M.leaf2, Math.cos(k * 1.7) * 0.2 * s, (0.65 + (k % 2) * 0.3) * s, Math.sin(k * 1.7) * 0.2 * s, g); l.scale.y = 0.85; l.material = l.material.clone(); leaves.push(l); }
    const cher = []; for (let k = 0; k < 7; k++) { const a = k * 2.3; const c = add(sph(0.045 * s, 6, 5), M.cherry, Math.cos(a) * 0.38 * s, (0.55 + (k % 3) * 0.18) * s, Math.sin(a) * 0.38 * s, g, { cast: false }); cher.push(c); }
    const rust = []; for (let k = 0; k < 10; k++) { const a = k * 1.9 + 0.4; const r = add(sph(0.1 * s, 8, 6), toon({ color: '#e8741a' }), Math.cos(a) * 0.4 * s, (0.7 + (k % 2) * 0.25) * s, Math.sin(a) * 0.4 * s, g, { cast: false }); r.scale.y = 0.5; r.visible = false; rust.push(r); }
    g.userData = { leaves, cher, rust, ph: R() * 6 }; shrubs.push(g); return g; };
  // ================= KAPIHAN (storyteller set) =================
  const kap = group(...KAP);
  const yard = add(new THREE.CircleGeometry(9, 32), M.dirt, 0, 0.01, -1, kap, { cast: false }); yard.rotation.x = -Math.PI / 2;
  hut(-0.2, -5.2, 0, 1.25, kap);
  sign(['KAPIHAN NI LOLO'], 2.8, 0.55, -0.2, 4.6, -3.6, 0, { bg: '#7e3a1a', size: 120 }, kap, false);
  // table with cups + kettle on a clay stove (kalan) with fire
  const tbl = group(0.9, 0, -1.7, kap); add(box(1.5, 0.07, 0.8), M.wood, 0, 0.72, 0, tbl); for (const [lx, lz] of [[-0.66, -0.32], [0.66, -0.32], [-0.66, 0.32], [0.66, 0.32]]) add(box(0.07, 0.72, 0.07), M.woodD, lx, 0.36, lz, tbl);
  const cups = []; for (let i = 0; i < 3; i++) { const c = group(-0.4 + i * 0.4, 0.76, 0.1, tbl); add(cyl(0.065, 0.055, 0.12, 14), M.tin, 0, 0.06, 0, c); add(cyl(0.058, 0.058, 0.01, 14), M.coffee, 0, 0.115, 0, c, { cast: false }); add(new THREE.TorusGeometry(0.035, 0.01, 6, 12), M.tin, 0.075, 0.06, 0, c).rotation.y = Math.PI / 2; cups.push(c); }
  const stove = group(-1.0, 0, -1.9, kap); add(cyl(0.32, 0.38, 0.55, 16), M.clay, 0, 0.28, 0, stove); add(box(0.25, 0.2, 0.1), toon({ color: '#2a1a10' }), 0, 0.2, 0.33, stove);
  const fire = []; for (let i = 0; i < 4; i++) { const fl = add(new THREE.ConeGeometry(0.06, 0.2, 6), glow(i % 2 ? '#ffb02a' : '#ff6a1a'), -0.06 + i * 0.04, 0.25, 0.36, stove, { cast: false }); fl.userData.i = i; fire.push(fl); }
  const kettle = group(0, 0.58, 0, stove); add(sph(0.22, 16, 12), M.iron, 0, 0.12, 0, kettle).scale.y = 0.8; add(cyl(0.025, 0.04, 0.22, 8), M.iron, 0.24, 0.16, 0, kettle).rotation.z = -1.0; add(new THREE.TorusGeometry(0.16, 0.015, 6, 16, Math.PI), M.iron, 0, 0.28, 0, kettle);
  const sacks = []; for (const [x, z, r] of [[-2.2, -2.6, 0.2], [-2.7, -1.9, -0.3], [-2.4, -2.2, 0.6]]) { const g = group(x, 0, z, kap); g.rotation.y = r; const s = add(sph(0.38, 14, 10), M.sack, 0, 0.36, 0, g); s.scale.set(1, 1.15, 0.8); add(cyl(0.3, 0.32, 0.06, 14), M.beans, 0, 0.78, 0, g, { cast: false }); sacks.push(g); }
  add(box(0.7, 0.24, 0.06), signMat(['BARAKO'], { w: 512, h: 170, bg: '#d9c08a', fg: '#4a2a16', border: '#7a5434', size: 110 }), -2.2, 0.45, -2.25, kap);
  const bench = group(-0.5, 0, -0.4, kap); add(box(1.8, 0.06, 0.35), M.bamboo, 0, 0.42, 0, bench); for (const s of [-0.8, 0.8]) add(box(0.06, 0.42, 0.3), M.bamboo, s, 0.21, 0, bench);
  for (const [x, z] of [[-4.5, -3], [-5.6, 0.5], [3.2, -4.5], [-4, 3], [5.8, -4.8], [-6.5, -4.2], [6.8, 2.8], [-7.2, 2.2]]) shrub(x, z, kap, true);
  for (const [x, z, h] of [[-9, -8, 7], [8, -9, 6.5], [-11, 2, 7.2], [11, -2, 6.8], [-3, -12, 6.2], [4, -13, 7]]) palm(x, z, h);
  // the table map (Asia: India + Ceylon, Java, the Philippines with Lipa)
  const mapTex = (() => { const [c, g] = cv(1024, 682); g.fillStyle = '#4f9bd0'; g.fillRect(0, 0, 1024, 682); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 682); g.stroke(); } for (let y = 0; y < 682; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
    g.fillStyle = '#d9c78a'; const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 4; g.stroke(); };
    blob([[60, 60], [300, 40], [330, 160], [270, 330], [220, 420], [180, 330], [120, 200], [60, 160]]);              // India
    blob([[232, 440], [258, 432], [266, 470], [246, 500], [228, 478]]);                                                // Ceylon
    blob([[380, 40], [700, 30], [760, 120], [720, 210], [640, 230], [560, 200], [470, 240], [420, 180]]);            // mainland SE Asia
    blob([[470, 300], [520, 330], [560, 420], [520, 440], [470, 360]]);                                                // Sumatra
    blob([[560, 470], [700, 478], [720, 500], [580, 500]]);                                                            // Java
    blob([[610, 300], [700, 290], [720, 380], [650, 420], [600, 370]]);                                                // Borneo
    blob([[800, 120], [840, 110], [860, 200], [830, 250], [810, 200]]); blob([[830, 280], [880, 300], [870, 360], [820, 330]]); // Luzon + Visayas/Mindanao
    g.fillStyle = '#5a3a1a'; g.font = 'bold 34px Georgia'; g.fillText('CEYLON', 170, 540); g.fillText('JAVA', 600, 550); g.fillText('LIPA', 870, 170); g.fillText('INDIA', 150, 260);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const mapG = group(...MAPT); add(box(3.2, 0.08, 2.14), M.wood, 0, 0.74, 0, mapG); for (const [lx, lz] of [[-1.5, -0.95], [1.5, -0.95], [-1.5, 0.95], [1.5, 0.95]]) add(box(0.08, 0.74, 0.08), M.woodD, lx, 0.37, lz, mapG);
  const mapTop = add(new THREE.PlaneGeometry(3.0, 2.0), toon({ map: mapTex }), 0, 0.785, 0, mapG, { cast: false }); mapTop.rotation.x = -Math.PI / 2;
  const M2W = (u, v) => [(u / 1024 - 0.5) * 3.0, 0.79, (v / 682 - 0.5) * 2.0];  // map pixel -> local position on the table
  const mapTrees = []; const mapTree = (u, v, k) => { const g = group(...M2W(u, v), mapG); add(cyl(0.008, 0.01, 0.08, 5), M.trunk, 0, 0.04, 0, g); const c = add(sph(0.045, 8, 6), toon({ color: '#3f8a3a' }), 0, 0.1, 0, g); g.userData = { c, k }; mapTrees.push(g); return g; };
  [[600, 485], [630, 482], [660, 488], [585, 492], [690, 492]].forEach(([u, v]) => mapTree(u, v, 'java'));
  [[244, 455], [250, 475], [238, 468]].forEach(([u, v]) => mapTree(u, v, 'ceylon'));
  [[840, 150], [850, 180], [828, 200], [845, 215]].forEach(([u, v]) => mapTree(u, v, 'lipa'));
  const mapPin = group(...M2W(850, 175), mapG); add(new THREE.ConeGeometry(0.035, 0.16, 10), M.red, 0, 0.08, 0, mapPin).rotation.x = Math.PI; add(sph(0.05, 10, 8), M.red, 0, 0.2, 0, mapPin);
  const arrows = []; for (const [u, v] of [[160, 200], [250, 470], [640, 480], [560, 150], [470, 330]]) { const a = M2W(u, v), b = M2W(840, 180); const g = group(a[0], 0.86, a[2], mapG); g.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]); const L = Math.hypot(b[0] - a[0], b[2] - a[2]); const sh = add(box(0.02, 0.02, L * 0.85), M.gold, 0, 0, L * 0.42, g, { cast: false }); const hd = add(new THREE.ConeGeometry(0.04, 0.1, 8), M.gold, 0, 0, L * 0.88, g, { cast: false }); hd.rotation.x = Math.PI / 2; g.userData = { L }; arrows.push(g); }
  const spores = []; for (let i = 0; i < 26; i++) { const s = add(sph(0.025, 6, 5), toon({ color: '#ff8a1a' }), 0, -50, 0, mapG, { cast: false }); s.userData.i = i; spores.push(s); }
  const ships = []; for (let i = 0; i < 4; i++) { const g = group(0, -50, 0, mapG); add(box(0.12, 0.04, 0.04), M.wood, 0, 0.02, 0, g); add(new THREE.ConeGeometry(0.04, 0.1, 3), M.white, 0, 0.09, 0, g).scale.z = 0.2; g.userData.i = i; ships.push(g); }
  const pointer = add(cyl(0.012, 0.012, 1.1, 6), M.woodD, 0, -50, 0, scene); // Lolo's pointer stick (3D)

  // ================= COFFEE HILLS (x = 100) =================
  const farm = group(...FARM);
  for (let i = 0; i < 9; i++) { const h = add(sph(18 + R() * 10, 18, 10), i % 2 ? M.hill : M.hillFar, -40 + i * 12, -12, -45 - R() * 20, farm, { cast: false }); h.scale.y = 0.75; }
  const field = add(new THREE.PlaneGeometry(40, 30), M.dirt, 0, 0.01, -2, farm, { cast: false }); field.rotation.x = -Math.PI / 2;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) shrub(-8 + c * 2 + (r % 2) * 0.6, -1 - r * 2.2, farm);
  hut(-13, -10, 0.4, 1.0, farm); hut(12, -12, -0.4, 1.1, farm);
  const patio = add(box(6, 0.06, 4), toon({ color: '#cfc6b4' }), 9, 0.03, 4, farm, { cast: false }); const beanLayer = add(new THREE.PlaneGeometry(5.6, 3.6), M.beans, 9, 0.065, 4, farm, { cast: false }); beanLayer.rotation.x = -Math.PI / 2;
  sign(['LIPA, BATANGAS'], 2.6, 0.55, -6, 1.6, 4, 0.3, { bg: '#2f5d3a', size: 120 }, farm);
  const cloudR = group(0, 9, -4, farm); for (let k = 0; k < 7; k++) add(sph(1.6 + R(), 12, 8), toon({ color: '#9aa6b8' }), (k - 3) * 2, R(), R() * 1.5, cloudR, { cast: false }).scale.y = 0.7;
  const rain = []; for (let i = 0; i < 90; i++) { const d = add(box(0.015, 0.35, 0.015), toon({ color: '#d6eef8' }), 0, -50, 0, farm, { cast: false }); d.userData.p = [R(), R(), R()]; rain.push(d); }
  const sun = add(sph(4, 20, 14), glow('#fff2b0'), 20, 30, -80, farm, { cast: false }); sun.userData.ndSkip = true;
  const sunRays = []; for (let i = 0; i < 10; i++) { const r = add(box(0.6, 7, 0.1), glow('#ffe58a'), 0, 0, 0, sun, { cast: false }); r.rotation.z = i / 10 * Math.PI * 2; r.position.set(Math.sin(i / 10 * Math.PI * 2) * 7, Math.cos(i / 10 * Math.PI * 2) * 7, 0); r.rotation.z = -i / 10 * Math.PI * 2; r.userData.ndSkip = true; sunRays.push(r); }
  // insects (bagombong) crawling over the shrubs
  const bugM = toon({ color: '#2a2a1a' }), bugs = []; for (let i = 0; i < 30; i++) { const g = group(0, -50, 0, farm); add(sph(0.11, 8, 6), bugM, 0, 0, 0, g).scale.set(1.4, 0.7, 1); add(sph(0.05, 6, 5), bugM, 0.13, 0.02, 0, g); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) add(cyl(0.006, 0.006, 0.08, 4), bugM, (k - 1) * 0.04, -0.02, s * 0.05, g, { cast: false }).rotation.x = s * 1.2; g.userData.i = i; bugs.push(g); }
  // harvest chart (ANI) — 1889 bar vs 1891 bar
  const chart = group(4, 0, 6, farm); chart.rotation.y = -0.35; for (const s of [-1, 1]) add(cyl(0.06, 0.06, 3.2, 8), woodM, s * 1.3, 1.6, -0.05, chart);
  add(box(3.0, 2.6, 0.08), signMat(['ANI NG KAPE', '', '', ''], { w: 760, h: 660, bg: '#fbf2d0', fg: '#4a2a16', border: '#7a5434', size: 80 }), 0, 1.9, 0, chart);
  add(box(0.8, 0.3, 0.06), signMat(['1889'], { w: 320, h: 120, bg: '#4a2a16', fg: '#fbf2d0', border: '#7a5434', size: 90 }), -0.55, 0.8, 0.1, chart); add(box(0.8, 0.3, 0.06), signMat(['1891'], { w: 320, h: 120, bg: '#7e1822', fg: '#fbf2d0', border: '#7a5434', size: 90 }), 0.55, 0.8, 0.1, chart);
  const bar89 = add(box(0.6, 1.45, 0.1), toon({ color: '#7a4a2a' }), -0.55, 0.98, 0.08, chart); bar89.geometry.translate(0, 0.725, 0);
  const bar91 = add(box(0.6, 1.45, 0.1), toon({ color: '#c0392b' }), 0.55, 0.98, 0.08, chart); bar91.geometry.translate(0, 0.725, 0);
  // seedlings for the replanting (and the friars' first planting)
  const seedlings = []; for (let i = 0; i < 12; i++) { const g = group(-7 + (i % 6) * 2.4, 0, 3 + Math.floor(i / 6) * 1.6, farm); add(cyl(0.015, 0.02, 0.3, 5), M.trunk, 0, 0.15, 0, g); add(sph(0.1, 8, 6), M.leaf2, 0, 0.32, 0, g); add(cyl(0.12, 0.1, 0.06, 10), M.dirt, 0, 0.03, 0, g, { cast: false }); g.userData.i = i; seedlings.push(g); }
  const barakoSign = sign(['KAPENG BARAKO'], 3.0, 0.65, 0, 2.4, 6.5, 0, { bg: '#4a2a16', fg: '#f2d27a', size: 120 }, farm); barakoSign.visible = false;
  for (const [x, z, h] of [[-18, 2, 7], [18, 0, 6.5], [-16, -16, 7], [16, -18, 7.5]]) palm(FARM[0] + x, z, h);

  // ================= THE RICH TOWN (x = -120) =================
  const town = group(...TOWN);
  const plaza = add(new THREE.PlaneGeometry(46, 34), M.cobble, 0, 0.04, 2, town, { cast: false }); plaza.rotation.x = -Math.PI / 2;
  const ch = group(0, 0, 16, town); ch.rotation.y = Math.PI;
  add(tbox(12, 9, 14, 3), M.church, 0, 4.5, -7, ch); const roofS = new THREE.Shape(); roofS.moveTo(-6.6, 0); roofS.lineTo(6.6, 0); roofS.lineTo(0, 4); roofS.closePath(); add(new THREE.ExtrudeGeometry(roofS, { depth: 14.4, bevelEnabled: false }), M.roof, 0, 9, -14.2, ch);
  add(tbox(12.6, 12, 1.2, 3), M.church, 0, 6, 0.4, ch); add(box(2.6, 4, 0.2), M.woodD, 0, 2, 1.05, ch);
  const tower = group(8.6, 0, -1.5, ch); add(tbox(4.4, 16, 4.4, 3), M.church, 0, 8, 0, tower); add(new THREE.ConeGeometry(2.9, 3.4, 4), M.roof, 0, 17.7, 0, tower).rotation.y = Math.PI / 4;
  const mansion = (x, z, ry, col) => { const g = group(x, 0, z, town); g.rotation.y = ry; add(tbox(7, 2.8, 5.5, 2), M.church, 0, 1.4, 0, g); add(tbox(7.8, 2.6, 6.2, 2), toon({ color: col }), 0, 4.1, 0, g);
    for (let i = 0; i < 6; i++) { add(box(0.95, 1.3, 0.08), capizM, -2.9 + i * 1.16, 4.2, 3.12, g, { cast: false }); for (let k = 0; k < 3; k++) add(box(0.03, 1.3, 0.1), M.woodD, -3.35 + i * 1.16 + k * 0.32, 4.2, 3.14, g, { cast: false }); }
    add(box(7.9, 0.2, 0.6), M.woodD, 0, 5.45, 3.2, g); add(box(7.9, 0.12, 0.5), M.white, 0, 2.85, 3.3, g);
    const rf = add(new THREE.ConeGeometry(6, 2.6, 4), M.roof, 0, 6.7, 0, g); rf.rotation.y = Math.PI / 4; rf.scale.set(1.15, 1, 0.95); add(box(1.4, 2.2, 0.1), M.woodD, 0, 1.1, 2.8, g);
    for (const s of [-1, 1]) add(cyl(0.2, 0.25, 0.4, 10), toon({ color: '#e2453c' }), s * 2.2, 0.2, 3.2, g); return g; };
  mansion(-15, 6, 1.83, '#f2e2b8'); mansion(15, 6, -1.83, '#d6e4f0'); mansion(-17, 18, 2.33, '#f0d0c0'); mansion(17, 18, -2.33, '#e0f0d0');
  // gas lamps + a coffee-sack pyramid + crates from Europe
  for (const [x, z] of [[-6, 8], [6, 8]]) { const g = group(x, 0, z, town); add(cyl(0.06, 0.09, 3, 8), M.iron, 0, 1.5, 0, g); add(box(0.3, 0.4, 0.3), toon({ color: '#ffe9a0' }), 0, 3.15, 0, g); add(new THREE.ConeGeometry(0.25, 0.25, 4), M.iron, 0, 3.47, 0, g).rotation.y = Math.PI / 4; }
  const pyr = group(-4, 0, 3, town); let n = 0; for (let l = 0; l < 4; l++) for (let i = 0; i < 4 - l; i++) for (let j = 0; j < 3 - Math.min(l, 2); j++) { const s = add(sph(0.36, 12, 8), M.sack, (i - (3 - l) / 2) * 0.72, 0.3 + l * 0.55, (j - (2 - Math.min(l, 2)) / 2) * 0.72, pyr); s.scale.set(1, 0.8, 0.8); n++; }
  add(box(1.2, 0.3, 0.06), signMat(['CAFÉ DE LIPA'], { w: 640, h: 160, bg: '#4a2a16', fg: '#f2d27a', size: 100 }), 0, 0.9, 1.4, pyr);
  const crates = []; [['PARIS', 3.5, 1], ['LONDRES', 4.8, 2.2], ['MADRID', 3.9, 3.4]].forEach(([t, x, z], i) => { const g = group(x, 0, z, town); g.rotation.y = 0.3 * i; add(box(0.9, 0.7, 0.9), [woodM, woodM, woodM, woodM, new THREE.MeshToonMaterial({ gradientMap: grad, map: signTex([t], { w: 400, h: 300, bg: '#c9a55a', fg: '#4a2a16', border: '#7a5434', size: 90 }) }), woodM], 0, 0.35 + (i === 1 ? 0.7 : 0), 0, g); crates.push(g); });
  // arch: VILLA DE LIPA (raised in 1887)
  const arch = group(0, 0, -6, town); arch.rotation.y = Math.PI; for (const s of [-1, 1]) add(tbox(0.8, 5, 0.8, 1.6), M.church, s * 4, 2.5, 0, arch);
  const archSign = add(box(8.8, 1.2, 0.3), signMat(['VILLA DE LIPA · 1887'], { w: 1400, h: 200, bg: '#7e1822', fg: '#f7e3a1', size: 140 }), 0, 5.6, 0, arch); archSign.userData.base = 5.6;
  // decree scroll (unrolls)
  const scroll = group(0, -50, 0); add(cyl(0.05, 0.05, 0.7, 10), M.woodD, 0, 0.35, 0, scroll).rotation.z = Math.PI / 2;
  const paperTex = signTex(['REAL DECRETO', 'VILLA DE LIPA', '1887'], { w: 512, h: 700, bg: '#fbf2d0', fg: '#7e1822', border: '#d9a640', size: 80 });
  const paper = add(new THREE.PlaneGeometry(0.6, 0.8), toon({ map: paperTex, side: THREE.DoubleSide }), 0, -0.05, 0, scroll, { cast: false }); paper.geometry.translate(0, -0.4, 0);
  add(cyl(0.05, 0.05, 0.7, 10), M.woodD, 0, -0.85, 0, scroll).rotation.z = Math.PI / 2; const seal = add(cyl(0.08, 0.08, 0.02, 14), M.red, 0, -0.65, 0.01, scroll, { cast: false }); seal.rotation.x = Math.PI / 2;
  // the karwahe (calesa) with a horse
  const kar = group(0, 0, 0, scene); kar.visible = false;
  add(box(1.4, 0.9, 1.1), toon({ color: '#2f3d6a' }), 0, 1.25, 0, kar); add(box(1.5, 0.08, 1.2), M.gold, 0, 1.72, 0, kar); add(box(1.0, 0.5, 1.12), capizM, 0.05, 1.35, 0, kar, { cast: false });
  const roofK = add(new THREE.CylinderGeometry(0.6, 0.6, 1.3, 16, 1, false, 0, Math.PI), toon({ color: '#1d2a4a' }), 0, 1.75, 0, kar); roofK.rotation.z = Math.PI / 2; roofK.rotation.y = Math.PI / 2;
  const wheels = []; for (const s of [-1, 1]) { const w = add(new THREE.TorusGeometry(0.55, 0.05, 6, 20), M.woodD, 0, 0.6, s * 0.62, kar); const sp = group(0, 0.6, s * 0.62, kar); for (let k = 0; k < 6; k++) add(box(0.03, 1.05, 0.03), M.woodD, 0, 0, 0, sp).rotation.z = k / 6 * Math.PI; wheels.push(w, sp); }
  for (const s of [-1, 1]) add(cyl(0.025, 0.025, 2.2, 6), M.woodD, 1.6, 1.0, s * 0.35, kar).rotation.z = Math.PI / 2 + 0.15;
  const horse = group(2.4, 0, 0, kar); const hM = toon({ color: '#8a5a32' }); add(box(1.4, 0.55, 0.45), hM, 0, 1.25, 0, horse); const neck = add(box(0.35, 0.7, 0.3), hM, 0.7, 1.6, 0, horse); neck.rotation.z = -0.5; add(box(0.55, 0.28, 0.26), hM, 1.05, 1.95, 0, horse).rotation.z = 0.4; add(box(0.12, 0.6, 0.06), toon({ color: '#2a1a10' }), 0.55, 1.75, 0, horse).rotation.z = -0.5;
  const legs = []; for (const [lx, lz] of [[0.55, 0.15], [0.55, -0.15], [-0.55, 0.15], [-0.55, -0.15]]) { const l = group(lx, 1.0, lz, horse); add(box(0.12, 0.9, 0.12), hM, 0, -0.45, 0, l); legs.push(l); }
  add(box(0.5, 0.1, 0.1), toon({ color: '#2a1a10' }), -0.8, 1.35, 0, horse).rotation.z = -0.8;
  // coins raining (Bumuhos ang pera)
  const coinM = toon({ color: '#f2c24e' }), coins = []; for (let i = 0; i < 90; i++) { const c = add(cyl(0.07, 0.07, 0.015, 12), coinM, 0, -50, 0, scene, { cast: false }); c.userData.p = [R(), R(), R(), R()]; coins.push(c); }
  for (const [x, z, h] of [[-22, -2, 7], [22, -2, 6.5], [-24, 12, 7.5], [24, 13, 6.8]]) palm(TOWN[0] + x, z, h);

  // sparkles
  const spM = glow('#fff3b0'); const sparks = []; for (let i = 0; i < 30; i++) { const s = add(new THREE.OctahedronGeometry(0.03), spM, 0, -100, 0, scene, { cast: false }); s.scale.y = 2.2; sparks.push(s); }
  // steam from cups + kettle, smoke from the stove
  const steamM = toon({ color: '#f4f4f8', transparent: true, opacity: 0.8 }), steam = []; for (let i = 0; i < 14; i++) { const s = add(sph(0.05, 8, 6), steamM, 0, -100, 0, scene, { cast: false }); s.userData.i = i; steam.push(s); }

  const tmp = new THREE.Vector3();
  return {
    update(W, f) {
      const t = f / 30;
      palms.forEach((p, i) => p.children.forEach((l) => { if (l.userData.leaf != null) l.rotation.y = Math.sin(t * 1.2 + l.userData.leaf * 3 + i) * 0.08; }));
      fire.forEach((fl) => { const i = fl.userData.i; fl.scale.set(1, 0.8 + 0.5 * Math.abs(Math.sin(t * 9 + i * 2)), 1); fl.rotation.z = Math.sin(t * 7 + i) * 0.2; });
      kettle.rotation.z = Math.sin(t * 13) * 0.01;
      // shrubs: grow (0..1), sick (0..1: rust spots then brown + shrink), cherries
      const G = W.grow ?? 1, Sk = W.sick ?? 0, Rg = W.regrow ?? 0;
      shrubs.forEach((g, i) => { const u = g.userData, inFarm = g.parent === farm; const grow = inFarm ? Math.max(0.05, Math.min(1, G * 1.3 - (i % 9) * 0.04)) : 1;
        const sick = inFarm ? Math.max(0, Math.min(1, Sk * 1.4 - (i % 7) * 0.06)) : 0; const re = inFarm ? Rg : 0;
        const s = sick > 0.6 ? Math.max(0.25, 1 - (sick - 0.6) * 1.6) : 1; const sc = re > 0 ? Math.max(s, Math.min(1.25, re * 1.4)) : grow * s;
        g.scale.setScalar(sc); g.rotation.z = Math.sin(t * 1.5 + u.ph) * 0.04;
        const col = sick < 0.3 ? null : sick < 0.55 ? '#7a8a3a' : sick < 0.8 ? '#8a7a3a' : '#7a5a3a';
        u.leaves.forEach((l, k) => { l.material.color.set(re > 0.3 ? (k % 2 ? '#2f6b2e' : '#3f8a3a') : col ?? (k % 2 ? '#2f6b2e' : '#3f8a3a')); });
        u.rust.forEach((r, k) => { r.visible = sick > 0.06 + k * 0.03 && sick < 0.92 && re < 0.3; });
        u.cher.forEach((c, k) => { c.visible = (G > 0.85 || re > 0.6) && sick < 0.55 + k * 0.03; }); });
      // rain cloud + sun
      cloudR.visible = !!W.rain; rain.forEach((d) => { if (!W.rain) { d.visible = false; return; } const [p0, p1, p2] = d.userData.p, ph = (t * 1.5 + p0) % 1; d.visible = true; d.position.set((p1 - 0.5) * 14, 8.5 - ph * 8.5, -4 + (p2 - 0.5) * 6); });
      sunRays.forEach((r, i) => { r.scale.y = 0.8 + 0.3 * Math.sin(t * 3 + i); }); sun.rotation.z = t * 0.2;
      // insects crawl over shrubs
      bugs.forEach((b) => { const i = b.userData.i; if (!W.bugs) { b.visible = false; return; } const sh = shrubs.filter((g) => g.parent === farm)[(i * 7) % 54]; b.visible = i < W.bugs * 30; const a = t * (1 + (i % 3) * 0.4) + i; b.position.set(sh.position.x + Math.cos(a) * 0.4 * sh.scale.x, (0.6 + Math.sin(a * 1.3) * 0.25) * sh.scale.x, sh.position.z + Math.sin(a) * 0.4 * sh.scale.x); b.rotation.y = -a; });
      // harvest chart
      chart.visible = !!W.chart; bar91.scale.y = W.chart ? Math.max(1 / 6, 1 - (W.chart - 0) * (5 / 6)) : 1;
      seedlings.forEach((s) => { const i = s.userData.i, k = W.seed ?? 0; s.visible = k > 0 && i < k * 12; s.scale.setScalar(Math.min(1, 0.3 + (W.seedGrow ?? 0) * 2.2)); });
      barakoSign.visible = !!W.barako; if (W.barako) barakoSign.position.y = 2.4 + (1 - Math.min(1, W.barako)) * 4;
      // map: trees wilt in Java + Ceylon, arrows to Lipa, ships, spores travel
      mapTrees.forEach((g) => { const { c, k } = g.userData; const sick = k === 'lipa' ? (W.mapLipaSick ?? 0) : (W.mapSick ?? 0); c.material.color.set(sick > 0.5 ? '#8a6a3a' : sick > 0.2 ? '#c08a2a' : '#3f8a3a'); g.scale.setScalar(1 - sick * 0.6); g.rotation.z = sick * 0.8; });
      arrows.forEach((a, i) => { const k = Math.max(0, Math.min(1, (W.arrows ?? 0) * 1.5 - i * 0.12)); a.visible = k > 0; a.scale.set(1, 1, k); });
      mapPin.position.y = 0.79 + (W.pinHop ? Math.abs(Math.sin(t * 6)) * 0.08 : 0); mapPin.scale.setScalar(W.pinBig ? 1.6 : 1);
      ships.forEach((s) => { const i = s.userData.i; if (!W.ships) { s.position.y = -50; return; } const ph = (t * 0.25 + i / 4) % 1; const a = M2W(850, 200), b = M2W([200, 640, 420, 120][i], [300, 470, 120, 120][i]); s.position.set(a[0] + (b[0] - a[0]) * ph, 0.8, a[2] + (b[2] - a[2]) * ph); s.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2; });
      spores.forEach((s) => { const i = s.userData.i; if (!W.spores) { s.position.y = -50; return; } const k = Math.max(0, Math.min(1, W.spores * 1.2 - (i % 6) * 0.04)); const a = M2W(i % 2 ? 620 : 245, i % 2 ? 488 : 460), b = M2W(845, 185); s.position.set(a[0] + (b[0] - a[0]) * k + Math.sin(t * 3 + i) * 0.05, 0.85 + Math.sin(k * Math.PI) * 0.25 + (i % 3) * 0.02, a[2] + (b[2] - a[2]) * k + Math.cos(t * 2 + i) * 0.05); });
      if (W.pointer) { pointer.position.set(...W.pointer.pos); pointer.rotation.set(W.pointer.rx ?? 0, 0, W.pointer.rz ?? 1.1); } else pointer.position.y = -50;
      // town: arch sign drop-in, decree scroll, karwahe, coins
      archSign.position.y = archSign.userData.base + (W.arch == null ? 0 : (1 - Math.min(1, W.arch)) * 8); archSign.visible = W.arch == null || W.arch > 0;
      if (W.scroll) { scroll.position.set(...W.scroll.pos); scroll.rotation.y = W.scroll.ry ?? 0; paper.scale.y = Math.max(0.05, W.scroll.k); scroll.children[scroll.children.length - 2].position.y = -0.85 * W.scroll.k - 0.05 * (1 - W.scroll.k); seal.visible = W.scroll.k > 0.7; } else scroll.position.y = -50;
      if (W.kar) { kar.visible = true; kar.position.set(...W.kar.pos); kar.rotation.y = W.kar.yaw ?? 0; const sp = W.kar.roll ?? 0; wheels.forEach((w) => { w.rotation.z = -sp; }); legs.forEach((l, i) => { l.rotation.z = Math.sin(sp * 3 + i * 1.6) * 0.5 * (W.kar.moving ? 1 : 0); }); horse.position.y = W.kar.moving ? Math.abs(Math.sin(sp * 3)) * 0.06 : 0; } else kar.visible = false;
      coins.forEach((c) => { if (!W.coinRain) { c.visible = false; return; } const [p0, p1, p2, p3] = c.userData.p, C = W.coinRain, ph = (t * (0.5 + p3 * 0.4) + p0) % 1; c.visible = true; c.position.set(C[0] + (p1 - 0.5) * 12, C[1] + 7 - ph * 7.2, C[2] + (p2 - 0.5) * 8); c.rotation.set(t * 5 + p0 * 9, t * 3, p1 * 6); });
      // steam
      steam.forEach((s) => { const i = s.userData.i, ph = (t * 0.4 + i / steam.length) % 1; const src = i < 7 ? [KAP[0] - 1.0 + 0.24, 0.95, KAP[2] - 1.9] : [KAP[0] + 0.9 - 0.4 + ((i - 7) % 3) * 0.4, 0.9, KAP[2] - 1.6]; s.visible = !W.noSteam && ph < 0.85; s.position.set(src[0] + Math.sin(ph * 6 + i) * 0.04, src[1] + ph * 0.32, src[2]); s.scale.setScalar(0.35 + ph * 0.7); });
      let si = 0; for (const sp of W.sparks || []) for (let k = 0; k < 6 && si < sparks.length; k++, si++) { const s = sparks[si], a = sp.age, d = 0.05 + a * 0.5 * (sp.s || 1), an = k / 6 * Math.PI * 2 + sp.x; s.visible = a < 0.7; s.position.set(sp.x + Math.cos(an) * d, sp.y + Math.sin(an) * d, sp.z); const sc = Math.max(0, 1 - a / 0.7) * (sp.s || 1); s.scale.set(sc, sc * 2.2, sc); s.rotation.y = a * 6; }
      for (; si < sparks.length; si++) sparks[si].visible = false;
    },
  };
}
