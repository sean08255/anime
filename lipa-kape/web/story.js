// Shot plan for "Ang Kapeng Nagpayaman at Nagpabagsak sa Lipa" — timed word by word to audio/voice.mp3 (30 fps).
import { WORDS } from './words.js';
import { KAP, MAPT, FARM, TOWN } from './world.js';

export const FPS = 30;
const PH = []; WORDS.forEach(([w, s, e, i]) => { PH[i] = PH[i] || [s, e]; PH[i][1] = e; });
const PF = (i) => Math.round(PH[i][0] * FPS), PE = (i) => Math.round(PH[i][1] * FPS);
const WF = (i, k) => Math.round(WORDS.filter((w) => w[3] === i)[k][1] * FPS);
export const TOTAL = PE(33) + 10;

export const SHOTS = [
  { id: 'hook', a: 0, b: PF(5) - 1, light: 'day' },
  { id: 'farm1700', a: PF(5), b: PF(9) - 1, light: 'old' },
  { id: 'map', a: PF(9), b: PF(13) - 1, light: 'day' },
  { id: 'town', a: PF(13), b: PF(18) - 1, light: 'rich' },
  { id: 'teka', a: PF(18), b: PF(21) - 1, light: 'day' },
  { id: 'sick', a: PF(21), b: PF(26) - 1, light: 'sick' },
  { id: 'twist', a: PF(26), b: PF(28) - 1, light: 'day' },
  { id: 'replant', a: PF(28), b: PF(30) - 1, light: 'dawn' },
  { id: 'end', a: PF(30), b: 99999, light: 'sunset' },
];
let FORCE = null; export const setForce = (id) => { FORCE = id ? SHOTS.find((s) => s.id === id) : null; };
export const shotAt = (f) => FORCE || SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const sm = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const EASE = { sm, eo, lin: (t) => clamp(t) };

// ---------- lights ----------
export const LIGHTS = {
  day: { az: 60, el: 55, sky: '#f2f6ff', ground: '#8a7a52', hemi: 1.3, sun: '#fff3dc', sunI: 1.9, fog: '#d6e6f2', fogNear: 60, fogFar: 700, skyTop: '#3f86d8', skyHor: '#d6eaf6', sunDisc: '#fff8dc', sunSize: 0.004, sat: 1.12, vig: 0.18, shadowExt: 10 },
  old: { az: 40, el: 50, sky: '#f6eedc', ground: '#8a6a4a', hemi: 1.3, sun: '#ffe9c8', sunI: 1.9, fog: '#e9e0cc', fogNear: 60, fogFar: 650, skyTop: '#5a8ed0', skyHor: '#f2dfc0', sat: 1.1, gain: '#fff6ea', vig: 0.2, shadowExt: 14 },
  rich: { az: 70, el: 40, sky: '#fff0d6', ground: '#9a6a4a', hemi: 1.3, sun: '#ffd9a0', sunI: 2.0, fog: '#f6dcb8', fogNear: 60, fogFar: 650, skyTop: '#4a7ad0', skyHor: '#ffd9a6', sunDisc: '#fff2c8', sunSize: 0.005, sat: 1.15, vig: 0.2, shadowExt: 16 },
  sick: { az: 60, el: 45, sky: '#dfe2d6', ground: '#6a6a4a', hemi: 1.25, sun: '#f0ecd8', sunI: 1.3, fog: '#c9ccbc', fogNear: 40, fogFar: 450, skyTop: '#7a8aa0', skyHor: '#d6d6c6', sat: 0.95, vig: 0.26, shadowExt: 14 },
  dawn: { az: -70, el: 18, sky: '#ffe6cc', ground: '#7a6a52', hemi: 1.3, sun: '#ffd09a', sunI: 2.0, fog: '#ffdcb8', fogNear: 60, fogFar: 700, skyTop: '#6a8ad8', skyHor: '#ffd09a', sunDisc: '#fff0c8', sunSize: 0.006, sat: 1.15, vig: 0.2, shadowExt: 14 },
  sunset: { az: -80, el: 12, sky: '#ffd9c0', ground: '#7a4a52', hemi: 1.25, sun: '#ffb27a', sunI: 2.0, fog: '#ffc69a', fogNear: 60, fogFar: 700, skyTop: '#5a62b8', skyHor: '#ffb070', sunDisc: '#fff0c8', sunSize: 0.008, sat: 1.15, gain: '#fff6ee', vig: 0.22, shadowExt: 10 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// ---------- positions ----------
const LOLO = [0.75, 0, -2.55], UTOY = [0.0, 0, -0.9], INENG = [1.55, 0, -0.95];
const LOLO_M = [MAPT[0] - 0.1, 0, MAPT[2] - 1.45], UTOY_M = [MAPT[0] - 1.05, 0, MAPT[2] - 1.3], INENG_M = [MAPT[0] + 0.95, 0, MAPT[2] - 1.3];
const MAPC = [MAPT[0], 0.8, MAPT[2]];
const F = (x, y, z) => [FARM[0] + x, y, FARM[2] + z];
const T = (x, y, z) => [TOWN[0] + x, y, TOWN[2] + z];

// ---------- camera keys ----------
const k = (f, pos, look, fov = 40, roll = 0, ease = 'sm') => ({ f, pos, look, fov, roll, ease });
const ALLKEYS = () => [
  // HOOK — kapihan: the kids run in, Lolo pours, "sa kape!" macro on the steaming cups
  k(0, [0.8, 1.7, 3.0], [0.8, 1.15, -1.6], 48, -2),
  k(WF(0, 2) - 1, [0.75, 1.62, 2.8], [0.8, 1.15, -1.6], 47, 0),
  k(WF(0, 2), [0.05, 1.05, 0.75], [0.0, 0.95, -0.9], 36, -2),                 // "Utoy!" punch-in
  k(PF(1) - 1, [-0.15, 1.0, 0.45], [0.0, 0.95, -0.9], 34, 1, 'lin'),
  k(PF(1), [1.6, 1.05, 0.75], [1.55, 0.95, -0.95], 36, 2),                    // "Ineng!" punch-in
  k(PF(2) - 1, [1.75, 1.0, 0.45], [1.55, 0.95, -0.95], 34, -1, 'lin'),
  k(PF(2), [0.7, 1.55, 2.5], [0.78, 1.15, -1.6], 46, 2),
  k(WF(2, 8), [3.2, 2.6, 3.0], [0.6, 1.2, -3.2], 52, -2, 'sm'),                 // "...ang Lipa": wide on the kapihan + sign
  k(WF(2, 13), [1.9, 1.5, 1.0], [0.9, 1.25, -2.4], 38, 2, 'eo'),                // "...Pilipinas?": Lolo close
  k(PE(2), [1.6, 1.45, 0.8], [0.9, 1.25, -2.4], 36, -1),
  k(PF(3) + 4, [0.3, 1.7, 1.4], [0.5, 1.05, -1.7], 40, 2, 'eo'),
  k(PF(4), [0.75, 1.15, -0.95], [0.6, 0.86, -1.6], 30, -2, 'eo'),               // "sa kape!": macro on the cups + steam
  k(PF(5) - 1, [0.7, 1.12, -1.0], [0.6, 0.86, -1.6], 28, 1),
  // FARM 1700s — friars plant, rich soil, rain, the shrubs shoot up
  k(PF(5), F(-1.5, 2.6, 9.5), F(-2.5, 1.0, 3.5), 50, -2),
  k(WF(5, 4) - 1, F(-1.7, 2.3, 9.0), F(-2.5, 1.0, 3.5), 49, -1),
  k(WF(5, 4), F(-2.5, 1.35, 6.0), F(-3.0, 0.95, 3.9), 40, 2),                // "...mga prayle": the friar close
  k(WF(5, 9) - 1, F(-3.35, 1.15, 5.25), F(-3.0, 0.95, 3.9), 36, -1, 'lin'),
  k(WF(5, 9), F(-1.6, 1.5, 7.6), F(-1.6, 0.9, 4.0), 46, -2),                 // "...kape dine sa Lipa": all three
  k(PF(6) - 14, F(-1.6, 1.5, 6.9), F(-2.5, 1.0, 3.9), 45, -1),
  k(PF(6) + 4, F(-1.8, 0.7, 4.15), F(-2.25, 0.25, 2.8), 40, 2, 'eo'),                 // "Ang lupa, mataba": macro on soil + seedling
  k(PF(7), F(-1.4, 1.3, 10.5), F(-1.4, 2.4, 3.0), 54, -2, 'eo'),                             // "Ang ulan, sakto": tilt up to the rain cloud
  k(PF(8) - 1, F(-1.2, 1.4, 9.6), F(-1.4, 2.5, 3.0), 52, -1, 'lin'),
  k(PF(8), F(-1.0, 0.45, 8.0), F(-1.2, 1.3, 3.0), 52, 2),                        // low angle: the shrubs shoot up                             // "tumubo nang tumubo": the field shoots up
  k(PF(9) - 1, F(0.3, 3.2, 12), F(-1.3, 1.0, 2.5), 54, -1),
  // MAP — Lolo's table map: Java + Ceylon wilt, arrows to Lipa, the pin
  k(PF(9), [MAPT[0], 2.4, MAPT[2] + 3.4], [MAPT[0], 1.0, MAPT[2] - 0.7], 50, -2),
  k(WF(9, 10), [MAPT[0] - 0.1, 1.5, MAPT[2] + 2.1], [MAPT[0], 0.95, MAPT[2] - 0.5], 44, 2, 'sm'),   // "...Java at Ceylon": the sick trees
  k(WF(9, 12) - 1, [MAPT[0] + 0.3, 1.42, MAPT[2] + 1.75], [MAPT[0] + 0.1, 0.95, MAPT[2] - 0.5], 42, 1, 'lin'),
  k(WF(9, 12), [MAPT[0] + 0.45, 1.35, MAPT[2] + 1.55], [MAPT[0] + 0.4, 0.8, MAPT[2] + 0.55], 40, -2),      // "Java" insert
  k(WF(9, 15) - 1, [MAPT[0] + 0.3, 1.3, MAPT[2] + 1.35], [MAPT[0] + 0.35, 0.8, MAPT[2] + 0.55], 38, 1, 'lin'),
  k(WF(9, 15), [MAPT[0] - 0.75, 1.4, MAPT[2] + 1.45], [MAPT[0] - 0.8, 0.8, MAPT[2] + 0.45], 40, 2),       // "Ceylon" insert
  k(PF(10), [MAPT[0] + 0.5, 1.35, MAPT[2] + 1.7], [MAPT[0] + 0.3, 0.95, MAPT[2] - 0.4], 40, -2, 'sm'),
  k(PF(11), [MAPT[0] - 0.4, 2.3, MAPT[2] + 2.9], [MAPT[0], 1.0, MAPT[2] - 0.6], 48, 2, 'sm'),            // arrows from the world
  k(PF(12) - 1, [MAPT[0] + 0.2, 1.7, MAPT[2] + 2.0], [MAPT[0] + 0.3, 0.95, MAPT[2] - 0.5], 44, 1, 'lin'),
  k(PF(12), [MAPT[0] + 1.3, 1.45, MAPT[2] + 0.9], [MAPT[0] + 1.0, 1.1, MAPT[2] - 0.9], 40, -3, 'eo'),    // "Ang Lipa!": the pin + Ineng
  k(PF(13) - 1, [MAPT[0] + 1.35, 1.45, MAPT[2] + 1.0], [MAPT[0] + 1.0, 1.1, MAPT[2] - 0.9], 39, 1),
  // TOWN — money, mansions, Europe, the karwahe, the decree
  k(PF(13), T(0, 7, -16), T(0, 2, 4), 50, -2),
  k(PF(13) + 30, T(-1, 3.2, -10), T(-4, 1.6, 1.5), 44, 2),
  k(PF(14), T(-1.2, 1.6, -2.8), T(-9, 2.2, 4.5), 50, 2, 'eo'),
  k(WF(14, 6) - 8, T(-2.3, 1.7, -1.7), T(-9, 2.4, 4.5), 47, 1, 'lin'),                          // "magagarang bahay na bato" + the dons
  k(WF(14, 6) + 4, T(0, 1.7, -2), T(4, 0.9, 2.2), 46, -2, 'sm'),                // "...gamit mula Europa": the crates
  k(PF(15) - 1, T(0.7, 1.5, -1.4), T(3.5, 0.9, 2.3), 44, 1, 'lin'),
  k(PF(15), T(6.4, 1.8, -9.6), T(6.6, 1.2, -2.5), 52, 2),                       // the karwahe arrives
  k(WF(15, 7) - 1, T(6.2, 1.5, -7.9), T(6.5, 1.15, -2.8), 48, 1, 'lin'),
  k(WF(15, 7), T(7.1, 1.3, -6.2), T(7.2, 1.15, -4.0), 38, -2),               // "Ala eh, may pambili!"
  k(PF(16) - 6, T(6.7, 1.38, -5.5), T(7.2, 1.15, -4.0), 35, 1, 'lin'),
  k(PF(16) + 10, T(0.4, 1.5, -8.6), T(0.3, 1.2, -3.8), 46, 2, 'sm'),                       // the guardia reads the decree
  k(WF(16, 1) + 14, T(0.25, 1.4, -7.2), T(0.2, 1.15, -4.6), 42, -2, 'eo'),               // the scroll unrolls: 1887
  k(WF(16, 4) - 8, T(0.2, 1.4, -6.4), T(0.15, 1.2, -4.6), 38, 1, 'lin'),               // the scroll unrolls
  k(WF(16, 4), T(0, 2.6, -15), T(0, 5.0, -6), 44, 2, 'eo'),                       // the VILLA DE LIPA arch drops in
  k(PF(17) - 1, T(0.3, 2.8, -14.8), T(0.4, 4.6, -6), 46, 1),
  k(PF(17), T(0.2, 1.4, -7.4), T(0.2, 1.15, -3.1), 50, -2),                       // "Ang yaman!" the folk cheer under the coins                          // "Ang yaman!" wide, coins
  k(PF(18) - 1, T(0.0, 1.75, -8.9), T(0.2, 1.3, -3.1), 54, 1, 'lin'),
  // TEKA — back at the kapihan: whisper, spores rise from Java, travel to Lipa
  k(PF(18), [1.4, 1.5, 0.9], [0.75, 1.3, -2.5], 40, -2),
  k(PF(19) - 1, [1.3, 1.45, 0.6], [0.75, 1.3, -2.5], 37, 1),
  k(PF(19), [MAPT[0] - 0.3, 1.5, MAPT[2] + 2.0], [MAPT[0] - 0.2, 0.95, MAPT[2] - 0.5], 44, 2, 'sm'),
  k(PF(20) - 1, [MAPT[0] + 0.25, 1.35, MAPT[2] + 1.4], [MAPT[0] + 0.1, 0.95, MAPT[2] - 0.5], 42, 1, 'lin'),
  k(PF(20), [MAPT[0] + 1.0, 1.25, MAPT[2] + 0.4], [MAPT[0] + 0.95, 1.0, MAPT[2] - 1.3], 40, -2),   // "saan ga ito pupunta?" Ineng close
  k(PF(21) - 1, [MAPT[0] + 0.85, 1.2, MAPT[2] + 0.05], [MAPT[0] + 0.95, 1.0, MAPT[2] - 1.3], 36, 1, 'lin'),
  // SICK — 1889 on the hills: rust, insects, dry trees, the 1/6 harvest, farmers leave
  k(PF(21), F(0, 3.2, 9.5), F(0, 1.0, -3), 50, -2),
  k(WF(21, 3) - 1, F(-0.6, 2.0, 6.5), F(-1.0, 1.0, -1), 46, 1, 'lin'),
  k(WF(21, 3), F(0.2, 1.6, 3.6), F(-2.0, 0.9, -0.6), 44, 2),                // rust spots + the farmer
  k(PF(22) - 1, F(-0.2, 1.45, 3.1), F(-2.0, 0.9, -0.6), 41, -1, 'lin'),
  k(PF(22), F(2.6, 1.5, 3.0), F(1.2, 0.8, -0.6), 44, -2),                 // the insects + the picker
  k(PF(23), F(-0.6, 1.5, 4.2), F(-1.3, 1.0, 0.0), 48, 2, 'sm'),                         // the field dries out
  k(PF(24), F(2.4, 3.3, 12.6), F(3.9, 1.5, 6.2), 52, -2, 'eo'),                   // the ANI chart: 1/6
  k(WF(24, 3), F(2.6, 3.2, 12.0), F(3.9, 1.4, 6.2), 50, 2, 'eo'),
  k(PF(25) - 1, F(2.75, 3.25, 12.5), F(3.9, 1.45, 6.2), 51, 1, 'lin'),
  k(PF(25), F(-3.6, 1.6, 6.6), F(-2.0, 1.0, 1.8), 46, -2),                        // farmers leave with other crops
  k(PF(26) - 1, F(-4.2, 1.6, 7.4), F(-3.4, 1.0, 3.0), 48, 1),
  // TWIST — the map: the disease that made Lipa rich, now at Lipa
  k(PF(26), [MAPT[0] + 0.2, 2.1, MAPT[2] + 3.0], [MAPT[0], 1.0, MAPT[2] - 0.6], 48, -2),
  k(PF(27) - 1, [MAPT[0] + 0.6, 1.7, MAPT[2] + 2.0], [MAPT[0] + 0.3, 1.0, MAPT[2] - 0.6], 45, 1, 'lin'),
  k(PF(27), [MAPT[0] + 1.3, 1.45, MAPT[2] + 0.9], [MAPT[0] + 1.0, 1.1, MAPT[2] - 0.9], 40, 2),     // the pin droops + Ineng
  k(PF(28) - 1, [MAPT[0] + 1.35, 1.45, MAPT[2] + 1.0], [MAPT[0] + 1.0, 1.1, MAPT[2] - 0.9], 39, -1),
  // REPLANT — dawn, the Batangueño replant, barako rises
  k(PF(28), F(-2, 1.8, 9), F(-2, 1.2, 3), 46, 2),
  k(WF(28, 3), F(-3, 1.2, 5.6), F(-3.2, 0.7, 3.4), 36, -2, 'eo'),
  k(PF(29) - 1, F(-2.8, 1.1, 5.2), F(-3.2, 0.7, 3.4), 34, 1, 'lin'),
  k(PF(29), F(2, 2.6, 10.5), F(0, 1.6, 0), 50, 2),
  k(WF(29, 6), F(0, 2.8, 11), F(0, 2.6, 6.5), 42, -2, 'sm'),                      // KAPENG BARAKO sign drops
  k(PF(30) - 1, F(0.2, 2.8, 11.3), F(0, 2.6, 6.5), 42, 1),
  // END — sunset at the kapihan: the kids sip barako, "matapang!", cheers
  k(PF(30), [0.9, 1.5, 2.6], [0.8, 1.15, -1.8], 42, -2),
  k(WF(30, 1), [0.3, 1.25, 0.6], [0.0, 1.05, -1.0], 34, 2, 'eo'),              // Utoy's face: matapang!
  k(PF(31) - 1, [0.22, 1.2, 0.4], [-0.03, 1.05, -1.0], 32, -1, 'lin'),
  k(PF(31), [2.4, 1.7, 2.4], [0.75, 1.4, -2.5], 40, -2),                    // "parang Batangueño!" Lolo flexes
  k(PF(32) - 1, [1.9, 1.55, 1.6], [0.75, 1.35, -2.5], 38, 1, 'lin'),
  k(PF(32), [0.8, 1.55, 2.4], [0.8, 1.15, -1.6], 48, 2),
  k(PF(33) - 1, [0.6, 1.4, 1.7], [0.8, 1.15, -1.6], 44, -1, 'lin'),
  k(PF(33), [3.2, 2.6, 4.2], [0.6, 1.4, -2.0], 50, -2),                     // final wide: cups up, banderitas, sunset
  k(TOTAL, [3.6, 2.8, 4.8], [0.6, 1.5, -2.0], 52, 1),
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
const sub = (a, b) => a.map((v, i) => v - b[i]); const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }; const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const camAt = (f) => {
  const c = camRaw(f), ff = f / 30, h = 0.012;
  c.look = [c.look[0] + h * Math.sin(ff * 1.3) + 0.6 * h * Math.sin(ff * 3.1), c.look[1] + h * Math.sin(ff * 1.7 + 1), c.look[2] + h * Math.cos(ff * 1.1)];
  c.roll = (c.roll || 0) + 0.5 * Math.sin(ff * 0.9);
  for (const e of EMPH_F) { const d = f - e; if (d >= 0 && d < 14) { const kk = Math.sin(d / 14 * Math.PI); c.fov *= 1 - 0.07 * kk; c.roll += 1.5 * kk * (e % 2 ? 1 : -1); } }
  for (const kk of [{ f: PF(12), a: 0.03 }, { f: WF(16, 4) + 10, a: 0.04 }, { f: PF(13), a: 0.03 }, { f: WF(24, 3), a: 0.03 }, { f: PF(27), a: 0.03 }]) { const d = f - kk.f; if (d >= 0 && d < 8) { const s = (d % 2 ? -1 : 1) * kk.a * (1 - d / 8); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll += s * 20; } }
  const p = camRaw(f + 1); const jump = Math.hypot(...p.pos.map((v, i) => v - c.pos[i]));
  if (jump < 1.2) { const d0 = nrm(sub(c.look, c.pos)), d1 = nrm(sub(p.look, p.pos)); const ang = Math.acos(clamp(dot(d0, d1), -1, 1));
    if (ang > 0.012) { const right = nrm(cross(d0, [0, 1, 0])); const k2 = 0.9 / (c.fov * Math.PI / 180); c.whip = [-dot(sub(d1, d0), right) * k2 * 0.6, (d1[1] - d0[1]) * k2 * 0.6]; } }
  c.flash = 0; c.shadowAt = c.look;
  return c;
};
export const dofAt = (f) => { const C = camRaw(f), d = Math.hypot(...sub(C.look, C.pos)); return { focus: Math.min(d, 60), cinf: d < 1.3 ? 9 : d > 30 ? 2 : C.fov > 49 ? 2.5 : 5, near: 1 }; };

// ---------- world state ----------
export const worldAt = (f) => {
  const S = shotAt(f), W = {};
  W.grow = 1; W.sick = 0;
  if (S.id === 'farm1700') { W.grow = f < PF(8) ? 0.06 : eo(ramp(f, PF(8), PF(9) - 6)); W.seed = 1; W.seedGrow = f >= PF(6) - 20 ? 0.15 + 0.2 * ramp(f, PF(6), PF(7)) : 0; W.rain = f >= PF(7) && f < PF(8) + 20; }
  if (S.id === 'sick') { W.sick = f < WF(21, 3) ? 0.05 : f < PF(23) ? 0.15 + 0.35 * ramp(f, WF(21, 3), PF(23)) : 0.5 + 0.5 * ramp(f, PF(23), PF(24)); W.bugs = f >= PF(22) ? ramp(f, PF(22), PF(22) + 25) : 0; W.chart = f >= PF(24) ? ramp(f, WF(24, 3) - 6, WF(24, 3) + 14) : 0; if (f >= PF(24)) W.chart = Math.max(0.0001, W.chart); }
  if (S.id === 'replant') { W.sick = 1; W.seed = ramp(f, PF(28), WF(28, 3) + 10); W.seedGrow = ramp(f, PF(29) - 10, PF(29) + 20); W.regrow = ramp(f, PF(29), WF(29, 6)); W.barako = f >= WF(29, 6) - 6 ? ramp(f, WF(29, 6) - 6, WF(29, 6) + 8) : 0; }
  if (S.id === 'map' || S.id === 'teka' || S.id === 'twist') {
    W.mapSick = S.id === 'map' ? ramp(f, WF(9, 6), PE(10)) : 1;
    W.arrows = S.id === 'map' ? ramp(f, PF(11), PF(12)) : 0;
    W.pinBig = S.id === 'map' && f >= PF(12); W.pinHop = S.id === 'map' && f >= PF(12);
    W.ships = S.id === 'map' && f >= PF(12) + 10;
    W.spores = S.id === 'teka' ? (f >= PF(19) ? ramp(f, PF(19) + 10, PE(20)) : 0) : 0;
    W.mapLipaSick = S.id === 'twist' ? ramp(f, PF(26), PF(27) + 10) : 0;
  }
  if (S.id === 'town') {
    W.coinRain = f < PF(14) + 30 || f >= PF(17) ? [TOWN[0], 0, TOWN[2] + 1] : null;
    const kk = ramp(f, PF(15) - 20, WF(15, 4)); W.kar = f >= PF(15) - 20 ? { pos: T(17 - kk * 9.5, 0, -1.5), yaw: Math.PI, roll: kk * 9.5 / 0.55, moving: kk < 1 } : null;
    W.scroll = f >= PF(16) ? { pos: T(0.45, 1.45, -4.8), k: eo(ramp(f, PF(16) + 12, PF(16) + 40)), ry: Math.PI } : null;
    W.arch = f < PF(16) ? 0 : ramp(f, WF(16, 4), WF(16, 4) + 12);
  }
  // living layer
  if (['hook', 'map', 'teka', 'twist', 'end'].includes(S.id)) { W.birds = [0, 7, -8]; W.bflies = [-3.5, 1.4, -2]; W.hens = [-1.5, 0, 1.2]; }
  if (S.id === 'farm1700' || S.id === 'replant') { W.birds = [FARM[0], 8, -6]; W.bflies = [FARM[0] - 2, 1.2, 2]; }
  if (S.id === 'town') W.birds = [TOWN[0], 12, 6];
  W.sparks = [];
  const spark = (x, y, z, f0, s = 1) => { if (f >= f0 && f < f0 + 21) W.sparks.push({ x, y, z, age: (f - f0) / 30, s }); };
  if (S.id === 'map') spark(MAPT[0] + 1.17, 1.05, MAPT[2] - 0.5, PF(12), 0.8);
  if (S.id === 'town') { spark(...T(0, 5.6, -6), WF(16, 4) + 12, 2.2); spark(...T(0.45, 1.0, -4.9), PF(16) + 40, 0.8); }
  if (S.id === 'replant') spark(...F(0, 2.4, 6.5), WF(29, 6) + 8, 1.8);
  if (S.id === 'end') { spark(0.8, 1.0, -1.6, PF(33) + 6, 1.4); spark(0.8, 2.0, -1.8, PF(33) + 30, 2); }
  return W;
};

// ---------- characters ----------
const blinkAt = (f, seed) => { const per = 70 + (seed * 37) % 50, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
const dart = (f, seed, amp = 0.35) => q(amp * Math.sign(Math.sin(f * 0.07 + seed * 2.1)) * (Math.abs(Math.sin(f * 0.023 + seed)) > 0.4 ? 1 : 0), 2);
const sway = (f, seed, a = 2) => q(a * Math.sin(f * 0.08 + seed), 2);
const walkPhase = (d) => q((d / 0.9) % 1, 2);
const hsh = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const WIDX = (f) => { const t = f / 30; let lo = 0, hi = WORDS.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (WORDS[m][1] <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
function narrTalk(f) { const t = f / 30, i = WIDX(f); if (i < 0) return 0; const w = WORDS[i]; if (t > w[2]) return 0; const n = Math.max(1, Math.round((w[2] - w[1]) / 0.15)); const ph = (t - w[1]) / Math.max(0.08, w[2] - w[1]); return Math.sin(ph * Math.PI * n) > 0.15 ? 1 : 0.3; }
const GEST = ['point', 'wave', 'holdUp', 'thumb', 'up', 'point', 'holdUp', 'hip'];
const gest = (f, seed) => { const i = Math.max(0, WIDX(f)); return GEST[Math.floor(hsh(Math.floor(i / 2) + seed) * GEST.length)]; };
const EMPH = WORDS.filter((w) => /^(ala|kape!|lipa!|sus|yaman|villa|insekto|barako|batangueño|ga!|pera|teka|tumubo!)/i.test(w[0].replace(/["']/g, ''))).map((w) => Math.round(w[1] * FPS));
export const EMPH_F = EMPH;
const hop = (f, h = 0.2, d = 11, trig = EMPH) => { let y = 0; for (const t0 of trig) { const kk = (f - t0) / d; if (kk >= 0 && kk < 1) y = Math.max(y, Math.sin(kk * Math.PI) * h); } return q(y, 3); };
const landSquash = (f, trig = EMPH) => { for (const t0 of trig) { const d = f - t0 - 11; if (d >= 0 && d < 5) return q(0.07 * (1 - d / 5), 2); } return 0; };
const C = (who, pos, opts = {}, extra = {}) => { const o = { blink: blinkAt(extra.f ?? 0, who.length * 7 + who.charCodeAt(0)), ...opts }; return { key: who + JSON.stringify(o), draw: (p) => window.__T.drawCastX(p, who, o), x: pos[0], y: pos[1] + (extra.dy || 0) + 0.012 * Math.sin((extra.f ?? 0) * 0.19 + who.charCodeAt(0) * 1.7) * (pos[1] === 0 ? 1 : 0), z: pos[2], ground: extra.ground ?? pos[1], flip: extra.flip, order: extra.order, s: extra.s }; };
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const KIDX = ['beam', 'shock', 'think', 'grin', 'laugh', 'smile', 'nervous'];
// the storyteller trio, at the kapihan table or around the map
const trio = (out, f, at, lolo0 = {}, utoy0 = {}, ineng0 = {}) => {
  const lolo = clean(lolo0), utoy = clean(utoy0), ineng = clean(ineng0), tk = narrTalk(f);
  const [LP, UP, IP] = at === 'map' ? [LOLO_M, UTOY_M, INENG_M] : [LOLO, UTOY, INENG];
  const run = shotAt(f).id === 'hook' ? clamp(f / 22) : 1;
  out.push(C('lolo', LP, { expr: 'grin', L: tk ? (gest(f, 7) === 'up' ? 'up' : 'hip') : 'hip', R: tk ? gest(f, 3) : 'hang', headTilt: q(4 * Math.sin(f * 0.11), 2), look: dart(f, 1), talk: tk, squash: landSquash(f), ...lolo }, { f, dy: hop(f, 0.1) }));
  const phr = Math.max(0, WORDS[Math.max(0, WIDX(f))][3]);
  const ux = lerp(UP[0] - 1.6, UP[0], eo(run)), ix = lerp(IP[0] + 1.4, IP[0], eo(run));
  out.push(C('utoy', [ux, UP[1], UP[2]], { expr: KIDX[(phr * 3) % KIDX.length], L: hop(f) > 0.05 ? 'up' : 'hang', R: hop(f) > 0.05 ? 'up' : gest(f, 11) === 'point' ? 'point' : 'hang', headTilt: q(5 * Math.sin(f * 0.13 + 1), 2), look: 0.5, walk: run < 1 ? walkPhase(f * 0.12) : null, squash: landSquash(f), ...utoy }, { f, dy: hop(f, 0.24) }));
  out.push(C('ineng', [ix, IP[1], IP[2]], { expr: KIDX[(phr * 5 + 2) % KIDX.length], L: hop(f) > 0.05 ? 'up' : 'hip', R: hop(f) > 0.05 ? 'wave' : 'hang', headTilt: q(5 * Math.sin(f * 0.12 + 3), 2), look: -0.5, walk: run < 1 ? walkPhase(f * 0.12 + 0.5) : null, squash: landSquash(f), ...ineng }, { f, dy: hop(f, 0.22, 11, EMPH.map((e) => e + 3)) }));
};

export const actorsAt = (f, Tn) => {
  window.__T = Tn;
  const S = shotAt(f), out = [];
  switch (S.id) {
    case 'hook': trio(out, f, 'kap', { expr: f < PF(4) ? 'grin' : 'smugsmile', R: f >= PF(3) ? 'hold' : undefined, propR: f >= PF(3) ? 'cup' : null }, { expr: f >= PF(4) ? 'beam' : undefined }, { expr: f >= PF(4) ? 'laugh' : undefined }); break;
    case 'farm1700': {
      const plant = (s) => ({ a: 'hold', b: 'hang', t: q(0.5 + 0.5 * Math.sin(f * 0.25 + s), 2) });
      out.push(C('prayle', F(-3.0, 0, 3.9), { expr: f >= PF(8) ? 'beam' : 'smile', L: plant(0), R: f >= PF(8) ? 'up' : 'hang', look: 0.4, headTilt: sway(f, 1, 4) }, { f, dy: hop(f, 0.12, 10, [PF(8) + 4]) }));
      out.push(C('prayle2', F(-1.2, 0, 4.1), { expr: f >= PF(7) && f < PF(8) ? 'laugh' : f >= PF(8) ? 'shock' : 'grin', L: f >= PF(7) && f < PF(8) ? 'up' : 'hang', R: plant(2), look: -0.4, headTilt: sway(f, 3, 4) }, { f, dy: hop(f, 0.14, 10, [PF(8) + 8]) }));
      out.push(C('magsasaka', F(0.2, 0, 4.9), { expr: f >= PF(8) ? 'shock' : 'smile', L: 'hold', propL: 'basket', R: f >= PF(8) ? 'up' : 'hang', walk: f < PF(6) ? walkPhase(f * 0.05) : null, look: -0.5 }, { f }));
      break;
    }
    case 'map': case 'teka': case 'twist': {
      const atMap = S.id !== 'teka' || f >= PF(19);
      if (S.id === 'teka' && f < PF(19)) trio(out, f, 'kap', { expr: 'sly', R: 'mouth', L: 'hip', headTilt: q(-8 + 2 * Math.sin(f * 0.2), 2) }, { expr: 'nervous', L: 'mouth' }, { expr: 'nervous', L: 'chin' });
      else trio(out, f, 'map', S.id === 'twist' ? { expr: f >= PF(27) ? 'nervous' : 'stern', R: 'point', propR: 'pointer' } : { R: 'point', propR: 'pointer', expr: S.id === 'teka' ? 'stern' : f >= PF(12) ? 'beam' : 'grin' },
        S.id === 'twist' ? { expr: f >= PF(27) ? 'shock' : 'think', L: 'mouth' } : S.id === 'teka' ? { expr: f >= PF(20) ? 'shock' : 'think', L: 'chin' } : {},
        S.id === 'twist' ? { expr: f >= PF(27) ? 'nervous' : 'think', L: 'mouth' } : S.id === 'teka' ? { expr: f >= PF(20) ? 'shock' : 'nervous', L: 'mouth' } : {});
      break;
    }
    case 'town': {
      const kk = ramp(f, PF(15) - 20, WF(15, 4)), karX = 17 - kk * 9.5;
      if (f < PF(15)) out.push(C('don', T(-5.5 + Math.sin(f * 0.01) * 0.5, 0, 0.5), { expr: f >= PF(17) ? 'laugh' : 'smugsmile', L: 'hip', R: f >= PF(17) ? 'up' : 'thumb', walk: f < PF(15) ? walkPhase(f * 0.04) : null, look: 0.4 }, { f, dy: hop(f, 0.12, 10, [PF(17) + 2]) }));
      if (f < PF(15)) out.push(C('dona', T(-3.2, 0, 1.6), { expr: f >= PF(17) ? 'beam' : 'smile', R: { a: 'hold', b: 'chin', t: q(0.5 + 0.5 * Math.sin(f * 0.2), 2) }, propR: 'fan', L: 'hang', look: 0.3, headTilt: sway(f, 2, 5) }, { f }));
      if (f < PF(15)) out.push(C('magsasaka', T(-6.2, 0, 3.6), { expr: f < PF(14) ? 'beam' : 'grin', L: f < PF(14) + 30 ? 'up' : 'hold', R: f < PF(14) + 30 ? 'up' : 'hang', propL: f < PF(14) + 30 ? null : 'basket', look: 0.4 }, { f, dy: f < PF(14) + 30 ? q(Math.abs(Math.sin(f * 0.4)) * 0.08, 3) : 0 }));
      out.push(C('pitas', T(2.8, 0, 2.2), { expr: f >= WF(14, 6) ? 'shock' : 'smile', L: 'hold', propL: 'basket', R: f >= WF(14, 6) ? 'point' : 'hang', look: -0.4 }, { f, dy: hop(f, 0.12, 10, [WF(14, 9)]) }));
      if (f >= PF(15) - 20) out.push(C('cochero', T(karX + 0.3, 0.95, -1.5), { expr: 'grin', R: 'holdUp', L: 'hold', look: -0.3 }, { f, ground: 0 }));
      if (f >= WF(14, 6) + 10) {
        const tq = f >= PF(15) && f < WF(15, 7), ta = f >= WF(15, 7) && f < PF(16);
        out.push(C('don2', T(5.6, 0, -3.2), { expr: tq ? 'shock' : 'laugh', talk: tq ? narrTalk(f) : 0, L: 'point', R: 'hip', look: 0.5 }, { f, dy: hop(f, 0.12, 10, [PF(15) + 2]) }));
        out.push(C('don', T(7.2, 0, -4.0), { expr: ta ? 'laugh' : 'smugsmile', talk: ta ? narrTalk(f) : 0, L: 'thumb', R: 'hip', look: -0.6 }, { f, dy: hop(f, 0.12, 10, [WF(15, 7) + 2]) }));
      }
      if (f >= PF(16)) { out.push(C('guardia', T(-0.15, 0, -4.4), { expr: 'stern', L: 'hang', R: 'holdUp', talk: f < WF(16, 4) ? narrTalk(f) : 0, look: 0 }, { f }));
        out.push(C('dona', T(-0.9, 0, -2.9), { expr: f >= WF(16, 4) ? 'beam' : 'shock', L: f >= WF(16, 4) ? 'up' : 'mouth', R: 'hold', propR: 'fan', look: 0.5 }, { f, dy: hop(f, 0.16, 10, [WF(16, 4) + 12, WF(16, 4) + 26]) }));
        out.push(C('magsasaka', T(1.3, 0, -3.3), { expr: f >= WF(16, 4) ? 'laugh' : 'think', L: f >= WF(16, 4) ? 'up' : 'chin', R: f >= WF(16, 4) ? 'up' : 'hang', look: -0.5 }, { f, dy: hop(f, 0.18, 10, [WF(16, 4) + 14, WF(16, 4) + 30]) })); }
      break;
    }
    case 'sick': {
      const leave = ramp(f, PF(25), PF(26));
      out.push(C('magsasaka', F(-1.3 - leave * 4, 0, 0.9 + leave * 3), { expr: f >= PF(23) ? 'nervous' : f >= WF(21, 3) ? 'shock' : 'think', L: f >= PF(25) ? 'hold' : 'mouth', propL: f >= PF(25) ? 'basket' : null, R: f >= PF(22) && f < PF(23) ? 'point' : 'hang', walk: leave > 0 && leave < 1 ? walkPhase(f * 0.06) : null, look: 0.4, headTilt: sway(f, 3, 5) }, { f, dy: hop(f, 0.16, 10, [WF(21, 3) + 4, PF(22) + 4]) }));
      out.push(C('pitas', F(1.1 - leave * 5, 0, 0.5 + leave * 3.2), { expr: f >= PF(24) ? 'nervous' : 'shock', L: 'hold', propL: 'basket', R: f >= PF(22) ? 'up' : 'hang', walk: leave > 0 && leave < 1 ? walkPhase(f * 0.06 + 0.4) : null, look: -0.4 }, { f, dy: hop(f, 0.18, 10, [PF(22) + 6]) }));
      if (f >= PF(24) - 30 && f < PF(25)) out.push(C('magsasaka', F(3.8, 0, 9.2), { expr: 'nervous', L: 'mouth', R: 'hang', look: -0.4 }, { f }));
      if (f >= PF(24) - 30) out.push(C('don2', F(2.8, 0, 9.0), { expr: 'nervous', L: 'chin', R: 'point', look: -0.6, headTilt: q(5 * Math.sin(f * 0.3), 2) }, { f }));
      break;
    }
    case 'replant': {
      const plant = (s) => ({ a: 'hold', b: 'hang', t: q(0.5 + 0.5 * Math.sin(f * 0.25 + s), 2) });
      out.push(C('magsasaka', F(-3.2, 0, 4.3), { expr: f >= PF(29) ? 'beam' : 'smile', L: plant(0), R: f >= WF(29, 6) ? 'up' : 'hang', look: 0.4 }, { f, dy: hop(f, 0.16, 10, [WF(29, 6) + 4]) }));
      out.push(C('pitas', F(-0.8, 0, 4.6), { expr: f >= WF(29, 6) ? 'laugh' : 'grin', L: plant(2), R: f >= WF(29, 6) ? 'up' : 'hang', look: -0.3 }, { f, dy: hop(f, 0.18, 10, [WF(29, 6) + 8]) }));
      out.push(C('utoy', F(1.6, 0, 5.0), { expr: 'beam', L: 'hold', R: f >= WF(29, 6) ? 'up' : 'wave', look: -0.4 }, { f, dy: hop(f, 0.24, 11, [WF(29, 6) + 6, WF(29, 6) + 20]) }));
      break;
    }
    case 'end': {
      const sip = (who, f0) => f >= f0 && f < f0 + 40;
      const uS = WF(30, 0), iS = WF(30, 0) + 10, cheer = f >= PF(33) + 4, jumps = []; for (let kk = PF(33) + 4; kk < TOTAL; kk += 13) jumps.push(kk);
      trio(out, f, 'kap', { expr: f >= PF(31) && f < PF(32) ? 'laugh' : cheer ? 'beam' : 'grin', L: f >= PF(31) && f < PF(32) ? 'up' : cheer ? 'up' : 'hip', R: f >= PF(32) && f < PF(33) ? 'mouth' : cheer ? 'up' : 'hold', propR: (f >= PF(32) && f < PF(33)) || !cheer ? 'cup' : 'cup' },
        { expr: sip('u', uS) ? (f < uS + 14 ? 'neutral' : 'shock') : f >= PF(31) ? 'laugh' : 'grin', R: sip('u', uS) && f < uS + 14 ? 'mouth' : cheer ? 'up' : 'hold', propR: 'cup', L: cheer ? 'up' : 'hang', squash: cheer ? landSquash(f, jumps) : f >= uS + 14 && f < uS + 20 ? 0.06 : 0 },
        { expr: sip('i', iS) ? (f < iS + 14 ? 'neutral' : 'nervous') : f >= PF(31) ? 'laugh' : 'smile', R: sip('i', iS) && f < iS + 14 ? 'mouth' : cheer ? 'up' : 'hold', propR: 'cup', L: cheer ? 'wave' : 'hip' });
      if (cheer) { out[out.length - 2].y = UTOY[1] + hop(f, 0.3, 11, jumps); out[out.length - 1].y = INENG[1] + hop(f, 0.28, 11, jumps.map((j) => j + 6)); }
      break;
    }
  }
  return out;
};

// ---------- sound cues for the mixer (seconds) ----------
export const SFX = () => {
  const L = [], add = (t, name, level) => L.push({ t: t / 30, name, level });
  EMPH.forEach((f) => { if (['hook', 'map', 'teka', 'twist', 'end', 'replant'].includes(shotAt(f).id)) add(f + 1, 'boing', -19); });
  add(WF(0, 2), 'pop', -18); add(PF(1), 'pop', -17); add(WF(9, 12) - 4, 'whoosh', -20); add(WF(9, 15) - 4, 'whoosh', -20); add(WF(15, 7) - 3, 'whoosh', -19); add(PF(17) - 4, 'whoosh', -18);
  add(PF(5) + 6, 'rooster', -16); add(PF(7) - 6, 'rain', -14); add(PF(8) + 2, 'pop', -14); add(PF(8) + 14, 'pop', -16); add(PF(8) + 26, 'pop', -17);
  add(PF(12) + 1, 'chime', -12); add(PF(12) + 4, 'wow', -14); for (let i = 0; i < 5; i++) add(PF(11) + 8 + i * 12, 'pop', -20);
  add(PF(13), 'coins', -11); add(PF(13) + 30, 'coins', -15); add(PF(17) + 2, 'coins', -12); add(WF(14, 6), 'pop', -16);
  add(PF(15) - 18, 'murmur', -22); add(WF(15, 7) + 3, 'laugh', -15);
  add(PF(16) + 40, 'stamp', -12); add(WF(16, 4) + 12, 'stamp', -10); add(WF(16, 4) + 14, 'bell', -13); add(WF(16, 4) + 16, 'wow', -14); add(PF(17) + 4, 'chime', -14);
  add(PF(18) + 2, 'pop', -18); add(PF(19) + 10, 'whoosh', -16); add(PF(20) + 2, 'chime', -18);
  add(WF(21, 3), 'pop', -16); add(WF(24, 3), 'stamp', -13); add(PF(27) + 2, 'boing', -16);
  add(WF(29, 6) + 6, 'chime', -12); add(WF(29, 6) + 8, 'wow', -15);
  add(WF(30, 0) + 14, 'boing', -14); add(WF(30, 0) + 24, 'boing', -16); add(PF(31) + 2, 'laugh', -14); add(PF(33) + 6, 'chime', -13); add(PF(33) + 10, 'laugh', -15);
  return L.sort((a, b) => a.t - b.t);
};
