// Shot plan for "Ang Watawat na Tinahi ng Isang Batangueña" — timed word by word to audio/voice.mp3 (30 fps).
import { WORDS } from './words.js';
import { MAPT, CASE, HK, KAWIT } from './world.js';

export const FPS = 30;
const PH = []; WORDS.forEach(([w, s, e, i]) => { PH[i] = PH[i] || [s, e]; PH[i][1] = e; });
const PF = (i) => Math.round(PH[i][0] * FPS), PE = (i) => Math.round(PH[i][1] * FPS);
const WF = (i, k) => Math.round(WORDS.filter((w) => w[3] === i)[k][1] * FPS);
export const TOTAL = PE(25) + 10;

export const SHOTS = [
  { id: 'hook', a: 0, b: PF(3) - 1, light: 'day' },
  { id: 'marcela', a: PF(3), b: PF(4) - 1, light: 'old' },
  { id: 'hk', a: PF(4), b: PF(8) - 1, light: 'hk' },
  { id: 'sew', a: PF(8), b: PF(14) - 1, light: 'hk' },
  { id: 'map', a: PF(14), b: PF(18) - 1, light: 'day' },
  { id: 'sea', a: PF(18), b: PF(19) - 1, light: 'sea' },
  { id: 'kawit', a: PF(19), b: PF(20) - 1, light: 'fiesta' },
  { id: 'lost', a: PF(20), b: PF(23) - 1, light: 'twist' },
  { id: 'end', a: PF(23), b: 99999, light: 'sunset' },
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
  day: { az: 60, el: 55, sky: '#f2f6ff', ground: '#8a7a52', hemi: 1.3, sun: '#fff3dc', sunI: 1.9, fog: '#d6e6f2', fogNear: 60, fogFar: 700, skyTop: '#3f86d8', skyHor: '#d6eaf6', sunDisc: '#fff8dc', sunSize: 0.004, sat: 1.12, vig: 0.18, shadowExt: 12 },
  old: { az: 50, el: 45, sky: '#f6eedc', ground: '#8a6a4a', hemi: 1.3, sun: '#ffe2b8', sunI: 1.9, fog: '#eadcc0', fogNear: 60, fogFar: 600, skyTop: '#7a9ac0', skyHor: '#f2dfc0', sat: 0.82, gain: '#fff0dc', lift: '#100800', vig: 0.28, shadowExt: 14 },
  hk: { az: 80, el: 48, sky: '#fff4e2', ground: '#8a6a52', hemi: 1.35, sun: '#ffe6c0', sunI: 1.7, fog: '#e6e2d6', fogNear: 60, fogFar: 520, skyTop: '#5a8ed0', skyHor: '#e9e6da', sunDisc: '#fff2c8', sunSize: 0.004, sat: 1.08, gain: '#fff8ee', vig: 0.24, shadowExt: 9 },
  sea: { az: 60, el: 45, sky: '#eef6ff', ground: '#6a7a8a', hemi: 1.35, sun: '#fff3dc', sunI: 1.9, fog: '#d6e6f2', fogNear: 60, fogFar: 520, skyTop: '#3f86d8', skyHor: '#dceaf4', sunDisc: '#fff8dc', sunSize: 0.004, sat: 1.12, vig: 0.18, shadowExt: 14 },
  fiesta: { az: 70, el: 50, sky: '#fff6e6', ground: '#9a7a52', hemi: 1.35, sun: '#fff0d0', sunI: 2.0, fog: '#f2e2c8', fogNear: 60, fogFar: 650, skyTop: '#3a7ad8', skyHor: '#f6e2c0', sunDisc: '#fff2c8', sunSize: 0.005, sat: 1.18, vig: 0.18, shadowExt: 16 },
  twist: { az: 40, el: 40, sky: '#e2e6f0', ground: '#6a6a5a', hemi: 1.25, sun: '#eef0f8', sunI: 1.5, fog: '#c9d0dc', fogNear: 50, fogFar: 500, skyTop: '#5a72a8', skyHor: '#d0d6e2', sat: 0.92, gain: '#f4f6ff', vig: 0.28, shadowExt: 12 },
  sunset: { az: -60, el: 14, sky: '#ffd9c0', ground: '#7a4a52', hemi: 1.3, sun: '#ffb27a', sunI: 1.9, fog: '#ffc69a', fogNear: 60, fogFar: 700, skyTop: '#5a62b8', skyHor: '#ffb070', sunDisc: '#fff0c8', sunSize: 0.008, sat: 1.15, gain: '#fff6ee', vig: 0.22, shadowExt: 12 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// ---------- positions ----------
const LOLO = [0.2, 0, -1.9], UTOY = [-0.6, 0, -0.55], INENG = [0.95, 0, -0.6];
const LOLO_M = [MAPT[0] - 0.1, 0, MAPT[2] - 1.45], UTOY_M = [MAPT[0] - 0.8, 0, MAPT[2] - 1.2], INENG_M = [MAPT[0] + 0.8, 0, MAPT[2] - 1.2];
const H = (x, y, z) => [HK[0] + x, y, HK[2] + z];
const K = (x, y, z) => [KAWIT[0] + x, y, KAWIT[2] + z];
const SHIPX = (f) => HK[0] - 2 + 5 * ramp(f, PF(18), PF(19));

// ---------- camera keys ----------
const k = (f, pos, look, fov = 40, roll = 0, ease = 'sm') => ({ f, pos, look, fov, roll, ease });
const ALLKEYS = () => [
  // HOOK — the flag over Marcela's house, the trio, "Batangueña?", "Ala eh, totoo!"
  k(0, [3.0, 4.3, 3.2], [3.6, 6.7, -2.9], 48, -3),
  k(WF(0, 6) - 1, [2.7, 4.0, 2.7], [3.5, 6.6, -2.9], 46, 1, 'lin'),
  k(WF(0, 6), [0.6, 1.9, 6.4], [0.8, 2.8, -3.0], 52, -2),                     // "watawat": wide on the house + trio
  k(PF(1) - 1, [0.45, 1.75, 5.6], [0.7, 2.5, -3.0], 50, 1, 'lin'),
  k(PF(1), [0.5, 1.4, 0.5], [0.2, 1.25, -1.9], 36, 2),                         // Lolo close
  k(WF(1, 4), [0.35, 1.35, -0.1], [0.2, 1.25, -1.9], 32, -2, 'eo'),            // push in on "Batangueña?"
  k(PF(2) - 1, [0.3, 1.33, -0.3], [0.2, 1.25, -1.9], 31, 1, 'lin'),
  k(PF(2), [0.2, 0.9, 3.7], [0.2, 1.35, -1.2], 50, -2),                        // low wide: Ala eh, totoo!
  k(PF(3) - 1, [0.05, 0.85, 3.0], [0.2, 1.3, -1.2], 48, 1, 'lin'),
  // MARCELA — 1859, Taal: the name drops, the year pops, the old street
  k(PF(3), [0.0, 1.7, 1.8], [0.0, 1.85, -3.1], 40, -2),
  k(WF(3, 4) - 1, [0.2, 1.7, 1.1], [0.0, 1.85, -3.1], 39, 1, 'lin'),
  k(WF(3, 4), [1.9, 1.0, 0.4], [0.2, 1.8, -3.0], 50, 2),                      // low angle
  k(WF(3, 6) - 1, [1.6, 1.05, 0.0], [0.2, 1.8, -3.0], 48, -1, 'lin'),
  k(WF(3, 6), [0.45, 1.6, -0.3], [0.32, 1.45, -2.8], 46, -2),                   // "1859"
  k(WF(3, 7) - 1, [0.42, 1.58, -0.6], [0.32, 1.45, -2.8], 44, 1, 'lin'),
  k(WF(3, 7), [-2.0, 2.3, 8.0], [2.0, 3.2, -8], 50, -2),                       // the old street + the basilica
  k(PF(4) - 1, [-1.6, 2.6, 7.0], [2.0, 3.3, -8], 49, 1, 'lin'),
  // HONG KONG 1898 — the sign, the harbor, the family, the knock, Aguinaldo
  k(PF(4), H(-0.8, 2.2, 2.0), H(-0.8, 2.6, -20), 40, -2),
  k(WF(4, 2) - 1, H(-0.8, 2.3, 1.2), H(-0.8, 2.6, -20), 39, 1, 'lin'),
  k(WF(4, 2), H(-1, 3.0, -10.5), H(-3, 2.2, -40), 44, 2),                       // the harbor
  k(WF(4, 5) - 1, H(-1.5, 2.9, -10.8), H(-3.2, 2.2, -40), 44, -1, 'lin'),
  k(WF(4, 5), H(-1.3, 1.65, 2.4), H(-1.3, 1.45, -2.6), 44, -2),                  // the family
  k(PF(5) - 1, H(-1.2, 1.6, 1.8), H(-1.3, 1.45, -2.6), 42, 1, 'lin'),
  k(PF(5), H(-1.0, 1.45, 0.9), H(-1.0, 1.22, -2.6), 38, 2),
  k(WF(5, 2) - 1, H(-0.9, 1.43, 0.6), H(-1.0, 1.22, -2.6), 37, -1, 'lin'),
  k(WF(5, 2), H(2.5, 1.5, -0.3), H(2.8, 1.6, -4.5), 40, -2),                     // the door: TOK! TOK!
  k(PF(6) + 10, H(2.55, 1.5, -0.7), H(2.8, 1.6, -4.5), 39, 1, 'lin'),
  k(WF(6, 3) - 1, H(2.6, 1.45, -1.0), H(2.8, 1.6, -4.5), 40, -1, 'lin'),
  k(WF(6, 3), H(2.3, 0.95, -1.4), H(2.8, 1.6, -3.9), 40, 3),                    // "Aguinaldo!" hero low angle
  k(PF(7) - 1, H(2.2, 0.95, -1.1), H(2.8, 1.6, -3.9), 38, -1, 'lin'),
  k(PF(7), H(1.1, 1.5, 0.3), H(1.5, 1.4, -2.6), 40, -2),                        // he asks
  k(WF(7, 3) - 1, H(1.2, 1.5, 0.0), H(1.5, 1.4, -2.6), 39, 1, 'lin'),
  k(WF(7, 3), H(-0.9, 1.35, -0.2), H(-1.25, 1.24, -2.6), 36, 2),                  // Marcela listens
  k(WF(7, 9) - 1, H(-1.0, 1.35, -0.5), H(-1.25, 1.24, -2.6), 35, -1, 'lin'),
  k(WF(7, 9), H(-0.4, 2.1, 0.6), H(-0.4, 0.98, -1.6), 48, -2),                   // "watawat?": the blank silk
  k(PF(8) - 1, H(-0.4, 1.95, 0.3), H(-0.4, 0.98, -1.6), 46, 1, 'lin'),
  // SEW — the needle, Lorenza, Delfina, the silk, the flag builds piece by piece, five days, sore fingers, up it goes
  k(PF(8), H(-0.35, 1.6, -0.6), H(-0.4, 1.25, -2.45), 36, -2),
  k(PF(9) - 1, H(-0.45, 1.58, -0.9), H(-0.4, 1.25, -2.45), 34, 1, 'lin'),
  k(PF(9), H(-1.35, 1.2, -0.45), H(-1.45, 0.92, -2.25), 36, 2),                 // Lorenza
  k(WF(9, 6) - 1, H(-1.4, 1.18, -0.7), H(-1.45, 0.92, -2.25), 34, -1, 'lin'),
  k(WF(9, 6), H(0.75, 1.5, -0.4), H(0.75, 1.24, -2.4), 38, -2),                 // Delfina arrives
  k(WF(9, 10) - 1, H(0.7, 1.5, -0.6), H(0.68, 1.24, -2.4), 36, 1, 'lin'),
  k(WF(9, 10), H(-0.4, 2.7, 3.0), H(-0.4, 1.0, -2.0), 52, 2),                 // the three
  k(PF(10) - 1, H(-0.4, 2.6, 2.5), H(-0.4, 1.0, -2.0), 50, -1, 'lin'),
  k(PF(10), H(-0.1, 1.7, -0.2), H(-0.35, 1.15, -2.0), 44, -2),                // hands + needle on the silk
  k(WF(10, 5) - 1, H(-0.15, 1.65, -0.4), H(-0.35, 1.15, -2.0), 42, 1, 'lin'),
  k(WF(10, 5), H(-0.3, 2.3, 0.9), H(-0.4, 1.1, -2.2), 42, 2),                  // "seda pa!"
  k(PF(11) - 1, H(-0.35, 2.25, 0.6), H(-0.4, 1.1, -2.2), 41, -1, 'lin'),
  k(PF(11), H(-0.4, 3.3, -0.05), H(-0.4, 0.98, -1.6), 50, -1),                   // the frame from above: blue, red, white
  k(WF(11, 4) - 1, H(-0.3, 3.15, -0.2), H(-0.4, 0.98, -1.6), 49, 1, 'lin'),
  k(WF(11, 4), H(-0.85, 2.3, -0.75), H(-0.85, 0.98, -1.6), 44, -2),              // the three stars
  k(WF(11, 7) - 1, H(-0.8, 2.2, -0.85), H(-0.85, 0.98, -1.6), 43, 1, 'lin'),
  k(WF(11, 7), H(-0.88, 1.76, -1.05), H(-0.88, 0.98, -1.6), 44, 2),              // the sun + eight rays
  k(PF(12) - 1, H(-0.85, 1.86, -0.95), H(-0.88, 0.98, -1.6), 46, -1, 'lin'),
  k(PF(12), H(0.7, 1.9, 2.4), H(0.75, 1.7, -3.4), 46, -2),                      // the room: calendar, candle
  k(WF(12, 3) - 1, H(0.75, 1.9, 2.0), H(0.8, 1.7, -3.4), 45, 1, 'lin'),
  k(WF(12, 3), H(1.55, 2.3, -2.6), H(1.75, 2.3, -4.4), 40, 2),                   // ARAW 1..5
  k(WF(12, 5) - 1, H(1.55, 2.3, -2.8), H(1.75, 2.3, -4.4), 38, -1, 'lin'),
  k(WF(12, 5), H(0.45, 1.25, -0.6), H(0.55, 0.98, -1.6), 40, -2),                // the candle burns down
  k(PF(13) - 1, H(0.45, 1.22, -0.75), H(0.55, 0.98, -1.6), 38, 1, 'lin'),
  k(PF(13), H(-0.3, 1.6, -0.6), H(-0.4, 1.25, -2.45), 34, -2),                   // sore fingers
  k(WF(13, 3) - 1, H(-0.35, 1.58, -0.85), H(-0.4, 1.25, -2.45), 33, 1, 'lin'),
  k(WF(13, 3), H(0.75, 1.55, -0.5), H(0.65, 1.25, -2.4), 34, 2),                 // tired eyes
  k(WF(13, 6) - 1, H(0.7, 1.53, -0.75), H(0.65, 1.25, -2.4), 33, -1, 'lin'),
  k(WF(13, 6), H(-0.4, 1.6, 3.2), H(-0.4, 1.75, -2.0), 50, -2),                  // "pero tuloy laang!" the flag goes up
  k(PF(14) - 1, H(-0.4, 1.5, 2.6), H(-0.4, 1.85, -2.0), 48, 1, 'lin'),
  // MAP — Lolo's table map: eight rays, eight provinces... and Batangas
  k(PF(14), [-4.75, 1.75, 1.6], [-4.85, 1.95, -1.8], 42, -2),
  k(PF(15) - 1, [-4.7, 1.75, 1.3], [-4.85, 1.95, -1.8], 41, 1, 'lin'),
  k(PF(15), [-4.8, 2.1, 1.4], [-4.8, 2.35, -2.6], 52, 2),                      // the sun emblem: rays light up
  k(WF(15, 6) - 1, [-4.75, 2.15, 1.0], [-4.8, 2.35, -2.6], 50, -1, 'lin'),
  k(WF(15, 6), [-4.86, 2.55, 0.55], [-4.86, 0.79, -0.15], 44, -2),             // the provinces from above
  k(WF(15, 10) - 1, [-4.84, 2.45, 0.45], [-4.86, 0.79, -0.12], 43, 1, 'lin'),
  k(WF(15, 10), [-4.8, 1.35, 3.1], [-4.8, 1.15, -1.4], 50, 2),                 // "lumaban sa Espanya!"
  k(PF(16) - 1, [-4.8, 1.3, 2.6], [-4.8, 1.15, -1.4], 48, -1, 'lin'),
  k(PF(16), [-4.7, 1.95, 1.55], [-4.77, 0.79, 0.45], 38, -2),                  // creep toward Batangas
  k(WF(17, 1) + 13, [-4.73, 1.55, 1.2], [-4.77, 0.79, 0.47], 34, 1, 'lin'),
  k(WF(17, 1) + 14, [-4.8, 1.6, 3.8], [-4.8, 1.75, -1.6], 52, 2),              // the trio cheers
  k(PF(18) - 1, [-4.8, 1.55, 3.4], [-4.8, 1.75, -1.6], 51, -1, 'lin'),
  // SEA — the steamship carries Aguinaldo (and the flag) home
  k(PF(18), [SHIPX(PF(18)) + 3.6, 2.7, -18.0], [SHIPX(PF(18)) + 2.7, 2.3, -25.5], 48, -2),
  k(PF(19) - 1, [SHIPX(PF(19)) + 3.4, 2.6, -18.8], [SHIPX(PF(19)) + 2.8, 2.3, -25.5], 46, 1, 'lin'),
  // KAWIT — 12 June 1898: the date, the crowd, the flag goes up, the declaration, kalayaan!
  k(PF(19), K(0, 2.4, 17.5), K(0, 4.4, 4.0), 46, -2),
  k(WF(19, 3) - 1, K(0.2, 2.6, 16.5), K(0, 4.5, 4.0), 45, 1, 'lin'),
  k(WF(19, 3), K(0.4, 1.2, 14.5), K(0, 5.0, 6.5), 44, 2),                        // "1898": the date sign
  k(WF(19, 4) - 1, K(0.1, 1.3, 13.8), K(0, 5.0, 6.5), 43, -1, 'lin'),
  k(WF(19, 4), K(0.5, 2.0, 9.5), K(0, 3.8, -4.0), 52, -2),                       // the crowd + the house
  k(WF(19, 7) - 1, K(0.3, 2.2, 8.6), K(0, 4.0, -4.0), 50, 1, 'lin'),
  k(WF(19, 7), K(1.1, 4.7, 2.6), K(1.7, 5.7, -4.0), 44, 2),                      // "iwinagayway": the flag goes up
  k(WF(19, 9) - 1, K(1.2, 4.8, 2.2), K(1.7, 5.8, -4.0), 43, -1, 'lin'),
  k(WF(19, 9), K(-0.55, 4.9, 0.0), K(-0.7, 4.85, -4.25), 36, -2),                // the declaration is read
  k(WF(19, 11) - 1, K(-0.6, 4.9, -0.3), K(-0.7, 4.85, -4.25), 35, 1, 'lin'),
  k(WF(19, 11), K(-1.0, 1.0, 6.0), K(0.4, 3.9, -4.0), 56, 2),                    // kalayaan!
  k(PF(20) - 1, K(-1.2, 0.95, 5.4), K(0.4, 4.0, -4.0), 56, -1, 'lin'),
  // LOST — teka... where is the original? Nobody knows.
  k(PF(20), [0.35, 1.42, 0.3], [0.2, 1.28, -1.9], 36, -2),
  k(WF(20, 2) - 1, [0.3, 1.4, 0.0], [0.2, 1.28, -1.9], 34, 1, 'lin'),
  k(WF(20, 2), [0.18, 1.3, 4.0], [0.18, 1.15, -0.6], 46, 2),                   // the kids wonder
  k(WF(20, 7) - 1, [0.18, 1.28, 3.5], [0.18, 1.15, -0.6], 44, -1, 'lin'),
  k(WF(20, 7), [CASE[0] - 0.4, 1.75, 2.2], [CASE[0], 1.4, CASE[2]], 44, -2),     // the empty case
  k(PF(21) - 1, [CASE[0] - 0.3, 1.7, 1.7], [CASE[0], 1.4, CASE[2]], 42, 1, 'lin'),
  k(PF(21), [CASE[0], 1.65, 4.8], [CASE[0], 1.5, CASE[2]], 48, 2),              // the case + the trio, "?"
  k(PF(22) - 1, [CASE[0], 1.6, 4.0], [CASE[0], 1.55, CASE[2]], 46, -1, 'lin'),
  k(PF(22), [CASE[0] - 0.8, 0.9, 2.8], [CASE[0], 2.2, CASE[2] - 0.5], 50, -2),   // the flag floats away
  k(WF(22, 2), [CASE[0] - 0.7, 1.0, 2.6], [CASE[0] + 1.4, 5.4, CASE[2] - 4], 52, 1, 'sm'),
  k(PF(23) - 1, [CASE[0] - 0.6, 1.05, 2.5], [CASE[0] + 2.0, 7.6, CASE[2] - 6], 54, -1, 'lin'),
  // END — sunset: the house still stands, the flags, Lolo's wink, Marcela on the balcony
  k(PF(23), [-1.2, 2.4, 11.5], [0.3, 3.6, -5], 50, -2),
  k(WF(23, 7) - 1, [-1.0, 2.9, 10.6], [0.3, 3.8, -5], 49, 1, 'lin'),
  k(WF(23, 7), [0.6, 0.65, 3.2], [0.2, 3.5, -4.0], 52, 2),                     // low angle: nakatayo pa
  k(PF(24) - 1, [0.4, 0.7, 2.7], [0.2, 3.6, -4.0], 51, -1, 'lin'),
  k(PF(24), [0.18, 1.3, 4.0], [0.18, 1.3, -0.6], 46, -2),                       // the kids wave flags
  k(WF(24, 7) - 1, [0.18, 1.3, 3.5], [0.18, 1.35, -0.6], 44, 1, 'lin'),
  k(WF(24, 7), [3.0, 4.5, 2.2], [3.6, 6.7, -2.9], 46, 2),                       // the flag at sunset
  k(PF(25) - 1, [2.8, 4.3, 1.9], [3.6, 6.7, -2.9], 45, -1, 'lin'),
  k(PF(25), [0.35, 1.42, 0.3], [0.2, 1.28, -1.9], 36, -2),                        // Lolo: ala eh, tandaan mo
  k(WF(25, 4) - 1, [0.3, 1.4, 0.0], [0.2, 1.28, -1.9], 34, 1, 'lin'),
  k(WF(25, 4), [0.45, 3.6, 1.8], [0.25, 4.3, -3.3], 40, 2),                     // Marcela on the balcony
  k(WF(25, 10) - 1, [0.4, 3.7, 1.3], [0.25, 4.35, -3.3], 39, -1, 'lin'),
  k(WF(25, 10), [0.3, 2.2, 8.2], [0.3, 3.1, -3], 52, -2),                       // final wide
  k(TOTAL, [0.4, 2.5, 9.6], [0.3, 3.3, -3], 54, 1, 'lin'),
];
let KEYS_ALL = null;
const camRaw = (f) => {
  KEYS_ALL = KEYS_ALL || ALLKEYS().sort((a, b) => a.f - b.f);
  const K_ = FORCE ? KEYS_ALL.filter((kk) => kk.f >= FORCE.a && kk.f <= FORCE.b) : KEYS_ALL;
  let c;
  if (f <= K_[0].f) c = { ...K_[0] }; else if (f >= K_[K_.length - 1].f) c = { ...K_[K_.length - 1] };
  else { const i = K_.findIndex((kk, j) => f >= kk.f && f < K_[j + 1].f), a = K_[i], b = K_[i + 1]; const t = b.f - a.f <= 1 ? 0 : EASE[b.ease || 'sm']((f - a.f) / (b.f - a.f));
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll, b.roll, t) }; }
  // every shot slowly arcs around its subject: the subject holds its place while the world slides behind it (parallax)
  if (!FORCE) { SEG = SEG || [0, ...CUTS(), TOTAL + 60]; const i = Math.max(0, SEG.findIndex((x, j) => f >= x && f < SEG[j + 1])), s0 = SEG[i], s1 = SEG[i + 1];
    const u = (f - s0) / Math.max(1, s1 - s0) * 2 - 1, dv = sub(c.look, c.pos), dist = Math.hypot(...dv), r = nrm(cross(nrm(dv), [0, 1, 0]));
    const amp = ORBIT * Math.min(dist, 14) * (i % 2 ? 1 : -1) * u; c.pos = c.pos.map((v, j) => v + r[j] * amp); }
  return c;
};
let SEG = null, CSET = null; const ORBIT = 0.1;
export const CUTS = () => { KEYS_ALL = KEYS_ALL || ALLKEYS().sort((a, b) => a.f - b.f); const out = []; for (let i = 1; i < KEYS_ALL.length; i++) if (KEYS_ALL[i].f - KEYS_ALL[i - 1].f === 1) out.push(KEYS_ALL[i].f); return out; };
const sub = (a, b) => a.map((v, i) => v - b[i]); const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }; const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const SHAKE = () => [{ f: WF(5, 3), a: 0.025 }, { f: WF(5, 3) + 10, a: 0.02 }, { f: WF(6, 3), a: 0.03 }, { f: WF(17, 1), a: 0.04 }, { f: WF(19, 13), a: 0.04 }, { f: WF(19, 1) + 12, a: 0.03 }, { f: WF(2, 2), a: 0.03 }];
export const camAt = (f) => {
  const c = camRaw(f), ff = f / 30, h = 0.012;
  c.look = [c.look[0] + h * Math.sin(ff * 1.3) + 0.6 * h * Math.sin(ff * 3.1), c.look[1] + h * Math.sin(ff * 1.7 + 1), c.look[2] + h * Math.cos(ff * 1.1)];
  c.roll = (c.roll || 0) + 0.5 * Math.sin(ff * 0.9);
  for (const e of EMPH_F) { const d = f - e; if (d >= 0 && d < 14) { const kk = Math.sin(d / 14 * Math.PI); c.fov *= 1 - 0.07 * kk; c.roll += 1.5 * kk * (e % 2 ? 1 : -1); } }
  for (const kk of SHAKE()) { const d = f - kk.f; if (d >= 0 && d < 8) { const s = (d % 2 ? -1 : 1) * kk.a * (1 - d / 8); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll += s * 20; } }
  const p = camRaw(f + 1); const jump = Math.hypot(...p.pos.map((v, i) => v - c.pos[i]));
  CSET = CSET || new Set(CUTS());
  if (jump < 1.2 && !CSET.has(f + 1)) { const d0 = nrm(sub(c.look, c.pos)), d1 = nrm(sub(p.look, p.pos)); const ang = Math.acos(clamp(dot(d0, d1), -1, 1));
    if (ang > 0.012) { const right = nrm(cross(d0, [0, 1, 0])); const k2 = 0.9 / (c.fov * Math.PI / 180); c.whip = [-dot(sub(d1, d0), right) * k2 * 0.6, (d1[1] - d0[1]) * k2 * 0.6]; } }
  c.flash = 0; c.shadowAt = c.look;
  return c;
};
export const dofAt = (f) => { const C = camRaw(f), d = Math.hypot(...sub(C.look, C.pos)); return { focus: Math.min(d, 60), cinf: d < 1.3 ? 8 : d > 30 ? 2 : C.fov > 49 ? 2.5 : 5, near: 1 }; };

// ---------- world state ----------
const SEWSTAGE = () => [[WF(11, 0), 1], [WF(11, 1), 2], [WF(11, 3), 3], [WF(11, 5), 4], [WF(11, 7), 5], [WF(11, 10), 6]];
export const worldAt = (f) => {
  const S = shotAt(f), W = {};
  W.lit = 0;
  if (S.id === 'marcela') { W.past = true; W.nameSign = f >= WF(3, 2) ? eo(ramp(f, WF(3, 2), WF(3, 2) + 14)) : null; W.yearSign = f >= WF(3, 6) ? ramp(f, WF(3, 6), WF(3, 6) + 9) : null; W.placeSign = f >= WF(3, 9) ? ramp(f, WF(3, 9), WF(3, 9) + 9) : null; }
  if (S.id === 'hk' || S.id === 'sew') {
    W.hkSign = S.id === 'hk' && f >= WF(4, 1) - 4 ? (f < WF(4, 2) ? eo(ramp(f, WF(4, 1) - 4, WF(4, 1) + 10)) : 1 + ramp(f, WF(4, 2), WF(4, 2) + 20)) : null;
    if (S.id === 'hk' && f >= WF(4, 2) + 20) W.hkSign = null;
    const kn = [WF(5, 3), WF(5, 3) + 10]; W.knock = kn.some((t) => f >= t && f < t + 7) ? 1 : 0; W.tok = kn.map((t) => (f - t) / 20);
    W.door = S.id === 'sew' ? 0 : eo(ramp(f, PF(6), PF(6) + 14));
    W.sew = 0; for (const [t, s] of SEWSTAGE()) if (f >= t) W.sew = s;
    W.cal = f >= WF(12, 3) ? Math.min(5, 1 + Math.floor((f - WF(12, 3)) / 9)) : 0;
    W.candle = ramp(f, WF(12, 3), PF(13) + 20);
    const st = [[WF(11, 0), [0.62, 0.25]], [WF(11, 1), [0.62, 0.75]], [WF(11, 3), [0.18, 0.5]], [WF(11, 5), [0.06, 0.12]], [WF(11, 7), [0.15, 0.5]]];
    W.stitch = S.id === 'sew' && f < WF(13, 7) ? [0.35 + 0.25 * Math.sin(f * 0.03), 0.45 + 0.15 * Math.sin(f * 0.05)] : null;
    for (const [t, uv] of st) if (S.id === 'sew' && f >= t - 6 && f < WF(13, 7)) W.stitch = [uv[0] + 0.04 * Math.sin(f * 0.2), uv[1] + 0.03 * Math.cos(f * 0.17)];
    W.lifted = S.id === 'sew' && f >= WF(13, 7) ? eo(ramp(f, WF(13, 7), WF(13, 7) + 16)) : 0;
    W.birds = [HK[0], 8, -24];
  }
  if (S.id === 'map' || S.id === 'lost' || S.id === 'end' || S.id === 'hook') {
    W.lit = S.id === 'map' ? (f >= WF(15, 2) ? Math.min(7, 1 + Math.floor((f - WF(15, 2)) / 15)) : 0) : S.id === 'hook' ? 0 : 7;
    W.bat = S.id === 'map' ? (f >= WF(17, 1) ? ramp(f, WF(17, 1), WF(17, 1) + 6) + (f > WF(17, 1) + 6 ? 0.01 : 0) : 0) : S.id === 'hook' ? 0 : 1.01;
  }
  if (S.id === 'sea') { W.ship = { x: SHIPX(f) }; W.birds = [SHIPX(f), 6, -24]; }
  if (S.id === 'kawit') {
    W.arch = f < WF(19, 1) ? 0 : eo(ramp(f, WF(19, 1), WF(19, 1) + 12));
    W.kRaise = f < WF(19, 7) ? 0 : eo(ramp(f, WF(19, 7), WF(19, 7) + 26));
    W.confetti = f >= WF(19, 13) - 4 ? [KAWIT[0], 0, 0] : null;
    W.birds = [KAWIT[0], 11, -2];
  }
  if (S.id === 'lost') { W.qmark = f >= WF(21, 2) ? ramp(f, WF(21, 2), WF(21, 2) + 8) + 0.001 : 0; W.ghost = f >= PF(22) + 3 ? ramp(f, PF(22) + 3, PE(22)) : null; }
  if (S.id === 'end') { W.lamps = true; W.balcFlag = f >= WF(25, 4) - 2; W.confetti = f >= WF(25, 10) ? [0.2, 0, -0.8] : null; }
  // living layer
  if (['hook', 'map', 'lost', 'end', 'marcela'].includes(S.id)) { W.birds = [0, 9, -8]; W.bflies = [-2.5, 1.4, 0.4]; W.hens = [-2.2, 0, 1.6]; }
  if (S.id === 'marcela') W.hens = [1.8, 0, 0.6];
  W.sparks = [];
  const spark = (x, y, z, f0, s = 1) => { if (f >= f0 && f < f0 + 21) W.sparks.push({ x, y, z, age: (f - f0) / 30, s }); };
  if (S.id === 'marcela') { spark(0, 2.6, -2.3, WF(3, 2) + 14, 1.6); spark(0.55, 1.45, -2.6, WF(3, 6) + 2, 1.2); spark(-0.2, 2.9, -1.2, WF(3, 9) + 2, 1.4); }
  if (S.id === 'hk') { spark(...H(2.8, 1.8, -3.6), WF(6, 3), 1.6); spark(...H(-0.8, 3.1, -3.8), WF(4, 1) + 10, 1.4); }
  if (S.id === 'sew') {
    const C0 = H(-0.4, 0.98, -1.6), at = (u, v) => [C0[0] + (u - 0.5) * 1.36, C0[1] + (0.5 - v) * 0.68 * 0.565 + 0.03, C0[2] - (0.5 - v) * 0.68 * 0.825 + 0.04];
    spark(...H(-0.15, 1.55, -2.3), WF(8, 4) + 2, 1.0);
    spark(...at(0.4, 0.4), WF(10, 5), 1.0); spark(...at(0.7, 0.6), WF(10, 5) + 6, 1.0);
    for (const [t, s] of SEWSTAGE()) { const uv = { 1: [0.7, 0.25], 2: [0.7, 0.75], 3: [0.2, 0.5], 4: [0.06, 0.12], 5: [0.15, 0.5], 6: [0.15, 0.5] }[s]; spark(...at(...uv), t, s === 6 ? 1.4 : 0.9); }
    spark(...H(-0.4, 2.4, -1.8), WF(13, 7) + 8, 2.0); spark(...H(-1.0, 2.6, -1.8), WF(13, 8) + 4, 1.6);
  }
  if (S.id === 'map') { for (let i = 0; i < 7; i++) { const a = Math.PI / 2 - i * Math.PI / 4; spark(MAPT[0] + Math.cos(a) * 0.9, 2.4 + Math.sin(a) * 0.9, MAPT[2] - 2.35, WF(15, 2) + i * 15, 0.8); }
    spark(-4.77, 1.05, 0.47, WF(17, 1), 1.4); spark(MAPT[0] - 0.62, 1.95, MAPT[2] - 2.35, WF(17, 1) + 3, 1.4); }
  if (S.id === 'kawit') { spark(...K(0, 5.4, 6.6), WF(19, 1) + 12, 2.0); spark(...K(2.6, 7.4, -3.7), WF(19, 7) + 24, 2.0); spark(...K(0, 4.5, -3.8), WF(19, 13), 2.4); }
  if (S.id === 'lost') spark(CASE[0], 2.5, CASE[2], WF(21, 2) + 4, 1.4);
  if (S.id === 'end') { spark(0.1, 4.6, -3.1, WF(25, 4), 1.8); spark(0.6, 5.2, -3.1, WF(25, 4) + 12, 1.4); spark(0.2, 2.2, -0.8, WF(25, 10) + 4, 2.2); spark(0.2, 1.4, -0.6, WF(25, 11), 2.0); }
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
const EMPH = WORDS.filter((w) => /^(ala|totoo|batangueña|aguinaldo!|karayom|seda|batangas!|kalayaan|teka|ga!|1859|1898|asul|pula|sinag\.|lorenza)/i.test(w[0].replace(/["']/g, ''))).map((w) => Math.round(w[1] * FPS));
export const EMPH_F = EMPH;
const hop = (f, h = 0.2, d = 11, trig = EMPH) => { let y = 0; for (const t0 of trig) { const kk = (f - t0) / d; if (kk >= 0 && kk < 1) y = Math.max(y, Math.sin(kk * Math.PI) * h); } return q(y, 3); };
const landSquash = (f, trig = EMPH) => { for (const t0 of trig) { const d = f - t0 - 11; if (d >= 0 && d < 5) return q(0.07 * (1 - d / 5), 2); } return 0; };
const C = (who, pos, opts = {}, extra = {}) => { const o = { blink: blinkAt(extra.f ?? 0, who.length * 7 + who.charCodeAt(0)), ...opts }; return { key: who + JSON.stringify(o), draw: (p) => window.__T.drawCastX(p, who, o), x: pos[0], y: pos[1] + (extra.dy || 0) + 0.012 * Math.sin((extra.f ?? 0) * 0.19 + who.charCodeAt(0) * 1.7) * (extra.bob ?? (pos[1] === 0 ? 1 : 0)), z: pos[2], ground: extra.ground ?? pos[1], flip: extra.flip, order: extra.order, s: extra.s, alpha: extra.alpha }; };
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const KIDX = ['beam', 'shock', 'think', 'grin', 'laugh', 'smile', 'nervous'];
const osc = (f, a, b, sp = 0.25, s = 0) => ({ a, b, t: q(0.5 + 0.5 * Math.sin(f * sp + s), 2) });
// the storyteller trio, in front of the house or around the map
const trio = (out, f, at, lolo0 = {}, utoy0 = {}, ineng0 = {}, run0 = null) => {
  const lolo = clean(lolo0), utoy = clean(utoy0), ineng = clean(ineng0), tk = narrTalk(f);
  const [LP, UP, IP] = at === 'map' ? [LOLO_M, UTOY_M, INENG_M] : [LOLO, UTOY, INENG];
  const run = run0 ?? 1;
  out.push(C('lolo', LP, { expr: 'grin', L: tk ? (gest(f, 7) === 'up' ? 'up' : 'hip') : 'hip', R: tk ? gest(f, 3) : 'hang', headTilt: q(4 * Math.sin(f * 0.11), 2), look: dart(f, 1), talk: tk, squash: landSquash(f), ...lolo }, { f, dy: hop(f, 0.1) }));
  const phr = Math.max(0, WORDS[Math.max(0, WIDX(f))][3]);
  const ux = lerp(UP[0] - 1.8, UP[0], eo(run)), ix = lerp(IP[0] + 1.6, IP[0], eo(run));
  out.push(C('utoy', [ux, UP[1], UP[2]], { expr: KIDX[(phr * 3) % KIDX.length], L: hop(f) > 0.05 ? 'up' : 'hang', R: hop(f) > 0.05 ? 'up' : gest(f, 11) === 'point' ? 'point' : 'hang', headTilt: q(5 * Math.sin(f * 0.13 + 1), 2), look: 0.5, walk: run < 1 ? walkPhase(f * 0.12) : null, squash: landSquash(f), ...utoy }, { f, dy: hop(f, 0.24) }));
  out.push(C('ineng', [ix, IP[1], IP[2]], { expr: KIDX[(phr * 5 + 2) % KIDX.length], L: hop(f) > 0.05 ? 'up' : 'hip', R: hop(f) > 0.05 ? 'wave' : 'hang', headTilt: q(5 * Math.sin(f * 0.12 + 3), 2), look: -0.5, walk: run < 1 ? walkPhase(f * 0.12 + 0.5) : null, squash: landSquash(f), ...ineng }, { f, dy: hop(f, 0.22, 11, EMPH.map((e) => e + 3)) }));
};

export const actorsAt = (f, Tn) => {
  window.__T = Tn;
  const S = shotAt(f), out = [];
  switch (S.id) {
    case 'hook': {
      const run = clamp((f - WF(0, 6)) / 22), b = f >= WF(1, 4), shock = f >= PF(2) && f < WF(2, 2), yay = f >= WF(2, 2);
      trio(out, f, 'house', { expr: b ? 'sly' : 'grin', R: b ? osc(f, 'hold', 'holdUp', 0.3) : undefined, propR: b ? 'needle' : null },
        { expr: shock ? 'shock' : yay ? 'laugh' : undefined, L: shock ? 'mouth' : undefined }, { expr: shock ? 'shock' : yay ? 'beam' : undefined, L: shock ? 'mouth' : undefined }, run);
      break;
    }
    case 'marcela': {
      const wave = f >= WF(3, 2) && f < WF(3, 2) + 40, yr = f >= WF(3, 6) && f < WF(3, 7);
      out.push(C('marcela', [0, 0, -3.1], { expr: yr ? 'beam' : f >= WF(3, 7) ? 'grin' : 'smile', L: wave ? 'wave' : 'hang', R: yr ? 'up' : f >= WF(3, 7) ? osc(f, 'wave', 'up', 0.3) : 'hold', propR: yr || f >= WF(3, 7) ? null : 'needle', headTilt: sway(f, 2, 5), look: dart(f, 4, 0.3) }, { f, dy: hop(f, 0.14, 11, [WF(3, 2) + 14, WF(3, 6) + 2]) }));
      const mw = ramp(f, PF(3), PF(4));
      out.push(C('maria', [-3.6 + mw * 7.2, 0, -0.5], { expr: 'smile', L: 'hold', propL: 'basket', R: 'hang', walk: walkPhase(f * 0.05), look: 0.4 }, { f }));
      out.push(C('magsasaka', [2.5, 0, -1.5], { expr: f >= WF(3, 6) ? 'shock' : 'grin', L: 'hold', propL: 'bayong', R: f >= WF(3, 9) ? 'wave' : 'hang', look: -0.5, headTilt: sway(f, 5, 4) }, { f, dy: hop(f, 0.12, 10, [WF(3, 6) + 4]) }));
      out.push(C('pedro', [-2.3, 0, -1.8], { expr: f >= WF(3, 9) ? 'beam' : 'smile', L: 'hip', R: f >= WF(3, 9) ? 'up' : 'hang', look: 0.4 }, { f, dy: hop(f, 0.12, 10, [WF(3, 9) + 4]) }));
      break;
    }
    case 'hk': {
      const kn = f >= WF(5, 3), ag = f >= WF(6, 3), ask = f >= PF(7);
      const fam = (who, x, z, seed, o = {}) => out.push(C(who, H(x, 0, z), { expr: ag ? 'beam' : kn ? 'shock' : 'smile', L: kn && !ag ? 'mouth' : 'hang', R: ag && !ask ? 'wave' : 'hang', look: kn ? 0.6 : dart(f, seed, 0.3), headTilt: sway(f, seed, 4), ...clean(o) }, { f, dy: hop(f, 0.14, 10, [WF(5, 3) + 2, WF(6, 3) + 3]) }));
      fam('felipe', -2.15, -2.75, 1, { L: f < WF(5, 3) ? 'hip' : undefined, expr: ask ? 'smile' : undefined });
      fam('marcela', -1.25, -2.6, 2, ask ? { expr: f >= WF(7, 9) ? 'beam' : 'think', L: f >= WF(7, 9) ? 'up' : 'chin', R: 'hang', look: 0.6 } : {});
      fam('lorenza', -0.45, -2.3, 3, ask ? { expr: 'beam', R: 'hang', look: 0.5 } : {});
      if (f >= PF(6) + 6 && f < PF(7)) { const w = ramp(f, PF(6) + 8, WF(6, 3) - 2); out.push(C('aguinaldo', H(2.8, 0, -5.4 + w * 1.55), { expr: ag ? 'beam' : 'smile', L: ag ? 'wave' : 'hang', R: ag ? 'thumb' : 'hang', walk: w > 0 && w < 1 ? walkPhase(f * 0.06) : null, look: -0.2 }, { f, dy: hop(f, 0.12, 10, [WF(6, 3) + 2]) })); }
      if (ask) out.push(C('aguinaldo', H(1.5, 0, -2.6), { expr: f >= WF(7, 9) ? 'beam' : 'smile', talk: narrTalk(f), L: 'hip', R: f >= WF(7, 6) ? 'holdUp' : gest(f, 9) === 'point' ? 'point' : 'holdUp', look: -0.6, headTilt: q(-4 + 3 * Math.sin(f * 0.15), 2) }, { f }));
      break;
    }
    case 'sew': {
      const sewArm = (s) => osc(f, 'hold', 'holdUp', 0.28, s), lift = f >= WF(13, 7), daliri = f >= PF(13) && f < WF(13, 3), mata = f >= WF(13, 3) && f < WF(13, 6);
      const grab = f < PF(9), build = f >= PF(11) && f < PF(12);
      out.push(C('marcela', H(-0.4, 0, -2.45), { expr: lift ? 'laugh' : daliri ? 'nervous' : grab ? (f >= WF(8, 4) ? 'beam' : 'grin') : build ? 'beam' : f >= PF(12) && f < PF(13) ? 'sleepy' : 'smile',
        L: lift ? 'up' : daliri ? 'mouth' : 'hold', R: lift ? 'up' : grab && f >= WF(8, 1) ? 'holdUp' : daliri ? 'hang' : sewArm(0), propR: lift || daliri ? null : 'needle', look: dart(f, 2, 0.25), headTilt: sway(f, 2, 4) },
        { f, dy: hop(f, 0.16, 10, [WF(8, 4), WF(10, 5) + 2, WF(13, 7) + 2]) }));
      out.push(C('lorenza', H(-1.45, 0, -2.25), { expr: lift ? 'beam' : f >= PF(9) && f < WF(9, 6) ? 'beam' : build ? 'shock' : 'grin', L: lift ? 'up' : f >= PF(9) && f < WF(9, 6) ? 'wave' : 'hold', R: lift ? 'up' : f >= PF(9) && f < WF(9, 6) ? 'up' : sewArm(1.5), propR: lift ? null : 'needle', look: 0.4, headTilt: sway(f, 3, 5) },
        { f, dy: hop(f, 0.2, 10, [WF(9, 5), WF(9, 5) + 13, WF(13, 7) + 4]) }));
      if (f >= WF(9, 6)) { const w = ramp(f, WF(9, 6), WF(9, 6) + 26); out.push(C('delfina', H(2.3 - w * 1.65, 0, -2.4), { expr: lift ? 'laugh' : mata ? 'sleepy' : f < WF(9, 10) ? 'smile' : 'grin', L: lift ? 'up' : mata ? 'hang' : f < WF(9, 10) ? 'wave' : 'hold', R: lift ? 'up' : mata ? 'chin' : f < WF(9, 10) ? 'hang' : sewArm(3), propR: lift || mata || f < WF(9, 10) ? null : 'needle', walk: w > 0 && w < 1 ? walkPhase(f * 0.06) : null, look: -0.4, headTilt: sway(f, 4, 4) },
        { f, dy: hop(f, 0.14, 10, [WF(13, 7) + 6]) })); }
      break;
    }
    case 'map': {
      const lum = f >= WF(15, 10) && f < PF(16), sus = f >= PF(16) && f < WF(17, 1), yay = f >= WF(17, 1);
      const jumps = []; for (let kk = WF(17, 1) + 2; kk < PF(18); kk += 12) jumps.push(kk);
      trio(out, f, 'map', { expr: yay ? 'beam' : sus ? 'sly' : f < PF(15) ? 'sly' : 'grin', R: yay ? 'up' : 'point', propR: yay ? null : 'pointer', L: yay ? 'up' : f < PF(15) ? 'up' : 'hip' },
        { expr: yay ? 'laugh' : lum ? 'angry' : sus ? 'nervous' : f >= WF(15, 6) ? 'shock' : 'think', L: yay || lum ? 'up' : sus ? 'mouth' : 'chin', R: yay || lum ? 'up' : 'hang' },
        { expr: yay ? 'beam' : lum ? 'angry' : sus ? 'nervous' : f >= WF(15, 6) ? 'think' : 'shock', L: yay || lum ? 'up' : sus ? 'mouth' : 'hip', R: yay ? 'wave' : lum ? 'up' : 'hang' });
      if (lum) { out[1].y += hop(f, 0.14, 8, [WF(15, 11), WF(15, 11) + 9, WF(15, 11) + 18]); out[2].y += hop(f, 0.14, 8, [WF(15, 11) + 4, WF(15, 11) + 13, WF(15, 11) + 22]); }
      if (yay) { out[1].y = UTOY_M[1] + hop(f, 0.3, 11, jumps); out[2].y = INENG_M[1] + hop(f, 0.28, 11, jumps.map((j) => j + 5)); }
      break;
    }
    case 'sea':
      out.push(C('aguinaldo', [SHIPX(f) + 3.1, 1.01 + 0.06 * Math.sin(f / 30 * 1.4), -25.45], { expr: 'beam', L: osc(f, 'wave', 'up', 0.3), R: 'hold', propR: 'cloth', look: 0.3, headTilt: sway(f, 6, 4) }, { f, ground: 1.01, bob: 0 }));
      break;
    case 'kawit': {
      const up = f >= WF(19, 7), kal = f >= WF(19, 13) - 4, read = f >= WF(19, 9) && f < WF(19, 13);
      const jumps = []; for (let kk = WF(19, 13) - 2; kk < PF(20); kk += 11) jumps.push(kk);
      const crowd = [['juan', -2.6, 0.9], ['maria', -1.3, 1.1], ['magsasaka', 0.1, 0.9], ['pitas', 1.4, 1.1], ['pedro', 2.7, 0.9], ['tindera', -2.0, -0.5], ['lola', -0.6, -0.4], ['don2', 0.8, -0.5], ['mangisda', 2.1, -0.4], ['cochero', -3.4, -0.6]];
      crowd.forEach(([who, x, z], i) => { const ph = i * 1.7; out.push(C(who, K(x, 0, z), { expr: kal ? (i % 2 ? 'laugh' : 'beam') : up ? (i % 3 ? 'beam' : 'shock') : ['smile', 'grin', 'smile', 'think'][i % 4], L: kal ? 'up' : up ? (i % 2 ? 'wave' : 'up') : i % 3 ? 'hang' : 'hip', R: kal ? 'up' : up ? osc(f, 'wave', 'up', 0.3, ph) : 'hang',
        propL: who === 'maria' || who === 'pitas' ? 'basket' : null, look: dart(f, i, 0.4), headTilt: sway(f, ph, 5) }, { f, dy: kal ? hop(f, 0.22 + (i % 3) * 0.04, 11, jumps.map((j) => j + (i % 4) * 3)) : up ? hop(f, 0.12, 10, [WF(19, 7) + i * 2]) : 0 })); });
      out.push(C('aguinaldo', K(0.6, 3.46, -4.25), { expr: kal ? 'beam' : up ? 'grin' : 'smile', L: kal ? 'up' : up && !read ? 'wave' : 'hang', R: up ? 'holdUp' : 'hang', look: -0.3, headTilt: sway(f, 7, 3) }, { f, ground: 3.46, bob: 1 }));
      out.push(C('reader', K(-0.75, 3.46, -4.25), { expr: kal ? 'beam' : read ? 'stern' : 'smile', L: kal ? 'up' : 'hang', R: 'holdUp', propR: kal ? null : 'scroll', talk: read ? narrTalk(f) : 0, look: 0.2 }, { f, ground: 3.46, bob: 1 }));
      break;
    }
    case 'lost': {
      if (f < PF(21)) trio(out, f, 'house', { expr: 'sly', R: f < WF(20, 2) ? 'holdUp' : 'point', L: 'hip', headTilt: q(-8 + 2 * Math.sin(f * 0.2), 2) }, { expr: 'think', L: 'chin' }, { expr: f >= WF(20, 7) ? 'shock' : 'think', L: 'chin' });
      else { const fly = f >= PF(22);
        out.push(C('lolo', [CASE[0], 0, CASE[2] - 1.3], { expr: fly ? 'shock' : 'nervous', L: fly ? 'up' : 'holdUp', R: fly ? 'point' : 'holdUp', talk: narrTalk(f), headTilt: q(6 * Math.sin(f * 0.18), 2), look: fly ? 0.3 : 0 }, { f, dy: hop(f, 0.1, 10, [PF(22) + 4]) }));
        out.push(C('utoy', [CASE[0] - 1.05, 0, CASE[2] + 0.25], { expr: fly ? 'shock' : 'think', L: fly ? 'up' : 'chin', R: fly ? 'point' : 'hang', look: 0.6, headTilt: sway(f, 1, 5) }, { f, dy: hop(f, 0.2, 10, [PF(22) + 2, WF(22, 2)]) }));
        out.push(C('ineng', [CASE[0] + 1.05, 0, CASE[2] + 0.25], { expr: fly ? 'nervous' : 'shock', L: 'mouth', R: fly ? 'up' : 'hang', look: -0.6, headTilt: sway(f, 3, 5) }, { f, dy: hop(f, 0.18, 10, [WF(21, 2) + 2, PF(22) + 5]) })); }
      break;
    }
    case 'end': {
      const wink = f >= PF(25) && f < WF(25, 4), cheer = f >= WF(25, 10);
      const jumps = []; for (let kk = WF(25, 10); kk < TOTAL; kk += 12) jumps.push(kk);
      trio(out, f, 'house', { expr: wink ? 'wink' : cheer ? 'beam' : 'smile', L: cheer ? 'up' : 'hip', R: wink ? 'thumb' : cheer ? 'up' : undefined },
        { expr: cheer ? 'laugh' : 'beam', R: osc(f, 'up', 'wave', 0.3, 0), propR: 'flag', L: cheer ? 'up' : 'hang' }, { expr: cheer ? 'beam' : 'grin', R: osc(f, 'up', 'wave', 0.3, 2), propR: 'flag', L: cheer ? 'up' : 'hip' });
      if (cheer) { out[1].y = UTOY[1] + hop(f, 0.3, 11, jumps); out[2].y = INENG[1] + hop(f, 0.28, 11, jumps.map((j) => j + 6)); }
      if (f >= WF(25, 4) - 2) out.push(C('marcela', [0, 3.26, -3.3], { expr: cheer ? 'laugh' : 'beam', L: osc(f, 'wave', 'up', 0.3, 1), R: 'holdUp', look: 0.2, headTilt: sway(f, 8, 4) }, { f, ground: 3.26, bob: 1, dy: hop(f, 0.08, 10, [WF(25, 4) + 2, WF(25, 11)]) }));
      break;
    }
  }
  return out;
};

// ---------- sound cues for the mixer (seconds) ----------
export const SFX = () => {
  const L = [], add = (t, name, level) => L.push({ t: t / 30, name, level });
  EMPH.forEach((f) => { if (['hook', 'map', 'lost', 'end', 'marcela'].includes(shotAt(f).id)) add(f + 1, 'boing', -19); });
  // hook
  add(WF(0, 6), 'pop', -18); add(WF(1, 4), 'chime', -18); add(WF(2, 2) + 2, 'laugh', -15);
  // Marcela 1859
  add(WF(3, 2) + 12, 'stamp', -13); add(WF(3, 2) + 14, 'chime', -15); add(WF(3, 6), 'pop', -14); add(WF(3, 6) + 2, 'chime', -15); add(WF(3, 7) + 4, 'rooster', -16); add(WF(3, 9), 'pop', -15);
  // Hong Kong
  add(WF(4, 1) + 8, 'stamp', -14); add(WF(4, 1) + 10, 'chime', -16); add(WF(4, 2) - 2, 'whoosh', -18);
  add(WF(5, 3), 'stamp', -9); add(WF(5, 3) + 10, 'stamp', -9); add(PF(6) + 2, 'whoosh', -15);
  add(WF(6, 3), 'wow', -13); add(WF(6, 3) + 1, 'chime', -13); add(WF(6, 3) + 3, 'laugh', -19); add(WF(7, 9), 'pop', -15);
  // sewing
  add(WF(8, 4), 'pop', -14); add(WF(8, 4) + 2, 'chime', -15); add(WF(9, 5), 'pop', -15); add(WF(9, 6) + 2, 'pop', -17);
  add(WF(10, 5), 'chime', -14); add(WF(10, 5) + 3, 'wow', -17);
  for (const [t, s] of SEWSTAGE()) { add(t, 'pop', s === 6 ? -12 : -14); if (s >= 5) add(t + 1, 'chime', -15); }
  add(WF(11, 10) + 3, 'wow', -15);
  for (let i = 0; i < 5; i++) add(WF(12, 3) + i * 9, 'pop', -19);
  add(WF(13, 2), 'boing', -15); add(WF(13, 5), 'boing', -16); add(WF(13, 7), 'whoosh', -14); add(WF(13, 7) + 8, 'chime', -12); add(WF(13, 7) + 10, 'wow', -14);
  // map
  for (let i = 0; i < 7; i++) add(WF(15, 2) + i * 15, 'pop', -18); add(WF(15, 11), 'stamp', -16);
  add(WF(17, 1), 'chime', -11); add(WF(17, 1) + 2, 'wow', -13); add(WF(17, 1) + 8, 'laugh', -15);
  // sea
  add(PF(18) + 2, 'splash', -16); add(PF(18) + 10, 'bell', -20);
  // Kawit
  add(WF(19, 1) + 12, 'stamp', -11); add(WF(19, 1) + 13, 'bell', -14); add(WF(19, 7), 'whoosh', -14); add(WF(19, 7) + 24, 'chime', -13); add(WF(19, 7) + 26, 'wow', -15);
  add(WF(19, 13) - 2, 'bell', -11); add(WF(19, 13), 'chime', -12); add(WF(19, 13) + 4, 'laugh', -15);
  // lost
  add(WF(21, 2) + 2, 'pop', -14); add(PF(22) + 4, 'whoosh', -15); add(WF(22, 2), 'boing', -17);
  // end
  add(PF(23) + 4, 'bell', -15); add(PF(24) + 2, 'pop', -18); add(WF(25, 4), 'chime', -12); add(WF(25, 4) + 3, 'wow', -15); add(WF(25, 10), 'chime', -13); add(WF(25, 10) + 3, 'laugh', -15); add(WF(25, 11) + 2, 'bell', -15);
  return L.sort((a, b) => a.t - b.t);
};
