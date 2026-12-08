// ---------- "Ang Sardinas na Hindi pa Nakakakita ng Dagat" cast (locked Ricks look: thick FC ink, soft shade, painted detail) ----------
OUTFIT.camisa = (g, b, o) => { // camisa de chino: collarless, buttoned placket, rolled sleeves, trousers
  const c = o.top ?? "#f3ead6"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  if (o.stripe) for (let i = -6; i <= 6; i++) line(g, [[b.cx + i * 18, b.y0 - 20], [b.cx + i * 18, b.y1 + 20]], 3, o.stripe);
  line(g, [[b.cx, b.y0 + 2], [b.cx, b.y0 + 120]], 3, mulc(c, 0.75)); for (const k of [24, 52, 80, 108]) ell(g, b.cx + 6, b.y0 + k, 4, 4, "#e9e2cf", 2);
  line(g, qc([b.cx - 26, b.y0 - 4], [b.cx, b.y0 + 12], [b.cx + 26, b.y0 - 4]), 3);
  g.fillStyle = o.pants ?? "#e8e0c8"; g.fillRect(b.x0 - 20, b.y1 - 48, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 48], [b.x1 + 20, b.y1 - 48]], 3);
  if (o.sash) { g.fillStyle = o.sash; g.fillRect(b.x0 - 20, b.y1 - 62, b.w + 40, 16); line(g, [[b.x0 - 20, b.y1 - 62], [b.x1 + 20, b.y1 - 62]], 2.5); }
};
OUTFIT.baro = (g, b, o) => { // baro't saya: sheer blouse with pañuelo over the shoulders, striped skirt, tapis
  const s = o.skirt ?? "#b3412e"; g.fillStyle = s; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (let i = -8; i <= 8; i++) line(g, [[b.cx + i * 14, b.y0 + 60], [b.cx + i * 16, b.y1 + 20]], 4, mulc(s, 0.72));
  P(g, [[b.x0 - 20, b.y0 - 20], [b.x1 + 20, b.y0 - 20], [b.x1 + 20, b.y0 + 70], [b.x0 - 20, b.y0 + 70]]); fillLine(g, "#f6f0e2", 3);
  P(g, [[b.x0 - 20, b.y0 + 4], [b.cx, b.y0 + 70], [b.x1 + 20, b.y0 + 4], [b.x1 + 20, b.y0 - 20], [b.x0 - 20, b.y0 - 20]]); fillLine(g, o.panuelo ?? "#f2d27a", 3);
  for (let i = -3; i <= 3; i++) ell(g, b.cx + i * 18, b.y0 + 30 - Math.abs(i) * 6, 3.5, 3.5, "#fffbf0", 1.5);
  P(g, [[b.cx - 50, b.y0 + 110], [b.cx + 50, b.y0 + 110], [b.cx + 56, b.y1 + 20], [b.cx - 56, b.y1 + 20]]); fillLine(g, o.tapis ?? "#2a2a3a", 3);
  for (let k = 0; k < 4; k++) line(g, [[b.cx - 52, b.y0 + 130 + k * 26], [b.cx + 52, b.y0 + 130 + k * 26]], 2.5, "#d9a640");
};
OUTFIT.habit = (g, b, o) => { // Augustinian friar: black habit, leather belt, hood collar
  const c = o.top ?? "#26222a"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  P(g, [...qc([b.x0 - 10, b.y0 - 10], [b.cx, b.y0 + 70], [b.x1 + 10, b.y0 - 10]), [b.x1 + 10, b.y0 - 20], [b.x0 - 10, b.y0 - 20]]); fillLine(g, mulc(c, 1.5), 3);
  g.fillStyle = "#5a3a22"; g.fillRect(b.x0 - 20, b.y0 + 120, b.w + 40, 12); line(g, [[b.x0 - 20, b.y0 + 120], [b.x1 + 20, b.y0 + 120]], 2); line(g, [[b.cx + 20, b.y0 + 132], [b.cx + 24, b.y1]], 5, "#5a3a22");
  for (let i = -2; i <= 2; i++) line(g, [[b.cx + i * 26, b.y0 + 140], [b.cx + i * 34, b.y1 + 20]], 2.2, mulc(c, 1.6));
  line(g, [[b.cx - 8, b.y0 + 64], [b.cx - 8, b.y0 + 100]], 4, "#d9a640"); line(g, [[b.cx - 20, b.y0 + 76], [b.cx + 4, b.y0 + 76]], 4, "#d9a640");
};
OUTFIT.sando = (g, b, o) => { // fisherman: sando, shorts
  const c = o.top ?? "#f4f1ea"; g.fillStyle = "#8a5a3a"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  P(g, [[b.cx - 46, b.y0 - 20], [b.cx - 22, b.y0 - 20], [b.cx - 18, b.y0 + 30], [b.cx + 18, b.y0 + 30], [b.cx + 22, b.y0 - 20], [b.cx + 46, b.y0 - 20], [b.x1 + 20, b.y0 + 40], [b.x1 + 20, b.y1 + 20], [b.x0 - 20, b.y1 + 20], [b.x0 - 20, b.y0 + 40]]); fillLine(g, c, 3);
  if (o.print) { ell(g, b.cx, b.y0 + 96, 22, 18, o.print, 3); }
  g.fillStyle = o.pants ?? "#3d5a8a"; g.fillRect(b.x0 - 20, b.y1 - 50, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 50], [b.x1 + 20, b.y1 - 50]], 3);
};
OUTFIT.barong = (g, b, o) => { // barong tagalog: sheer cream with embroidery
  g.fillStyle = "#f3ead2"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  g.save(); g.globalAlpha = 0.5; for (let i = -3; i <= 3; i++) line(g, [[b.cx + i * 22, b.y0 - 20], [b.cx + i * 22, b.y1 + 20]], 2, "#c9b88a"); g.restore();
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const x = b.cx + s * 18, y = b.y0 + 20 + k * 26; line(g, qc([x, y], [x + s * 14, y + 8], [x, y + 18]), 2.5, "#b89a5a"); ell(g, x + s * 6, y + 9, 3, 3, "#b89a5a", 0); }
  g.fillStyle = "#2a2a35"; g.fillRect(b.x0 - 20, b.y1 - 34, b.w + 40, 60); line(g, [[b.x0 - 20, b.y1 - 34], [b.x1 + 20, b.y1 - 34]], 3);
};
HATS.salakot = (g, cx, cy, o) => { const c = o.hatCol ?? "#d9b56a"; g.save(); g.translate(cx, cy - 108); g.scale(0.9, 0.8);
  const pts = [[-170, 10], [0, -120], [170, 10], ...qc([170, 10], [0, 40], [-170, 10])]; softShade(g, pts, 0, -30, 160, c, mulc(c, [0.78, 0.7, 0.55]));
  clip(g, pts, () => { for (let i = -8; i <= 8; i++) line(g, [[0, -120], [i * 24, 30]], 2, mulc(c, 0.72)); for (let k = 1; k < 5; k++) line(g, [[-k * 34, -120 + k * 26], [k * 34, -120 + k * 26]], 2, mulc(c, 0.8)); });
  inkRing(g, pts, 9, 0.3, Math.PI * 0.5, FC); ell(g, 0, -122, 12, 9, mulc(c, 0.7), 4); g.restore(); };
HATS.putong = (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); const c = o.hatCol ?? "#c0392b"; const band = [[cx - 102, cy - 60], ...qc([cx - 102, cy - 60], [cx, cy - 92], [cx + 102, cy - 60]), [cx + 104, cy - 36], ...qc([cx + 104, cy - 36], [cx, cy - 66], [cx - 104, cy - 36])];
  softShade(g, band, cx, cy - 60, 100, c, mulc(c, 0.7)); inkRing(g, band, 7, 0.3, Math.PI * 0.5, FC); P(g, [[cx + 96, cy - 50], [cx + 140, cy - 30], [cx + 128, cy - 6], [cx + 100, cy - 36]]); fillLine(g, c, 4); };
HATS.bandana = (g, cx, cy, o) => { const c = o.hatCol ?? "#3d8fd6"; const d = [[cx - 102, cy - 30], ...qc([cx - 102, cy - 30], [cx - 104, cy - 138], [cx, cy - 132]), ...qc([cx, cy - 132], [cx + 104, cy - 138], [cx + 102, cy - 30])];
  softShade(g, d, cx, cy - 90, 100, c, mulc(c, 0.7)); clip(g, d, () => { for (let i = 0; i < 12; i++) ell(g, cx - 90 + (i % 4) * 60, cy - 120 + Math.floor(i / 4) * 34, 7, 7, "#f4f1ea", 0); }); inkRing(g, d, 8, 0.3, Math.PI * 0.5, FC);
  P(g, [[cx + 90, cy - 40], [cx + 130, cy - 14], [cx + 118, cy + 6], [cx + 92, cy - 20]]); fillLine(g, c, 4); };
HATS.tonsure = (g, cx, cy, o) => { const c = o.hair ?? "#5a4030"; for (let i = 0; i < 11; i++) { const a = (200 + i * 14) * D2R; ell(g, cx + Math.cos(a) * 92, cy - 30 + Math.sin(a) * 70, 20, 16, c, 3); } };
HATS.towel = (g, cx, cy0, o) => { const cy = cy0 - 22, c = o.hatCol ?? "#f4f1ea"; const d = [[cx - 104, cy - 20], ...qc([cx - 104, cy - 20], [cx - 104, cy - 136], [cx, cy - 130]), ...qc([cx, cy - 130], [cx + 104, cy - 136], [cx + 104, cy - 20]), [cx + 116, cy + 40], [cx + 96, cy + 50], [cx + 90, cy - 10], ...qc([cx + 90, cy - 10], [cx, cy - 60], [cx - 90, cy - 10])];
  softShade(g, d, cx, cy - 80, 110, c, mulc(c, 0.75)); inkRing(g, d, 8, 0.3, Math.PI * 0.5, FC); line(g, [[cx - 90, cy - 50], [cx + 90, cy - 50]], 3, "#e2453c"); };
PROPS.fish = (g, x, y) => { const p = [[x - 40, y], ...qc([x - 40, y], [x - 6, y - 22], [x + 30, y - 2]), [x + 52, y - 16], [x + 50, y + 14], [x + 30, y + 2], ...qc([x + 30, y + 2], [x - 6, y + 20], [x - 40, y])];
  P(g, p); fillLine(g, "#b9c9d6", 4, FC); line(g, qc([x - 28, y - 4], [x, y - 12], [x + 26, y - 2]), 3, "#6f8ca8"); ell(g, x - 26, y - 3, 4, 4, FC, 0); };
PROPS.bayong = (g, x, y) => { P(g, [[x - 34, y], [x + 34, y], [x + 28, y + 60], [x - 28, y + 60]]); fillLine(g, "#d9b56a", 4, FC); for (let i = 1; i < 4; i++) line(g, [[x - 32, y + i * 15], [x + 32, y + i * 15]], 2, "#a8803a"); line(g, qc([x - 20, y], [x, y - 30], [x + 20, y]), 4, "#8a5a3a"); };
PROPS.paddle = (g, x, y) => { line(g, [[x, y + 120], [x + 10, y - 120]], 9, FC); line(g, [[x, y + 120], [x + 10, y - 120]], 5, "#a8743f"); P(g, sup(x + 12, y - 140, 16, 40, 2.4, 2.4)); fillLine(g, "#a8743f", 4); };
PROPS.stamp = (g, x, y) => { P(g, [[x - 22, y - 10], [x + 22, y - 10], [x + 22, y + 10], [x - 22, y + 10]]); fillLine(g, "#c0262f", 4); line(g, [[x, y - 10], [x, y - 40]], 10, FC); line(g, [[x, y - 10], [x, y - 40]], 6, "#8a5a3a"); ell(g, x, y - 46, 12, 12, "#8a5a3a", 4); };
PROPS.chair = (g, x, y) => { P(g, [[x - 30, y - 70], [x + 30, y - 70], [x + 30, y + 10], [x - 30, y + 10]]); fillLine(g, "#8a5a3a", 4); for (let i = -1; i <= 1; i++) line(g, [[x + i * 18, y - 64], [x + i * 18, y + 4]], 3, "#5a3a22"); };

// ---------- the cast ----------
const CASTDEF = {
  lolo:     { o: { outfit: 'camisa', top: '#f3ead6', stripe: '#9cb8d6', pants: '#3d5a8a', hat: 'salakot', moustache: '#efece4', shoes: '#5a3a22' } },
  utoy:     { o: { kid: true, outfit: 'tee', top: '#e2453c', pants: '#3b5b9a', hat: 'cap', hatCol: '#2f6fb5', shoes: '#f4f1ea' } },
  ineng:    { o: { kid: true, outfit: 'dress', top: '#f2c14e', hairStyle: 'pigtails', hair: '#2b1f1c', shoes: '#e2453c' } },
  prayle:   { o: { outfit: 'habit', hairStyle: 'tonsure', hair: '#6a4a32' } },
  juan:     { o: { outfit: 'camisa', top: '#f3ead6', pants: '#efe8d6', hat: 'salakot', hatCol: '#c9a55a', sash: '#c0392b' } },
  pedro:    { o: { outfit: 'camisa', top: '#d6e4c8', pants: '#b99a6a', hat: 'putong', hatCol: '#e2453c', hair: '#2b1f1c', moustache: '#2b1f1c' } },
  maria:    { o: { outfit: 'baro', skirt: '#b3412e', panuelo: '#f2d27a', hairStyle: 'bun', hair: '#1e1714' } },
  lola:     { o: { outfit: 'baro', skirt: '#3d6b8a', panuelo: '#e9e2cf', tapis: '#5a2a3a', hairStyle: 'bun', hair: '#d9d2c4', glasses: 'round' } },
  tindera:  { o: { outfit: 'apron', top: '#e58ab8', pants: '#4a4f5c', hat: 'bandana', hatCol: '#3d8fd6' } },
  mangisda: { o: { outfit: 'sando', top: '#f4f1ea', pants: '#3d5a8a', hat: 'towel', moustache: '#2b1f1c' } },
  mangisda2:{ o: { outfit: 'sando', top: '#f2c14e', pants: '#5a3d4a', hat: 'cap', hatCol: '#2f8f5a', print: '#e2453c' } },
  opisyal:  { o: { outfit: 'barong', hairStyle: 'hair', hair: '#2b1f1c', glasses: 'round' } },
};
const drawCast = (p, who, opts = {}) => {
  const g = p.g, d = CASTDEF[who], s = opts.scale ?? 1;
  g.save(); g.translate(300, opts.pose === 'sit' ? 805 : 975); g.scale(s, s);
  rick(g, { ...d.o, ...(opts.o || {}) }, opts);
  g.restore();
};
export const drawCastX = drawCast;
export const CAST = CASTDEF;
