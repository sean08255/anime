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


OUTFIT.frock = (g, b, o) => { // 1880s ilustrado: long frock coat, waistcoat, white shirt, cravat
  const c = o.top ?? "#2a2838"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  P(g, [[b.cx - 34, b.y0 - 10], [b.cx + 34, b.y0 - 10], [b.cx + 30, b.y0 + 150], [b.cx - 30, b.y0 + 150]]); fillLine(g, o.vest ?? "#8a2a3a", 3);
  P(g, [[b.cx - 22, b.y0 - 10], [b.cx + 22, b.y0 - 10], [b.cx, b.y0 + 50]]); fillLine(g, "#fbf7ee", 3);
  P(g, [[b.cx - 14, b.y0 + 4], [b.cx + 14, b.y0 + 4], [b.cx + 8, b.y0 + 26], [b.cx - 8, b.y0 + 26]]); fillLine(g, o.cravat ?? "#f2e2b8", 2.5);
  for (const k of [70, 100, 130]) ell(g, b.cx, b.y0 + k, 4.5, 4.5, "#e2b04a", 2);
  for (const s of [-1, 1]) { P(g, [[b.cx + s * 34, b.y0 - 10], [b.cx + s * 70, b.y0 + 10], [b.cx + s * 40, b.y0 + 60]]); fillLine(g, mulc(c, 1.3), 3); }
  line(g, qc([b.cx - 30, b.y0 + 100], [b.cx - 6, b.y0 + 120], [b.cx + 26, b.y0 + 104]), 3, "#e2b04a");
};
HATS.peineta = (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); P(g, [...qc([cx - 50, cy - 104], [cx, cy - 190], [cx + 50, cy - 104])]); fillLine(g, "#e2b04a", 5); for (let i = -3; i <= 3; i++) ell(g, cx + i * 14, cy - 150 + Math.abs(i) * 8, 4, 4, "#fff4c0", 1.5); };
PROPS.fan = (g, x, y) => { g.save(); g.translate(x, y); for (let i = -4; i <= 4; i++) { g.save(); g.rotate(i * 0.18); P(g, [[0, 0], [-9, -70], [9, -70]]); fillLine(g, i % 2 ? "#e2453c" : "#f2c14e", 2.5, FC); g.restore(); } ell(g, 0, 0, 7, 7, FC, 0); g.restore(); };
PROPS.basket = (g, x, y) => { P(g, [[x - 38, y - 6], [x + 38, y - 6], [x + 30, y + 44], [x - 30, y + 44]]); fillLine(g, "#c9a55a", 4, FC); for (let i = 1; i < 4; i++) line(g, [[x - 36, y - 6 + i * 12], [x + 36, y - 6 + i * 12]], 2, "#8a6a2a"); for (let i = 0; i < 7; i++) ell(g, x - 26 + i * 9, y - 10 - (i % 2) * 6, 6, 6, "#d0262f", 2); };
PROPS.cup = (g, x, y) => { P(g, [[x - 14, y - 18], [x + 14, y - 18], [x + 11, y + 16], [x - 11, y + 16]]); fillLine(g, "#c9d0d6", 3); g.fillStyle = "#3a2010"; g.fillRect(x - 12, y - 16, 24, 6); line(g, qc([x + 14, y - 10], [x + 26, y - 2], [x + 12, y + 8]), 3); };
PROPS.pointer = (g, x, y) => { line(g, [[x, y], [x + 70, y - 90]], 6, FC); line(g, [[x, y], [x + 70, y - 90]], 3, "#8a5a32"); };


// ---------- Agoncillo additions ----------
OUTFIT.heneral = (g, b, o) => { // 1898 revolutionary general: rayadillo pinstripe jacket, high collar, gold buttons, epaulettes, red sash
  const c = o.top ?? "#e3e9ef"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (let i = -12; i <= 12; i++) line(g, [[b.cx + i * 10, b.y0 - 20], [b.cx + i * 10, b.y1 + 20]], 1.5, "#8aa2c8");
  P(g, [[b.cx - 32, b.y0 - 20], [b.cx + 32, b.y0 - 20], [b.cx + 30, b.y0 + 10], [b.cx - 30, b.y0 + 10]]); fillLine(g, "#26304d", 3);
  line(g, [[b.cx, b.y0 + 10], [b.cx, b.y1 - 44]], 3, mulc(c, 0.7)); for (const k of [34, 62, 90, 118]) ell(g, b.cx + 8, b.y0 + k, 5, 5, "#e5c158", 2.5);
  for (const s of [-1, 1]) { P(g, [[b.cx + s * 38, b.y0 - 10], [b.cx + s * 76, b.y0 - 6], [b.cx + s * 76, b.y0 + 14], [b.cx + s * 38, b.y0 + 12]]); fillLine(g, "#e5c158", 2.5); }
  P(g, [[b.x0 - 20, b.y0 + 128], [b.x1 + 20, b.y0 + 104], [b.x1 + 20, b.y0 + 126], [b.x0 - 20, b.y0 + 150]]); fillLine(g, "#c4202f", 2.5);
  g.fillStyle = "#26304d"; g.fillRect(b.x0 - 20, b.y1 - 42, b.w + 40, 62); line(g, [[b.x0 - 20, b.y1 - 42], [b.x1 + 20, b.y1 - 42]], 3);
};
PROPS.needle = (g, x, y) => { line(g, qc([x + 18, y - 84], [x + 56, y - 40], [x + 30, y + 50]), 5, "#c4202f"); line(g, [[x - 4, y + 10], [x + 20, y - 96]], 10, FC); line(g, [[x - 4, y + 10], [x + 20, y - 96]], 5, "#eef2f6"); ell(g, x + 18, y - 86, 3.5, 6, null, 2.5);
  for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) line(g, [[x + 22, y - 100], [x + 22 + dx * 18, y - 100 + dy * 18]], 3, "#fffbe0"); };
const miniFlag = (g, x, y, w, h) => { P(g, [[x, y], [x + w, y], [x + w, y + h / 2], [x, y + h / 2]]); fillLine(g, "#1f3f9a", 3, FC); P(g, [[x, y + h / 2], [x + w, y + h / 2], [x + w, y + h], [x, y + h]]); fillLine(g, "#c4202f", 3, FC);
  P(g, [[x, y], [x + w * 0.43, y + h / 2], [x, y + h]]); fillLine(g, "#fbf8f0", 3, FC); ell(g, x + w * 0.15, y + h / 2, h * 0.1, h * 0.1, "#f2c14e", 2); };
PROPS.flag = (g, x, y) => { line(g, [[x, y + 30], [x + 4, y - 150]], 8, FC); line(g, [[x, y + 30], [x + 4, y - 150]], 4, "#c9a55a"); miniFlag(g, x + 4, y - 150, 92, 58); };
PROPS.cloth = (g, x, y) => { miniFlag(g, x - 40, y - 26, 80, 50); for (let i = 1; i < 3; i++) line(g, [[x - 40, y - 26 + i * 16], [x + 40, y - 26 + i * 16]], 1.6, "rgba(0,0,0,.25)"); };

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
  don:      { o: { outfit: 'frock', top: '#2a2838', vest: '#8a2a3a', hat: 'tophat', moustache: '#2b1f1c' } },
  don2:     { o: { outfit: 'frock', top: '#3d2a1a', vest: '#2f6b4a', hat: 'bowler', hatCol: '#2a2428', moustache: '#6a4a32', glasses: 'round' } },
  dona:     { o: { outfit: 'baro', skirt: '#7b3f8c', panuelo: '#f6e6d6', tapis: '#2a1a3a', hairStyle: 'bun', hat: 'peineta', hair: '#1e1714' } },
  prayle2:  { o: { outfit: 'habit', top: '#6a4a32', hairStyle: 'tonsure', hair: '#3a2a20' } },
  magsasaka:{ o: { outfit: 'camisa', top: '#e9e2cf', pants: '#5a4a3a', hat: 'salakot', moustache: '#2b1f1c' } },
  pitas:    { o: { outfit: 'baro', skirt: '#2f8f5a', panuelo: '#e9e2cf', tapis: '#5a3a22', hat: 'bandana', hatCol: '#e2453c' } },
  cochero:  { o: { outfit: 'camisa', top: '#d6e4f0', pants: '#2a2838', hat: 'cap', hatCol: '#2a2838', moustache: '#3a2a20' } },
  guardia:  { o: { outfit: 'uniform', hat: 'gendarme', moustache: '#2b1f1c' } },
  marcela:  { o: { outfit: 'baro', skirt: '#1f3f7a', panuelo: '#fbf6ea', tapis: '#7e1822', hairStyle: 'bun', hair: '#1e1714' } },
  lorenza:  { o: { kid: true, outfit: 'dress', top: '#8fbfe0', hairStyle: 'curly', hair: '#2b1f1c', shoes: '#5a3a22' } },
  delfina:  { o: { outfit: 'baro', skirt: '#c45a8a', panuelo: '#fbf6ea', tapis: '#3a2a4a', hairStyle: 'bun', hat: 'peineta', hair: '#1e1714' } },
  aguinaldo:{ o: { outfit: 'heneral', hairStyle: 'hair', hair: '#1e1714', shoes: '#2a1a14' } },
  felipe:   { o: { outfit: 'frock', top: '#2a2838', vest: '#5a5a6a', cravat: '#fbf7ee', hairStyle: 'hair', hair: '#2b1f1c', moustache: '#2b1f1c', glasses: 'round' } },
  reader:   { o: { outfit: 'frock', top: '#3a3040', vest: '#e9e2cf', hairStyle: 'hair', hair: '#2b1f1c', moustache: '#2b1f1c' } },
};
const drawCast = (p, who, opts = {}) => {
  const g = p.g, d = CASTDEF[who], s = opts.scale ?? 1;
  g.save(); g.translate(300, opts.pose === 'sit' ? 805 : 975); g.scale(s, s);
  rick(g, { ...d.o, ...(opts.o || {}) }, opts);
  g.restore();
};
export const drawCastX = drawCast;
export const CAST = CASTDEF;
