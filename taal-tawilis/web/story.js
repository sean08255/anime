// Shot plan for "Ang Sardinas na Hindi pa Nakakakita ng Dagat" (Taal Lake / tawilis) — timed to audio/narr.wav, 30 fps.
// Every phrase gets a story action + a camera move. PF(i) = first frame of phrase i, PE(i) = its last frame.
import { WORDS } from './words.js';
import { PIER, VOLC, OLD, RIV, STALL } from './world.js';

export const FPS = 30;
const PH = []; WORDS.forEach(([w, s, e, i]) => { PH[i] = PH[i] || [s, e]; PH[i][1] = e; });
const PF = (i) => Math.round(PH[i][0] * FPS), PE = (i) => Math.round(PH[i][1] * FPS);
const WF = (i, k) => Math.round(WORDS.filter((w) => w[3] === i)[k][1] * FPS); // k-th word of phrase i
export const TOTAL = PE(35) + 10;

export const SHOTS = [
  { id: 'hook', a: 0, b: PF(3) - 1, light: 'day' },
  { id: 'volc', a: PF(3), b: PF(5) - 1, light: 'day' },
  { id: 'town', a: PF(5), b: PF(10) - 1, light: 'old' },
  { id: 'carry', a: PF(10), b: PF(13) - 1, light: 'erupt' },
  { id: 'river', a: PF(13), b: PF(16) - 1, light: 'ashy' },
  { id: 'rain', a: PF(16), b: PF(17) - 1, light: 'rain' },
  { id: 'tuyo', a: PF(17), b: PF(19) - 1, light: 'day' },
  { id: 'under', a: PF(19), b: PF(24) - 1, light: 'under' },
  { id: 'reveal', a: PF(24), b: PF(27) - 1, light: 'under' },
  { id: 'proud', a: PF(27), b: PF(30) - 1, light: 'day' },
  { id: 'endang', a: PF(30), b: PF(33) - 1, light: 'day' },
  { id: 'end', a: PF(33), b: 99999, light: 'sunset' },
];
let FORCE = null; export const setForce = (id) => { FORCE = id ? SHOTS.find((s) => s.id === id) : null; };
export const shotAt = (f) => FORCE || SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const DISSOLVES = [PF(5), PF(10), PF(13), PF(16), PF(17), PF(27), PF(30), PF(33)];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const sm = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
const back = (t, s = 1.6) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const EASE = { sm, eo, lin: (t) => clamp(t) };

// ---------- lights ----------
export const LIGHTS = {
  day: { az: 60, el: 55, sky: '#eaf3ff', ground: '#8a7a52', hemi: 1.3, sun: '#fff3dc', sunI: 1.9, fog: '#cfe3f2', fogNear: 60, fogFar: 700, skyTop: '#3f86d8', skyHor: '#cfe6f6', sunDisc: '#fff8dc', sunSize: 0.004, sat: 1.12, vig: 0.18, shadowExt: 12 },
  old: { az: 40, el: 50, sky: '#f6eedc', ground: '#8a6a4a', hemi: 1.3, sun: '#ffe9c8', sunI: 1.9, fog: '#e9e0cc', fogNear: 60, fogFar: 650, skyTop: '#5a8ed0', skyHor: '#f2dfc0', sat: 1.1, vig: 0.2, shadowExt: 18 },
  erupt: { az: -30, el: 40, sky: '#f0c49a', ground: '#6a4a3a', hemi: 1.25, sun: '#ffb070', sunI: 1.6, fog: '#c9a080', fogNear: 40, fogFar: 420, skyTop: '#7a5a6a', skyHor: '#f0a070', sat: 1.12, gain: '#fff2e6', vig: 0.26, shadowExt: 18 },
  ashy: { az: 60, el: 50, sky: '#e6e2da', ground: '#7a705a', hemi: 1.3, sun: '#fff0dc', sunI: 1.5, fog: '#d6d0c6', fogNear: 50, fogFar: 500, skyTop: '#8a9ab8', skyHor: '#e2dccc', sat: 1.08, vig: 0.2, shadowExt: 14 },
  rain: { az: 60, el: 55, sky: '#d6e2ee', ground: '#6a7a6a', hemi: 1.35, sun: '#eef4ff', sunI: 1.1, fog: '#b9c9d8', fogNear: 30, fogFar: 300, skyTop: '#6a82a6', skyHor: '#c9d6e2', sat: 1.08, vig: 0.2, shadowExt: 12 },
  under: { az: 60, el: 70, sky: '#bff2ee', ground: '#3a8a8a', hemi: 1.45, sun: '#dffaff', sunI: 1.0, fog: '#3f9aa6', fogNear: 2, fogFar: 26, skyTop: '#3f9aa6', skyHor: '#3f9aa6', sat: 1.12, gain: '#eaffff', vig: 0.26, shadowExt: 8 },
  sunset: { az: -80, el: 12, sky: '#ffd9c0', ground: '#7a4a52', hemi: 1.25, sun: '#ffb27a', sunI: 2.0, fog: '#ffc69a', fogNear: 60, fogFar: 700, skyTop: '#5a62b8', skyHor: '#ffb070', sunDisc: '#fff0c8', sunSize: 0.008, sat: 1.15, gain: '#fff6ee', vig: 0.22, shadowExt: 12 },
};
export const lightFor = (S, f) => {
  let id = S.light;
  if (S.id === 'town' && f < PF(7)) id = 'old'; else if (S.id === 'town') id = 'erupt';
  if (S.id === 'rain' && camRaw(f).pos[1] < -0.05) id = 'under';
  if (S.id === 'under' && f < PF(20)) id = 'day';
  if (S.id === 'reveal' && f >= PF(25)) id = 'day';
  const L = { ...LIGHTS[id] };
  if (S.id === 'town' && f >= PF(7) && f < PF(7) + 18) { const kk = (f - PF(7)) / 18, A = LIGHTS.old; for (const key of Object.keys(L)) { const a = A[key], b = L[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = lerp(a, b, kk); else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#') L[key] = mixHex(a, b, kk); } }
  return L;
};
const mixHex = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

// ---------- positions ----------
const PY = PIER.y, PZ = -17.8;               // pier-end platform
const LOLO = [0.45, PY, -19.15], UTOY = [-0.2, PY, -17.7], INENG = [1.0, PY, -17.55];
const JAR = [1.45, PY + 0.85, -18.55], BASIN = [-1.3, PY + 0.2, -18.3], GLOBE = [1.0, PY + 1.05, -18.4];
const O = (dx, dy, dz) => [OLD[0] + dx, OLD[1] + dy, OLD[2] + dz];
const TOV = norm3([VOLC[0] - OLD[0], 0, VOLC[2] - OLD[2]]); // direction from the old town to the volcano
function norm3(a) { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }
const R = (dz, dy, dx = 0) => [RIV[0] + dx, dy, dz];
const UW = [0.4, -2.6, -26];                  // underwater stage centre (beyond the pier)

// ---------- camera keys ----------
const k = (f, pos, look, fov = 40, roll = 0, ease = 'sm') => ({ f, pos, look, fov, roll, ease });
const ALLKEYS = () => [
  // HOOK: on the pier, Lolo shows the kids the tawilis in a jar; the lake and the volcano behind
  k(0, [0.9, 1.75, -13.6], [0.6, 1.35, -18.6], 44, -2),
  k(WF(1, 0), [0.4, 1.6, -14.4], [0.4, 1.3, -18.4], 40, 2, 'eo'),               // "Ineng!"
  k(WF(2, 2), [2.8, 2.8, -13.6], [0.2, 1.0, -24], 54, 2, 'eo'),                // "...dine sa Batangas": wide reveal of the lake + volcano
  k(WF(2, 6), [1.75, 1.95, -17.3], [1.45, 1.75, -18.55], 34, -2, 'eo'),          // "...sardinas": macro on the jar
  k(WF(2, 14), [1.55, 1.85, -17.7], [1.2, 1.75, -18.75], 30, 2),                 // "...dagat?" push to the DAGAT? card
  k(PE(2), [0.9, 2.0, -14.6], [0.7, 1.4, -18.6], 42, -1),
  // VOLC: whip to the volcano across the lake
  k(PF(3) + 6, [2.3, 1.7, -18.2], [8, 14, -170], 34, 3, 'eo'),
  k(PF(4) + 4, [2.4, 1.75, -18.6], [9, 18, -170], 20, -2, 'eo'),               // "...ay ang bulkan!" punch-in
  k(PF(5) - 1, [2.45, 1.78, -18.7], [9, 19, -170], 18.5, 1),
  // TOWN 1754
  k(PF(5), O(-9, 4.2, -14), O(0, 4, 18), 50, -2),                                // "Taong 1754": church + plaza, sign
  k(PF(6) + 10, O(10, 2.6, -6), O(-2, 2.4, 14), 46, 2),                         // townsfolk in the plaza
  k(PF(7) - 2, O(-2, 1.8, 9.5), O(-2 + TOV[0] * 60, 3.5, 9.5 + TOV[2] * 60), 40, -1, 'eo'), // turn to the lake: volcano blows
  k(PF(7) + 30, O(-1, 1.9, 9.8), O(-1 + TOV[0] * 60, 14, 9.8 + TOV[2] * 60), 42, 2),
  k(PF(7) + 52, O(-1, 2.0, 9.8), O(-1 + TOV[0] * 60, 20, 9.8 + TOV[2] * 60), 18, 2, 'eo'),       // punch into the plume
  k(PF(8) + 6, O(-8.4, 3.0, 9.5), O(-4.2, 2.6, 15), 36, -2, 'eo'),              // "200 araw": the day board counting
  k(PE(8), O(-7.6, 2.6, 10.6), O(-4.2, 2.4, 15), 32, 2),
  k(PF(9) + 4, O(2, 1.9, 1.5), O(0.5, 1.4, 5.5), 40, -2, 'eo'),                  // "Hindi ga mapagod-pagod!": the friar fed up
  k(PE(9), O(1.6, 1.85, 1.9), O(0.5, 1.4, 5.5), 38, 1),
  // CARRY: ash buries the town; everyone carries their things; four men carry a whole house
  k(PF(10), O(-6, 3.4, -4), O(-2, 1.2, 8), 50, -2),
  k(PF(11), O(6, 2.4, -2), O(0, 1.3, 6), 46, 2),
  k(PF(11) + 40, O(-6.5, 0.7, 3.5), O(-1, 3.2, 10), 52, 3, 'eo'),               // low angle: the house carried against the orange sky
  k(PF(12), O(-3.2, 1.8, 0.5), O(0.4, 1.4, 4.8), 40, -1, 'eo'),                  // the two men talk: "ililipat na ga..."
  k(WF(12, 9), O(-2.4, 1.7, 0.2), O(0.8, 1.4, 4.6), 36, 1),
  k(PE(12) - 8, O(-4.5, 3.6, 2.5), O(-4.5 + TOV[0] * 20, 0.5, 2.5 + TOV[2] * 20), 44, -2, 'sm'), // "...hindi nila napansin": tilt away
  // RIVER: the Pansipit fills with ash; the fish get stuck
  k(PF(13), R(4, 2.4, 0.6), R(21, 1.0, -2.5), 44, 2),
  k(PF(13) + 55, R(12, 1.0, -2.6), R(22, 1.2, -5.2), 44, 2, 'eo'),               // bank-level: the townsfolk watch the river
  k(PF(14), R(13, 2.8, 0.3), R(38, 0, 0), 42, -2, 'eo'),                         // "natabunan din ng abo"
  k(PF(15), R(22, 1.4, 0.8), R(36, 0.6, 0), 44, 2, 'eo'),                         // fish bump into the ash wall
  k(PF(16) - 1, R(22.6, 1.4, 0.9), R(36, 0.6, 0), 42, -1),
  // RAIN: rain on the lake, dip under the surface, the salt gauge drops
  k(PF(16), [1.6, 1.8, -14.6], [0.5, 1.0, -19.4], 46, -2),
  k(PF(16) + 52, [1.4, 1.75, -15.4], [0.5, 1.0, -19.4], 44, 1),
  k(PF(16) + 64, [2.6, 0.6, -20.6], [0.4, -0.6, -23.5], 44, 2),
  k(PF(16) + 80, [0.6, -1.3, -19.6], [-2.4, -2.5, -21], 40, -1, 'eo'),
  k(PF(17) - 1, [0.3, -1.6, -19.2], [-2.4, -2.6, -21], 38, 1),
  // TUYO: Lolo soaks dried fish in a basin; salt floats away
  k(PF(17), [-0.1, 1.8, -15.4], [-0.5, 1.15, -18.6], 44, 2),
  k(PF(17) + 34, [-0.3, 1.75, -16.0], [-0.35, 1.15, -18.7], 46, -2, 'eo'),
  k(PF(18), [-0.95, 1.55, -17.2], [-1.3, 1.1, -18.3], 32, 2, 'eo'),                 // "Araw-araw nawawala ang alat": macro on the salt
  k(PF(19) - 1, [-1.0, 1.5, -17.35], [-1.3, 1.1, -18.3], 30, -1),
  // UNDER: "Teka nga..." (kids puzzled on the pier) then dive: fish die, others adapt
  k(PF(19), [0.4, 1.65, -14.6], [0.4, 1.3, -17.9], 42, -2),
  k(PF(20) - 2, [0.5, 1.6, -15.0], [0.4, 1.3, -17.9], 40, 2),
  k(PF(20) + 14, [1.2, -1.4, -20.4], [0.4, -2.6, -26], 46, 3, 'eo'),
  k(PF(21), [-1.4, -1.8, -20.6], [0.4, -2.3, -26], 44, -2),
  k(PF(22), [2.2, -2.2, -20.8], [0.4, -2.6, -26], 40, 2, 'eo'),
  k(PF(23) - 4, [0.8, -3.4, -21.6], [0.4, -0.4, -26], 52, -3, 'eo'),            // look up at the bright surface: the survivors
  k(PF(24) - 1, [1.5, -2.3, -21.0], [0.4, -2.6, -26], 38, -1),
  // REVEAL: the tawilis swirl at the camera; the globe; the pin on Taal Lake
  k(PF(24), [0.9, -2.4, -23.3], [0.4, -2.6, -26], 44, 3),
  k(PF(24) + 30, [0.6, -2.5, -24.2], [0.4, -2.6, -26.5], 52, -3),
  k(PF(25), [2.0, 2.2, -16.9], [1.0, 1.5, -18.4], 42, 2),                      // globe on the pier
  k(PF(25) + 50, [1.9, 2.1, -17.2], [1.0, 1.5, -18.4], 40, -2),
  k(PF(25) + 78, [0.7, 1.75, -15.0], [0.45, 1.4, -18.6], 42, 2, 'eo'),           // the kids' faces
  k(PF(25) + 110, [1.85, 2.05, -17.35], [1.0, 1.52, -18.4], 36, 1),
  k(PF(26), [-30, 70, 60], [-20, 0, -110], 44, -2),                                // aerial: pin drops onto Taal Lake
  k(PF(27) - 1, [-25, 60, 40], [-20, 6, -110], 40, 2),
  // PROUD
  k(PF(27), [-3, 8, -30], [9, 20, -170], 34, -2),                                   // the volcano that ruined the town...
  k(PF(28), [STALL[0] - 1.0, 1.8, STALL[2] - 5.2], [STALL[0] - 0.6, 1.25, STALL[2]], 46, 2, 'eo'), // ...made Batangas' pride (stall)
  k(PF(28) + 60, [STALL[0] + 0.8, 1.7, STALL[2] - 4.8], [STALL[0] - 0.4, 1.2, STALL[2]], 44, -2),
  k(PF(29), [0.6, 1.6, -15.4], [0.35, 1.45, -19.1], 34, 2, 'eo'),                  // Lolo: "Ika nga..."
  k(PF(30) - 1, [0.7, 1.6, -15.8], [0.35, 1.45, -19.1], 32, -1),
  // ENDANGERED
  k(PF(30), [-1.0, 1.9, 7.6], [-2.3, 1.45, 1.6], 50, -2),                          // poster + official with the stamp
  k(WF(30, 6), [-1.8, 2.0, 5.8], [-2.5, 1.7, 1.6], 44, 2, 'eo'),                // "endangered" STAMP
  k(PF(31), [0.4, 2.2, -10], [9, 18, -170], 22, -2, 'eo'),                           // "Hindi dahil sa bulkan..." volcano shrugs
  k(PF(32), [-0.6, 1.95, -20.2], [-0.4, 0.8, -26], 46, 2, 'eo'),                          // "...panghuhuli natin": boats with bursting nets
  k(PF(33) - 1, [-0.3, 1.9, -20.6], [-0.4, 0.8, -26], 44, -1),
  // END: sunset on the pier, release, the school leaps
  k(PF(33), [1.2, 1.55, -14.8], [0.4, 1.25, -18.6], 44, 2),
  k(PF(34), [0.3, 1.75, -16.1], [0.3, 1.5, -18.6], 46, -2, 'eo'),                    // kids' sad faces
  k(PF(35), [2.2, 2.3, -14.4], [0.3, 0.9, -21.5], 46, 2, 'eo'),                     // "ingatan natin, ga!" release + leap
  k(PF(35) + 26, [3.0, 0.7, -20.6], [0.0, 1.3, -27], 50, 3, 'eo'),              // low over the water: the school leaps
  k(PF(35) + 52, [3.6, 2.4, -13.6], [0.0, 0.8, -24], 52, -2),
  k(TOTAL, [4.0, 2.6, -13.0], [0.0, 0.8, -24], 54, 1),
];
let KEYS_ALL = null;
const camRaw = (f) => {
  KEYS_ALL = KEYS_ALL || ALLKEYS().sort((a, b) => a.f - b.f);
  const K = FORCE ? KEYS_ALL.filter((kk) => kk.f >= FORCE.a && kk.f <= FORCE.b) : KEYS_ALL;
  let c;
  if (f <= K[0].f) c = { ...K[0] }; else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else { const i = K.findIndex((kk, j) => f >= kk.f && f < K[j + 1].f), a = K[i], b = K[i + 1]; const t = b.f - a.f <= 1 ? 0 : EASE[b.ease || 'sm']((f - a.f) / (b.f - a.f));
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll, b.roll, t) }; }
  return c;
};
const KICKS = () => [{ f: PF(4) + 4, a: 0.03 }, { f: PF(7), a: 0.06 }, { f: PF(7) + 12, a: 0.04 }, { f: WF(30, 6), a: 0.04 }, { f: PF(35) + 12, a: 0.03 }];
const sub = (a, b) => a.map((v, i) => v - b[i]); const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }; const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const camAt = (f) => {
  const c = camRaw(f), ff = f / 30, h = 0.012;
  c.look = [c.look[0] + h * Math.sin(ff * 1.3) + 0.6 * h * Math.sin(ff * 3.1), c.look[1] + h * Math.sin(ff * 1.7 + 1), c.look[2] + h * Math.cos(ff * 1.1)];
  c.roll = (c.roll || 0) + 0.5 * Math.sin(ff * 0.9);
  const S = shotAt(f); if (S.id === 'under' || S.id === 'reveal' || (S.id === 'rain' && c.pos[1] < 0)) { c.pos = [c.pos[0] + 0.05 * Math.sin(ff * 0.8), c.pos[1] + 0.04 * Math.sin(ff * 1.1), c.pos[2]]; c.roll += 1.2 * Math.sin(ff * 0.7); }
  if (S.id === 'town' || S.id === 'carry') { const E = f >= PF(7) ? 1 : 0; c.look = [c.look[0], c.look[1] + E * 0.012 * Math.sin(ff * 23), c.look[2]]; }
  for (const kk of KICKS()) { const d = f - kk.f; if (d >= 0 && d < 8) { const s = (d % 2 ? -1 : 1) * kk.a * (1 - d / 8); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll += s * 20; } }
  const p = camRaw(f + 1); const jump = Math.hypot(...p.pos.map((v, i) => v - c.pos[i]));
  if (jump < 1.2) { const d0 = nrm(sub(c.look, c.pos)), d1 = nrm(sub(p.look, p.pos)); const ang = Math.acos(clamp(dot(d0, d1), -1, 1));
    if (ang > 0.012) { const right = nrm(cross(d0, [0, 1, 0])); const k2 = 0.9 / (c.fov * Math.PI / 180); c.whip = [-dot(sub(d1, d0), right) * k2 * 0.6, (d1[1] - d0[1]) * k2 * 0.6]; } }
  c.flash = 0; c.shadowAt = c.look;
  return c;
};
export const dofAt = (f) => { const C = camRaw(f), d = Math.hypot(...sub(C.look, C.pos)); return { focus: Math.min(d, 60), cinf: d < 1.3 ? 9 : d > 30 ? 2 : C.fov > 49 ? 2.5 : 5, near: 1 }; };

// ---------- world state ----------
export const worldAt = (f) => {
  const S = shotAt(f), t = f / 30, W = {};
  W.erupt = S.id === 'volc' ? 0.25 + 0.4 * ramp(f, PF(4), PF(4) + 10) : S.id === 'town' ? (f < PF(7) ? 0.05 : 0.4 + 0.6 * ramp(f, PF(7), PF(7) + 20)) : S.id === 'carry' ? 0.9 : S.id === 'endang' && f >= PF(31) && f < PF(32) ? 0.15 + 0.2 * Math.abs(Math.sin((f - PF(31)) * 0.25)) : 0;
  if (S.id === 'town' || S.id === 'carry') { W.ashFall = f >= PF(7) + 8 ? camRaw(f).look : null; W.ash = S.id === 'carry' ? 0.15 + 0.25 * ramp(f, PF(10), PF(13)) : 0.12 * ramp(f, PF(8), PF(10)); W.day = f < PF(8) ? 1 : Math.max(1, Math.round(200 * eo(ramp(f, PF(8), PE(8) - 6)))); W.bellSwing = f >= PF(7); }
  if (S.id === 'carry') { const k2 = ramp(f, PF(10), PF(13)); W.hut = { pos: [OLD[0] + 3 - k2 * 9, 1.35, OLD[2] + 2 + k2 * 6], yaw: 0.4 }; }
  if (S.id === 'river') { W.dam = ramp(f, PF(13) + 10, PE(14)); W.riverFish = f >= PF(14); }
  if (S.id === 'rain') { W.rain = [0.4, 0, -19.5]; W.salt = 1 - ramp(f, PF(16) + 50, PE(16)) * 0.9; W.bubbles = [-1.5, -4.5, -22]; }
  if (S.id === 'under' || S.id === 'reveal') { W.salt = 0.1; W.bubbles = [UW[0], -5.5, UW[2]]; }
  if (S.id === 'tuyo') W.soak = true;
  if (S.id === 'under' && f >= PF(20)) { const dead = f >= PF(21) ? 9 : 0; W.seaFish = { c: UW, dead, k: ramp(f, PF(21), PF(22) + 20) }; W.school = { mode: 'swirl', c: [UW[0], UW[1] + 0.2, UW[2]], r: 1.8, n: f >= PF(22) ? 30 : 14 }; }
  if (S.id === 'reveal' && f < PF(25)) W.school = { mode: 'swirl', c: [UW[0], UW[1], UW[2] - 0.5], r: 1.2 + 1.4 * eo(ramp(f, PF(24), PF(24) + 20)), n: 70 };
  if (S.id === 'reveal' && f >= PF(25) && f < PF(26)) W.globe = true;
  if (S.id === 'reveal' && f >= PF(26)) W.pin = eo(ramp(f, PF(26) + 8, PF(26) + 30)) ;
  if (S.id === 'endang') { W.stamp = f >= WF(30, 6) - 4 ? ramp(f, WF(30, 6) - 4, WF(30, 6) + 6) : 0; W.overfish = f >= PF(32) - 10 ? 0.3 + 0.9 * ramp(f, PF(32), PE(32)) : 0; }
  if (S.id === 'end') { W.stamp = 1; W.bawal = true; W.warmWater = 0.8; const rel = PF(35) + 8; W.jarFish = f < rel; if (f >= rel && f < rel + 26) W.splash = { o: [0.4, 0.05, -20.6], age: (f - rel) / 30 }; if (f >= rel + 10) W.school = { mode: 'leap', c: [0, 0, -24], w: 16, n: Math.min(70, Math.floor((f - rel - 10) * 2.5)) }; }
  W.card = !(S.id === 'end' && f > PF(35));
  W.sparks = [];
  const spark = (x, y, z, f0, s = 1) => { if (f >= f0 && f < f0 + 21) W.sparks.push({ x, y, z, age: (f - f0) / 30, s }); };
  if (S.id === 'hook') spark(JAR[0], JAR[1] + 0.1, JAR[2], WF(2, 6), 0.6);
  if (S.id === 'under') for (const ff of [PF(23), PF(23) + 8]) spark(UW[0], UW[1], UW[2] + 1, ff, 1.4);
  if (S.id === 'reveal') spark(UW[0], UW[1], UW[2] + 1, PF(24), 1.2);
  if (S.id === 'end') { spark(0.4, 0.4, -20.6, PF(35) + 10, 1.2); spark(0, 2, -24, PF(35) + 30, 2.5); }
  if (S.id === 'endang' && f >= WF(30, 6)) spark(-2.6, 1.7, 1.7, WF(30, 6), 1.5);
  return W;
};

// ---------- characters ----------
const blinkAt = (f, seed) => { const per = 70 + (seed * 37) % 50, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
const dart = (f, seed, amp = 0.35) => q(amp * Math.sign(Math.sin(f * 0.07 + seed * 2.1)) * (Math.abs(Math.sin(f * 0.023 + seed)) > 0.4 ? 1 : 0), 2);
const flap = (f, a, b) => (f >= a && f <= b ? q(Math.abs(Math.sin((f - a) * 0.95)) > 0.4 ? 1 : 0.3, 1) : 0);
const sway = (f, seed, a = 2) => q(a * Math.sin(f * 0.08 + seed), 2);
const walkPhase = (d) => q((d / 0.9) % 1, 2);
const C = (who, pos, opts = {}, extra = {}) => { const o = { blink: blinkAt(extra.f ?? 0, who.length * 7 + who.charCodeAt(0)), ...opts }; return { key: who + JSON.stringify(o), draw: (p) => window.__T.drawCastX(p, who, o), x: pos[0], y: pos[1], z: pos[2], ground: extra.ground ?? pos[1], flip: extra.flip, order: extra.order, s: extra.s }; };
const pierTrio = (out, f, lolo = {}, utoy = {}, ineng = {}) => {
  out.push(C('lolo', LOLO, { expr: 'grin', L: 'hang', R: 'hang', headTilt: sway(f, 1, 3), look: dart(f, 1), ...lolo }, { f }));
  out.push(C('utoy', UTOY, { expr: 'smile', L: 'hang', R: 'hang', headTilt: sway(f, 2, 3), look: 0.5, ...utoy }, { f }));
  out.push(C('ineng', INENG, { expr: 'smile', L: 'hang', R: 'hang', headTilt: sway(f, 3, 3), look: -0.5, ...ineng }, { f }));
};
const townsfolk = (out, f, scared, extra = []) => {
  const run = (k) => (scared ? q(walkPhase(f * 0.08 + k), 2) : null);
  out.push(C('juan', O(-3 + (scared ? Math.sin(f * 0.05) * 0.6 : 0), 0, 4), { expr: scared ? 'shock' : 'smile', L: scared ? 'up' : 'hip', R: scared ? 'up' : 'hold', propR: scared ? null : 'chair', walk: run(0), look: 0.4 }, { f }));
  out.push(C('maria', O(2.5, 0, 5.5), { expr: scared ? 'nervous' : 'smile', L: scared ? 'mouth' : 'hold', propL: scared ? null : 'bayong', R: 'hang', walk: run(0.3), look: -0.4 }, { f }));
  out.push(C('lola', O(-6.5, 0, 7.5), { expr: scared ? 'shock' : 'think', L: 'chin', R: 'hang', look: 0.3 }, { f }));
  out.push(C('pedro', O(6, 0, 3), { expr: scared ? 'shock' : 'laugh', L: scared ? 'up' : 'hip', R: 'hold', propR: 'paddle', look: -0.5 }, { f }));
  out.push(C('prayle', O(0.5, 0, 6), { expr: scared ? 'angry' : 'stern', L: scared ? 'point' : 'hang', R: 'hang', look: scared ? -0.6 : 0, headTilt: sway(f, 4, 3) }, { f }));
};

export const actorsAt = (f, T) => {
  window.__T = T;
  const S = shotAt(f), out = [];
  switch (S.id) {
    case 'hook': {
      const talk = flap(f, 0, PE(2));
      pierTrio(out, f, { expr: f < WF(2, 6) ? 'grin' : 'smirk', talk: f < PE(2) ? talk : 0, R: f < WF(1, 0) ? 'wave' : 'point', L: 'hip', look: 0.7 },
        { expr: f < WF(2, 6) ? 'beam' : 'think', R: f < 20 ? 'wave' : 'hang', L: f >= WF(2, 10) ? 'chin' : 'hang' },
        { expr: f < WF(2, 6) ? 'smile' : 'shock', L: f >= WF(2, 10) ? 'mouth' : 'hip', R: f >= WF(1, 0) && f < WF(1, 0) + 25 ? 'wave' : 'hang' });
      break;
    }
    case 'volc': pierTrio(out, f, { expr: 'stern', R: 'point', L: 'hip', look: 0 }, { expr: f >= PF(4) ? 'shock' : 'think', L: 'up', R: f >= PF(4) ? 'up' : 'hang' }, { expr: f >= PF(4) ? 'shock' : 'nervous', L: 'mouth', R: 'hang' }); break;
    case 'town': townsfolk(out, f, f >= PF(7) + 4);
      if (f >= PF(6) + 40 && f < PF(8) + 8) { out.splice(0, out.length); const base = O(-2, 0, 9.5), L = [-TOV[2], 0, TOV[0]];
        [['juan', 3.4, -0.7], ['maria', 3.0, 0.6], ['pedro', 4.6, 0.2], ['lola', 5.4, -1.0], ['prayle', 6.2, 0.9]].forEach(([who, d, l], i) => out.push(C(who, [base[0] + TOV[0] * d + L[0] * l, OLD[1], base[2] + TOV[2] * d + L[2] * l], { expr: f >= PF(7) ? (i % 2 ? 'shock' : 'nervous') : 'neutral', L: f >= PF(7) ? 'up' : 'hang', R: f >= PF(7) && i % 2 ? 'up' : 'hang', look: 0 }, { f }))); }
      if (f >= PF(9)) out[out.length - 1] = C('prayle', O(0.5, 0, 6), { expr: 'angry', L: { a: 'hip', b: 'up', t: q(0.5 + 0.5 * Math.sin(f * 0.5), 2) }, R: 'hip', headTilt: q(6 * Math.sin(f * 0.4), 2), talk: flap(f, PF(9), PE(9)), look: 0.6 }, { f });
      break;
    case 'carry': {
      const k2 = ramp(f, PF(10), PF(13)), hx = OLD[0] + 3 - k2 * 9, hz = OLD[2] + 2 + k2 * 6, walk = walkPhase(f * 0.06);
      for (const [dx, dz, who] of [[-1.1, -0.9, 'juan'], [1.1, -0.9, 'pedro'], [-1.1, 0.9, 'mangisda'], [1.1, 0.9, 'mangisda2']]) out.push(C(who, [hx + dx, 0.3, hz + dz], { expr: 'nervous', L: 'up', R: 'up', walk, o: who.startsWith('mangisda') ? { outfit: 'camisa', top: '#e9e2cf', hat: 'salakot' } : {} }, { f }));
      const tq = f >= PF(12) && f < WF(12, 9), ta = f >= WF(12, 9) && f < WF(12, 15);
      out.push(C('juan', O(-1.2, 0, 4.2), { expr: tq ? 'nervous' : 'shock', talk: tq ? flap(f, PF(12), WF(12, 9)) : 0, L: 'hold', propL: 'chair', R: tq ? 'point' : 'hang', look: 0.6, walk: walkPhase(f * 0.04) }, { f }));
      out.push(C('pedro', O(0.9, 0, 4.6), { expr: ta ? 'laugh' : 'smirk', talk: ta ? flap(f, WF(12, 9), WF(12, 15)) : 0, L: 'thumb', R: 'hold', propR: 'paddle', look: -0.6 }, { f }));
      out.push(C('maria', O(-4.5 + k2 * 2, 0, 6.5 + k2 * 2), { expr: 'nervous', L: 'hold', propL: 'bayong', R: 'hang', walk: walkPhase(f * 0.05 + 0.3) }, { f }));
      out.push(C('lola', O(-7 + k2 * 2, 0, 5.5 + k2 * 2), { expr: 'stern', L: 'hold', propL: 'bayong', R: 'chin', walk: walkPhase(f * 0.04) }, { f }));
      out.push(C('prayle', O(3.5 - k2, 0, 8 + k2 * 2), { expr: 'stern', L: 'holdUp', R: 'hang', walk: walkPhase(f * 0.05 + 0.6) }, { f }));
      break;
    }
    case 'river': {
      out.push(C('mangisda', R(19, 0.3, -4.8), { expr: f >= PF(14) ? 'shock' : 'neutral', L: f >= PF(14) ? 'up' : 'hold', propL: 'paddle', R: 'hang', look: 0.5, headTilt: sway(f, 3, 3), o: { outfit: 'camisa', top: '#e9e2cf', hat: 'salakot' } }, { f }));
      out.push(C('pedro', R(23, 0.3, -5.0), { expr: f >= PF(15) ? 'nervous' : 'think', L: 'chin', R: 'hang', look: -0.5 }, { f }));
      out.push(C('maria', R(27, 0.3, 4.9), { expr: f >= PF(15) ? 'shock' : 'neutral', L: 'mouth', R: 'hang', look: 0.4 }, { f }));
      break;
    }
    case 'rain': if (camRaw(f).pos[1] > 0.3) pierTrio(out, f, { expr: 'smile', L: 'up', R: 'hip', talk: flap(f, PF(16), PE(16)), look: 0.3 }, { expr: 'beam', L: 'up', R: 'up' }, { expr: 'laugh', L: 'up', R: 'mouth' }); break;
    case 'tuyo': pierTrio(out, f, { expr: f >= PF(18) ? 'smugsmile' : 'grin', R: 'point', L: 'hip', talk: flap(f, PF(17), PE(17)), look: -0.8 }, { expr: 'think', L: 'chin', R: 'hang', look: -0.6 }, { expr: f >= PF(18) ? 'shock' : 'smile', L: 'mouth', R: 'hang', look: -0.8 }); break;
    case 'under': if (f < PF(20) + 2) pierTrio(out, f, { expr: 'think', L: 'chin', R: 'hip' }, { expr: 'think', L: 'chin', R: 'hang', headTilt: q(-8 + 2 * Math.sin(f * 0.2), 2) }, { expr: 'nervous', L: 'mouth', R: 'hang', headTilt: q(8 * Math.sin(f * 0.15), 2) }); break;
    case 'reveal': if (f >= PF(25) && f < PF(26)) pierTrio(out, f, { expr: 'beam', R: 'point', L: 'hip', look: -0.6 }, { expr: 'shock', L: 'up', R: 'up', look: -0.5 }, { expr: 'beam', L: 'up', R: 'hang', look: -0.8 }); break;
    case 'proud': {
      if (f >= PF(28) && f < PF(29)) {
        out.push(C('tindera', [STALL[0] + 0.4, 0.3, STALL[2] + 0.9], { expr: 'beam', R: 'holdUp', propR: 'fish', L: 'hip', talk: flap(f, PF(28), PE(28)), look: -0.4 }, { f }));
        out.push(C('lola', [STALL[0] - 1.6, 0.3, STALL[2] - 1.2], { expr: 'smile', L: 'hold', propL: 'bayong', R: 'thumb', look: 0.5 }, { f }));
        out.push(C('utoy', [STALL[0] + 1.5, 0.3, STALL[2] - 1.0], { expr: 'beam', L: 'up', R: 'hang', look: -0.5 }, { f }));
        out.push(C('mangisda2', [STALL[0] - 3.0, 0.3, STALL[2] - 0.2], { expr: 'grin', L: 'thumb', R: 'hold', propR: 'fish', look: 0.4 }, { f }));
      }
      if (f >= PF(29)) pierTrio(out, f, { expr: f >= PF(29) + 20 ? 'wink' : 'smugsmile', R: 'thumb', L: 'hip', talk: flap(f, PF(29), PE(29)) }, { expr: 'beam', L: 'thumb', R: 'hang' }, { expr: 'smile', L: 'hip', R: 'hang' });
      break;
    }
    case 'endang': {
      if (f < PF(31)) {
        const st = WF(30, 6); out.push(C('opisyal', [-1.7, 0.3, 2.2], { expr: f >= st ? 'stern' : 'neutral', R: f < st - 4 ? 'holdUp' : 'point', propR: f < st - 4 ? 'stamp' : null, L: 'hang', look: -0.6, talk: flap(f, PF(30), st - 6) }, { f }));
        out.push(C('utoy', [-3.3, 0.3, 3.0], { expr: f >= st ? 'shock' : 'think', L: f >= st ? 'up' : 'hang', R: 'hang', look: 0.6 }, { f }));
        out.push(C('ineng', [-0.9, 0.3, 3.4], { expr: f >= st ? 'nervous' : 'neutral', L: 'mouth', R: 'hang', look: -0.6 }, { f }));
      }
      if (f >= PF(32)) {
        out.push(C('mangisda', [-4.3, 0.35, -24.2], { expr: 'grin', L: 'up', R: 'up', look: 0.3 }, { f, ground: 0 }));
        out.push(C('mangisda2', [3.2, 0.35, -27.2], { expr: 'beam', L: 'holdUp', R: 'holdUp', look: -0.3 }, { f, ground: 0 }));
      }
      break;
    }
    case 'end': {
      const rel = PF(35) + 8, cheer = f >= rel + 14;
      pierTrio(out, f, { expr: f >= PF(35) ? (cheer ? 'beam' : 'smile') : 'neutral', talk: flap(f, PF(35), PE(35)), R: f >= PF(35) - 6 && f < rel + 4 ? 'holdUp' : cheer ? 'thumb' : 'hang', propR: f >= PF(35) - 6 && f < rel ? 'fish' : null, L: f >= PF(34) && f < PF(35) ? 'chin' : 'hip', look: -0.2 },
        { expr: f < PF(35) ? (f >= PF(34) ? 'nervous' : 'think') : cheer ? 'laugh' : 'shock', L: cheer ? 'up' : 'hang', R: cheer ? 'up' : 'hang', squash: cheer ? q(Math.abs(Math.sin(f * 0.4)) * 0.05, 2) : 0 },
        { expr: f < PF(35) ? (f >= PF(34) ? 'nervous' : 'neutral') : cheer ? 'beam' : 'shock', L: cheer ? 'up' : 'mouth', R: cheer ? 'wave' : 'hang' });
      break;
    }
  }
  return out;
};
