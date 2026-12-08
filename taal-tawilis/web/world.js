// Taal Lake world: present-day fishing village + bamboo pier (origin), Volcano Island (0,-160), the 1754 lakeshore town (x≈-140),
// the Pansipit river to the sea (x≈300), the lake floor (under the pier). Everything except characters is inked 3D.
import * as P from './paint.js';

export const PIER = { y: 0.9, z0: 2, z1: -18 };
export const VOLC = [10, 0, -170];
export const OLD = [-140, 0.3, 12];   // plaza centre of the 1754 town
export const RIV = [300, 0.3, 30];    // river channel (x = 300), lake at z < 0, sea at z > 92
export const STALL = [9, 0.3, 6];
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
  const R = P.rng(11);

  const signTex = (lines, { w = 1024, h = 256, bg = '#2f5d3a', fg = '#fbf2d0', border = '#e2b04a', size = 120, font = 'Georgia' } = {}) => {
    const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = Array.isArray(lines) ? lines : [lines];
    L.forEach((t, i) => { let s = size; g.font = `bold ${s}px ${font}`; while (g.measureText(t).width > w - 80 && s > 10) { s -= 4; g.font = `bold ${s}px ${font}`; } g.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * size * 1.1); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const woodM = toon({ color: '#7a5434' });
  const signMat = (lines, o) => { const m = [woodM, woodM, woodM, woodM, new THREE.MeshToonMaterial({ gradientMap: grad, map: signTex(lines, o) }), woodM]; return m; };
  const sign = (lines, w, h, x, y, z, ry = 0, o = {}, parent = scene, post = true) => { const g = group(x, y, z, parent); g.rotation.y = ry; add(box(w, h, 0.08), signMat(lines, o), 0, 0, 0, g); if (post) for (const s of [-1, 1]) add(cyl(0.05, 0.05, y + h / 2, 8), woodM, s * w * 0.42, -(y) / 2 - h / 4, -0.06, g); return g; };

  // ---------- materials ----------
  const bamboo = (() => { const [c, g] = cv(64, 256); g.fillStyle = '#c9a55a'; g.fillRect(0, 0, 64, 256); for (let y = 0; y < 256; y += 64) { g.fillStyle = '#8a6a2a'; g.fillRect(0, y, 64, 6); } g.fillStyle = 'rgba(255,255,220,.25)'; g.fillRect(8, 0, 8, 256); return c; })();
  const thatch = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#a8864a'; g.fillRect(0, 0, 256, 256); const r = P.rng(4); for (let i = 0; i < 500; i++) { g.strokeStyle = `hsl(${36 + r() * 10},${40 + r() * 20}%,${30 + r() * 25}%)`; g.lineWidth = 2; const x = r() * 256, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 6 - 3, y + 20 + r() * 20); g.stroke(); } return c; })();
  const sawali = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#c8a56c'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#b38f55' : '#d9b97f'; g.fillRect(i * 16, j * 16, 16, 16); } return c; })();
  const cobble = P.stone(7, 30, 10, 62, 48, 48);
  const M = {
    sand: texM(P.dirt(3), 30, 30, { color: '#f1dca4' }), grass: texM(P.grass(6), 60, 60), bamboo: texM(bamboo, 1, 3), thatch: texM(thatch, 2, 2), sawali: texM(sawali, 3, 2),
    plank: texM(P.planks(5), 1, 6), wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a2f1c' }), stone: texM(P.stone(4), 1, 1), cobble: texM(cobble, 10, 10),
    plaster: texM(P.plaster(8, 38), 1, 1), roof: texM(P.roof(9), 2, 2), palm: toon({ color: '#4f8a3a' }), palmD: toon({ color: '#3f6f2e' }), trunk: toon({ color: '#8a6440' }),
    hill: toon({ color: '#6f9e4a' }), hillFar: toon({ color: '#86ad6a' }), rockV: toon({ color: '#7d756c' }), rockD: toon({ color: '#5a524a' }), ash: toon({ color: '#c9c3b8' }), ashD: toon({ color: '#a39d94' }),
    white: toon({ color: '#fbf7ee' }), red: toon({ color: '#c0392b' }), blue: toon({ color: '#3d6fb5' }), yellow: toon({ color: '#f2c14e' }), green: toon({ color: '#2f8f5a' }), black: toon({ color: '#26232b' }),
    silver: toon({ color: '#c9d6e0' }), silverD: toon({ color: '#7f97ad' }), net: toon({ color: '#3f6f5a', transparent: true, opacity: 0.75 }), seaweed: toon({ color: '#3f8a4a' }), lakeBed: texM(P.dirt(9), 40, 40, { color: '#b9a676' }),
    glass: new THREE.MeshToonMaterial({ gradientMap: grad, color: '#cfeeff', transparent: true, opacity: 0.35, depthWrite: false }), water: toon({ color: '#5fa8bf', transparent: true, opacity: 0.8 }),
    church: texM(P.stone(15, 38, 22, 70, 80, 48), 1, 1),
  };
  const fishCols = ['#e2453c', '#f2c14e', '#3d8fd6', '#e58ab8'].map((c) => toon({ color: c }));

  // ---------- lake water (double-sided: from below it is the bright underside of the surface) ----------
  const waterU = { t: { value: 0 }, deep: { value: new THREE.Color('#2f7f9a') }, shal: { value: new THREE.Color('#62b3c2') }, glint: { value: new THREE.Color('#eafaff') }, under: { value: new THREE.Color('#9fe3e0') }, warm: { value: 0 } };
  const waterMat = new THREE.ShaderMaterial({ uniforms: waterU, side: THREE.DoubleSide, transparent: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float t, warm; uniform vec3 deep, shal, glint, under; varying vec3 vW;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 p = vW.xz*vec2(.22,.3)+vec2(t*.15,t*.08); float k = n(p)*.6+n(p*2.3+7.)*.4;
        if(!gl_FrontFacing){ vec3 c = mix(under*.8, under*1.15, k); c += .25*smoothstep(.72,.8,n(vW.xz*.7+t*.3)); gl_FragColor=vec4(c,1.); return; }
        vec3 c = mix(deep, shal, .3+.5*k); float st = smoothstep(.74,.8,n(vW.xz*vec2(.5,1.6)+vec2(t*.6,0.))); c = mix(c, glint, st*.7);
        c = mix(c, c*vec3(1.25,.95,.75)+vec3(.12,.05,0.), warm); gl_FragColor = vec4(c,1.); }` });
  const water = add(new THREE.PlaneGeometry(1600, 1400, 1, 1), waterMat, 0, 0, -500, scene, { cast: false }); water.rotation.x = -Math.PI / 2;
  water.userData.nd = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`, fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }` });
  // lake bed: slopes down from the shore
  const bedG = new THREE.PlaneGeometry(1400, 400, 70, 40); bedG.rotateX(-Math.PI / 2); { const p = bedG.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i) - 200; const x = p.getX(i); p.setY(i, -Math.min(6.5, Math.max(0.4, -z * 0.28)) + Math.sin(x * 0.3) * 0.15 + Math.cos(z * 0.4) * 0.12); } bedG.computeVertexNormals(); }
  const bed = add(bedG, M.lakeBed, 0, 0, -200 + 200, scene, { cast: false }); bed.position.z = 0; bed.geometry.translate(0, 0, -200);
  // seaweed + rocks under the pier
  const weeds = []; for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 40, z = -6 - R() * 40; if (x > -2.5 && x < 4 && z > -24 && z < -18) continue; const d = Math.min(6.5, Math.max(0.4, -z * 0.28)); const w = add(new THREE.ConeGeometry(0.12 + R() * 0.1, 1 + R() * 1.6, 5), M.seaweed, x, -d + 0.6, z, scene, { cast: false }); w.userData.ph = R() * 6; weeds.push(w); }
  for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 40, z = -5 - R() * 40, d = Math.min(6.5, Math.max(0.4, -z * 0.28)); add(new THREE.DodecahedronGeometry(0.3 + R() * 0.6), i % 2 ? M.rockV : M.rockD, x, -d + 0.1, z, scene, { cast: false }).rotation.set(R(), R(), R()); }

  // ---------- shore + village ----------
  const ground = (x0, x1, z0, z1, y = 0.3, mat = M.grass) => add(box(x1 - x0, 1, z1 - z0), mat, (x0 + x1) / 2, y - 0.5, (z0 + z1) / 2, scene, { cast: false });
  const beach = (x0, x1) => { const g = new THREE.PlaneGeometry(x1 - x0, 6, 1, 1); const m = add(g, M.sand, (x0 + x1) / 2, 0, 1, scene, { cast: false }); m.rotation.x = -Math.PI / 2 + Math.atan2(0.6, 6); return m; };
  ground(-420, 270, 4, 300); ground(330, 600, 4, 300); ground(270, 296, 4, 92); ground(304, 330, 4, 92); ground(270, 330, 92.5, 300, -2.5, M.sand);
  ground(-420, 270, -2, 4.01, 0.3, M.sand); beach(-420, 600); ground(330, 600, -2, 4.01, 0.3, M.sand); ground(270, 296, -2, 4.01, 0.3, M.sand); ground(304, 330, -2, 4.01, 0.3, M.sand);
  // far caldera ridge + hills behind the village
  for (let i = 0; i < 26; i++) { const a = -Math.PI + i / 25 * Math.PI, d = 330 + R() * 60; const h = add(sph(60 + R() * 50, 18, 10), i % 2 ? M.hill : M.hillFar, Math.cos(a) * d * 1.4, -20, -170 + Math.sin(a) * d, scene, { cast: false }); h.scale.y = 0.55 + R() * 0.3; }
  for (let i = 0; i < 18; i++) { const h = add(sph(30 + R() * 25, 16, 10), M.hill, -400 + i * 50 + R() * 20, -8, 120 + R() * 60, scene, { cast: false }); h.scale.y = 0.6; }
  const palms = [];
  const palm = (x, z, h = 6, y = 0.3) => { const g = group(x, y, z); const t = add(cyl(0.14, 0.22, h, 8), M.trunk, 0, h / 2, 0, g); t.rotation.z = 0.08 * (R() - 0.5) * 4; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, l = add(new THREE.ConeGeometry(0.32, 2.8, 5), i % 2 ? M.palm : M.palmD, Math.cos(a) * 1.0, h + 0.05, Math.sin(a) * 1.0, g); l.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); l.scale.z = 0.28; l.userData.leaf = a; } for (let k = 0; k < 3; k++) add(sph(0.18), M.trunk, Math.cos(k * 2) * 0.25, h - 0.2, Math.sin(k * 2) * 0.25, g); palms.push(g); return g; };
  const hut = (x, z, ry = 0, parent = scene, y = 0.3) => { const g = group(x, y, z, parent); g.rotation.y = ry;
    for (const [px, pz] of [[-1.4, -1.1], [1.4, -1.1], [-1.4, 1.1], [1.4, 1.1]]) add(cyl(0.08, 0.08, 1.0, 6), M.bamboo, px, 0.5, pz, g);
    add(box(3.0, 0.12, 2.4), M.bamboo, 0, 1.0, 0, g); add(tbox(2.9, 1.8, 2.3, 1.2), M.sawali, 0, 1.95, 0, g);
    const rf = new THREE.Shape(); rf.moveTo(-1.9, 0); rf.lineTo(1.9, 0); rf.lineTo(0, 1.6); rf.closePath(); const roof = add(new THREE.ExtrudeGeometry(rf, { depth: 3.2, bevelEnabled: false }), M.thatch, 0, 2.85, -1.6, g);
    add(box(0.8, 1.3, 0.06), M.woodD, 0.5, 1.75, 1.17, g); add(box(0.7, 0.6, 0.06), toon({ color: '#3a2a20' }), -0.8, 2.1, 1.17, g);
    for (let k = 0; k < 4; k++) add(box(0.9, 0.06, 0.3), M.bamboo, 0.5, 0.25 * k + 0.1, 1.4 + k * 0.08, g);
    return g; };
  for (const [x, z, r] of [[-12, 10, 0.2], [-6, 14, -0.1], [-18, 16, 0.4], [14, 13, -0.3], [20, 9, 0.2], [-24, 8, 0.1], [26, 16, -0.2]]) hut(x, z, r);
  for (const [x, z, h] of [[-9, 6, 7], [-3, 9, 6.2], [4, 8, 6.8], [11, 3.5, 6], [17, 6, 7.4], [-15, 4, 6.5], [-21, 12, 7], [23, 4, 6.3], [-28, 5, 6.8], [30, 7, 7]]) palm(x, z, h);
  // drying nets + racks
  for (const x of [-5.5, 5.5]) { const g = group(x, 0.3, 3.5); for (const s of [-1, 1]) add(cyl(0.05, 0.05, 1.8, 6), M.bamboo, s * 1.3, 0.9, 0, g); add(cyl(0.04, 0.04, 2.8, 6), M.bamboo, 0, 1.75, 0, g).rotation.z = Math.PI / 2; const nt = add(new THREE.PlaneGeometry(2.6, 1.5, 8, 4), M.net, 0, 1.0, 0, g); nt.material = M.net.clone(); nt.material.side = THREE.DoubleSide; }
  // bangka boats (hull + outriggers)
  const bangkas = [];
  const bangka = (x, z, ry = 0, col = '#3d8fd6', parent = scene) => { const g = group(x, 0, z, parent); g.rotation.y = ry;
    const hull = add(sph(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: col }), 0, 0.25, 0, g); hull.geometry = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hull.scale.set(3.2, 0.55, 0.55);
    add(box(6.2, 0.08, 0.9), M.wood, 0, 0.27, 0, g); add(box(5.6, 0.08, 0.1), M.white, 0, 0.32, 0.52, g); add(box(5.6, 0.08, 0.1), M.white, 0, 0.32, -0.52, g);
    for (const s of [-1, 1]) { add(cyl(0.05, 0.05, 4.4, 6), M.bamboo, 0, 0.45, s * 2.2, g).rotation.x = 0; const b = add(cyl(0.06, 0.06, 6.0, 6), M.bamboo, 0, 0.1, s * 2.3, g); b.rotation.z = Math.PI / 2; for (const bx of [-1.4, 1.4]) { const a = add(cyl(0.04, 0.04, 2.5, 6), M.bamboo, bx, 0.35, s * 1.15, g); a.rotation.x = Math.PI / 2 + s * 0.12; } }
    g.children.filter((c) => c.geometry && c.geometry.parameters && c.geometry.parameters.height === 4.4).forEach((c) => g.remove(c));
    add(box(0.1, 0.9, 0.1), M.wood, 2.9, 0.7, 0, g); bangkas.push(g); return g; };
  bangka(3.2, -9, 0.1, '#3d8fd6'); bangka(-4.0, -6, -0.2, '#e2453c'); bangka(7.5, 1.6, 0.4, '#f2c14e').position.y = 0.25; bangka(-9, 1.8, -0.3, '#2f8f5a').position.y = 0.25;
  // fish pens (bamboo grids) out in the lake
  for (const [x, z] of [[-18, -30], [16, -38], [-30, -55]]) { const g = group(x, 0, z); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i === 0 || j === 0 || i === 5 || j === 5) add(cyl(0.06, 0.06, 2.2, 6), M.bamboo, i * 1.6, 0.4, j * 1.6, g, { cast: false }); }

  // ---------- bamboo pier ----------
  const pier = group(0, 0, 0); const Py = PIER.y;
  add(tbox(1.8, 0.1, 18, 1), M.plank, 0, Py - 0.05, -7, pier); add(tbox(4.6, 0.1, 4.2, 1), M.plank, 0, Py - 0.05, -17.8, pier);
  for (let z = 1; z >= -19.5; z -= 1.6) for (const x of (z < -15.5 ? [-2.2, 0, 2.2] : [-0.85, 0.85])) add(cyl(0.09, 0.09, 6, 6), M.bamboo, x, Py - 3, z, pier);
  for (const s of [-1, 1]) { add(cyl(0.05, 0.05, 14, 6), M.bamboo, s * 0.86, Py + 0.75, -8.5, pier).rotation.x = Math.PI / 2; for (let z = -1.5; z >= -15.5; z -= 2) add(cyl(0.05, 0.05, 0.8, 6), M.bamboo, s * 0.86, Py + 0.38, z, pier); }
  for (const s of [-1, 1]) { add(cyl(0.05, 0.05, 4.2, 6), M.bamboo, s * 2.26, Py + 0.75, -17.8, pier).rotation.x = Math.PI / 2; }
  add(cyl(0.05, 0.05, 4.5, 6), M.bamboo, 0, Py + 0.75, -19.88, pier).rotation.z = Math.PI / 2;
  const arch = group(0, 0.3, 2.4); for (const s of [-1, 1]) add(cyl(0.1, 0.1, 3.2, 8), M.bamboo, s * 1.15, 1.6, 0, arch); add(box(3.0, 0.12, 0.12), M.bamboo, 0, 3.1, 0, arch);
  sign(['LAWA NG TAAL'], 2.6, 0.55, 0, 3.5, 2.45, Math.PI, { bg: '#2f5d3a', size: 120 }, scene, false);
  // pier end: little table with the glass jar (garapon) + basin (palanggana) with tuyo
  const tbl = group(1.25, Py, -18.6); add(box(1.0, 0.06, 0.7), M.wood, 0, 0.62, 0, tbl); for (const [lx, lz] of [[-0.42, -0.28], [0.42, -0.28], [-0.42, 0.28], [0.42, 0.28]]) add(box(0.06, 0.62, 0.06), M.woodD, lx, 0.31, lz, tbl);
  const jar = group(1.45, Py + 0.65, -18.55); add(cyl(0.2, 0.2, 0.42, 24), M.glass, 0, 0.21, 0, jar, { cast: false }).userData.ndSkip = true; add(cyl(0.21, 0.21, 0.06, 24), M.blue, 0, 0.45, 0, jar); add(cyl(0.19, 0.19, 0.3, 24), toon({ color: '#9fe3e0', transparent: true, opacity: 0.45, depthWrite: false }), 0, 0.15, 0, jar, { cast: false }).userData.ndSkip = true;
  const basin = group(-1.3, Py, -18.3); add(cyl(0.45, 0.32, 0.22, 24), M.blue, 0, 0.11, 0, basin); add(cyl(0.43, 0.43, 0.02, 24), toon({ color: '#bfe8ee' }), 0, 0.19, 0, basin, { cast: false });
  const tuyo = []; for (let i = 0; i < 3; i++) { const t = add(sph(0.12, 10, 6), toon({ color: '#c99a4a' }), (i - 1) * 0.15, 0.2, (i % 2) * 0.1 - 0.05, basin, { cast: false }); t.scale.set(1.3, 0.12, 0.42); t.rotation.y = i; tuyo.push(t); }
  const salts = []; for (let i = 0; i < 12; i++) { const s = add(box(0.02, 0.02, 0.02), M.white, 0, 0, 0, basin, { cast: false }); s.userData.i = i; salts.push(s); }
  // poster board for the endangered stamp + the "no overfishing" sign
  const poster = group(-2.6, 0.3, 1.6); poster.rotation.y = 0.35; for (const s of [-1, 1]) add(cyl(0.06, 0.06, 2.6, 8), woodM, s * 0.95, 1.3, 0, poster);
  add(box(2.2, 1.5, 0.08), signMat(['TAWILIS', 'Sardinella tawilis'], { w: 768, h: 520, bg: '#fbf2d0', fg: '#2a3a4a', border: '#2f5d3a', size: 130 }), 0, 1.95, 0, poster);
  const stampPlate = add(box(1.7, 0.5, 0.06), signMat(['ENDANGERED · 2019'], { w: 900, h: 260, bg: '#c0262f', fg: '#ffffff', border: '#7e1822', size: 120 }), 0, 1.7, 0.08, poster); stampPlate.visible = false;
  const bawal = sign(['BAWAL ANG SOBRANG HULI!'], 2.4, 0.45, 2.7, 1.5, 1.8, -0.3, { bg: '#c0262f', size: 110 }); bawal.visible = false;
  // globe on the pier table
  const globeTex = (() => { const [c, g] = cv(1024, 512); g.fillStyle = '#3d8fd6'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#6fbf5a';
    const blob = (x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
    blob(250, 170, 110, 70, 0.3); blob(300, 330, 60, 110, 0.2); blob(540, 150, 90, 50); blob(560, 290, 70, 110); blob(720, 160, 170, 80); blob(860, 360, 60, 35); blob(830, 250, 10, 22, 0.3); blob(838, 232, 7, 9);
    g.fillStyle = '#e2453c'; g.beginPath(); g.arc(834, 240, 9, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); return P.tex(c); })();
  const globeG = group(1.0, Py + 0.62, -18.4); add(cyl(0.02, 0.02, 0.2, 8), M.woodD, 0, 0.1, 0, globeG); const globe = add(sph(0.22, 32, 20), toon({ map: globeTex }), 0, 0.42, 0, globeG); globe.rotation.z = 0.4; globeG.visible = false;
  // map pin over the lake (shot "only in Taal Lake")
  const pin = group(VOLC[0] - 30, 0, VOLC[2] + 60); add(new THREE.ConeGeometry(2.2, 9, 20), M.red, 0, 4.5 + 6, 0, pin).rotation.x = Math.PI; add(sph(3.6, 24, 16), M.red, 0, 15.5, 0, pin); add(sph(1.3, 16, 10), M.white, 0, 15.5, 2.9, pin); pin.visible = false;

  // ---------- market stall with tawilis ----------
  const stall = group(...STALL); add(box(3.2, 0.08, 1.2), M.wood, 0, 0.85, 0, stall); for (const [lx, lz] of [[-1.5, -0.5], [1.5, -0.5], [-1.5, 0.5], [1.5, 0.5]]) add(box(0.08, 0.85, 0.08), M.woodD, lx, 0.42, lz, stall);
  for (const s of [-1, 1]) for (const zz of [-0.55, 0.55]) add(cyl(0.05, 0.05, 2.5, 6), M.bamboo, s * 1.55, 1.25, zz, stall);
  const awn = add(box(3.6, 0.06, 1.8), toon({ color: '#e2453c' }), 0, 2.5, 0, stall); awn.rotation.x = 0.15; for (let i = 0; i < 6; i++) add(box(0.3, 0.07, 1.82), M.white, -1.5 + i * 0.6, 2.51, 0, stall).rotation.x = 0.15;
  add(box(2.6, 0.5, 0.06), signMat(['TAWILIS NG TAAL!'], { w: 900, h: 180, bg: '#f2c14e', fg: '#7e1822', size: 110 }), 0, 2.9, 0.6, stall);
  const bilaos = []; for (let i = 0; i < 3; i++) { const b = group(-1.0 + i, 0.9, 0, stall); add(cyl(0.42, 0.38, 0.06, 24), M.thatch, 0, 0, 0, b); bilaos.push(b); }

  // ---------- fish models ----------
  const fishGeo = { body: new THREE.SphereGeometry(1, 16, 10), tail: new THREE.ConeGeometry(0.5, 0.7, 4), fin: new THREE.ConeGeometry(0.25, 0.5, 3), eye: new THREE.SphereGeometry(0.16, 8, 6) };
  const eyeM = toon({ color: '#1d1a1c' }), eyeW = toon({ color: '#ffffff' });
  const makeFish = (len = 0.14, mat = M.silver, back = M.silverD, parent = scene, slim = 0.26) => { const g = new THREE.Group(); parent.add(g);
    const b = add(fishGeo.body, mat, 0, 0, 0, g, { cast: false }); b.scale.set(1, slim * 1.15, slim);
    const bk = add(fishGeo.body, back, 0, 0.05, 0, g, { cast: false }); bk.scale.set(0.85, slim * 0.8, slim * 0.7);
    const tail = add(fishGeo.tail, back, -1.1, 0, 0, g, { cast: false }); tail.rotation.z = Math.PI / 2; tail.scale.set(0.9, 0.9, 0.18); g.userData.tail = tail;
    add(fishGeo.fin, back, -0.05, slim * 1.15, 0, g, { cast: false }).scale.set(0.7, 0.8, 0.15);
    for (const s of [-1, 1]) { add(fishGeo.eye, eyeW, 0.68, 0.06, s * slim * 0.85, g, { cast: false }); add(fishGeo.eye, eyeM, 0.74, 0.06, s * slim * 0.95, g, { cast: false }).scale.setScalar(0.6); }
    g.scale.setScalar(len); return g; };
  const jarFish = makeFish(0.075, M.silver, M.silverD, jar); jarFish.position.set(0, 0.16, 0);
  const school = []; for (let i = 0; i < 70; i++) { const f = makeFish(0.16 + (i % 5) * 0.012); f.visible = false; school.push(f); }
  const seaFish = []; for (let i = 0; i < 16; i++) { const f = makeFish(0.2, fishCols[i % 4], fishCols[(i + 1) % 4], scene, 0.38); f.visible = false; seaFish.push(f); }
  const stallFish = []; bilaos.forEach((b, bi) => { for (let i = 0; i < 16; i++) { const r = P.rng(bi * 40 + i); const f = makeFish(0.075, M.silver, M.silverD, b); f.position.set((r() - 0.5) * 0.5, 0.05 + r() * 0.06, (r() - 0.5) * 0.5); f.rotation.set(r() - 0.5, r() * 6, Math.PI / 2 * (r() < 0.5 ? 0 : 0)); stallFish.push(f); } });
  // the jar fish's "ocean" postcard on the jar table: a little framed picture of the sea with a question mark
  const card = group(1.0, Py + 0.66, -18.85); card.rotation.y = 0.3; add(box(0.34, 0.26, 0.03), signMat(['DAGAT?'], { w: 400, h: 300, bg: '#3d8fd6', fg: '#ffffff', border: '#d9a640', size: 110 }), 0, 0.13, 0, card); add(box(0.04, 0.16, 0.12), M.woodD, 0, 0.05, -0.06, card);

  // ---------- Volcano Island ----------
  const volc = group(...VOLC);
  const prof = [[52, 0], [46, 3], [34, 7.5], [22, 11.2], [18.5, 12.4], [16.5, 12.2], [14.5, 10.6], [0.01, 10.4]].map(([x, y]) => new THREE.Vector2(x, y));
  const vg = new THREE.LatheGeometry(prof, 48); { const p = vg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i); const n = (Math.sin(x * 0.25) + Math.cos(z * 0.22)) * 0.9 * Math.min(1, y / 4); p.setY(i, y + n * 0.6); } vg.computeVertexNormals(); }
  add(vg, toon({ color: '#8a9a6a' }), 0, 0, 0, volc, { cast: false });
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(new THREE.ConeGeometry(3, 7, 5), M.palmD, Math.cos(a) * 44, 4.5, Math.sin(a) * 44, volc, { cast: false }); }
  const craterLake = add(new THREE.CircleGeometry(14.2, 32), toon({ color: '#b9c95a' }), 0, 10.75, 0, volc, { cast: false }); craterLake.rotation.x = -Math.PI / 2;
    const plume = []; for (let i = 0; i < 26; i++) { const s = add(sph(1, 14, 10), i % 3 ? M.ash : M.ashD, 0, 12, 0, volc, { cast: false }); s.userData.i = i; plume.push(s); }
  const lavaM = glow('#ff7a2a'), lava = []; for (let i = 0; i < 18; i++) { const s = add(sph(0.9, 10, 8), lavaM, 0, -100, 0, volc, { cast: false }); lava.push(s); }
  const glowCrater = add(new THREE.CircleGeometry(12, 24), glow('#ff9a3a', { transparent: true, opacity: 0 }), 0, 10.85, 0, volc, { cast: false }); glowCrater.rotation.x = -Math.PI / 2; glowCrater.userData.ndSkip = true;

  // ================= 1754: the old lakeshore town of Taal =================
  const old = group(OLD[0], OLD[1], OLD[2]);
  const plaza = add(new THREE.PlaneGeometry(40, 28), M.cobble, 0, 0.01, 4, old, { cast: false }); plaza.rotation.x = -Math.PI / 2;
  // stone church facing the lake (-z), with bell tower
  const ch = group(0, 0, 16, old);
  add(tbox(12, 9, 14, 3), M.church, 0, 4.5, 7, ch); const roofS = new THREE.Shape(); roofS.moveTo(-6.6, 0); roofS.lineTo(6.6, 0); roofS.lineTo(0, 4); roofS.closePath(); add(new THREE.ExtrudeGeometry(roofS, { depth: 14.4, bevelEnabled: false }), M.roof, 0, 9, -0.2, ch);
  add(tbox(12.6, 12, 1.2, 3), M.church, 0, 6, -0.4, ch); const ped = new THREE.Shape(); ped.moveTo(-6.3, 0); ped.lineTo(6.3, 0); ped.lineTo(3.5, 2.8); ped.lineTo(-3.5, 2.8); ped.closePath(); add(new THREE.ExtrudeGeometry(ped, { depth: 1.2, bevelEnabled: false }), M.church, 0, 12, -1.0, ch);
  add(box(1.0, 1.0, 0.2), M.church, 0, 15.3, -0.5, ch); add(box(0.2, 1.4, 0.24), M.woodD, 0, 16.4, -0.5, ch); add(box(0.8, 0.2, 0.24), M.woodD, 0, 16.6, -0.5, ch);
  const doorS = new THREE.Shape(); doorS.moveTo(-1.3, 0); doorS.lineTo(1.3, 0); doorS.lineTo(1.3, 3.2); doorS.absarc(0, 3.2, 1.3, 0, Math.PI, false); doorS.lineTo(-1.3, 0); add(new THREE.ShapeGeometry(doorS), M.woodD, 0, 0.02, -1.02, ch, { cast: false }).rotation.y = Math.PI;
  for (const s of [-1, 1]) { add(box(0.9, 11, 0.5), M.church, s * 5.9, 5.5, -1.1, ch); const w = new THREE.Shape(); w.moveTo(-0.6, 0); w.lineTo(0.6, 0); w.lineTo(0.6, 1.4); w.absarc(0, 1.4, 0.6, 0, Math.PI, false); add(new THREE.ShapeGeometry(w), M.woodD, s * 3.4, 6.5, -1.02, ch, { cast: false }).rotation.y = Math.PI; }
  const tower = group(8.6, 0, 1.5, ch); add(tbox(4.4, 16, 4.4, 3), M.church, 0, 8, 0, tower); add(tbox(3.6, 3.4, 3.6, 3), M.church, 0, 17.7, 0, tower); add(new THREE.ConeGeometry(2.9, 3.4, 4), M.roof, 0, 21.1, 0, tower).rotation.y = Math.PI / 4;
  const bellOpen = new THREE.Shape(); bellOpen.moveTo(-0.9, 0); bellOpen.lineTo(0.9, 0); bellOpen.lineTo(0.9, 1.6); bellOpen.absarc(0, 1.6, 0.9, 0, Math.PI, false); add(new THREE.ShapeGeometry(bellOpen), toon({ color: '#2a2020' }), 0, 16.4, -1.82, tower, { cast: false }).rotation.y = Math.PI;
  const bell = add(new THREE.CylinderGeometry(0.35, 0.65, 0.9, 16, 1, true), toon({ color: '#b08a4a', side: THREE.DoubleSide }), 0, 17.3, -1.2, tower);
  const dayBoard = (() => { const [c, g] = cv(512, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = add(box(3.2, 1.6, 0.1), [woodM, woodM, woodM, woodM, new THREE.MeshToonMaterial({ gradientMap: grad, map: t }), woodM], -4.2, 2.2, -1.3, ch); m.rotation.y = Math.PI;
    let last = -1; return { m, set(n) { if (n === last) return; last = n; g.fillStyle = '#fbf2d0'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#7e1822'; g.lineWidth = 14; g.strokeRect(8, 8, 496, 240); g.fillStyle = '#7e1822'; g.textAlign = 'center'; g.font = 'bold 64px Georgia'; g.fillText('ARAW NG PAGSABOG', 256, 78); g.font = 'bold 130px Georgia'; g.fillText(String(n), 256, 210); t.needsUpdate = true; } }; })();
  dayBoard.set(1);
  sign(['TAAL · 1754'], 3.6, 0.8, -12, 2.2, -2, Math.PI, { bg: '#7e1822', size: 130 }, old);
  // bahay na bato around the plaza
  const bahay = (x, z, ry) => { const g = group(x, 0, z, old); g.rotation.y = ry; add(tbox(6, 2.6, 5, 2), M.church, 0, 1.3, 0, g); add(tbox(6.6, 2.4, 5.6, 2), M.plaster, 0, 3.8, 0, g);
    for (let i = 0; i < 5; i++) add(box(0.9, 1.2, 0.08), toon({ color: '#f1ecd8' }), -2.4 + i * 1.2, 3.9, -2.84, g); for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) add(box(0.04, 1.2, 0.1), M.woodD, -2.85 + i * 1.2 + k * 0.3, 3.9, -2.86, g, { cast: false });
    const rf = add(new THREE.ConeGeometry(5.2, 2.4, 4), M.roof, 0, 6.2, 0, g); rf.rotation.y = Math.PI / 4; rf.scale.set(1.2, 1, 1.05); add(box(1.2, 1.9, 0.1), M.woodD, 0, 0.95, -2.55, g); return g; };
  const houses = [bahay(-14, 8, 0.15), bahay(14, 8, -0.15), bahay(-17, 18, 0.5), bahay(18, 19, -0.5)];
  // trees + carts + baskets (clutter)
  for (const [x, z] of [[-22, 2], [22, 2], [-5, 26], [5, 27]]) { const g = group(x, 0, z, old); add(cyl(0.25, 0.35, 3.2, 8), M.trunk, 0, 1.6, 0, g); const c = add(sph(2.4, 14, 10), M.palm, 0, 4.4, 0, g); c.scale.y = 0.75; palms.push(g); }
  const oldClutter = []; for (const [x, z] of [[-6, 4], [-4.6, 4.5], [6, 3.5], [3.4, 9], [-9, 11]]) { const b = add(cyl(0.3, 0.24, 0.45, 10), M.thatch, x, 0.22, z, old); oldClutter.push(b); }
  // ash layer + falling ash
  const ashLayer = add(new THREE.PlaneGeometry(80, 60, 30, 20), M.ash, 0, -0.2, 8, old, { cast: false }); ashLayer.rotation.x = -Math.PI / 2;
  { const p = ashLayer.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 0.7) * 0.15 + Math.cos(p.getY(i) * 0.9) * 0.12); ashLayer.geometry.computeVertexNormals(); }
  const ashFall = []; for (let i = 0; i < 90; i++) { const a = add(new THREE.DodecahedronGeometry(0.06 + R() * 0.05), i % 3 ? M.ash : M.ashD, 0, -100, 0, scene, { cast: false }); a.userData.p = [R(), R(), R(), R()]; ashFall.push(a); }
  // the nipa house the townsfolk carry (bayanihan)
  const carryHut = hut(0, 0, 0, scene, 0); carryHut.scale.setScalar(0.8);
  const oldBoats = [bangka(OLD[0] - 6, OLD[2] - 16, 0.3, '#8a5a3a'), bangka(OLD[0] + 7, OLD[2] - 15, -0.2, '#6a4a2a')];

  // ================= the Pansipit river: lake -> sea =================
  const riv = group(RIV[0], 0, 0);
  const riverW = add(new THREE.PlaneGeometry(8, 96), waterMat, 0, -0.05, 46, riv, { cast: false }); riverW.rotation.x = -Math.PI / 2; riverW.userData.nd = water.userData.nd;
  const riverBed = add(box(8, 0.2, 96), M.lakeBed, 0, -1.6, 46, riv, { cast: false });
  for (const s of [-1, 1]) for (let z = 2; z < 92; z += 1.3) add(new THREE.DodecahedronGeometry(0.4 + R() * 0.3), i3(z) ? M.rockV : M.rockD, s * (4 + R() * 0.3), 0.1, z, riv, { cast: false });
  function i3(z) { return Math.floor(z) % 3 === 0; }
  for (let i = 0; i < 16; i++) palm(RIV[0] + (i % 2 ? -7 - R() * 6 : 7 + R() * 6), 6 + i * 5.5, 5 + R() * 2);
  sign(['ILOG PANSIPIT'], 2.8, 0.6, RIV[0] - 6, 1.6, 12, Math.PI + 0.4, { bg: '#2f5d3a', size: 120 });
  sign(['PAPUNTANG DAGAT ➜'], 3.0, 0.6, RIV[0] + 6.5, 1.6, 22, Math.PI - 0.4, { bg: '#1d3b5c', size: 110 });
  const seaU = { t: { value: 0 } };
  const sea = add(new THREE.PlaneGeometry(400, 300), new THREE.ShaderMaterial({ uniforms: seaU, vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float t; varying vec3 vW; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ vec2 p=vW.xz*vec2(.2,.35)+vec2(t*.2,t*.1); float k=n(p)*.6+n(p*2.7)*.4; vec3 c=mix(vec3(.1,.33,.62),vec3(.3,.62,.85),k*.8); c=mix(c,vec3(1.),smoothstep(.8,.86,n(vW.xz*vec2(.3,1.)+vec2(t*.5,0.)))*.6); gl_FragColor=vec4(c,1.);} ` }), RIV[0], -0.4, 92 + 150, scene, { cast: false });
  sea.rotation.x = -Math.PI / 2; sea.userData.nd = water.userData.nd;
  const dam = []; for (let i = 0; i < 22; i++) { const d = add(sph(1.2 + R() * 0.8, 12, 8), i % 3 ? M.ash : M.ashD, (R() - 0.5) * 7, -1.2, 38 + (R() - 0.5) * 5, riv, { cast: false }); d.userData.base = d.position.clone(); d.userData.k = i; dam.push(d); }
  const riverFish = []; for (let i = 0; i < 6; i++) { const f = makeFish(0.28, fishCols[i % 4], fishCols[(i + 2) % 4], scene, 0.36); f.visible = false; riverFish.push(f); }

  // ---------- rain (3D streaks) + ripple rings + bubbles ----------
  const rainM = toon({ color: '#d6eef8' }); const rain = []; for (let i = 0; i < 120; i++) { const d = add(box(0.015, 0.35, 0.015), rainM, 0, -100, 0, scene, { cast: false }); d.userData.p = [R(), R(), R()]; rain.push(d); }
  const ringM = toon({ color: '#e8f8ff' }); const rings = []; for (let i = 0; i < 16; i++) { const r = add(new THREE.TorusGeometry(1, 0.03, 6, 24), ringM, 0, -100, 0, scene, { cast: false }); r.rotation.x = Math.PI / 2; r.userData.p = [R(), R()]; rings.push(r); }
  const bubM = toon({ color: '#e8fbff', transparent: true, opacity: 0.8 }); const bubbles = []; for (let i = 0; i < 30; i++) { const b = add(sph(0.04, 8, 6), bubM, 0, -100, 0, scene, { cast: false }); b.userData.p = [R(), R(), R()]; bubbles.push(b); }
  // salt gauge underwater ("ALAT" meter)
  const gauge = group(-2.4, -2.6, -21); add(box(1.0, 2.4, 0.12), signMat(['ALAT'], { w: 256, h: 620, bg: '#fbf2d0', fg: '#1d3b5c', border: '#d9a640', size: 70 }), 0, 0, 0, gauge);
  const gaugeBar = add(box(0.3, 1.8, 0.14), toon({ color: '#e2453c' }), 0, -0.1, 0.03, gauge, { cast: false }); gaugeBar.geometry.translate(0, 0.9, 0); gaugeBar.position.y = -1.0;
  add(cyl(0.06, 0.06, 1.8, 6), woodM, 0, -1.9, -0.05, gauge);
  // splash for the release (3D droplets)
  const splash = []; for (let i = 0; i < 24; i++) { const s = add(sph(0.05, 8, 6), toon({ color: '#d6f2ff' }), 0, -100, 0, scene, { cast: false }); splash.push(s); }
  // sparkles
  const spM = glow('#fff3b0'); const sparks = []; for (let i = 0; i < 30; i++) { const s = add(new THREE.OctahedronGeometry(0.03), spM, 0, -100, 0, scene, { cast: false }); s.scale.y = 2.2; sparks.push(s); }
  // fishing nets on boats (2019 overfishing): heaps of fish in nets
  const netBoats = []; for (const [x, z, ry, col] of [[-4, -24, 0.4, '#e2453c'], [3.5, -27, -0.3, '#3d8fd6'], [-1, -31, 0.1, '#f2c14e']]) { const b = bangka(x, z, ry, col); const heap = group(0, 0.4, 0, b); const hs = add(sph(0.9, 14, 10), M.net, 0, 0.2, 0, heap); hs.scale.set(1.6, 0.6, 0.6); const fs = []; for (let i = 0; i < 22; i++) { const r = P.rng(i + x * 3); const f = makeFish(0.16, M.silver, M.silverD, heap); f.position.set((r() - 0.5) * 2.4, 0.2 + r() * 0.5, (r() - 0.5) * 0.8); f.rotation.set(r() * 3, r() * 6, r() * 3); fs.push(f); } heap.userData.fs = fs; b.userData.heap = heap; b.visible = false; netBoats.push(b); }

  // ---------- update ----------
  const v3 = new THREE.Vector3();
  return {
    update(W, f, L, cam) {
      const t = f / 30;
      waterU.t.value = t; seaU.t.value = t; waterU.warm.value = W.warmWater || 0;
      palms.forEach((p, i) => p.children.forEach((l) => { if (l.userData.leaf != null) l.rotation.y = Math.sin(t * 1.2 + l.userData.leaf * 3 + i) * 0.08; }));
      weeds.forEach((w) => { w.rotation.z = Math.sin(t * 1.4 + w.userData.ph) * 0.18; w.rotation.x = Math.cos(t * 1.1 + w.userData.ph) * 0.12; });
      bangkas.forEach((b, i) => { b.rotation.x = Math.sin(t * 1.1 + i) * 0.03; if (b.position.y < 0.2) b.position.y = Math.sin(t * 0.9 + i) * 0.05; });
      // volcano: idle wisp -> eruption (W.erupt 0..1)
      const E = W.erupt || 0, idle = 0.25;
      plume.forEach((s) => { const i = s.userData.i, ph = (t * (0.08 + E * 0.25) + i / plume.length) % 1, size = idle + E * 2.6;
        s.position.set(Math.sin(i * 2.3 + t * 0.3) * (2 + ph * 10 * size), 12 + ph * (8 + E * 70), Math.cos(i * 1.7) * (2 + ph * 8 * size)); s.scale.setScalar((1.5 + ph * 7) * (0.5 + size * 0.8)); s.visible = E > 0.02 || i < 8; });
      lava.forEach((s, i) => { if (E < 0.3) { s.visible = false; return; } const ph = (t * 0.5 + i / lava.length) % 1, a = i * 2.4; s.visible = true; s.position.set(Math.cos(a) * ph * 60, 11 + ph * 50 - ph * ph * 60, Math.sin(a) * ph * 50); s.scale.setScalar(1 + (i % 3)); });
      glowCrater.material.opacity = E * 0.9;
      // old town: ash level + falling ash + day counter
      const A = W.ash || 0; ashLayer.position.y = -0.2 + A * 2.2; houses.forEach((h) => h.children.forEach((c) => { })); oldClutter.forEach((c) => { c.visible = A < 0.25; });
      dayBoard.set(W.day || 1);
      bell.rotation.z = W.bellSwing ? Math.sin(t * 8) * 0.4 : 0;
      ashFall.forEach((a) => { if (!W.ashFall) { a.visible = false; return; } const [p0, p1, p2, p3] = a.userData.p, c = W.ashFall; const ph = (t * (0.25 + p3 * 0.2) + p0) % 1;
        a.visible = true; a.position.set(c[0] + (p1 - 0.5) * 16 + Math.sin(t + p2 * 9) * 0.4, c[1] + 7 - ph * 9, c[2] + (p2 - 0.5) * 16); a.rotation.set(t * 2 + p0 * 9, t + p1 * 9, 0); });
      if (W.hut) { carryHut.visible = true; carryHut.position.set(...W.hut.pos); carryHut.rotation.set(Math.sin(t * 6) * 0.03, W.hut.yaw || 0, Math.sin(t * 5) * 0.04); } else carryHut.visible = false;
      // river dam
      const Dm = W.dam || 0; dam.forEach((d) => { const k = Math.max(0, Math.min(1, Dm * 1.6 - (d.userData.k % 7) * 0.08)); d.position.copy(d.userData.base); d.position.y = -1.6 + k * 2.1; d.scale.set(1, 0.4 + k * 0.6, 1); });
      riverFish.forEach((fi, i) => { if (!W.riverFish) { fi.visible = false; return; } fi.visible = true; const ph = (t * 0.35 + i / 6) % 1; let z = 14 + ph * 20; const blocked = Dm > 0.7; if (blocked && z > 33) z = 33 - (z - 33) * 0.6; fi.position.set(RIV[0] + (i - 2.5) * 0.9, 0.04 + Math.abs(Math.sin(t * 3 + i)) * 0.08, z); fi.rotation.set(0, blocked && ph > 0.55 ? Math.PI / 2 : -Math.PI / 2, 0); fi.userData.tail.rotation.y = Math.sin(t * 14 + i) * 0.5; });
      // rain + rings
      rain.forEach((d) => { if (!W.rain) { d.visible = false; return; } const [p0, p1, p2] = d.userData.p, c = W.rain; const ph = (t * 1.6 + p0) % 1; d.visible = true; d.position.set(c[0] + (p1 - 0.5) * 18, 6 - ph * 6, c[2] + (p2 - 0.5) * 18); });
      rings.forEach((r) => { if (!W.rain) { r.visible = false; return; } const [p0, p1] = r.userData.p, ph = (t * 0.8 + p0) % 1, c = W.rain; r.visible = true; r.position.set(c[0] + (p0 - 0.5) * 14, 0.02, c[2] + (p1 - 0.5) * 14); r.scale.setScalar(0.1 + ph * 0.8); });
      bubbles.forEach((b) => { if (!W.bubbles) { b.visible = false; return; } const [p0, p1, p2] = b.userData.p, c = W.bubbles, ph = (t * 0.3 + p0) % 1; b.visible = true; b.position.set(c[0] + (p1 - 0.5) * 6 + Math.sin(t * 3 + p2 * 9) * 0.1, c[1] + ph * 4, c[2] + (p2 - 0.5) * 6); });
      gaugeBar.scale.y = Math.max(0.03, W.salt ?? 1); gauge.visible = W.gauge !== false;
      // basin: salt crystals rising off the tuyo and dissolving
      salts.forEach((s) => { const i = s.userData.i, ph = (t * 0.6 + i / salts.length) % 1; const on = W.soak ? 1 : 0; s.visible = !!on && ph < 0.8; s.position.set(Math.sin(i * 2.1) * 0.25 * (0.5 + ph), 0.2 + ph * 0.5, Math.cos(i * 1.7) * 0.2); s.scale.setScalar(1.2 - ph * 1.2); s.rotation.set(t * 2 + i, t + i, 0); });
      tuyo.forEach((tt, i) => { tt.position.y = 0.2 + Math.sin(t * 2 + i) * 0.006; });
      // jar fish swims in circles
      { const a = t * 1.6; jarFish.position.set(Math.cos(a) * 0.08, 0.15 + Math.sin(t * 2.3) * 0.03, Math.sin(a) * 0.08); jarFish.rotation.y = -a - Math.PI / 2; jarFish.userData.tail.rotation.y = Math.sin(t * 16) * 0.5; jarFish.visible = W.jarFish !== false; }
      card.visible = W.card !== false;
      // school of tawilis: mode 'swirl' (underwater around c), 'leap' (sunset finale arcs over the lake), 'release' (one fish) or hidden
      school.forEach((fi, i) => { const S = W.school; if (!S || i >= (S.n ?? 70)) { fi.visible = false; return; } fi.visible = true; const r = P.rng(i * 7 + 1); const a = r(), b = r(), c2 = r();
        if (S.mode === 'swirl') { const ang = t * (0.5 + a * 0.3) + i * 0.6, rad = (S.r ?? 2.2) * (0.5 + b * 0.8); const x = S.c[0] + Math.cos(ang) * rad, z = S.c[2] + Math.sin(ang) * rad, y = S.c[1] + (c2 - 0.5) * 1.6 + Math.sin(t * 2 + i) * 0.15;
          fi.position.set(x, y, z); fi.rotation.set(0, -ang - Math.PI, Math.sin(t * 3 + i) * 0.1); }
        else if (S.mode === 'leap') { const ph = (t * (0.45 + a * 0.2) + b) % 1, lane = (c2 - 0.5) * (S.w ?? 26); const x = S.c[0] + lane, z = S.c[2] - 6 + (ph - 0.5) * 8 + a * 4, y = Math.sin(ph * Math.PI) * (1.6 + a * 1.4) - 0.2;
          fi.position.set(x, y, z); fi.rotation.set(0, Math.PI / 2, (0.5 - ph) * 2.2); fi.scale.setScalar(0.42); fi.visible = y > -0.15; }
        fi.userData.tail.rotation.y = Math.sin(t * 14 + i) * 0.5; });
      seaFish.forEach((fi, i) => { const S = W.seaFish; if (!S) { fi.visible = false; return; } fi.visible = true; const dead = i < (S.dead ?? 0); const r = P.rng(i * 13 + 3); const a = r(), b = r();
        if (dead) { const k = S.k ?? 0; fi.position.set(S.c[0] + (a - 0.5) * 5, S.c[1] + (b - 0.5) * 1.2 + k * 2.6, S.c[2] + (r() - 0.5) * 3); fi.rotation.set(Math.PI * Math.min(1, k * 2), a * 6, 0); fi.visible = k < 0.98; }
        else { const ang = t * 0.6 + i; fi.position.set(S.c[0] + Math.cos(ang) * (1.0 + a * 1.4), S.c[1] + (b - 0.5) * 1.2, S.c[2] - 1 + Math.sin(ang) * (1.0 + a * 1.4)); fi.rotation.set(0, -ang - Math.PI, 0); }
        fi.userData.tail.rotation.y = dead ? 0 : Math.sin(t * 12 + i) * 0.5; });
      // release splash
      splash.forEach((s, i) => { if (!W.splash) { s.visible = false; return; } const k = W.splash.age, a = i / splash.length * Math.PI * 2, v = 1.2 + (i % 4) * 0.4; const y = W.splash.o[1] + v * 2.2 * k - 4.9 * k * k; s.visible = y > W.splash.o[1] - 0.2 && k < 0.9; s.position.set(W.splash.o[0] + Math.cos(a) * v * k * 0.6, y, W.splash.o[2] + Math.sin(a) * v * k * 0.6); });
      // sparkles: [{x,y,z,age,s}]
      let si = 0; for (const sp of W.sparks || []) for (let k = 0; k < 6 && si < sparks.length; k++, si++) { const s = sparks[si], a = sp.age, d = 0.05 + a * 0.5 * (sp.s || 1), an = k / 6 * Math.PI * 2 + sp.x; s.visible = a < 0.7; s.position.set(sp.x + Math.cos(an) * d, sp.y + Math.sin(an) * d, sp.z); const sc = Math.max(0, 1 - a / 0.7) * (sp.s || 1); s.scale.set(sc, sc * 2.2, sc); s.rotation.y = a * 6; }
      for (; si < sparks.length; si++) sparks[si].visible = false;
      globeG.visible = !!W.globe; globe.rotation.y = t * 0.8; pin.visible = !!W.pin; if (W.pin) { const k = W.pin; pin.position.y = (1 - Math.min(1, k)) * 30 + Math.sin(t * 2) * 0.4; }
      stampPlate.visible = !!W.stamp; if (W.stamp) { const k = W.stamp; stampPlate.position.z = 0.08 + Math.max(0, 1 - k * 3) * 3; stampPlate.rotation.z = -0.12; stampPlate.scale.setScalar(1 + Math.max(0, 1 - k * 3) * 0.6); }
      bawal.visible = !!W.bawal;
      netBoats.forEach((b, i) => { b.visible = !!W.overfish; if (!W.overfish) return; const k = W.overfish; b.userData.heap.scale.setScalar(0.4 + Math.min(1, k) * 0.9); b.userData.heap.position.y = 0.4 + Math.sin(t * 2 + i) * 0.03; b.userData.heap.userData.fs.forEach((fi, j) => { fi.rotation.z += Math.sin(t * 9 + j) * 0.02; }); });
    },
  };
}
