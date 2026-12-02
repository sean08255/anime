// Shot plan for "The Tiny Scratch That Broke Monte Carlo" — timed to audio/narr.wav (66.84 s, 30 fps).
// Every clause gets a story action + a camera move (RULEBOOK E23). Word start frames are in comments.
import { WORDS } from './words.js';
import { TABLES, TH, WHEEL_DX, WR, NINE, ORDER, MILL, DESK } from './world.js';

export const FPS = 30;
const WF = WORDS.map((w) => Math.round(w[1] * FPS));
export const TOTAL = Math.round(WORDS[WORDS.length - 1][2] * FPS) + 10;

export const SHOTS = [
  { id: 'hook', a: 0, b: 207, light: 'hall' },        // In 1873, a man walks into the Monte Carlo casino with six clerks... and doesn't place a single bet.
  { id: 'out', a: 208, b: 297, light: 'sunset' },     // Days later, he walks out with two million francs.
  { id: 'clerks', a: 298, b: 410, light: 'hall' },    // His clerks sit at six roulette wheels and write down every number that lands.
  { id: 'laugh', a: 411, b: 538, light: 'hall' },     // The gamblers laugh. "Sir, you're supposed to bet BEFORE the ball stops!"
  { id: 'mill', a: 539, b: 761, light: 'mill' },      // You see, Joseph Jagger fixes spinning machines in Yorkshire cotton mills. And he knows a secret: nothing that spins is ever perfect.
  { id: 'table', a: 762, b: 943, light: 'mill' },     // It's like a table with one short leg. Drop a marble... Every. Single. Time.
  { id: 'books', a: 944, b: 1137, light: 'hall' },    // Day after day, the notebooks pile up, until one wheel gives itself away. Nine numbers keep landing way too often.
  { id: 'wins', a: 1138, b: 1307, light: 'hall' },    // So Jagger finally sits down, bets on those nine... and wins. And wins. And wins!
  { id: 'swap', a: 1308, b: 1463, light: 'hall' },    // The casino panics. Overnight, it secretly swaps the wheels around, and Jagger starts losing.
  { id: 'scratch', a: 1464, b: 1633, light: 'hall' }, // Wait... did the math stop working? Nope. Across the room, he spots a tiny scratch. That's his wheel.
  { id: 'follow', a: 1634, b: 1702, light: 'hall' },  // He follows it, and the money comes right back.
  { id: 'frets', a: 1703, b: 1808, light: 'night' },  // In the end, the casino has to move the metal dividers every single night.
  { id: 'finale', a: 1809, b: 99999, light: 'hall' }, // But it's too late. Jagger cashes out two million francs, and walks out the way he walked in... without placing another bet.
];
let FORCE = null; export const setForce = (id) => { FORCE = id ? SHOTS.find((s) => s.id === id) : null; };
export const shotAt = (f) => FORCE || SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
// cuts that get an 8-frame moving dissolve (the outgoing shot keeps running underneath)
export const DISSOLVES = [208, 298, 762, 1138, 1308, 1421, 1634, 1703, 1809];

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const sm = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
const ei = (t) => Math.pow(clamp(t), 3);
const back = (t, s = 1.6) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const EASE = { sm, eo, ei, back, lin: (t) => clamp(t) };

// ---------- lights ----------
export const LIGHTS = {
  hall: { az: 70, el: 58, sky: '#fff3e2', ground: '#a0604a', hemi: 1.35, sun: '#ffe6bf', sunI: 1.55, fog: '#f3dcb8', fogNear: 30, fogFar: 160,
    skyTop: '#4f78c8', skyHor: '#ffcf96', sunDisc: '#fff2cc', sunSize: 0.004, sat: 1.12, vig: 0.18, shadowExt: 9 },
  sunset: { az: 95, el: 14, sky: '#ffe2c6', ground: '#8a5a52', hemi: 1.25, sun: '#ffc78a', sunI: 2.1, fog: '#ffcf9e', fogNear: 60, fogFar: 700,
    skyTop: '#5a72c8', skyHor: '#ffbf80', sunDisc: '#fff0c8', sunSize: 0.006, sat: 1.12, gain: '#fff7ee', vig: 0.2, shadowExt: 10 },
  night: { az: 60, el: 50, sky: '#8ea6f0', ground: '#3a2a5a', hemi: 1.0, sun: '#b9c9ff', sunI: 0.7, fog: '#5a6aa8', fogNear: 30, fogFar: 150,
    skyTop: '#1b2f78', skyHor: '#4d6cc4', sat: 1.15, gain: '#c9d6ff', vig: 0.26, shadowExt: 8 },
  mill: { az: -90, el: 38, sky: '#f1f4f8', ground: '#8a7458', hemi: 1.35, sun: '#fff3dc', sunI: 1.7, fog: '#dfe3e8', fogNear: 25, fogFar: 120,
    skyTop: '#7fa6d6', skyHor: '#e8eef4', sat: 1.1, vig: 0.18, shadowExt: 9 },
};
export const lightFor = (S, f) => {
  let id = S.light;
  if (S.id === 'swap' && f >= 1354 && f < 1421) id = 'night';
  if (S.id === 'hook') id = 'hall';
  return { ...LIGHTS[id] };
};

// ---------- geometry helpers ----------
const wheelHome = (i) => [TABLES[i][0] + WHEEL_DX, TH + 0.02, TABLES[i][1]];
const stool = (i, k = 1) => [TABLES[i][0] + (k ? 0.1 : -0.7), 0.055, TABLES[i][1] + 0.95];
const croupierPos = (i) => [TABLES[i][0] + 0.55, 0, TABLES[i][1] - 0.92];
const M3 = (x, y, z) => [x, y, z];
const MX = MILL.x;

// ---------- camera keys (one continuous flight; a key pair 1 frame apart = cut) ----------
// k(frame, pos, look, fov, roll, ease)
const k = (f, pos, look, fov = 40, roll = 0, ease = 'sm') => ({ f, pos, look, fov, roll, ease });
const J0 = (f) => jaggerHook(f);
const ALLKEYS = [
  // HOOK — frame 0 already moving: Jagger strides through the swinging doors toward us, clerks behind him
  k(0, [1.0, 1.45, 9.6], [0.0, 1.15, 13.0], 46, -2),
  k(70, [0.9, 1.45, 4.6], [0.0, 1.15, 7.9], 44, 1),                 // "Monte" 77
  k(84, [1.6, 1.9, 9.5], [-0.4, 3.0, -6], 58, -3, 'eo'),             // whip round: the grand hall (Monte Carlo casino)
  k(110, [2.1, 2.0, 8.4], [-0.6, 2.6, -6], 54, 2),
  k(120, [2.6, 1.4, 3.6], [0.0, 1.2, 8.0], 46, -1, 'eo'),        // "six clerks" 116: look back at the line marching in
  k(144, [2.4, 1.35, 2.9], [-0.2, 1.2, 7.0], 44, 1),
  k(156, [2.4, 1.55, 4.6], [0.1, 1.0, 0.7], 40, -2, 'eo'),          // "doesn't place a single bet": two-shot at table 5
  k(207, [2.0, 1.5, 4.1], [0.1, 1.0, 0.7], 38, 1),
  // OUT — flash-forward: terrace at sunset, cart of money rolling out of the doors at us
  k(208, [2.4, 1.6, 18.6], [0.3, 1.0, 14.6], 46, 3),
  k(250, [3.2, 1.65, 19.0], [0.0, 1.0, 15.8], 44, -1),
  k(262, [1.5, 1.15, 19.3], [0.2, 0.75, 17.0], 36, -2, 'eo'),      // "two million francs": push onto the cart sign
  k(297, [1.6, 1.2, 19.4], [0.1, 0.8, 17.0], 38, 1),
  // CLERKS — crane over the six wheels, drop to wheel 4, the ball lands, tilt to the clerk writing
  k(298, [1.5, 6.4, 7.5], [-0.6, 0.4, -2.6], 52, -4),
  k(330, [-0.6, 4.6, 5.0], [-2.2, 0.6, -1.5], 50, 2),
  k(366, [-2.7, 1.55, 2.4], [-3.62, 0.76, 0.5], 40, -2),
  k(392, [-3.2, 1.12, 1.25], [-3.62, 0.76, 0.5], 32, 2, 'eo'),       // "lands" 391 macro
  k(410, [-3.8, 1.4, 3.4], [-5.0, 0.98, 1.4], 40, -1),            // tilt/pan to clerk 4 writing
  // LAUGH — orbit around the laughing gamblers and the nervous clerk
  k(430, [-2.6, 1.55, 4.6], [-5.0, 1.05, 1.9], 46, 2),
  k(470, [-4.3, 1.5, 5.0], [-5.0, 1.05, 1.9], 44, -2),
  k(500, [-4.9, 1.4, 4.2], [-5.4, 1.15, 2.3], 40, 2, 'eo'),        // "BEFORE" 496: push to the baron
  k(538, [-6.6, 1.5, 4.4], [-5.2, 1.05, 1.9], 44, -1),
  // MILL — whip in (cut inside the whip)
  k(539, [MX + 1.5, 1.6, 0.6], [MX + 3.6, 1.3, -1.6], 46, 6),
  k(552, [MX + 0.9, 1.5, 0.65], [MX - 0.55, 1.12, -1.55], 42, -1, 'eo'), // "Joseph Jagger"
  k(590, [MX + 0.3, 1.45, 0.6], [MX - 0.55, 1.12, -1.55], 38, 1),
  k(606, [MX - 4.6, 1.55, -1.0], [MX - 1.0, 1.45, -2.4], 40, -2),     // "spinning machines": glide along the spindles (parallax)
  k(632, [MX + 4.8, 2.7, 4.9], [MX - 1.2, 2.0, -3.4], 56, 2),         // "Yorkshire cotton mills": wide with the sign
  k(660, [MX + 0.25, 1.35, 0.4], [MX - 0.5, 1.12, -1.45], 36, -2, 'eo'), // "a secret": close on his smirk
  k(690, [MX + 0.05, 1.32, 0.15], [MX - 0.5, 1.12, -1.45], 34, 1),
  k(708, [MX - 0.75, 1.85, -1.0], [MX - 1.1, 1.58, -2.12], 34, -3, 'eo'), // "spins": macro on the wobbly spindle
  k(736, [MX - 0.6, 1.8, -0.95], [MX - 1.1, 1.58, -2.12], 32, 3),
  k(761, [MX + 0.15, 1.45, 0.6], [MX - 0.55, 1.15, -1.5], 38, -1, 'eo'), // pull back to Jagger whispering "perfect"
  // TABLE — analogy: tilt up from the short leg to the table, the marbles roll to the low corner
  k(762, [MX + 4.35, 0.42, 4.95], [MX + 3.78, 0.32, 4.02], 38, -2),
  k(800, [MX + 4.6, 1.5, 5.5], [MX + 3.2, 1.0, 3.4], 50, 1),           // "short leg" 799
  k(822, [MX + 4.0, 1.5, 5.45], [MX + 3.15, 1.1, 3.3], 46, -1),        // "Drop a marble": Jagger + table
  k(860, [MX + 4.1, 1.55, 5.3], [MX + 3.4, 1.0, 3.5], 42, 2),        // follow the marble to the corner
  k(892, [MX + 4.2, 1.6, 5.45], [MX + 3.25, 1.0, 3.5], 44, -2, 'eo'),   // "Every."
  k(912, [MX + 2.4, 1.5, 5.4], [MX + 3.3, 1.0, 3.55], 42, 2, 'eo'),    // "Single."
  k(934, [MX + 3.5, 1.7, 5.55], [MX + 3.1, 0.95, 3.4], 44, -1, 'eo'),   // "Time." wide: Jagger + worker laugh
  k(943, [MX + 3.45, 1.72, 5.6], [MX + 3.1, 0.95, 3.4], 45, 1),
  // BOOKS — whip back to the casino desk, notebooks pile up, fly to wheel 4, nine numbers glow
  k(944, [DESK[0] + 2.8, 1.65, DESK[2] + 2.9], [DESK[0] + 0.9, 1.1, DESK[2] + 0.3], 46, -6),
  k(958, [DESK[0] + 2.3, 1.55, DESK[2] + 2.9], [DESK[0] + 0.75, 1.05, DESK[2] + 0.4], 50, 1, 'eo'),
  k(985, [DESK[0] + 0.6, 1.25, DESK[2] + 1.25], [DESK[0] - 0.15, 0.98, DESK[2]], 36, -2), // "notebooks pile up"
  k(1012, [DESK[0] + 1.1, 1.45, DESK[2] + 1.7], [DESK[0] + 0.8, 1.15, DESK[2] + 0.2], 40, 2),
  k(1040, [-5.2, 1.6, -2.4], [-3.7, 1.0, 0.0], 46, -3, 'sm'),        // fly across the hall to wheel 4
  k(1066, [-3.3, 1.28, 1.2], [-3.62, 0.76, 0.5], 32, 1, 'eo'),          // "Nine numbers"
  k(1137, [-3.95, 1.24, 1.22], [-3.62, 0.76, 0.5], 30, -2),
  // WINS
  k(1138, [-2.3, 1.45, 3.5], [-4.3, 0.95, 1.2], 44, 2),
  k(1186, [-2.6, 1.4, 3.2], [-4.3, 0.95, 1.2], 42, -1),
  k(1196, [-4.45, 1.85, 1.75], [-4.7, 0.74, 0.55], 40, -2, 'eo'),        // "bets on those nine": over the layout
  k(1226, [-4.6, 1.8, 1.6], [-4.7, 0.74, 0.55], 38, 2),
  k(1236, [-2.8, 1.4, 3.3], [-4.25, 0.98, 1.15], 42, -2, 'eo'),           // "wins" 1232
  k(1262, [-6.0, 1.45, 3.4], [-4.35, 1.0, 1.2], 42, 2, 'eo'),            // "wins" 1261
  k(1290, [-2.0, 2.7, 4.8], [-4.4, 0.95, 0.7], 50, -2, 'eo'),            // "wins!" 1288 crane up
  k(1307, [-1.9, 2.85, 5.0], [-4.4, 0.95, 0.6], 52, 1),
  // SWAP
  k(1308, [-2.3, 1.5, 0.6], [-3.1, 1.18, -1.25], 38, -2),
  k(1350, [-2.45, 1.45, 0.35], [-3.1, 1.18, -1.25], 34, 2),
  k(1360, [-0.9, 2.5, 3.9], [-3.4, 1.0, -0.2], 46, -2, 'eo'),            // "Overnight": porters carry the wheel away
  k(1395, [1.5, 2.3, 1.2], [1.2, 0.95, -3.2], 48, 2),
  k(1420, [3.2, 2.2, -1.5], [5.0, 0.95, -5.6], 44, -1),
  k(1421, [-3.1, 1.32, 2.7], [-4.3, 1.0, 1.15], 40, 2),                    // cut (word onset "and"): day, Jagger losing
  k(1463, [-3.35, 1.28, 2.45], [-4.3, 1.0, 1.15], 36, -1),
  // SCRATCH
  k(1476, [-3.2, 1.4, 3.4], [-4.3, 1.05, 1.45], 40, 2, 'eo'),
  k(1528, [-3.4, 1.4, 3.5], [-4.3, 1.05, 1.45], 38, -2),
  k(1556, [3.7, 1.32, -4.5], [5.18, 0.82, -5.95], 38, 2, 'sm'),          // "Across the room": fly to table 3
  k(1576, [5.4, 1.08, -4.9], [5.18, 0.87, -5.55], 22, -2, 'eo'),          // "scratch" 1578 macro
  k(1598, [5.42, 1.05, -4.95], [5.18, 0.87, -5.55], 20, 3),
  k(1612, [-2.3, 1.5, 3.4], [-4.2, 1.15, 1.4], 42, -2, 'eo'),               // "That's his wheel" back to Jagger pointing
  k(1633, [-2.5, 1.48, 3.3], [-4.2, 1.15, 1.4], 40, 1),
  // FOLLOW
  k(1634, [6.6, 1.65, -2.4], [3.9, 1.0, -4.6], 46, 2),
  k(1665, [6.4, 1.6, -3.0], [4.4, 0.95, -5.2], 44, -1),
  k(1702, [2.9, 1.7, -3.4], [4.6, 0.92, -5.4], 44, 2),
  // FRETS — night: the dividers get moved
  k(1703, [5.6, 1.3, -5.2], [5.18, 0.76, -6.0], 34, -2),
  k(1744, [5.5, 1.25, -5.3], [5.18, 0.76, -6.0], 32, 2),
  k(1760, [6.9, 1.5, -4.2], [5.5, 1.05, -6.2], 42, -2, 'eo'),               // manager + croupier with the screwdriver
  k(1808, [7.1, 1.55, -4.0], [5.5, 1.05, -6.2], 44, 1),
  // FINALE
  k(1809, [1.8, 1.5, -8.0], [0.4, 1.75, -13.6], 48, -2),                    // "too late": the HOUSE ALWAYS WINS sign tips
  k(1836, [1.5, 1.45, -8.6], [0.3, 1.7, -13.6], 46, 2),
  k(1846, [1.8, 1.55, 7.3], [0.0, 0.95, 4.6], 42, -2, 'eo'),                 // "cashes out": coins pour into the cart
  k(1900, [1.5, 1.5, 6.9], [0.0, 0.95, 4.8], 40, 2),
  k(1912, [2.4, 1.6, 11.0], [0.0, 1.0, 5.5], 46, -1, 'eo'),                 // "walks out the way he walked in": behind them, toward the doors
  k(1955, [1.6, 1.5, 13.2], [0.0, 1.0, 10.0], 46, 1),
  k(1962, [3.6, 1.75, 19.2], [0.0, 1.05, 15.6], 46, 2, 'eo'),                  // "without placing another bet": outside, sunset, final spectacle
  k(2013, [3.3, 1.7, 18.9], [0.0, 1.05, 16.1], 44, -1),
];
const SETS = { hall: { x0: -10.7, x1: 10.7, z0: -13.7, z1: 13.8, y1: 7.0 } };
const camRaw = (f) => {
  let c; const KEYS = FORCE ? ALLKEYS.filter((k) => k.f >= FORCE.a && k.f <= FORCE.b) : ALLKEYS;
  if (f <= KEYS[0].f) c = { ...KEYS[0] };
  else if (f >= KEYS[KEYS.length - 1].f) c = { ...KEYS[KEYS.length - 1] };
  else { const i = KEYS.findIndex((kk, j) => f >= kk.f && f < KEYS[j + 1].f), a = KEYS[i], b = KEYS[i + 1];
    const t = (b.f - a.f) <= 1 ? 0 : EASE[b.ease || 'sm']((f - a.f) / (b.f - a.f));
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll, b.roll, t) }; }
  return c;
};
const KICKS = [{ f: 1232, a: 0.035 }, { f: 1261, a: 0.035 }, { f: 1288, a: 0.05 }, { f: 1332, a: 0.03 }, { f: 1512, a: 0.02 }, { f: 1856, a: 0.05 }, { f: 1964, a: 0.04 }, { f: 1990, a: 0.03 }];
export const camAt = (f) => {
  const c = camRaw(f);
  // handheld drift (subtle) — never parked
  const h = 0.012, ff = f / 30;
  c.look = [c.look[0] + h * Math.sin(ff * 1.3) + 0.6 * h * Math.sin(ff * 3.1), c.look[1] + h * Math.sin(ff * 1.7 + 1), c.look[2] + h * Math.cos(ff * 1.1)];
  c.roll = (c.roll || 0) + 0.5 * Math.sin(ff * 0.9);
  for (const kk of KICKS) { const d = f - kk.f; if (d >= 0 && d < 8) { const s = (d % 2 ? -1 : 1) * kk.a * (1 - d / 8); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll += s * 20; } }
  // clamp inside the hall
  const H = SETS.hall; if (c.pos[0] > -20 && c.pos[0] < 20 && c.pos[2] < H.z1) { c.pos = [clamp(c.pos[0], H.x0, H.x1), clamp(c.pos[1], 0.2, H.y1), Math.max(H.z0, c.pos[2])]; }
  // motion blur from angular velocity (whips); not across cuts
  const p = camRaw(f + 1); const jump = Math.hypot(...p.pos.map((v, i) => v - c.pos[i]));
  if (jump < 1.2) { const d0 = norm(sub(c.look, c.pos)), d1 = norm(sub(p.look, p.pos)); const ang = Math.acos(clamp(dot(d0, d1), -1, 1));
    if (ang > 0.012) { const right = norm(cross(d0, [0, 1, 0])); const dx = dot(sub(d1, d0), right), dy = d1[1] - d0[1]; const k2 = 0.9 / (c.fov * Math.PI / 180); c.whip = [-dx * k2 * 0.6, dy * k2 * 0.6]; } }
  // flash only for the literal glint of the scratch
  c.flash = f >= 1578 && f < 1582 ? 0.25 * (1 - (f - 1578) / 4) : 0;
  c.shadowAt = c.look;
  return c;
};
const sub = (a, b) => a.map((v, i) => v - b[i]); const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }; const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// ---------- lens ----------
export const dofAt = (f) => {
  const C = camRaw(f), d = Math.hypot(...sub(C.look, C.pos));
  const macro = d < 1.0, wide = C.fov > 49;
  return { focus: d, cinf: macro ? 10 : wide ? 2.5 : 5, near: 1 };
};

// ---------- the ball on each wheel ----------
// landings: sorted frames where the ball drops into a pocket; spins in the ~2 s before each landing.
const LAND = (wid) => {
  if (wid === 3) return [70, 150, 230, 312, 391, 470, 545, 960, 1040, 1096, 1112, 1126, 1170, 1230, 1259, 1286, 1330, 1440, 1460, 1540, 1600, 1662, 1690, 1730, 1790, 1860, 1930];
  const out = []; for (let x = 40 + wid * 31; x < 2100; x += 104 + wid * 7) out.push(x); return out;
};
const LANDS = [0, 1, 2, 3, 4, 5].map(LAND);
const pocketFor = (wid, n) => {
  if (wid === 3) { if (n >= 9 && n !== 22 && n !== 23) return NINE[Math.floor(hash(n * 3.1) * 9)]; return ORDER[Math.floor(hash(n + 0.5) * 37)]; }
  return ORDER[Math.floor(hash(n * 7.7 + wid) * 37)];
};
const ballAt = (wid, f, rot) => {
  const L = LANDS[wid]; let n = L.findIndex((x) => x > f); if (n < 0) n = L.length;
  const prev = n > 0 ? L[n - 1] : -999, next = n < L.length ? L[n] : 1e9, spin = Math.min(66, (next - prev) * 0.7);
  if (f >= next - spin) { const k = (f - (next - spin)) / spin; return { ball: 'track', ballAng: -k * 16 * (1 - 0.35 * k) + wid, ballR: WR * (1.12 - 0.26 * k * k) }; }
  if (prev > -999) return { ball: 'pocket', pocket: pocketFor(wid, n - 1) };
  return { ball: 'none' };
};

// ---------- world state ----------
const SWAP_A = 1365, SWAP_B = 1418;
const wheelPos = (wid, f) => {
  if (wid !== 3 && wid !== 2) return null;
  const from = wheelHome(wid), to = wheelHome(wid === 3 ? 2 : 3);
  if (f < SWAP_A) return null; if (f >= SWAP_B) return to;
  if (wid === 2) return to; // the other wheel is moved off-screen
  const t = sm(ramp(f, SWAP_A, SWAP_B)); const p = lerp3(from, to, t); p[1] = 1.02 + Math.sin(t * Math.PI) * 0.05; return p;
};
export const worldAt = (f) => {
  const S = shotAt(f), t = f / 30, W = { night: S.light === 'night' || (S.id === 'swap' && f >= 1354 && f < 1421) };
  W.wheels = [0, 1, 2, 3, 4, 5].map((wid) => {
    const fast = S.id === 'frets' ? 0.25 : 1;
    const rot = t * (0.8 + wid * 0.11) * fast + wid * 2;
    const o = { rot, ...ballAt(wid, f, rot) };
    const p = wheelPos(wid, f); if (p) o.pos = p;
    if (wid === 3 && f >= SWAP_A && f < SWAP_B) { o.ball = 'none'; o.tilt = Math.sin(t * 6) * 0.05; }
    if (wid === 3) { if (S.id === 'books' && f >= WF[110] - 4) o.glow = clamp((f - (WF[110] - 4)) / 28); if (S.id === 'wins' && f < 1230) o.glow = 1 - ramp(f, 1138, 1170); if (S.id === 'scratch' && f >= 1560 && f < 1612) o.glint = true; if (S.id === 'frets') o.fretJitter = ramp(f, 1712, 1760) * 3 + t; }
    if (S.id === 'frets' && wid === 3) o.fretJitter = 1 + Math.max(0, t - 57);
    return o;
  });
  // doors
  if (S.id === 'hook') W.doorOpen = clamp(0.75 + 0.25 * eo(f / 14));
  if (S.id === 'out') W.doorOpen = 1;
  if (S.id === 'finale') W.doorOpen = f < 1905 ? 0.2 : eo(ramp(f, 1905, 1925));
  // Jagger's piles of chips + bets on the nine
  if (S.id === 'wins') {
    W.bets = [{ pos: [TABLES[3][0], 0, TABLES[3][1]], t: ramp(f, WF[122], WF[125] + 10) }];
    const n = f < 1232 ? 2 : f < 1261 ? 6 : f < 1288 ? 10 : 14; W.piles = [{ pos: [TABLES[3][0] + 0.05, TH + 0.02, TABLES[3][1] + 0.32], n }];
  }
  if (S.id === 'swap') { const n = f < 1421 ? 14 : lerp(14, 2, ramp(f, 1436, 1458)); W.piles = [{ pos: [TABLES[3][0] + 0.05, TH + 0.02, TABLES[3][1] + 0.32], n }]; }
  if (S.id === 'scratch') W.piles = [{ pos: [TABLES[3][0] + 0.05, TH + 0.02, TABLES[3][1] + 0.32], n: 2 }];
  if (S.id === 'follow') { W.piles = [null, { pos: [TABLES[2][0] + 0.05, TH + 0.02, TABLES[2][1] + 0.32], n: lerp(1, 14, ramp(f, 1662, 1695)) }]; W.bets = [null, { pos: [TABLES[2][0], 0, TABLES[2][1]], t: ramp(f, 1650, 1664) }]; }
  // coins
  W.coins = [];
  const burst = (o, f0, n, seed, up = 2.6, spread = 1.6, floor = TH + 0.03, stagger = 0.25) => { if (f >= f0 && f < f0 + 75) W.coins.push({ o, age: (f - f0) / 30, n, seed, up, spread, floor, stagger }); };
  if (S.id === 'out') { burst([0.0, 1.0, 17.0], 222, 18, 3, 2.2, 1.6, 0.0); burst([0.0, 1.0, 17.5], 262, 22, 4, 2.8, 2.0, 0.0); }
  if (S.id === 'wins') { const pz = TABLES[3][1] + 0.3; burst([TABLES[3][0] + 0.1, TH + 0.4, pz], 1232, 20, 7); burst([TABLES[3][0] + 0.1, TH + 0.4, pz], 1261, 30, 8); burst([TABLES[3][0] + 0.1, TH + 0.4, pz], 1288, 60, 9, 3.6, 2.6); }
  if (S.id === 'follow') { for (let i = 0; i < 4; i++) burst([TABLES[2][0] + 0.1, 3.2, TABLES[2][1] + 0.3], 1660 + i * 8, 14, 20 + i, 0.2, 0.9, TH + 0.03, 0.4); }
  if (S.id === 'finale') { burst([0, 2.6, 4.6], 1850, 40, 31, 0.6, 1.2, 0.95, 0.9); burst([0, 1.2, 16.3], 1964, 46, 33, 3.4, 2.6, 0.0, 0.3); burst([0, 1.2, 16.6], 1988, 40, 34, 3.0, 2.4, 0.0, 0.3); }
  // sparkles
  W.sparks = [];
  const spark = (x, y, z, f0, s = 1) => { if (f >= f0 && f < f0 + 21) W.sparks.push({ x, y, z, age: (f - f0) / 30, s }); };
  if (S.id === 'clerks') spark(...wheelHome(3).map((v, i) => v + [0, 0.1, 0][i]), 391);
  if (S.id === 'books') for (const lf of [1096, 1112, 1126]) spark(-3.62, 0.85, 0.5, lf, 0.8);
  if (S.id === 'wins') for (const lf of [1232, 1261, 1288]) spark(-4.3, 1.0, 0.85, lf, 1.4);
  if (S.id === 'scratch') spark(5.2, 0.9, -5.52, 1578, 0.6);
  if (S.id === 'finale') { spark(-0.2, 1.4, 16.4, 1966, 1.6); spark(0.3, 1.6, 16.6, 1992, 1.6); }
  // notebooks + calendar
  if (S.id === 'books') { W.books = Math.min(30, Math.floor(3 + ramp(f, 950, 1010) * 27)); const d = ramp(f, 946, 1012) * 8; W.day = Math.floor(d); W.dayFrac = d - Math.floor(d); }
  else { W.books = 30; W.day = 8; W.dayFrac = 1; }
  // marbles (analogy)
  if (S.id === 'table') W.marbles = [{ t: (f - 826) / 30 }, { t: (f - 880) / 30 }, { t: (f - 902) / 30 }];
  W.wobble = S.id === 'mill' && f >= 692 ? 0.12 + 0.12 * ramp(f, 692, 720) : 0.1;
  // cart
  if (S.id === 'out') { const z = lerp(14.6, 17.2, sm(ramp(f, 208, 290))); W.cart = { pos: [0, 0, z], yaw: -Math.PI / 2, roll: z * 3 }; }
  if (S.id === 'finale') { const z = f < 1905 ? 4.6 : f < 1960 ? lerp(4.6, 12.6, ramp(f, 1905, 1960)) : lerp(15.2, 17.0, eo(ramp(f, 1960, 2005))); W.cart = { pos: [0, 0, z], yaw: -Math.PI / 2, roll: z * 3 }; }
  // sign falls
  W.signFall = S.id === 'finale' ? ramp(f, 1822, 1868) : 0;
  // smoke (baron's cigar), sweat, marks
  if (S.id === 'laugh') W.smoke = [-5.2, 1.3, 2.3];
  if (S.id === 'wins' && f > 1240) W.sweat = [-3.85, 1.35, -0.42];
  if (S.id === 'swap' && f < 1354) { W.exmark = [-3.05, 1.95, -1.25]; W.exmarkS = back(ramp(f, 1330, 1340)); }
  if (S.id === 'scratch' && f < 1512) { W.qmark = [-4.25, 1.78, 1.45]; W.qmarkS = back(ramp(f, 1466, 1478)) * (1 - ramp(f, 1505, 1512)); }
  if (S.id === 'finale' && f < 1846) { W.exmark = [0.85, 1.95, -11.2]; W.exmarkS = back(ramp(f, 1812, 1822)); }
  return W;
};

// ---------- characters ----------
const blinkAt = (f, seed) => { const per = 70 + (seed * 37) % 50, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
const dart = (f, seed, amp = 0.35) => q(amp * Math.sign(Math.sin(f * 0.07 + seed * 2.1)) * (Math.abs(Math.sin(f * 0.023 + seed)) > 0.4 ? 1 : 0), 2);
const flap = (f, a, b) => (f >= a && f <= b ? q(Math.abs(Math.sin((f - a) * 0.95)) > 0.4 ? 1 : 0.3, 1) : 0);
const C = (who, pos, opts = {}, extra = {}) => { const o = { blink: blinkAt(extra.f ?? 0, who.length * 7 + who.charCodeAt(0)), ...opts }; return { key: who + JSON.stringify(o), draw: (p) => window.__T.drawCastX(p, who, o), x: pos[0], y: pos[1], z: pos[2], ground: extra.ground ?? 0, flip: extra.flip, order: extra.order, s: extra.s }; };
const walkPhase = (dist) => q((dist / 0.9) % 1, 2);
const sway = (f, seed, a = 2) => q(a * Math.sin(f * 0.08 + seed), 2);
// path walker: polyline [[x,z],...], distance d -> {x,z,done}
const along = (pts, d) => { for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (d <= L) return { x: ax + (bx - ax) * d / L, z: az + (bz - az) * d / L, done: false }; d -= L; } const e = pts[pts.length - 1]; return { x: e[0], z: e[1], done: true }; };

// hook: Jagger + the clerk line marching in
const SPEED = 2.25 / 30;
function jaggerHook(f) { const d = f * SPEED; return along([[0, 13.2], [0.1, 3.2], [0.35, 1.75]], d); }
const clerkTargets = [0, 1, 2, 3, 4, 5].map((i) => stool(i, 0));
const clerkHook = (i, f) => { const d = f * SPEED - (i + 1) * 1.05; const [tx, , tz] = clerkTargets[i]; const pts = [[0, 13.2 + 0.3], [0, tz + 1.7], [tx, tz + 1.7], [tx, tz + 0.95]]; return { ...along(pts, Math.max(0, d)), d }; };
const CLERKS = ['clerk1', 'clerk2', 'clerk3', 'clerk4', 'clerk5', 'clerk6'];
const seatedClerk = (out, i, f, opts = {}) => { const p = clerkTargets[i]; out.push(C(CLERKS[i], p, { pose: 'sit', expr: ['neutral', 'think', 'smile', 'neutral', 'bored', 'think'][i], R: { a: 'hold', b: 'chin', t: q(0.5 + 0.5 * Math.sin(f * 0.21 + i), 2) }, propR: 'pencil', L: 'hold', propL: 'pad', look: dart(f, i), headTilt: sway(f, i, 4), ...opts }, { f })); };
// background gamblers at the other tables (extras)
const EXTRAS = [
  ['gent', 1, { o: { top: '#5a3d7a' } }, 'grin'], ['lady', 1, { o: { top: '#2f6b8a' } }, 'smile'], ['baron', 4, { o: { top: '#3d6b4a' } }, 'smirk'],
  ['lady', 5, { o: { top: '#b0533a', hatCol: '#5a2a2a' } }, 'laugh'], ['gent', 0, { o: { top: '#8a6a2a' } }, 'think'], ['gent', 2, { o: { top: '#2a3a5a' } }, 'shock'],
];
const extras = (out, f, skip = []) => EXTRAS.forEach(([who, ti, o, ex], k) => { if (skip.includes(ti)) return; const [x, z] = TABLES[ti]; const pos = [x - 0.25 + (k % 2) * 0.5, 0, z + 1.55 + (k % 3) * 0.12];
  const cheer = (f + k * 40) % 160 < 30; out.push(C(who, pos, { ...o, expr: cheer ? 'grin' : ex, L: cheer ? 'up' : 'hang', R: k % 2 ? 'hip' : 'hang', look: dart(f, k + 9), headTilt: sway(f, k + 3, 3) }, { f })); });
const croupiers = (out, f, skip = []) => [0, 1, 2, 3, 4, 5].forEach((i) => { if (skip.includes(i)) return; out.push(C('croupier', croupierPos(i), { expr: i % 2 ? 'smugsmile' : 'neutral', R: { a: 'staff', b: 'hold', t: q(0.5 + 0.5 * Math.sin(f * 0.05 + i), 2) }, propR: 'rake', look: dart(f, i + 20), headTilt: sway(f, i + 7, 2) }, { f })); });

export const actorsAt = (f, T) => {
  window.__T = T;
  const S = shotAt(f), out = [];
  switch (S.id) {
    case 'hook': {
      const jp = jaggerHook(f), walking = !jp.done;
      const atTable = f >= 150;
      const no = f >= WF[14] - 2; // "doesn't place a single bet"
      out.push(C('jagger', [jp.x, 0, jp.z], { walk: walking ? walkPhase(f * SPEED) : null, expr: atTable ? (no ? 'smugsmile' : 'smile') : 'grin', L: no ? { a: 'wave', b: 'up', t: q(0.5 + 0.5 * Math.sin(f * 0.6), 2) } : 'hang', R: walking ? 'hang' : 'hip', headTilt: no ? q(6 * Math.sin(f * 0.5), 2) : sway(f, 1, 3), look: atTable ? -0.6 : 0 }, { f }));
      CLERKS.forEach((w, i) => { const c = clerkHook(i, f); if (c.done) seatedClerk(out, i, f); else out.push(C(w, [c.x, 0, c.z], { walk: walkPhase(Math.max(0, c.d)), expr: ['neutral', 'smile', 'think', 'nervous', 'bored', 'smirk'][i], L: 'hold', propL: 'pad', R: 'hang', look: dart(f, i), headTilt: sway(f, i, 3) }, { f })); });
      // croupier at table 5 offers chips, Jagger refuses -> croupier shocked
      const cp = croupierPos(4); out.push(C('croupier', [cp[0] - 0.75, 0, cp[2] + 0.05], { expr: f < WF[15] ? 'grin' : f < WF[17] ? 'shock' : 'nervous', R: f < WF[15] ? 'point' : 'hang', L: f < WF[15] ? 'holdUp' : 'up', propL: f < WF[15] ? 'chips' : null, look: 0.6 }, { f }));
      extras(out, f, [4]); croupiers(out, f, [4]);
      break;
    }
    case 'out': {
      const z = lerp(14.6, 17.2, sm(ramp(f, 208, 290)));
      out.push(C('jagger', [0, 0, z - 1.3], { walk: walkPhase(z), expr: f < 262 ? 'grin' : 'wink', L: 'hold', R: f > 270 ? 'thumb' : 'hold', headTilt: sway(f, 2, 4) }, { f }));
      out.push(C('manager', [-0.9, 0, 12.4], { expr: 'shock', L: 'up', R: 'up', headTilt: q(5 * Math.sin(f * 0.7), 2), squash: q(0.04 * Math.sin(f * 0.5), 2) }, { f }));
      out.push(C('croupier', [1.0, 0, 12.0], { expr: 'nervous', L: 'mouth', R: 'hang', look: 0.5 }, { f }));
      out.push(C('clerk1', [0.9, 0, z - 2.6], { walk: walkPhase(z + 0.4), expr: 'beam', L: 'hold', propL: 'pad', R: 'wave' }, { f }));
      out.push(C('clerk5', [-0.8, 0, z - 2.9], { walk: walkPhase(z + 0.1), expr: 'grin', R: 'hold', propR: 'pad', L: 'up' }, { f }));
      break;
    }
    case 'clerks': {
      CLERKS.forEach((w, i) => seatedClerk(out, i, f, i === 3 && f >= 391 ? { expr: 'beam', R: { a: 'hold', b: 'chin', t: q(0.5 + 0.5 * Math.sin(f * 0.9), 2) } } : {}));
      croupiers(out, f); extras(out, f, [3]);
      break;
    }
    case 'laugh': {
      seatedClerk(out, 3, f, { expr: f > WF[45] ? 'nervous' : 'neutral', look: 0.5 });
      const lf = f >= WF[44] - 4, lb = (s) => q(Math.abs(Math.sin((f + s) * 0.5)) * 0.04, 3);
      out.push(C('lady', [-4.15, lb(0), 2.05], { expr: lf ? 'laugh' : 'smile', R: 'mouth', L: lf ? 'hip' : 'hang', headTilt: lf ? q(6 * Math.sin(f * 0.45), 2) : 0, look: -0.5 }, { f }));
      out.push(C('gent', [-6.05, lb(5), 2.0], { expr: lf ? 'laugh' : 'smirk', L: 'point', R: 'hip', headTilt: lf ? q(-5 * Math.sin(f * 0.5 + 1), 2) : 0, look: 0.6, squash: lf ? lb(3) * 2 : 0 }, { f }));
      out.push(C('baron', [-5.45, 0, 2.35], { expr: f >= WF[45] ? (f >= WF[50] && f < WF[51] ? 'grin' : 'smirk') : lf ? 'laugh' : 'smirk', talk: flap(f, WF[45], WF[53] + 12), L: f >= WF[50] - 3 ? 'point' : 'hip', R: 'hold', propR: 'cigar', look: 0.4, headTilt: sway(f, 5, 4) }, { f }));
      seatedClerk(out, 0, f, { expr: lf ? 'grin' : 'neutral' });
      croupiers(out, f, [0]); extras(out, f, [3]);
      break;
    }
    case 'mill': {
      const sec = f >= WF[65] - 2, whisper = f >= WF[70] - 4;
      out.push(C('jagger', [MX - 0.45, 0, -1.45], { expr: whisper ? (f >= WF[75] ? 'smugsmile' : 'sly') : sec ? 'smirk' : f > 600 ? 'grin' : 'smile', R: whisper && f < WF[75] ? 'mouth' : { a: 'hold', b: 'holdUp', t: q(0.5 + 0.5 * Math.sin(f * 0.18), 2) }, propR: whisper && f < WF[75] ? null : 'wrench', L: sec && !whisper ? 'point' : 'hang', look: sec ? 0.4 : -0.5, headTilt: sway(f, 1, 3) }, { f }));
      out.push(C('millA', [MX + 2.4, 0, -0.3], { expr: 'smile', R: { a: 'hold', b: 'holdUp', t: q(0.5 + 0.5 * Math.sin(f * 0.15 + 2), 2) }, propR: 'wrench', look: -0.6, headTilt: sway(f, 3, 3) }, { f }));
      out.push(C('millB', [MX - 3.2, 0, -0.2], { expr: f > WF[70] ? 'think' : 'neutral', L: 'hold', R: 'hip', look: 0.6, headTilt: sway(f, 4, 3) }, { f }));
      out.push(C('porter2', [MX + 5.2, 0, -1.3], { expr: 'bored', L: 'holdUp', R: 'holdUp', walk: walkPhase(f * 0.04), o: { outfit: 'apron' } }, { f, ground: 0 }));
      break;
    }
    case 'table': {
      const drop = [826, 880, 902], dropping = drop.some((d) => f >= d - 12 && f < d + 2);
      out.push(C('jagger', [MX + 2.95, 0, 2.85], { expr: f >= 933 ? 'beam' : f >= 870 ? 'smirk' : 'smile', R: dropping ? 'holdUp' : f >= 933 ? 'thumb' : 'hang', L: f < 822 ? 'point' : 'hip', look: 0.45, headTilt: sway(f, 2, 3) }, { f }));
      out.push(C('millB', [MX + 2.0, 0, 3.35], { expr: f >= 891 ? (f >= 930 ? 'laugh' : 'shock') : 'think', L: f >= 930 ? 'mouth' : 'chin', R: 'hang', look: 0.6, headTilt: sway(f, 6, 4) }, { f }));
      out.push(C('millA', [MX + 4.6, 0, 2.3], { expr: f >= 911 ? 'grin' : 'neutral', L: f >= 911 ? 'up' : 'hang', R: 'hold', propR: 'wrench', look: -0.6 }, { f }));
      break;
    }
    case 'books': {
      const [dx, , dz] = DESK;
      const up = f >= WF[104] - 3;
      out.push(C('jagger', [dx + 1.0, 0, dz + 0.25], { expr: up ? (f >= WF[110] ? 'grin' : 'shock') : 'think', R: up ? 'point' : 'hold', propR: up ? null : 'magnifier', L: 'chin', look: up ? 0.9 : -0.6, headTilt: sway(f, 3, 3) }, { f }));
      // clerks bring notebooks in a stream
      [0, 1, 2].forEach((i) => { const ph = ((f - 944 + i * 22) % 66) / 66, x = dx + 2.5 - ph * 0.8, z = dz - 0.1 - i * 0.15; if (f > 1020) return; out.push(C(CLERKS[i + 1], [x, 0, z], { walk: walkPhase(ph * 3), expr: 'smile', L: 'holdUp', propL: 'book', R: 'hang', look: -0.6 }, { f })); });
      if (f > 1012) { croupiers(out, f, [0, 1, 2, 4, 5]); extras(out, f, [0, 1, 2]); }
      break;
    }
    case 'wins': {
      const st = stool(3, 1), sit = f >= WF[120];
      const jx = sit ? st[0] : lerp(st[0] + 1.5, st[0], ramp(f, 1138, WF[120])), jz = sit ? st[2] : lerp(st[2] + 0.8, st[2], ramp(f, 1138, WF[120]));
      const win = f >= 1232, bounce = (f0) => (f >= f0 && f < f0 + 10 ? q(Math.sin((f - f0) / 10 * Math.PI) * 0.06, 3) : 0);
      out.push(C('jagger', [jx, sit ? 0.055 + bounce(1232) + bounce(1261) + bounce(1288) : 0, jz], { pose: sit ? 'sit' : 'stand', walk: sit ? null : walkPhase(f * 0.06), expr: win ? (f >= 1288 ? 'laugh' : 'beam') : f >= WF[122] ? 'smirk' : 'smile', R: f >= WF[122] && f < 1228 ? 'point' : win ? 'up' : 'hang', L: win && f >= 1261 ? 'up' : 'hang', look: -0.3, headTilt: sway(f, 2, 3) }, { f }));
      seatedClerk(out, 3, f, { expr: win ? 'beam' : 'neutral', look: 0.6 });
      const cp = croupierPos(3); out.push(C('croupier', [cp[0] + 0.3, 0, cp[2] + 0.1], { expr: win ? (f >= 1261 ? 'nervous' : 'shock') : 'smugsmile', R: win ? 'mouth' : 'staff', propR: win ? null : 'rake', L: f >= 1288 ? 'up' : 'hang', look: -0.4, headTilt: win ? q(4 * Math.sin(f * 0.6), 2) : 0 }, { f }));
      const ch = (k) => (f + k * 9) % 30 < 15;
      out.push(C('lady', [-5.65, 0, 2.05], { expr: win ? 'laugh' : 'think', L: win && ch(1) ? 'up' : 'mouth', R: 'hang', look: -0.5 }, { f }));
      out.push(C('gent', [-6.35, 0, 1.5], { expr: win ? 'shock' : 'smirk', L: win ? 'up' : 'hip', R: win && ch(2) ? 'up' : 'hang', look: 0.5 }, { f }));
      if (f >= 1255) out.push(C('baron', [-4.6, 0, 2.6], { expr: 'shock', L: 'up', R: 'hold', propR: 'cigar', look: 0.2, squash: q(0.03 * Math.sin(f * 0.7), 2) }, { f }));
      if (f >= 1280) { out.push(C('clerk1', [-2.9, 0, 1.6], { expr: 'beam', L: 'up', R: 'up', squash: q(Math.abs(Math.sin(f * 0.4)) * 0.05, 2) }, { f })); out.push(C('clerk6', [-6.0, 0, 1.35], { expr: 'laugh', L: 'up', R: 'hold', propR: 'pad' }, { f })); }
      croupiers(out, f, [3]); extras(out, f, [3]);
      break;
    }
    case 'swap': {
      const night = f >= 1354 && f < 1421;
      if (!night) {
        if (f < 1354) {
          out.push(C('manager', [-3.05, 0, -1.25], { expr: f >= WF[134] ? 'shock' : 'angry', L: f >= WF[134] ? 'up' : 'hip', R: 'up', headTilt: q(5 * Math.sin(f * 0.8), 2), squash: f >= WF[134] && f < WF[134] + 8 ? 0.06 : 0, look: 0.5 }, { f }));
          const cp = croupierPos(3); out.push(C('croupier', [cp[0] + 0.3, 0, cp[2] + 0.1], { expr: 'nervous', L: 'mouth', R: 'hang', look: -0.6 }, { f }));
          out.push(C('jagger', stool(3, 1), { pose: 'sit', expr: 'beam', R: 'thumb', L: 'hang', look: -0.3 }, { f }));
        } else {
          const st = stool(3, 1); out.push(C('jagger', st, { pose: 'sit', expr: f >= 1446 ? 'nervous' : 'think', L: f >= 1446 ? 'mouth' : 'chin', R: 'hang', look: -0.2, headTilt: sway(f, 2, 3) }, { f }));
          seatedClerk(out, 3, f, { expr: f >= 1446 ? 'shock' : 'think', look: 0.5 });
          const cp = croupierPos(3); out.push(C('croupier', [cp[0] + 0.3, 0, cp[2] + 0.1], { expr: 'smugsmile', R: { a: 'hold', b: 'point', t: q(0.5 + 0.5 * Math.sin(f * 0.35), 2) }, propR: 'rake', L: 'hip', look: 0.4 }, { f }));
          croupiers(out, f, [3]); extras(out, f, [3]);
        }
      } else {
        // porters carry wheel 4 across the dark hall; the manager tiptoes ahead, finger to lips
        const t = sm(ramp(f, SWAP_A, SWAP_B)), from = wheelHome(3), to = wheelHome(2), p = lerp3(from, to, t);
        const dir = norm(sub(to, from)), perp = [-dir[2], 0, dir[0]];
        const walking = f >= SWAP_A && f < SWAP_B;
        for (const [who, s] of [['porter1', 1], ['porter2', -1]]) out.push(C(who, [p[0] + perp[0] * 0.55 * s, 0, p[2] + perp[2] * 0.55 * s], { expr: 'nervous', L: 'holdUp', R: 'holdUp', walk: walking ? walkPhase(t * 12 + s * 0.3) : null, look: 0 }, { f }));
        const mp = lerp3(from, to, clamp(t + 0.22)); out.push(C('manager', [mp[0] + dir[0] * 0.9, 0, mp[2] + dir[2] * 0.9 + 0.3], { expr: 'sly', R: 'mouth', L: 'hip', walk: walking ? walkPhase(t * 10) : null, headTilt: sway(f, 8, 5), look: -0.6 }, { f }));
      }
      break;
    }
    case 'scratch': {
      const st = stool(3, 1), nope = f >= WF[152], stand = f >= 1600;
      out.push(C('jagger', stand ? [st[0] + 0.2, 0, st[2] + 0.25] : st, { pose: stand ? 'stand' : 'sit', expr: f < WF[152] ? 'think' : f < WF[160] ? 'smirk' : 'beam', L: f < WF[152] ? 'chin' : 'hang', R: stand ? 'point' : nope && f < 1530 ? 'thumb' : 'hang', look: f >= 1530 ? 0.8 : -0.2, headTilt: f < WF[152] ? q(-8 + 2 * Math.sin(f * 0.2), 2) : sway(f, 2, 3) }, { f }));
      seatedClerk(out, 3, f, { expr: f < WF[152] ? 'think' : 'grin', R: f < WF[152] ? 'chin' : 'hold', look: 0.5, headTilt: f < WF[152] ? q(6 * Math.sin(f * 0.3), 2) : 0 });
      out.push(C('croupier', croupierPos(2), { expr: 'neutral', R: 'staff', propR: 'rake', look: dart(f, 3) }, { f }));
      croupiers(out, f, [2]); extras(out, f, [3]);
      break;
    }
    case 'follow': {
      const st = stool(2, 1), arrive = ramp(f, 1634, 1656);
      const p = arrive < 1 ? [lerp(2.9, st[0], arrive), 0, lerp(-3.7, st[2], arrive)] : st;
      out.push(C('jagger', p, { pose: arrive < 1 ? 'stand' : 'sit', walk: arrive < 1 ? walkPhase(f * 0.07) : null, expr: f >= 1662 ? 'laugh' : 'grin', L: f >= 1662 ? 'up' : 'hang', R: f >= 1662 ? 'up' : 'point', look: 0.3 }, { f }));
      out.push(C('clerk4', [lerp(2.4, 3.6, arrive), 0, lerp(-3.2, -4.75, arrive)], { walk: arrive < 1 ? walkPhase(f * 0.07 + 0.5) : null, expr: 'beam', L: 'hold', propL: 'pad', R: f >= 1662 ? 'up' : 'hang', look: 0.4 }, { f }));
      const cp = croupierPos(2); out.push(C('croupier', [cp[0] + 0.3, 0, cp[2] + 0.1], { expr: f >= 1662 ? 'shock' : 'neutral', L: f >= 1662 ? 'up' : 'hang', R: f >= 1662 ? 'up' : 'staff', propR: f >= 1662 ? null : 'rake', look: -0.4 }, { f }));
      out.push(C('lady', [3.3, 0, -5.2], { expr: f >= 1662 ? 'shock' : 'smile', L: 'mouth', R: 'hang', look: -0.5 }, { f }));
      out.push(C('gent', [3.1, 0, -6.3], { o: { top: '#2a3a5a' }, expr: f >= 1662 ? 'laugh' : 'think', L: 'point', R: 'hip', look: -0.5 }, { f }));
      break;
    }
    case 'frets': {
      const cp = croupierPos(2);
      out.push(C('croupier', [cp[0] + 0.25, 0, cp[2] + 0.05], { expr: 'nervous', R: { a: 'hold', b: 'holdUp', t: q(0.5 + 0.5 * Math.sin(f * 0.9), 2) }, propR: 'screwdriver', L: 'hang', look: 0.3 }, { f }));
      out.push(C('manager', [cp[0] + 0.95, 0, cp[2] + 0.35], { expr: 'angry', L: 'point', R: 'hip', headTilt: q(4 * Math.sin(f * 0.4), 2), look: -0.6 }, { f }));
      out.push(C('porter1', [cp[0] - 0.6, 0, cp[2] + 0.2], { expr: 'sleepy', L: 'holdUp', R: 'hang', headTilt: sway(f, 6, 6) }, { f }));
      break;
    }
    case 'finale': {
      if (f < 1846) {
        const fall = ramp(f, 1822, 1868);
        out.push(C('manager', [0.85, 0, -11.2], { expr: fall > 0.6 ? 'shock' : 'nervous', L: 'up', R: 'up', squash: fall > 0.7 ? q(0.08 * Math.abs(Math.sin(f * 0.6)), 2) : 0, headTilt: q(6 * Math.sin(f * 0.5), 2), look: -0.4 }, { f }));
        out.push(C('croupier', [-0.6, 0, -10.8], { expr: 'shock', L: 'mouth', R: 'hang', look: 0.5 }, { f }));
        out.push(C('porter1', [2.4, 0, -10.6], { expr: 'nervous', L: 'up', R: 'hang', look: -0.6 }, { f }));
      } else {
        const z = f < 1905 ? 4.6 : f < 1960 ? lerp(4.6, 12.6, ramp(f, 1905, 1960)) : lerp(15.2, 17.0, eo(ramp(f, 1960, 2005)));
        const walking = f >= 1905 && f < 2000;
        const final = f >= 1960;
        out.push(C('jagger', [0, 0, z - 1.3], { walk: walking ? walkPhase(z) : null, expr: f < 1903 ? 'beam' : final ? (f >= 1990 ? 'wink' : 'grin') : 'smugsmile', L: 'hold', R: final && f >= 1975 ? 'wave' : 'hold', headTilt: sway(f, 2, 4) }, { f }));
        CLERKS.forEach((w, i) => { const zz = z - 2.3 - i * 0.75; if (final && zz < 13.6) return; out.push(C(w, [(i % 2 ? 0.45 : -0.45), 0, zz], { walk: walking ? walkPhase(z + i * 0.3) : null, expr: ['beam', 'grin', 'laugh', 'beam', 'grin', 'smile'][i], L: 'hold', propL: 'pad', R: i % 2 ? 'up' : 'wave', look: dart(f, i, 0.3) }, { f })); });
        if (!final) { out.push(C('manager', [1.9, 0, 3.4], { expr: f < 1903 ? 'angry' : 'shock', L: 'up', R: 'mouth', squash: q(0.04 * Math.sin(f * 0.5), 2), look: -0.6 }, { f })); out.push(C('croupier', [-1.8, 0, 3.6], { expr: 'nervous', L: 'mouth', R: 'hang', look: 0.6 }, { f })); extras(out, f); }
        else { out.push(C('manager', [-0.9, 0, 13.2], { expr: 'shock', L: 'up', R: 'up', squash: q(0.05 * Math.sin(f * 0.6), 2), headTilt: q(8 * Math.sin(f * 0.4), 2) }, { f })); out.push(C('croupier', [1.0, 0, 12.8], { expr: 'nervous', L: 'mouth', R: 'hang', look: 0.4 }, { f })); }
      }
      break;
    }
  }
  return out;
};
