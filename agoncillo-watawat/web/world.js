// Agoncillo world: Marcela's house in Taal (present day, x=0), the Hong Kong parlor + harbor (x=-120), Kawit 1898 (x=+120).
// Everything except the characters is inked 3D.
import * as P from './paint.js';

export const TAAL = [0, 0, 0];
export const MAPT = [-4.8, 0, -0.2];    // table map in the Taal yard
export const CASE = [5.0, 0, -1.0];     // the empty display case
export const HK = [-120, 0, 0];
export const SEWT = [HK[0] - 0.4, 0, -1.6]; // the sewing table
export const KAWIT = [120, 0, 0];
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

// the 1898 flag, painted in stages: 0 silk, 1 blue, 2 red, 3 white triangle, 4 three stars, 5 the sun with eight rays (and a face)
const FC_ = { blue: '#1f3f9a', red: '#c4202f', white: '#fbf8f0', gold: '#f2c14e', ink: '#2a1a14' };
const star = (g, x, y, r, rot = -Math.PI / 2) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); };
const flagCanvas = (st) => {
  const [c, g] = cv(1024, 512); const C = FC_; g.fillStyle = '#f3ead6'; g.fillRect(0, 0, 1024, 512); g.lineJoin = 'round';
  if (st >= 1) { g.fillStyle = C.blue; g.fillRect(0, 0, 1024, 256); }
  if (st >= 2) { g.fillStyle = C.red; g.fillRect(0, 256, 1024, 256); }
  if (st >= 1) { g.strokeStyle = C.ink; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 256); g.lineTo(1024, 256); g.stroke(); }
  if (st >= 3) { g.fillStyle = C.white; g.beginPath(); g.moveTo(0, 0); g.lineTo(443, 256); g.lineTo(0, 512); g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 7; g.stroke(); }
  if (st >= 4) for (const [x, y, rot] of [[52, 54, -0.9], [52, 458, -2.2], [378, 256, 0]]) { star(g, x, y, 32, rot); g.fillStyle = C.gold; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); }
  if (st >= 5) { const cx = 150, cy = 256;
    if (st >= 6) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(cx + Math.cos(a - 0.16) * 58, cy + Math.sin(a - 0.16) * 58); g.lineTo(cx + Math.cos(a) * 122, cy + Math.sin(a) * 122); g.lineTo(cx + Math.cos(a + 0.16) * 58, cy + Math.sin(a + 0.16) * 58); g.closePath(); g.fillStyle = C.gold; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); }
    g.beginPath(); g.arc(cx, cy, 60, 0, 7); g.fillStyle = C.gold; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke();
    g.fillStyle = C.ink; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 20, cy - 12, 6, 9, 0, 0, 7); g.fill(); }
    g.lineWidth = 5; g.beginPath(); g.arc(cx, cy + 6, 26, 0.35, Math.PI - 0.35); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.setLineDash([14, 12]); g.lineWidth = 3; g.strokeRect(14, 14, 996, 484); if (st >= 1) { g.beginPath(); g.moveTo(14, 244); g.lineTo(1010, 244); g.stroke(); } g.setLineDash([]);
  const sh = g.createLinearGradient(0, 0, 1024, 512); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.45, 'rgba(255,255,255,.12)'); sh.addColorStop(0.55, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.fillRect(0, 0, 1024, 512);
  return c;
};

export function buildWorld(THREE, scene) {
  const grad = (() => { const d = new Uint8Array([125, 125, 125, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
  const texM = (c, rx = 1, ry = 1, extra = {}) => toon({ map: P.tex(c, rx, ry), ...extra });
  const ctex = (c, aniso = 8) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  const glow = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, fog: false, ...extra });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, o = {}) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r0, r1, h, n = 16) => new THREE.CylinderGeometry(r0, r1, h, n);
  const sph = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const tbox = (w, h, d, t = 2) => { const g = box(w, h, d), uv = g.attributes.uv; const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); } return g; };
  const group = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const R = P.rng(31);
  const signTex = (lines, { w = 1024, h = 256, bg = '#2f5d3a', fg = '#fbf2d0', border = '#e2b04a', size = 120, font = 'Georgia' } = {}) => {
    const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = Array.isArray(lines) ? lines : [lines];
    L.forEach((t, i) => { let s = size; g.font = `bold ${s}px ${font}`; while (g.measureText(t).width > w - 80 && s > 10) { s -= 4; g.font = `bold ${s}px ${font}`; } g.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * size * 1.1); });
    return ctex(c, 4); };
  const woodM = toon({ color: '#7a5434' });
  const signMat = (lines, o) => [woodM, woodM, woodM, woodM, new THREE.MeshToonMaterial({ gradientMap: grad, map: signTex(lines, o) }), woodM];
  const sign = (lines, w, h, x, y, z, ry = 0, o = {}, parent = scene, post = true) => { const g = group(x, y, z, parent); g.rotation.y = ry; add(box(w, h, 0.08), signMat(lines, o), 0, 0, 0, g); if (post) for (const s of [-1, 1]) add(cyl(0.05, 0.05, y, 8), woodM, s * w * 0.42, -y / 2, -0.06, g); return g; };
  // comic pop text (TOK! TOK!) — flat, un-inked
  const popText = (text, w, h, col = '#ffd23a') => { const [c, g] = cv(512, 256); g.font = 'bold 150px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = '#2a1a14'; g.strokeText(text, 256, 132); g.fillStyle = col; g.fillText(text, 256, 132);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ctex(c, 4), transparent: true, depthWrite: false, fog: false })); m.userData.ndSkip = true; m.renderOrder = 5; scene.add(m); m.visible = false; return m; };

  // ---------- textures / materials ----------
  const capiz = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#f6efd8'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#5a3a22'; g.lineWidth = 5; for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } return c; })();
  const wallpaper = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#cfe0c4'; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 64) { g.fillStyle = '#b9cfae'; g.fillRect(x, 0, 22, 256); } g.fillStyle = '#e9d9a0'; for (let x = 43; x < 256; x += 64) for (let y = 16; y < 256; y += 48) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } return c; })();
  const rugC = (() => { const [c, g] = cv(512, 256); g.fillStyle = '#8a2a2e'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#e2b04a'; g.lineWidth = 10; g.strokeRect(18, 18, 476, 220); g.strokeStyle = '#2f3d6a'; g.lineWidth = 8; g.strokeRect(40, 40, 432, 176); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#e2b04a' : '#2f3d6a'; g.beginPath(); g.moveTo(96 + i * 64, 128); g.lineTo(128 + i * 64, 80); g.lineTo(160 + i * 64, 128); g.lineTo(128 + i * 64, 176); g.closePath(); g.fill(); } return c; })();
  const waterC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#3f86c8'; g.fillRect(0, 0, 256, 256); const r = P.rng(5); for (let i = 0; i < 70; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.35)' : 'rgba(30,70,140,.35)'; g.lineWidth = 3; const x = r() * 256, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 5, x + 22, y); g.stroke(); } return c; })();
  const M = {
    grass: texM(P.grass(6), 80, 80), dirt: texM(P.dirt(7), 20, 20), floor: texM(P.planks(11), 4, 4), wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a2f1c' }),
    cobble: texM(P.stone(7, 30, 10, 62, 48, 48), 10, 10), roof: texM(P.roof(9), 2, 2),
    palm: toon({ color: '#4f8a3a' }), palmD: toon({ color: '#3f6f2e' }), trunk: toon({ color: '#8a6440' }), hill: toon({ color: '#6f9e4a' }), hillFar: toon({ color: '#86ad6a' }), mount: toon({ color: '#7f9a8a' }),
    white: toon({ color: '#fbf7ee' }), red: toon({ color: '#c4202f' }), gold: toon({ color: '#e2b04a' }), iron: toon({ color: '#3a3a40' }), church: texM(P.stone(15, 38, 22, 70, 80, 48), 1, 1),
    capiz: texM(capiz, 1, 1), wall: texM(wallpaper, 3, 2), rug: toon({ map: ctex(rugC) }), water: texM(waterC, 60, 40), leaf: toon({ color: '#2f6b2e' }), leaf2: toon({ color: '#3f8a3a' }),
    dark: toon({ color: '#2a1e18' }), glass: new THREE.MeshBasicMaterial({ color: '#cfe8f2', transparent: true, opacity: 0.22, depthWrite: false }),
  };
  for (const m of [M.dirt, M.cobble, M.rug, M.water]) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; }
  const FT = [0, 1, 2, 3, 4, 5, 6].map((s) => ctex(flagCanvas(s)));

  // a waving cloth flag: hoist edge at local x=0 (top at y=0), extends +x; deformed per frame
  const makeFlag = (w, h, parent, opts = {}) => {
    const geo = new THREE.PlaneGeometry(w, h, 24, 12); geo.translate(w / 2, -h / 2, 0); const base = geo.attributes.position.array.slice();
    const mat = toon({ map: FT[6], side: THREE.DoubleSide, ...(opts.mat || {}) }); const m = add(geo, mat, 0, 0, 0, parent, { cast: opts.cast ?? true });
    return { m, geo, base, w, h, amp: opts.amp ?? 0.12, sp: opts.sp ?? 5, ph: R() * 6 }; };
  const waveFlag = (F, t) => { const p = F.geo.attributes.position.array, b = F.base, A = F.amp;
    for (let i = 0; i < p.length; i += 3) { const u = b[i] / F.w, v = -b[i + 1] / F.h; p[i] = b[i] - A * 0.025 * u * u * F.w; p[i + 1] = b[i + 1] - A * 0.1 * u * Math.sin(u * 5 - t * F.sp * 0.7 + F.ph) * F.h;
      p[i + 2] = A * F.w * 0.25 * u * Math.sin(u * 7 - t * F.sp + F.ph + v * 1.2); }
    F.geo.attributes.position.needsUpdate = true; F.geo.computeVertexNormals(); };

  // ---------- ground + far hills + mountains ----------
  const ground = add(new THREE.PlaneGeometry(1200, 1200), M.grass, 0, -0.03, 0, scene, { cast: false }); ground.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, d = 260 + R() * 120; const h = add(sph(50 + R() * 50, 18, 10), i % 2 ? M.hill : M.hillFar, Math.cos(a) * d, -18, Math.sin(a) * d, scene, { cast: false }); h.scale.y = 0.6 + R() * 0.3; }
  for (const [x, z, s] of [[-60, -330, 1.3], [80, -360, 1.0], [220, -300, 1.1], [-250, -280, 0.9]]) { const g = group(x, -5, z); add(new THREE.ConeGeometry(120 * s, 150 * s, 8), M.mount, 0, 75 * s, 0, g, { cast: false }); }
  const palms = [];
  const palm = (x, z, h = 6, y = 0) => { const g = group(x, y, z); const t = add(cyl(0.14, 0.22, h, 8), M.trunk, 0, h / 2, 0, g); t.rotation.z = 0.06 * (R() - 0.5) * 4; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, l = add(new THREE.ConeGeometry(0.32, 2.8, 5), i % 2 ? M.palm : M.palmD, Math.cos(a) * 1.0, h + 0.05, Math.sin(a) * 1.0, g); l.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); l.scale.z = 0.28; l.userData.leaf = a; } palms.push(g); return g; };
  const trees = [];
  const tree = (x, z, s = 1) => { const g = group(x, 0, z); add(cyl(0.22 * s, 0.32 * s, 3 * s, 8), M.trunk, 0, 1.5 * s, 0, g); for (let k = 0; k < 5; k++) add(sph((1.5 + R() * 0.6) * s, 12, 9), k % 2 ? M.leaf : M.leaf2, (R() - 0.5) * 2.4 * s, (3.4 + R() * 1.2) * s, (R() - 0.5) * 2 * s, g).scale.y = 0.75; g.userData.ph = R() * 6; trees.push(g); return g; };
  // a bahay na bato: stone ground floor, wooden upper floor with capiz windows, hip roof; optional balcony window in the middle
  const bahay = (x, z, ry, o = {}, parent = scene) => { const g = group(x, 0, z, parent); g.rotation.y = ry; const W = o.w ?? 11, D = o.d ?? 7, H1 = o.h1 ?? 3.2, H2 = o.h2 ?? 3.0, up = toon({ color: o.col ?? '#e9dcc0' });
    add(tbox(W, H1, D, 2), M.church, 0, H1 / 2, 0, g); add(tbox(W + 1, H2, D + 0.6, 2), up, 0, H1 + H2 / 2, 0, g);
    const fz = (D + 0.6) / 2 + 0.02, n = Math.max(3, Math.round(W / 1.6)); const balc = o.balcony;
    for (let i = 0; i < n; i++) { const wx = -(W + 1) / 2 + (i + 0.5) * (W + 1) / n; if (balc && Math.abs(wx) < 1.1) continue; add(box((W + 1) / n - 0.35, 1.5, 0.06), M.capiz, wx, H1 + H2 * 0.5, fz, g, { cast: false }); add(box((W + 1) / n - 0.2, 0.12, 0.12), M.woodD, wx, H1 + H2 * 0.5 - 0.8, fz + 0.04, g); }
    add(box(W + 1.1, 0.2, 0.3), M.woodD, 0, H1 + 0.05, fz - 0.05, g); add(box(W + 1.1, 0.2, 0.3), M.woodD, 0, H1 + H2 - 0.1, fz - 0.05, g);
    const rf = add(new THREE.ConeGeometry(1, o.rh ?? 2.6, 4), M.roof, 0, H1 + H2 + (o.rh ?? 2.6) / 2, 0, g); rf.rotation.y = Math.PI / 4; rf.scale.set((W + 1.6) / Math.SQRT2, 1, (D + 1.2) / Math.SQRT2);
    add(box(2.0, 2.5, 0.1), M.woodD, 0, 1.25, D / 2 + 0.02, g); for (const s of [-1, 1]) { add(box(1.0, 1.2, 0.06), M.dark, s * W * 0.3, 1.7, D / 2 + 0.02, g); for (let k = 0; k < 4; k++) add(cyl(0.025, 0.025, 1.2, 5), M.iron, s * W * 0.3 - 0.38 + k * 0.25, 1.7, D / 2 + 0.07, g); }
    if (balc) { add(box(1.7, 2.3, 0.05), M.dark, 0, H1 + 1.4, fz, g, { cast: false }); for (const s of [-1, 1]) add(box(0.14, 2.4, 0.16), M.woodD, s * 0.9, H1 + 1.4, fz + 0.03, g); add(box(1.95, 0.16, 0.16), M.woodD, 0, H1 + 2.6, fz + 0.03, g);
      const b = group(0, H1, fz, g); add(box(2.6, 0.12, 0.9), M.woodD, 0, 0.0, 0.42, b); add(box(2.6, 0.08, 0.08), M.woodD, 0, 0.92, 0.84, b); for (let k = 0; k <= 12; k++) add(cyl(0.025, 0.03, 0.86, 6), M.white, -1.26 + k * 0.21, 0.46, 0.84, b); for (const s of [-1, 1]) add(box(0.08, 0.86, 0.85), M.woodD, s * 1.28, 0.46, 0.42, b); }
    return g; };
  const churchB = (x, z, ry, s = 1) => { const ch = group(x, 0, z); ch.rotation.y = ry; ch.scale.setScalar(s);
    add(tbox(12, 9, 14, 3), M.church, 0, 4.5, -7, ch); const roofS = new THREE.Shape(); roofS.moveTo(-6.6, 0); roofS.lineTo(6.6, 0); roofS.lineTo(0, 4); roofS.closePath(); add(new THREE.ExtrudeGeometry(roofS, { depth: 14.4, bevelEnabled: false }), M.roof, 0, 9, -14.2, ch);
    add(tbox(12.6, 12, 1.2, 3), M.church, 0, 6, 0.4, ch); add(box(2.6, 4, 0.2), M.woodD, 0, 2, 1.05, ch);
    for (const sx of [-8.6, 8.6]) { const tw = group(sx, 0, -1.5, ch); add(tbox(4.4, 16, 4.4, 3), M.church, 0, 8, 0, tw); add(new THREE.ConeGeometry(2.9, 3.4, 4), M.roof, 0, 17.7, 0, tw).rotation.y = Math.PI / 4; } return ch; };

  // ================= TAAL, PRESENT DAY: Marcela's house =================
  const taal = group(...TAAL);
  const street = add(new THREE.PlaneGeometry(44, 26), M.cobble, 0, 0.02, 2, taal, { cast: false }); street.rotation.x = -Math.PI / 2;
  bahay(0, -7.5, 0, { w: 11, d: 7, h1: 3.2, h2: 3.0, col: '#efe0bf', balcony: true }, taal);
  sign(['BAHAY NI', 'MARCELA AGONCILLO'], 2.3, 0.72, -2.9, 1.5, -2.7, 0.18, { h: 330, bg: '#1f3f7a', fg: '#fbf2d0', size: 110 }, taal);
  bahay(-14.5, -7.5, 0.25, { w: 8, d: 6, col: '#e8d2b0' }, taal); bahay(14.5, -7.5, -0.25, { w: 8, d: 6, col: '#d6e2e8' }, taal);
  churchB(12, -46, -0.2, 1.3);
  tree(-10.5, -4.5, 1.1); tree(10.2, -3.8, 1.0);
  for (const [x, z, h] of [[-8, -12, 7], [8.5, -12.5, 6.5], [-18, 1, 7.2], [18, -1, 6.8], [-4, -15, 7.5], [4, -16, 7]]) palm(x, z, h);
  // modern things (hidden in the 1859 flashback)
  const modern = group(0, 0, 0, taal);
  const pole = group(2.6, 0, -2.9, modern); add(cyl(0.05, 0.07, 7.3, 10), M.white, 0, 3.65, 0, pole); add(sph(0.11, 12, 8), M.gold, 0, 7.36, 0, pole); add(cyl(0.35, 0.45, 0.3, 12), M.church, 0, 0.15, 0, pole);
  const poleFlag = makeFlag(2.0, 1.0, group(0.05, 7.2, 0, pole), { amp: 0.14, sp: 5 });
  const lamps = []; for (const [x, z] of [[-6.8, -2.4], [7.4, -2.6]]) { const g = group(x, 0, z, modern); add(cyl(0.06, 0.09, 3.2, 8), M.iron, 0, 1.6, 0, g); const l = add(box(0.3, 0.42, 0.3), toon({ color: '#ffe9a0' }), 0, 3.35, 0, g); add(new THREE.ConeGeometry(0.26, 0.25, 4), M.iron, 0, 3.68, 0, g).rotation.y = Math.PI / 4; lamps.push(l); }
  const lampOn = glow('#ffe58a'), lampOff = lamps[0].material;
  // the table map of Luzon with the eight provinces
  const PROV = [['MAYNILA', 120.98, 14.6, 18], ['CAVITE', 120.86, 14.3, 26], ['BULACAN', 120.95, 14.93, 28], ['PAMPANGA', 120.62, 15.06, 30], ['NUEVA ECIJA', 121.0, 15.6, 40], ['BATAAN', 120.45, 14.66, 22], ['LAGUNA', 121.38, 14.18, 28], ['BATANGAS', 121.05, 13.86, 36]];
  const LL = (lon, lat) => [(lon - 118.9) * 243.8, (16.2 - lat) * 243.6];
  const mapCanvas = (lit, bat) => { const [c, g] = cv(1024, 682); g.fillStyle = '#4f9bd0'; g.fillRect(0, 0, 1024, 682); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 682); g.stroke(); } for (let y = 0; y < 682; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
    const poly = (pts, fill, st = '#8a6a3a', lw = 5) => { g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = LL(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = st; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); };
    poly([[119.75, 16.5], [119.9, 16.4], [119.95, 16.0], [119.92, 15.6], [120.0, 15.2], [120.08, 14.85], [120.25, 14.8], [120.35, 14.6], [120.48, 14.42], [120.6, 14.55], [120.62, 14.75], [120.75, 14.8], [120.9, 14.75], [120.97, 14.6], [120.98, 14.5], [120.9, 14.48], [120.8, 14.42], [120.7, 14.38], [120.6, 14.3], [120.6, 14.2], [120.62, 14.05], [120.65, 13.9], [120.62, 13.8], [120.72, 13.72], [120.95, 13.72], [121.05, 13.6], [121.2, 13.62], [121.4, 13.78], [121.6, 13.88], [121.8, 13.95], [122.0, 13.85], [122.3, 13.6], [122.5, 13.3], [122.75, 13.3], [122.7, 13.6], [122.6, 14.0], [122.2, 14.1], [121.9, 14.5], [121.65, 14.75], [121.55, 15.2], [121.6, 15.75], [121.95, 16.1], [122.2, 16.5]], '#d9c78a');
    poly([[120.3, 13.25], [120.5, 13.5], [120.9, 13.5], [121.2, 13.4], [121.3, 13.2]], '#d9c78a');
    poly([[121.88, 14.72], [122.02, 14.8], [122.05, 14.92], [121.92, 14.95]], '#d9c78a');
    poly([[121.03, 14.48], [121.2, 14.52], [121.42, 14.47], [121.48, 14.3], [121.36, 14.2], [121.22, 14.3], [121.1, 14.24], [121.05, 14.36]], '#4f9bd0', '#3a78b0', 4);
    poly([[120.92, 14.05], [121.06, 14.1], [121.1, 13.98], [121.0, 13.93], [120.93, 13.97]], '#4f9bd0', '#3a78b0', 4);
    PROV.forEach(([n, lo, la, r], i) => { const [x, y] = LL(lo, la); const on = i < lit || (i === 7 && bat); g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, rr = r * (0.82 + 0.18 * Math.sin(k * 2.3 + i)); g.lineTo(x + Math.cos(a) * rr * 1.15, y + Math.sin(a) * rr); } g.closePath();
      g.fillStyle = on ? (i === 7 && bat ? '#ff6a3a' : '#f2c14e') : 'rgba(255,255,255,.18)'; g.fill(); g.strokeStyle = on ? '#7a3a10' : 'rgba(90,60,30,.55)'; g.lineWidth = on ? 5 : 3; g.setLineDash(on ? [] : [8, 6]); g.stroke(); g.setLineDash([]);
      const big = i === 7 && bat; g.font = `bold ${big ? 34 : 22}px Georgia`; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = 'rgba(255,250,235,.95)'; const ty = y + (i === 0 ? -24 : i === 5 ? -30 : r + 20); const tx = x + (i === 0 ? 56 : i === 5 ? -30 : 0);
      g.strokeText(n, tx, ty); g.fillStyle = big ? '#a01818' : '#3a2410'; g.fillText(n, tx, ty); });
    g.fillStyle = '#2a4a7a'; g.font = 'italic bold 30px Georgia'; g.textAlign = 'left'; g.fillText('LUZON · 1896', 40, 660);
    return ctex(c); };
  const MAPTX = []; for (let i = 0; i <= 8; i++) MAPTX.push(mapCanvas(i, false)); MAPTX.push(mapCanvas(7, true));
  const mapG = group(...MAPT, modern); add(box(3.2, 0.08, 2.14), M.wood, 0, 0.74, 0, mapG); for (const [lx, lz] of [[-1.5, -0.95], [1.5, -0.95], [-1.5, 0.95], [1.5, 0.95]]) add(box(0.08, 0.74, 0.08), M.woodD, lx, 0.37, lz, mapG);
  const mapTop = add(new THREE.PlaneGeometry(3.0, 2.0), toon({ map: MAPTX[0] }), 0, 0.785, 0, mapG, { cast: false }); mapTop.rotation.x = -Math.PI / 2;
  const M2W = (lon, lat) => { const [u, v] = LL(lon, lat); return [(u / 1024 - 0.5) * 3.0, 0.79, (v / 682 - 0.5) * 2.0]; };
  const batPin = group(...M2W(121.05, 13.86), mapG); add(new THREE.ConeGeometry(0.04, 0.18, 10), M.red, 0, 0.09, 0, batPin).rotation.x = Math.PI; add(sph(0.06, 10, 8), M.red, 0, 0.22, 0, batPin);
  // the sun emblem behind the map: eight rays that light up one by one
  const sunE = group(MAPT[0], 0, MAPT[2] - 2.4, modern); add(cyl(0.05, 0.06, 2.0, 8), M.woodD, 0, 1.0, 0, sunE);
  const sunFaceC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#f2c14e'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#2a1a14'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(128 + s * 40, 108, 12, 18, 0, 0, 7); g.fill(); } g.lineWidth = 12; g.strokeStyle = '#2a1a14'; g.beginPath(); g.arc(128, 136, 50, 0.4, Math.PI - 0.4); g.stroke(); return c; })();
  const disc = add(cyl(0.42, 0.42, 0.08, 28), [toon({ color: '#e2b04a' }), toon({ map: ctex(sunFaceC) }), toon({ color: '#e2b04a' })], 0, 2.4, 0, sunE); disc.rotation.x = Math.PI / 2;
  const rayDim = toon({ color: '#9a8a6a' }), rayLit = glow('#ffd23a'), rayBat = glow('#ff7a3a'), rays = [];
  for (let i = 0; i < 8; i++) { const a = Math.PI / 2 - i * Math.PI / 4; const r = add(new THREE.ConeGeometry(0.13, 0.62, 4), rayDim, Math.cos(a) * 0.78, 2.4 + Math.sin(a) * 0.78, 0, sunE); r.rotation.z = a - Math.PI / 2; r.scale.z = 0.35; rays.push(r); }
  // the empty display case
  const caseG = group(...CASE, modern); add(box(1.2, 0.95, 0.8), M.church, 0, 0.475, 0, caseG); add(box(1.3, 0.08, 0.9), M.woodD, 0, 0.99, 0, caseG);
  add(box(1.1, 0.9, 0.7), M.glass, 0, 1.48, 0, caseG, { cast: false }).userData.ndSkip = true; for (const [x, z] of [[-0.55, -0.35], [0.55, -0.35], [-0.55, 0.35], [0.55, 0.35]]) add(box(0.04, 0.92, 0.04), M.gold, x, 1.48, z, caseG); for (const y of [1.03, 1.93]) for (const z of [-0.35, 0.35]) add(box(1.12, 0.04, 0.04), M.gold, 0, y, z, caseG); for (const y of [1.03, 1.93]) for (const x of [-0.55, 0.55]) add(box(0.04, 0.04, 0.72), M.gold, x, y, 0, caseG);
  add(box(0.7, 0.04, 0.4), toon({ color: '#7e1822' }), 0, 1.06, 0, caseG); add(box(0.9, 0.22, 0.04), signMat(['ORIHINAL NA WATAWAT'], { w: 640, h: 160, bg: '#fbf2d0', fg: '#4a2a16', border: '#7a5434', size: 70 }), 0, 0.62, 0.42, caseG);
  const qm = group(0, 2.5, 0, caseG); const qMat = toon({ color: '#f2c14e' }); const arc = add(new THREE.TorusGeometry(0.22, 0.07, 8, 20, Math.PI * 1.35), qMat, 0, 0.18, 0, qm); arc.rotation.z = -0.7; add(cyl(0.07, 0.07, 0.2, 10), qMat, 0, -0.12, 0, qm); add(sph(0.08, 10, 8), qMat, 0, -0.38, 0, qm); qm.visible = false;
  const ghostG = group(0, 0, 0, scene); const ghost = makeFlag(1.3, 0.65, ghostG, { amp: 0.2, sp: 6, mat: { transparent: true, opacity: 0.9 }, cast: false }); ghostG.visible = false;
  // name sign for the 1859 flashback + Marcela's balcony flag (the ending)
  const nameSign = group(0, 2.6, -2.4, taal); add(box(1.7, 0.78, 0.08), signMat(['MARCELA', 'AGONCILLO'], { w: 800, h: 368, bg: '#7e1822', fg: '#f7e3a1', size: 120 }), 0, 0, 0, nameSign); for (const s of [-1, 1]) add(cyl(0.012, 0.012, 3, 4), M.dark, s * 0.7, 1.9, 0, nameSign, { cast: false });
  const yearSign = group(0.55, 1.45, -2.7, taal); add(cyl(0.36, 0.36, 0.08, 28), [M.gold, toon({ map: signTex(['1859'], { w: 512, h: 512, bg: '#e2b04a', fg: '#4a2a16', border: '#7a5434', size: 190 }) }), M.gold], 0, 0, 0, yearSign).rotation.set(Math.PI / 2, Math.PI / 2, 0);
  const placeSign = group(-0.2, 2.9, -1.3, taal); add(box(1.9, 0.48, 0.08), signMat(['TAAL, BATANGAS'], { w: 1024, h: 256, bg: '#1f3f7a', fg: '#fbf2d0', size: 120 }), 0, 0, 0, placeSign);
  const balcG = group(0.62, 4.75, -3.35, taal); add(cyl(0.02, 0.02, 1.5, 6), M.woodD, 0, 0.1, 0, balcG); const balcFlag = makeFlag(1.0, 0.5, group(0.02, 0.8, 0, balcG), { amp: 0.16, sp: 6 });

  // ================= HONG KONG 1898: the parlor + the harbor =================
  const hk = group(...HK);
  add(box(12, 0.08, 10), M.floor, 0, -0.02, 0.5, hk, { cast: false });
  const rug = add(new THREE.PlaneGeometry(5.2, 3.0), M.rug, -0.4, 0.025, -1.2, hk, { cast: false }); rug.rotation.x = -Math.PI / 2;
  const WZ = -4.5, wall = (w, h, x, y) => add(box(w, h, 0.2), M.wall, x, y, WZ, hk);
  wall(3.4, 5, -4.3, 2.5); wall(3.6, 1.0, -0.8, 0.5); wall(3.6, 1.6, -0.8, 4.2); wall(1.2, 5, 1.6, 2.5); wall(1.2, 2.5, 2.8, 3.75); wall(2.6, 5, 4.7, 2.5);
  for (const s of [-1, 1]) add(box(0.2, 5, 10.5), M.wall, s * 6, 2.5, 0.75, hk);
  for (const [x0, x1] of [[-6, 2.2], [3.4, 6]]) { add(box(x1 - x0, 1.0, 0.06), M.woodD, (x0 + x1) / 2, 0.5, WZ + 0.13, hk); add(box(x1 - x0, 0.1, 0.1), M.wood, (x0 + x1) / 2, 1.02, WZ + 0.15, hk); }
  add(box(12, 0.18, 0.12), M.wood, 0, 4.9, WZ + 0.15, hk);
  for (const x of [-2.6, 1.0]) add(box(0.14, 2.6, 0.26), M.woodD, x, 2.2, WZ, hk); for (const y of [1.0, 3.4]) add(box(3.75, 0.14, 0.3), M.woodD, -0.8, y, WZ, hk); add(box(0.06, 2.4, 0.08), M.woodD, -0.8, 2.2, WZ, hk); add(box(3.6, 0.06, 0.08), M.woodD, -0.8, 2.6, WZ, hk);
  const curtains = []; for (const s of [-1, 1]) { const c = group(-0.8 + s * 1.95, 3.7, WZ + 0.25, hk); add(box(0.5, 3.4, 0.08), toon({ color: '#8a2a2e' }), 0, -1.7, 0, c); add(sph(0.1, 8, 6), M.gold, 0, 0, 0, c); curtains.push(c); }
  add(cyl(0.04, 0.04, 4.8, 8), M.gold, -0.8, 3.75, WZ + 0.28, hk).rotation.z = Math.PI / 2;
  // door (hinged at x=3.4, opens into the room)
  const doorG = group(3.4, 0, WZ, hk); add(box(1.2, 2.5, 0.08), M.woodD, -0.6, 1.25, 0, doorG); add(sph(0.05, 8, 6), M.gold, -1.05, 1.2, 0.06, doorG); for (const y of [0.7, 1.8]) add(box(0.8, 0.6, 0.02), M.wood, -0.6, y, 0.05, doorG);
  add(box(0.14, 2.6, 0.26), M.woodD, 2.2, 1.3, WZ, hk); add(box(1.4, 0.14, 0.26), M.woodD, 2.8, 2.55, WZ, hk);
  const tok = [popText('TOK!', 0.9, 0.45), popText('TOK!', 0.8, 0.4)];
  // furniture: sofa, side table + oil lamp, pendulum clock, frames, calendar, the sewing table
  const sofa = group(-4.3, 0, -3.6, hk); add(box(2.4, 0.45, 0.8), toon({ color: '#2f5d3a' }), 0, 0.45, 0, sofa); add(box(2.4, 0.8, 0.2), toon({ color: '#2f5d3a' }), 0, 0.9, -0.35, sofa); for (const s of [-1, 1]) add(box(0.2, 0.6, 0.8), M.woodD, s * 1.2, 0.6, 0, sofa);
  const side = group(4.6, 0, -3.7, hk); add(cyl(0.35, 0.35, 0.05, 16), M.woodD, 0, 0.8, 0, side); add(cyl(0.05, 0.08, 0.8, 8), M.woodD, 0, 0.4, 0, side); add(cyl(0.1, 0.12, 0.25, 12), toon({ color: '#c9a55a' }), 0, 0.95, 0, side); add(sph(0.13, 12, 10), toon({ color: '#f6efd8', transparent: true, opacity: 0.85 }), 0, 1.18, 0, side); const lampFl = add(sph(0.05, 8, 6), glow('#ffcf6a'), 0, 1.16, 0, side, { cast: false });
  const clock = group(5.0, 0, WZ + 0.2, hk); add(box(0.6, 2.2, 0.35), M.woodD, 0, 1.1, 0, clock); add(cyl(0.22, 0.22, 0.04, 20), M.white, 0, 1.75, 0.18, clock).rotation.x = Math.PI / 2; const hand1 = add(box(0.02, 0.16, 0.02), M.dark, 0, 1.75, 0.21, clock); const pend = group(0, 1.45, 0.19, clock); add(cyl(0.008, 0.008, 0.6, 4), M.gold, 0, -0.3, 0, pend); add(cyl(0.07, 0.07, 0.02, 14), M.gold, 0, -0.62, 0, pend).rotation.x = Math.PI / 2; add(box(0.42, 0.8, 0.02), M.dark, 0, 0.95, 0.17, clock, { cast: false });
  const frame = (x, y, w, h, col) => { add(box(w + 0.12, h + 0.12, 0.05), M.gold, x, y, WZ + 0.12, hk); add(box(w, h, 0.02), toon({ color: col }), x, y, WZ + 0.15, hk); };
  frame(-5.3, 3.1, 0.6, 0.8, '#6a8ab0'); frame(4.6, 3.0, 0.8, 0.6, '#8aa86a');
  const calC = (st) => { const [c, g] = cv(256, 320); g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#7e1822'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#fbf2d0'; g.font = 'bold 54px Georgia'; g.textAlign = 'center'; g.fillText(st === 0 ? 'MAYO' : 'ARAW', 128, 60);
    g.fillStyle = '#2a1a14'; g.font = `bold ${st === 0 ? 92 : 170}px Georgia`; g.fillText(st === 0 ? '1898' : String(st), 128, st === 0 ? 220 : 260); g.strokeStyle = '#2a1a14'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 312); return ctex(c, 4); };
  const CALT = [0, 1, 2, 3, 4, 5].map(calC);
  const cal = add(box(0.6, 0.75, 0.03), [M.white, M.white, M.white, M.white, toon({ map: CALT[0] }), M.white], 1.75, 2.3, WZ + 0.13, hk); frame(-4.0, 2.6, 0.9, 0.6, '#c9a06a');
  const sew = group(SEWT[0] - HK[0], 0, SEWT[2], hk); add(box(2.4, 0.07, 1.2), M.wood, 0, 0.78, 0, sew); for (const [lx, lz] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) add(box(0.08, 0.78, 0.08), M.woodD, lx, 0.39, lz, sew);
  const bast = group(0, 0.98, 0.0, sew); bast.rotation.x = -Math.PI / 2 + 0.6; for (const s of [-1, 1]) { add(box(1.5, 0.05, 0.05), M.wood, 0, s * 0.37, 0.0, bast); add(box(0.05, 0.8, 0.05), M.wood, s * 0.73, 0, 0, bast); }
  for (const s of [-1, 1]) add(box(0.06, 0.24, 0.06), M.woodD, s * 0.7, 0.9, -0.15, sew);
  const sewFlag = add(new THREE.PlaneGeometry(1.36, 0.68), toon({ map: FT[0], side: THREE.DoubleSide }), 0, 0, 0.015, bast, { cast: false });
  ['#1f3f9a', '#c4202f', '#fbf8f0', '#f2c14e'].forEach((col, i) => add(cyl(0.045, 0.045, 0.1, 12), toon({ color: col }), -1.0 + i * 0.12, 0.865, 0.38, sew));
  const scis = group(0.85, 0.82, 0.42, sew); for (const s of [-1, 1]) add(box(0.2, 0.01, 0.02), M.iron, 0, 0, 0, scis).rotation.y = s * 0.3;
  const candle = group(0.95, 0.815, 0.0, sew); add(cyl(0.09, 0.1, 0.03, 12), M.gold, 0, 0.0, 0, candle); const wax = add(cyl(0.035, 0.035, 0.3, 10), M.white, 0, 0.15, 0, candle); const flame = add(new THREE.ConeGeometry(0.03, 0.09, 8), glow('#ffb02a'), 0, 0.35, 0, candle, { cast: false });
  const needle = group(0, 0, 0, bast); add(cyl(0.004, 0.004, 0.14, 4), toon({ color: '#dfe4ea' }), 0, 0, 0, needle).rotation.x = Math.PI / 2; const thread = add(cyl(0.003, 0.003, 0.3, 4), toon({ color: '#c4202f' }), 0, 0, 0.12, needle, { cast: false }); thread.rotation.x = 0.4;
  const liftG = group(SEWT[0] - HK[0] - 0.7, 0, SEWT[2] - 0.2, hk); const liftFlag = makeFlag(1.4, 0.7, liftG, { amp: 0.16, sp: 5.5 }); liftG.visible = false;
  const hkSign = group(-0.8, 3.4, WZ + 0.6, hk); add(box(2.4, 0.6, 0.08), signMat(['HONG KONG · 1898'], { w: 1024, h: 256, bg: '#7e1822', fg: '#f7e3a1', size: 120 }), 0, 0, 0, hkSign); for (const s of [-1, 1]) add(cyl(0.012, 0.012, 3, 4), M.dark, s * 1.0, 1.8, 0, hkSign, { cast: false });
  // outside: quay, harbor, junks, the steamship, Kowloon across the water
  const quay = add(new THREE.PlaneGeometry(120, 5.0), M.cobble, 0, 0.02, -7.0, hk, { cast: false }); quay.rotation.x = -Math.PI / 2;
  add(box(120, 0.6, 0.4), M.church, 0, 0.0, -9.3, hk);
  const water = add(new THREE.PlaneGeometry(260, 250), M.water, -50, 0.0, -134.5, hk, { cast: false }); water.rotation.x = -Math.PI / 2;
  for (const [x, w, h, col] of [[-14, 4, 4, '#e6dcc8'], [-9, 3, 4.5, '#f2ece0'], [10.5, 3, 3.8, '#d6c6b0'], [15, 3.5, 5.0, '#f0e6d6']]) { const b = group(x, 0, -6.5, hk); add(box(w, h, 2.5), toon({ color: col }), 0, h / 2, 0, b); add(new THREE.ConeGeometry(w * 0.75, 1.0, 4), M.roof, 0, h + 0.5, 0, b).rotation.y = Math.PI / 4; }
  for (let i = 0; i < 16; i++) { const x = -70 + i * 9 + R() * 4, h = 2 + R() * 4; add(box(3 + R() * 3, h, 3), toon({ color: ['#f2ece0', '#e9d2b0', '#d6e2e8', '#f0d6c0'][i % 4] }), x, h / 2, -96 - R() * 4, hk, { cast: false }); }
  for (let i = 0; i < 7; i++) { const h = add(sph(18 + R() * 12, 16, 10), i % 2 ? M.hill : M.hillFar, -60 + i * 20, -8, -120 - R() * 15, hk, { cast: false }); h.scale.y = 0.85; }
  const junkSail = toon({ color: '#b5532e', side: THREE.DoubleSide }), junks = [];
  for (let i = 0; i < 6; i++) { const g = group(0, 0, 0, hk); add(box(3.2, 0.6, 1.0), toon({ color: '#5a3a22' }), 0, 0.3, 0, g); add(box(0.9, 0.5, 1.0), toon({ color: '#5a3a22' }), 1.3, 0.7, 0, g);
    for (const [mx, mh] of [[-0.6, 3.2], [0.7, 2.4]]) { add(cyl(0.04, 0.05, mh, 6), M.woodD, mx, 0.6 + mh / 2, 0, g); const s = new THREE.Shape(); s.moveTo(-0.8, 0); s.lineTo(0.8, 0.1); s.lineTo(0.6, mh * 0.85); s.lineTo(-0.7, mh * 0.75); s.closePath(); add(new THREE.ShapeGeometry(s), junkSail, mx, 0.9, 0.06, g); for (let k = 1; k < 5; k++) add(box(1.5, 0.03, 0.03), M.woodD, mx, 0.9 + k * mh * 0.17, 0.08, g, { cast: false }); }
    g.userData = { x0: -40 + i * 16 + R() * 6, z: -18 - (i % 3) * 9 - R() * 4, sp: 0.3 + R() * 0.3, ph: R() * 6 }; junks.push(g); }
  const ship = group(0, 0, -26, hk); ship.visible = false;
  { const hullS = new THREE.Shape(); hullS.moveTo(-4.5, 1.2); hullS.lineTo(4.2, 1.2); hullS.lineTo(5.2, 1.6); hullS.lineTo(4.4, 0); hullS.lineTo(-4.2, 0); hullS.closePath(); const hg = new THREE.ExtrudeGeometry(hullS, { depth: 2.2, bevelEnabled: false }); hg.translate(0, -0.3, -1.1); add(hg, toon({ color: '#2a2428' }), 0, 0, 0, ship);
    add(box(8.6, 0.12, 2.1), toon({ color: '#c9a55a' }), 0, 0.95, 0, ship); add(box(9.0, 0.16, 2.24), toon({ color: '#c4202f' }), -0.1, 0.0, 0, ship, { cast: false });
    add(box(3.0, 1.0, 1.6), M.white, 0.6, 1.5, 0, ship); add(box(1.4, 0.7, 1.3), M.white, 0.9, 2.35, 0, ship); add(cyl(0.32, 0.36, 2.2, 14), toon({ color: '#d6a02a' }), -0.6, 2.6, 0, ship); add(cyl(0.34, 0.34, 0.3, 14), M.dark, -0.6, 3.75, 0, ship);
    for (const mx of [-3.0, 3.2]) add(cyl(0.05, 0.06, 4.2, 6), M.woodD, mx, 3.0, 0, ship); for (let k = -3; k <= 3; k++) add(cyl(0.02, 0.02, 0.6, 4), M.white, k * 1.2, 1.3, 1.0, ship); add(box(8.4, 0.04, 0.04), M.white, 0, 1.6, 1.0, ship); }
  const smoke = []; for (let i = 0; i < 10; i++) { const s = add(sph(0.35, 10, 8), toon({ color: '#d8d6d2', transparent: true, opacity: 0.85 }), 0, -50, 0, scene, { cast: false }); s.userData.i = i; smoke.push(s); }

  // ================= KAWIT 1898: the Aguinaldo house, the balcony, the crowd =================
  const kw = group(...KAWIT);
  const yard = add(new THREE.PlaneGeometry(44, 30), M.dirt, 0, 0.02, 2, kw, { cast: false }); yard.rotation.x = -Math.PI / 2;
  const kh = bahay(0, -9, 0, { w: 14, d: 8, h1: 3.4, h2: 3.2, col: '#d9c49a', balcony: true, rh: 3.0 }, kw);
  const tower = group(0, 6.6, -1.2, kh); add(box(4, 4.6, 4), toon({ color: '#d9c49a' }), 0, 2.3, 0, tower); for (const s of [-1, 1]) add(box(1.2, 1.6, 0.06), M.capiz, s * 0.9, 2.8, 2.03, tower, { cast: false }); add(new THREE.ConeGeometry(3.4, 2.4, 4), M.roof, 0, 5.8, 0, tower).rotation.y = Math.PI / 4; add(box(4.4, 0.2, 4.4), M.woodD, 0, 4.6, 0, tower);
  const kPole = group(1.45, 3.4, -3.78, kw); add(cyl(0.04, 0.05, 4.6, 8), M.woodD, 0, 2.3, 0, kPole); add(sph(0.08, 10, 8), M.gold, 0, 4.64, 0, kPole);
  const kFlagG = group(0.04, 4.5, 0, kPole); const kFlag = makeFlag(2.4, 1.2, kFlagG, { amp: 0.16, sp: 6 });
  const arch = group(0, 0, 6.5, kw); for (const s of [-1, 1]) add(tbox(0.6, 5, 0.6, 1.6), M.church, s * 1.8, 2.5, 0, arch);
  const archSign = add(box(3.6, 1.5, 0.25), signMat(['HUNYO 12, 1898', 'KAWIT, CAVITE'], { w: 1024, h: 430, bg: '#1f3f9a', fg: '#f7e3a1', border: '#c4202f', size: 150 }), 0, 5.4, 0, arch); archSign.userData.base = 5.4;
  for (const [x, z, h] of [[-16, -4, 7], [16, -4, 6.5], [-18, 8, 7.5], [18, 9, 6.8], [-9, -15, 7], [9, -15, 7.4]]) palm(KAWIT[0] + x, z, h);
  tree(KAWIT[0] - 12, 2, 1.0); tree(KAWIT[0] + 12.5, 1.5, 1.1);
  // confetti (Kawit + the ending)
  const confM = ['#1f3f9a', '#c4202f', '#fbf8f0', '#f2c14e'].map((c) => toon({ color: c, side: THREE.DoubleSide })), confetti = [];
  for (let i = 0; i < 140; i++) { const c = add(new THREE.PlaneGeometry(0.08, 0.05), confM[i % 4], 0, -50, 0, scene, { cast: false }); c.userData.p = [R(), R(), R(), R()]; confetti.push(c); }
  const spM = glow('#fff3b0'); const sparks = []; for (let i = 0; i < 36; i++) { const s = add(new THREE.OctahedronGeometry(0.03), spM, 0, -100, 0, scene, { cast: false }); s.scale.y = 2.2; sparks.push(s); }

  const v3 = new THREE.Vector3();
  return {
    update(W, f) {
      const t = f / 30;
      palms.forEach((p, i) => p.children.forEach((l) => { if (l.userData.leaf != null) l.rotation.y = Math.sin(t * 1.2 + l.userData.leaf * 3 + i) * 0.08; }));
      trees.forEach((g) => { g.rotation.z = Math.sin(t * 0.9 + g.userData.ph) * 0.012; });
      // Taal
      modern.visible = !W.past; lamps.forEach((l) => { l.material = W.lamps ? lampOn : lampOff; });
      const lit = W.lit ?? 0; mapTop.material.map = MAPTX[W.bat ? 9 : Math.min(8, Math.floor(lit))];
      rays.forEach((r, i) => { const on = i < lit || (W.bat && i === 7); r.material = (W.bat && i === 7) ? rayBat : on ? rayLit : rayDim; r.scale.set(1, on ? 1.15 + 0.08 * Math.sin(t * 8 + i) : 1, 0.35); });
      disc.rotation.y = Math.sin(t * 1.3) * 0.15; sunE.position.y = 0.04 * Math.sin(t * 2);
      batPin.visible = !!W.bat; if (W.bat) { const k = Math.min(1, W.bat); batPin.scale.setScalar(k < 1 ? k * 1.4 : 1.4 + 0.1 * Math.sin(t * 9)); batPin.position.y = 0.79 + Math.abs(Math.sin(t * 6)) * 0.06; }
      qm.visible = !!W.qmark; if (W.qmark) { const k = Math.min(1, W.qmark); qm.scale.setScalar(k < 1 ? k * 1.3 : 1 + 0.06 * Math.sin(t * 6)); qm.rotation.y = Math.sin(t * 2) * 0.5; qm.position.y = 2.5 + 0.08 * Math.sin(t * 3); }
      ghostG.visible = W.ghost != null; if (W.ghost != null) { const k = W.ghost; ghostG.position.set(CASE[0] - 0.65 + k * 3, 1.15 + k * k * 9 + 0.3 * k, CASE[2] - k * 7); ghostG.rotation.set(0, k * 1.5, Math.sin(t * 2) * 0.3 * k); ghost.m.material.opacity = Math.max(0, 1 - k * 1.1); ghostG.scale.setScalar(1 - k * 0.4); }
      nameSign.visible = W.nameSign != null; if (W.nameSign != null) nameSign.position.y = 2.6 + (1 - Math.min(1, W.nameSign)) * 5 + (W.nameSign >= 1 ? 0.03 * Math.sin(t * 3) : 0);
      const pop = (g, k) => { g.visible = k != null && k > 0; if (g.visible) g.scale.setScalar(k < 1 ? Math.sin(k * Math.PI * 0.5) * 1.25 : 1.0 + 0.04 * Math.sin(t * 5)); };
      pop(yearSign, W.yearSign); pop(placeSign, W.placeSign); yearSign.rotation.y = Math.sin(t * 2) * 0.25;
      balcG.visible = !!W.balcFlag;
      // Hong Kong
      doorG.rotation.y = (W.door ?? 0) * 1.45 + (W.knock ? Math.sin(f * 2.1) * 0.025 * W.knock : 0);
      tok.forEach((m, i) => { const k = W.tok?.[i]; m.visible = k != null && k >= 0 && k < 1; if (m.visible) { m.position.set(HK[0] + 2.4 + i * 0.6, 1.9 + i * 0.5 + k * 0.25, WZ + 0.4); const s = k < 0.2 ? k / 0.2 * 1.25 : 1.25 - (k - 0.2) * 0.3; m.scale.setScalar(s); m.rotation.z = (i ? -0.2 : 0.15); } });
      curtains.forEach((c, i) => { c.rotation.z = Math.sin(t * 1.1 + i * 2) * 0.03; c.rotation.x = Math.sin(t * 0.8 + i) * 0.04; });
      pend.rotation.z = Math.sin(t * Math.PI) * 0.3; hand1.rotation.z = -t * 0.3; lampFl.scale.setScalar(1 + 0.15 * Math.sin(t * 11));
      cal.material[4].map = CALT[Math.min(5, W.cal ?? 0)];
      sewFlag.material.map = FT[Math.min(6, W.sew ?? 0)]; bast.visible = !W.lifted;
      needle.visible = !!W.stitch && !W.lifted; if (W.stitch) { const [u, v] = W.stitch, ph = (t * 3.2) % 1; needle.position.set((u - 0.5) * 1.36, (0.5 - v) * 0.68, 0.03 + Math.abs(Math.sin(ph * Math.PI)) * 0.14); needle.rotation.set(0.5 + Math.sin(ph * Math.PI * 2) * 0.4, 0, 0.3); }
      wax.scale.y = 1 - 0.75 * (W.candle ?? 0); wax.position.y = 0.15 * wax.scale.y; flame.position.y = 0.3 * wax.scale.y + 0.05; flame.scale.set(1, 0.8 + 0.4 * Math.abs(Math.sin(t * 13)), 1); flame.rotation.z = Math.sin(t * 9) * 0.15;
      liftG.visible = !!W.lifted; if (W.lifted) { const k = Math.min(1, W.lifted); liftG.position.y = 1.0 + k * 1.7; liftG.rotation.x = (1 - k) * -1.0; }
      hkSign.visible = W.hkSign != null; if (W.hkSign != null) hkSign.position.y = 3.1 + (1 - Math.min(1, W.hkSign)) * 2.5 + (W.hkSign > 1 ? (W.hkSign - 1) * 4 : 0);
      junks.forEach((g) => { const u = g.userData; g.position.set(((u.x0 + t * u.sp + 60) % 120) - 60, 0.05 * Math.sin(t * 1.5 + u.ph), u.z); g.rotation.z = Math.sin(t * 1.2 + u.ph) * 0.03; });
      water.material.map.offset.x = t * 0.01; water.material.map.offset.y = Math.sin(t * 0.5) * 0.004;
      ship.visible = !!W.ship; if (W.ship) { ship.position.set(W.ship.x - HK[0], 0.06 * Math.sin(t * 1.4), -26); ship.rotation.z = Math.sin(t * 1.1) * 0.015; ship.rotation.y = 0.12; ship.updateMatrixWorld(true); }
      smoke.forEach((s) => { const i = s.userData.i; if (!W.ship) { s.position.y = -50; return; } const ph = (t * 0.35 + i / smoke.length) % 1; ship.localToWorld(v3.set(-0.6 - ph * 3.5, 3.9 + ph * 2.4, 0)); s.position.copy(v3); s.scale.setScalar(0.5 + ph * 1.6); });
      // Kawit
      const kr = W.kRaise ?? 0; kFlagG.visible = kr > 0.001; kFlagG.position.y = 1.2 + kr * 3.3; kFlag.amp = 0.05 + 0.13 * kr; kFlagG.scale.set(0.3 + 0.7 * kr, 0.5 + 0.5 * kr, 1);
      archSign.position.y = archSign.userData.base + (W.arch == null ? 0 : (1 - Math.min(1, W.arch)) * 8);
      for (const F of [poleFlag, balcFlag, kFlag, liftFlag, ghost]) waveFlag(F, t);
      confetti.forEach((c) => { if (!W.confetti) { c.visible = false; return; } const [p0, p1, p2, p3] = c.userData.p, C = W.confetti, ph = (t * (0.25 + p3 * 0.2) + p0) % 1; c.visible = true; c.position.set(C[0] + (p1 - 0.5) * 12 + Math.sin(t * 2 + p0 * 9) * 0.3, C[1] + 6 - ph * 6.2, C[2] + (p2 - 0.5) * 8); c.rotation.set(t * 4 + p0 * 9, t * 3 + p2 * 5, p1 * 6); });
      let si = 0; for (const sp of W.sparks || []) for (let k = 0; k < 6 && si < sparks.length; k++, si++) { const s = sparks[si], a = sp.age, d = 0.05 + a * 0.5 * (sp.s || 1), an = k / 6 * Math.PI * 2 + sp.x; s.visible = a < 0.7; s.position.set(sp.x + Math.cos(an) * d, sp.y + Math.sin(an) * d, sp.z); const sc = Math.max(0, 1 - a / 0.7) * (sp.s || 1); s.scale.set(sc, sc * 2.2, sc); s.rotation.y = a * 6; }
      for (; si < sparks.length; si++) sparks[si].visible = false;
    },
  };
}
