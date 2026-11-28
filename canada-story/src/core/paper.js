// PAPER DIORAMA kit: everything in the world is a piece of cut card standing in a shoebox stage.
//   paperize(canvas, { edge, grain })   gives any drawn cut-out a cream card rim + paper fibre (done in place)
//   card(col) · cardMat(col)            paper-grain textures / materials for 3D papercraft (boxes, cylinders)
//   flat(draw, w, h, { halo })          a standing card cut-out (plane) from a 2D drawing, with a soft shadow halo
//   paperOverlay(ctx)                    fibre + vignette laid over the whole frame
import * as THREE from 'three';

const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const CREAM = '#FBF3E2', INKP = '#3E2C1E';

let FIB = null;
/** a tileable 256² paper fibre pattern (light + dark specks and fibres on transparent) */
export function fibre() {
  if (FIB) return FIB;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 2600; i++) { const x = rnd(i) * 256, y = rnd(i + 7.3) * 256, a = rnd(i + 2.1); g.fillStyle = a > 0.5 ? `rgba(255,255,255,${0.10 + a * 0.12})` : `rgba(60,40,20,${0.05 + a * 0.10})`; g.fillRect(x, y, 1 + rnd(i + 4) * 2, 1 + rnd(i + 5) * 2); }
  g.lineWidth = 1; for (let i = 0; i < 160; i++) { const x = rnd(i * 3.3) * 256, y = rnd(i * 5.1) * 256, a = rnd(i * 1.7) * 6.28, l = 6 + rnd(i * 2.9) * 16; g.strokeStyle = i % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(80,55,30,0.12)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 3, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return (FIB = c);
}

/** give a transparent drawing a cream card rim (cut with scissors) and paper fibre. In place. */
export function paperize(cv, { edge = 9, grain = 1, shade = true } = {}) {
  const w = cv.width, h = cv.height, g = cv.getContext('2d');
  const src = document.createElement('canvas'); src.width = w; src.height = h; src.getContext('2d').drawImage(cv, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  // rim: the silhouette grown by `edge` px, filled cream
  const rim = document.createElement('canvas'); rim.width = w; rim.height = h; const r = rim.getContext('2d');
  const n = 16; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; r.drawImage(src, Math.cos(a) * edge, Math.sin(a) * edge); }
  r.drawImage(src, 0, 0); r.globalCompositeOperation = 'source-in'; r.fillStyle = CREAM; r.fillRect(0, 0, w, h);
  g.drawImage(rim, 0, 0); g.drawImage(src, 0, 0);
  // fibre over everything that is paper
  if (grain) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = grain; g.fillStyle = g.createPattern(fibre(), 'repeat'); g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
  // gentle light falloff (top-left lit) so the card isn't perfectly flat
  if (shade) { g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, 0, w * 0.4, h); gr.addColorStop(0, 'rgba(255,240,215,0.10)'); gr.addColorStop(1, 'rgba(60,35,15,0.10)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.restore(); return cv;
}

const CARD = {};
/** coloured card texture with fibre (repeatable) */
export function card(col, rep = [1, 1]) {
  let t = CARD[col];
  if (!t) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 256, 256); g.fillStyle = g.createPattern(fibre(), 'repeat'); g.fillRect(0, 0, 256, 256);
    t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; CARD[col] = t; }
  const u = t.clone(); u.repeat.set(rep[0], rep[1]); u.needsUpdate = true; return u;
}
export const cardMat = (col, rep) => new THREE.MeshStandardMaterial({ map: card(col, rep), roughness: 1, metalness: 0 });

/** a standing flat card from a 2D drawing. draw(g, w, h) draws in px on a transparent canvas; size in metres.
 *  The cut-out gets a cream rim, fibre and a soft halo shadow (looks like it stands off the layer behind). Base at y=0. */
export function flat(draw, pxW, pxH, mW, { halo = 1, edge = 9, pad = 40, shadow = true, alphaTest = 0.02 } = {}) {
  const c = document.createElement('canvas'); c.width = pxW + pad * 2; c.height = pxH + pad * 2; const g = c.getContext('2d');
  g.translate(pad, pad); draw(g, pxW, pxH); g.setTransform(1, 0, 0, 1, 0, 0);
  paperize(c, { edge });
  if (halo) { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const q = o.getContext('2d'); q.filter = `blur(${12 * halo}px)`; q.globalAlpha = 0.45; q.drawImage(c, 10 * halo, 8 * halo); q.globalCompositeOperation = 'source-in'; q.filter = 'none'; q.globalAlpha = 1; q.fillStyle = 'rgba(40,20,8,0.55)'; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'source-over'; q.drawImage(c, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(o, 0, 0); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const s = mW / pxW, W = c.width * s, H = c.height * s, geo = new THREE.PlaneGeometry(W, H); geo.translate(0, H / 2 - pad * s, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest, side: THREE.DoubleSide, toneMapped: false, depthWrite: true }));
  if (shadow) { m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.6 }); }
  const grp = new THREE.Group(); grp.add(m); grp.mesh = m; return grp;
}

/** torn / scissor-cut ridge path helper for hills: returns points along a wavy top edge */
export function ridge(w, h, seed, bumps = 3) { const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 60 * w, k = i / 60; const y = h * (0.35 + 0.3 * Math.sin(k * Math.PI * bumps + seed) * 0.5 + 0.18 * Math.sin(k * 17 + seed * 3) * 0.3 + 0.25 * Math.sin(k * Math.PI)); pts.push([x, h - y * 1.0]); } return pts; }

let OV = null;
export function paperOverlay(ctx) {
  if (!OV) { OV = document.createElement('canvas'); OV.width = 1080; OV.height = 1920; const g = OV.getContext('2d'); g.fillStyle = g.createPattern(fibre(), 'repeat'); g.fillRect(0, 0, 1080, 1920);
    const v = g.createRadialGradient(540, 900, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(40,20,5,0)'); v.addColorStop(1, 'rgba(40,20,5,0.32)'); g.fillStyle = v; g.fillRect(0, 0, 1080, 1920); }
  ctx.save(); ctx.globalAlpha = 0.85; ctx.drawImage(OV, 0, 0); ctx.restore();
}
