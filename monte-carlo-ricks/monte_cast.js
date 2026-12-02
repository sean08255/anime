// ---------- "The Tiny Scratch That Broke Monte Carlo" cast additions (locked Ricks look: thick FC ink, soft shade, painted detail) ----------
OUTFIT.tweed = (g, b, o) => { // Jagger: brown tweed three-piece with check lines, waistcoat, watch chain
  const c = o.top ?? "#8a5a36"; OUTFIT.suit(g, b, { ...o, top: c, tie: o.tie ?? "#2f6b4a", shirt: "#f4efe2" });
  g.save(); g.globalAlpha = 0.35; for (let i = -6; i <= 6; i++) { line(g, [[b.cx + i * 22, b.y0 - 20], [b.cx + i * 22, b.y1 + 20]], 2, mulc(c, 0.7)); line(g, [[b.x0 - 20, b.y0 + i * 22 + 110], [b.x1 + 20, b.y0 + i * 22 + 110]], 2, mulc(c, 1.25)); } g.restore();
  P(g, [[b.cx - 34, b.y0 + 96], [b.cx + 34, b.y0 + 96], [b.cx + 40, b.y0 + 178], [b.cx, b.y0 + 196], [b.cx - 40, b.y0 + 178]]); fillLine(g, "#c9a24a", 3);
  for (const k of [118, 142, 166]) ell(g, b.cx, b.y0 + k, 4.5, 4.5, FC, 0);
  line(g, qc([b.cx - 30, b.y0 + 128], [b.cx - 10, b.y0 + 150], [b.cx + 26, b.y0 + 132]), 3, "#f2c14e");
};
OUTFIT.clerk = (g, b, o) => { // clerks: dark coat, white collar, sleeve guards, pencil in pocket
  const c = o.top ?? "#3d4a63"; OUTFIT.suit(g, b, { ...o, top: c, tie: o.tie ?? "#7a2430", shirt: "#f7f5ee" });
  P(g, [[b.cx + 26, b.y0 + 70], [b.cx + 54, b.y0 + 70], [b.cx + 54, b.y0 + 92], [b.cx + 26, b.y0 + 92]]); fillLine(g, mulc(c, 0.85), 2.5);
  line(g, [[b.cx + 34, b.y0 + 52], [b.cx + 38, b.y0 + 82]], 5, "#e5b93a"); ell(g, b.cx + 34, b.y0 + 50, 3, 3, "#e58a8a", 0);
};
OUTFIT.croupier = (g, b, o) => { // black waistcoat, white shirt, red bow tie, gold buttons
  g.fillStyle = "#f7f5ee"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (const s of [-1, 1]) { P(g, [[b.cx + s * 14, b.y0 + 30], [b.cx + s * 90, b.y0 - 10], [b.cx + s * 90, b.y1 + 20], [b.cx + s * 8, b.y1 + 20]]); fillLine(g, "#1f1d26", 3); }
  for (const k of [70, 106, 142, 178]) ell(g, b.cx + 13, b.y0 + k, 5, 5, "#e5c158", 2);
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 12], [b.cx + s * 28, b.y0 - 2], [b.cx + s * 28, b.y0 + 26]]); fillLine(g, "#c0262f", 3); } ell(g, b.cx, b.y0 + 12, 7, 7, "#9a1d25", 2.5);
  g.fillStyle = "#1f1d26"; g.fillRect(b.x0 - 20, b.y1 - 40, b.w + 40, 70);
};
OUTFIT.tux = (g, b, o) => { // manager: tailcoat with a red sash and a medal
  OUTFIT.suit(g, b, { ...o, top: "#1c1a24", shirt: "#fbfaf6", tie: null, trim: "#3a3646" });
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 6], [b.cx + s * 24, b.y0 - 6], [b.cx + s * 24, b.y0 + 18]]); fillLine(g, "#1c1a24", 3); }
  P(g, [[b.x0 - 20, b.y0 + 10], [b.x0 + 8, b.y0 - 14], [b.x1 + 20, b.y1 - 60], [b.x1 + 20, b.y1 - 24]]); fillLine(g, "#c4283a", 3);
  ell(g, b.cx - 36, b.y0 + 70, 13, 13, "#e5c158", 3); P(g, [[b.cx - 44, b.y0 + 50], [b.cx - 28, b.y0 + 50], [b.cx - 32, b.y0 + 60], [b.cx - 40, b.y0 + 60]]); fillLine(g, "#3d6fb5", 2);
};
OUTFIT.gown = (g, b, o) => { // lady gambler: gown with pearl necklace and lace trim
  const c = o.top ?? "#7b3f8c"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  P(g, [...qc([b.x0 - 20, b.y0 + 20], [b.cx, b.y0 + 70], [b.x1 + 20, b.y0 + 20]), [b.x1 + 20, b.y0 - 20], [b.x0 - 20, b.y0 - 20]]); fillLine(g, "#f6e6d6", 3);
  for (let i = -4; i <= 4; i++) ell(g, b.cx + i * 11, b.y0 + 40 + Math.abs(i) * -3 + 6, 5, 5, "#fffdf6", 2);
  g.fillStyle = mulc(c, 0.75); g.fillRect(b.x0 - 20, b.y0 + 110, b.w + 40, 12); line(g, [[b.x0 - 20, b.y0 + 110], [b.x1 + 20, b.y0 + 110]], 2.5);
  for (let i = -3; i <= 3; i++) line(g, [[b.cx + i * 20, b.y0 + 130], [b.cx + i * 30, b.y1 + 10]], 2.2, mulc(c, 0.7));
};
OUTFIT.porter = (g, b, o) => { // night porter: striped shirt, braces, grey trousers
  g.fillStyle = "#e9e2d0"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  for (let i = -6; i <= 6; i++) line(g, [[b.cx + i * 16, b.y0 - 20], [b.cx + i * 16, b.y1 + 20]], 3, o.stripe ?? "#6c8fb8");
  g.fillStyle = o.pants ?? "#5a5d66"; g.fillRect(b.x0 - 20, b.y1 - 60, b.w + 40, 90); line(g, [[b.x0 - 20, b.y1 - 60], [b.x1 + 20, b.y1 - 60]], 3);
  for (const s of [-1, 1]) { line(g, [[b.cx + s * 34, b.y0 - 10], [b.cx + s * 30, b.y1 - 60]], 12, FC); line(g, [[b.cx + s * 34, b.y0 - 10], [b.cx + s * 30, b.y1 - 60]], 7, "#b3412e"); }
};
HATS.feather = (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); g.save(); g.translate(cx + 40, cy - 92); g.rotate(-14 * D2R);
  const h = sup(0, 0, 54, 22, 2, 2); softShade(g, h, 0, 0, 50, o.hatCol ?? "#2f2a4a", mulc(o.hatCol ?? "#2f2a4a", 0.65)); inkRing(g, h, 7, 0.3, Math.PI * 0.5, FC);
  const fe = [...qc([10, -10], [70, -120], [20, -170]), ...qc([20, -170], [0, -90], [10, -10])]; softShade(g, fe, 30, -90, 60, "#f3e9c9", "#d6c79c"); inkRing(g, fe, 6, 0.3, Math.PI * 0.5, FC);
  for (let i = 1; i < 7; i++) line(g, [[16 + i * 3, -20 - i * 22], [40 + i * 2, -30 - i * 22]], 2, "#bfae7f"); g.restore(); };
HATS.slick = (g, cx, cy, o) => { const c = o.hair ?? "#1d1a1c"; const pts = [...qc([cx - 100, cy - 4], [cx - 108, cy - 112], [cx, cy - 104]), ...qc([cx, cy - 104], [cx + 108, cy - 112], [cx + 100, cy - 4]), ...qc([cx + 100, cy - 4], [cx + 80, cy - 70], [cx + 12, cy - 70]), ...qc([cx + 12, cy - 70], [cx - 70, cy - 72], [cx - 100, cy - 4])];
  softShade(g, pts, cx, cy - 70, 100, c, mulc(c, 0.7)); P(g, pts); fillLine(g, null); line(g, [[cx - 6, cy - 102], [cx + 4, cy - 72]], 4, "#5a5460"); line(g, qc([cx - 60, cy - 84], [cx - 20, cy - 96], [cx + 20, cy - 92]), 3.5, mulc(c, 2.4)); };
HATS.sidepart = (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); for (const s of [-1, 1]) { P(g, [[cx + s * 96, cy - 30], [cx + s * 106, cy + 34], [cx + s * 84, cy + 40], [cx + s * 84, cy - 20]]); fillLine(g, o.hair ?? "#6b4226", 4); } };
PROPS.pad = (g, x, y) => { P(g, [[x - 24, y - 30], [x + 24, y - 34], [x + 26, y + 26], [x - 22, y + 30]]); fillLine(g, "#f8f3e2", 3.5, FC); for (let i = 0; i < 4; i++) line(g, [[x - 14, y - 16 + i * 11], [x + 16, y - 18 + i * 11]], 2, "#7c8aa6"); line(g, [[x - 22, y - 30], [x + 24, y - 34]], 6, "#7a2430"); };
PROPS.pencil = (g, x, y) => { line(g, [[x, y], [x + 30, y - 34]], 8, FC); line(g, [[x, y], [x + 30, y - 34]], 4.5, "#e5b93a"); ell(g, x + 31, y - 35, 3, 3, "#e58a8a", 0); };
PROPS.rake = (g, x, y) => { line(g, [[x, y + 40], [x + 60, y - 150]], 8, FC); line(g, [[x, y + 40], [x + 60, y - 150]], 4.5, "#9b6a3a"); P(g, [[x + 36, y - 162], [x + 90, y - 140], [x + 86, y - 132], [x + 32, y - 154]]); fillLine(g, "#9b6a3a", 3); };
PROPS.screwdriver = (g, x, y) => { line(g, [[x, y], [x + 8, y - 26]], 12, FC); line(g, [[x, y], [x + 8, y - 26]], 7, "#c0392b"); line(g, [[x + 8, y - 26], [x + 14, y - 56]], 4, "#b6bec7"); };
PROPS.chips = (g, x, y) => { for (let i = 0; i < 4; i++) { ell(g, x, y - i * 8, 20, 7, ["#c0392b", "#2f6fb5", "#e5c158", "#2f8f5a"][i], 3); } };
// a monocle drawn over the right eye of a standing adult (head centre measured from rick.js)
const monocle = (g, dx = 0, dy = 0) => { const x = 32 + dx, y = -530 + dy; ell(g, x, y, 24, 24, "rgba(220,240,255,0.25)", 5); line(g, [[x + 18, y + 18], [x + 30, y + 120]], 2.5, "#e5c158"); };

// ---------- the cast: design + draw ----------
const CASTDEF = {
  jagger:   { o: { outfit: 'tweed', top: '#8a5a36', hat: 'bowler', hatCol: '#3b2a22', moustache: '#6a3f22', shoes: '#3a2418' }, chops: '#7a4a2a' },
  clerk1:   { o: { outfit: 'clerk', top: '#3d4a63', glasses: 'round', hair: '#3a2a22', hairStyle: 'hair', tie: '#7a2430' } },
  clerk2:   { o: { outfit: 'clerk', top: '#4f5d3a', hat: 'flatcap', hatCol: '#6b5a48', tie: '#2a3550' } },
  clerk3:   { o: { outfit: 'clerk', top: '#5a3d4a', hair: '#b06a2a', hairStyle: 'sidepart', glasses: 'round', tie: '#2f6b4a' } },
  clerk4:   { o: { outfit: 'clerk', top: '#2f4f57', hat: 'bowler', hatCol: '#2a2428', moustache: '#2a1f1a', tie: '#c0392b' } },
  clerk5:   { o: { outfit: 'clerk', top: '#634a2c', hairStyle: 'bald', hair: '#d9d2c4', glasses: 'round', tie: '#3d4a63' } },
  clerk6:   { o: { outfit: 'clerk', top: '#3f3a5e', hair: '#1e1714', hairStyle: 'curly', tie: '#e5b93a' } },
  croupier: { o: { outfit: 'croupier', hairStyle: 'slick', hair: '#1d1a1c', moustache: '#1d1a1c', pants: '#1f1d26' } },
  manager:  { o: { outfit: 'tux', hat: 'tophat', moustache: '#d9d2c4', shoes: '#111' }, monocle: true },
  lady:     { o: { outfit: 'gown', top: '#7b3f8c', hair: '#6b4226', hairStyle: 'bun', hat: 'feather', hatCol: '#2f2a4a' } },
  gent:     { o: { outfit: 'suit', top: '#2f6b4a', shirt: '#f6f3ee', tie: '#e5c158', hat: 'tophat', goatee: '#3a2a22' } },
  baron:    { o: { outfit: 'suit', top: '#a33a2e', shirt: '#f6f3ee', tie: '#1c1a24', hairStyle: 'bald', hair: '#cfc6b2', moustache: '#cfc6b2' } },
  porter1:  { o: { outfit: 'porter', hat: 'cap', hatCol: '#3d5a8a', stripe: '#6c8fb8' } },
  porter2:  { o: { outfit: 'porter', hat: 'beanie', hatCol: '#b3412e', stripe: '#8aa86c', moustache: '#4a3222' } },
  millA:    { o: { outfit: 'overalls', top: '#e0c08a', pants: '#5d6f8a', hat: 'flatcap', hatCol: '#5a4a3a' } },
  millB:    { o: { outfit: 'apron', top: '#b0634a', pants: '#4a4f5c', hairStyle: 'bun', hair: '#8a5a36' } },
};
// draw a cast member into a 600x1000 card (soles at y=975; seated: seat at y=805)
const drawCast = (p, who, opts = {}) => {
  const g = p.g, d = CASTDEF[who], s = opts.scale ?? 1;
  g.save(); g.translate(300, opts.pose === 'sit' ? 805 : 975); g.scale(s, s);
  rick(g, { ...d.o, ...(opts.o || {}) }, opts);
  if (d.monocle && opts.pose !== 'sit' && !opts.squash) monocle(g);
  if (d.chops) { const hy = opts.pose === 'sit' ? -287 : -542; g.save(); if (opts.headTilt) { g.translate(0, hy + 90); g.rotate(opts.headTilt * D2R); g.translate(0, -(hy + 90)); }
    for (const sd of [-1, 1]) { const pts = [[sd * 84, hy - 44], ...qc([sd * 112, hy - 20], [sd * 118, hy + 40], [sd * 86, hy + 72]), ...qc([sd * 70, hy + 74], [sd * 62, hy + 30], [sd * 74, hy - 40])];
      softShade(g, pts, sd * 90, hy + 10, 60, d.chops, mulc(d.chops, 0.75)); inkRing(g, pts, 7, 0.3, Math.PI * 0.5, FC); } g.restore(); }
  g.restore();
};

export const drawCastX = drawCast;
export const CAST = CASTDEF;
