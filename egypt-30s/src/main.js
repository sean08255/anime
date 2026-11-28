// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, setCtx, ctx, clamp, eo, eio } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildCaptions, drawCaption, captionList } from './core/captions.js';
import { buildShots } from './shots.js';
import * as KIT from './core/kit.js';
import { lineWords } from './core/timing.js';

const cv = document.getElementById('cv');
setCtx(cv.getContext('2d'));
const OP = (window.OP = { ready: false });

// ── v2 engine: stronger camera (punch, drift, pan, shake) + torn-paper wipe transitions between shots ──
const WIPE = 0.32;
function drawShot(sh, t, end) {
  const d = end - sh.at, lt = t - sh.at;
  const punch = 1 + 0.12 * (1 - eo(clamp(lt / 0.3)));
  const drift = 1 + (sh.zoom ?? 0.1) * eio(clamp(lt / d));
  const [cx, cy] = sh.cam || [540, 900];
  const pan = sh.pan ? [sh.pan[0] * eio(clamp(lt / d)), sh.pan[1] * eio(clamp(lt / d))] : [0, 0];
  let sx = 0, sy = 0; for (const [ts, amp] of sh.shake || []) { const u = lt - ts; if (u > 0 && u < 0.6) { const k = amp * Math.exp(-u * 9); sx += Math.sin(u * 70) * k; sy += Math.cos(u * 53) * k; } }
  ctx.save(); ctx.translate(cx + sx + pan[0], cy + sy + pan[1]); ctx.scale(punch * drift, punch * drift); ctx.translate(-cx, -cy);
  sh.draw(lt, d, t);
  ctx.restore(); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
}
function tornEdge(p) { const pts = []; for (let y = -300; y <= H + 300; y += 40) pts.push([p * (W + 700) - 350 - y * 0.18 + Math.sin(y * 0.09) * 14 + ((y * 7919) % 13) - 6, y]); return pts; }
// ── "DID YOU KNOW?" opener: drawn over the first shot until the 4th spoken word, then torn away ──
let INTRO_END = 0, INTRO_COL = ['#D2312E', '#2F5FB0'];
function drawIntro(t) {
  KIT.parchment(1); ctx.save(); ctx.translate(540, 960); ctx.rotate(t * 0.6); for (let k = 0; k < 18; k++) { ctx.rotate(Math.PI * 2 / 18); KIT.cut(KIT.P_poly([[0, 0], [-70, -1500], [70, -1500]]), k % 2 ? INTRO_COL[0] : INTRO_COL[1], { shadow: 0, edge: 0 }); } ctx.restore();
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + t, r = 520; ctx.save(); ctx.translate(540 + Math.cos(a) * r * 0.8, 960 + Math.sin(a) * r); ctx.rotate(Math.sin(t * 5 + k) * 0.3); ctx.font = '700 120px Caladea'; ctx.fillStyle = '#FFF8E8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 0); ctx.restore(); }
  const s = eo(clamp(t / 0.14)) * (1 + 0.25 * Math.sin(clamp(t / 0.14) * Math.PI)), u = t - 0.1, sh = u > 0 ? 24 * Math.exp(-u * 9) : 0;
  ctx.save(); ctx.translate(540 + Math.sin(u * 70) * sh, 920 + Math.cos(u * 53) * sh); ctx.rotate(-0.05); ctx.scale(s * 0.95, s * 0.95); ctx.font = '700 104px Caladea'; const w = ctx.measureText('DID YOU KNOW?').width + 90;
  KIT.cut(KIT.P_rr(-w / 2, -88, w, 176, 6), '#FFF8E8', { shadow: 1.2, edge: 0 }); ctx.fillStyle = INTRO_COL[0]; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DID YOU KNOW?', 0, 6); ctx.restore();
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
}
function draw(t) {
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, lt = t - sh.at;
  if (i > 0 && lt < WIPE && !sh.noWipe) {
    const prev = S[i - 1]; drawShot(prev, t, sh.at);
    const p = eio(clamp(lt / WIPE)), E = tornEdge(p);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-400, -300); E.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(-400, H + 300); ctx.closePath(); ctx.clip(); drawShot(sh, t, end); ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(40,25,10,0.45)'; ctx.shadowBlur = 24; ctx.beginPath(); E.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = '#F7EFDC'; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  } else drawShot(sh, t, end);
  if (INTRO_END > 0 && t < INTRO_END + WIPE) {
    if (t < INTRO_END) drawIntro(t);
    else { const p = eio(clamp((t - INTRO_END) / WIPE)), E = tornEdge(p); ctx.save(); ctx.beginPath(); ctx.moveTo(W + 400, -300); E.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W + 400, H + 300); ctx.closePath(); ctx.clip(); drawIntro(t); ctx.restore();
      ctx.save(); ctx.shadowColor = 'rgba(40,25,10,0.45)'; ctx.shadowBlur = 24; ctx.beginPath(); E.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = '#F7EFDC'; ctx.lineWidth = 22; ctx.stroke(); ctx.restore(); }
  }
  // hook starts instantly (no fade-in); fade out on the last 0.35 s
  const fade = clamp((T.dur - t) / 0.35);
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  drawCaption(t);
}

(async () => {
  try {
    await document.fonts.load('900 100px Inter'); await document.fonts.load('700 100px Caladea');
    const script = await (await fetch('script.json', { cache: 'no-store' })).json();
    await loadTiming();
    buildCaptions(script);
    const { shots, cues } = buildShots();
    shots.sort((a, b) => a.at - b.at);
    // auto screen-shake on impact sounds
    for (const c of cues) { const amp = { slam: 22, thud: 12, boing: 8 }[c.type]; if (!amp) continue; let j = shots.length - 1; while (j > 0 && shots[j].at > c.t) j--; (shots[j].shake = shots[j].shake || []).push([c.t - shots[j].at, amp * (c.gain ?? 1)]); }
    // the DID YOU KNOW? opener (script.json "intro": false to disable; "introColors": [c1, c2])
    if (script.intro !== false && /^did you know/i.test(script.lines[0].text)) { const w0 = lineWords(0); INTRO_END = (w0[3] ? w0[3].s : 1) - 0.05; if (script.introColors) INTRO_COL = script.introColors; cues.push({ t: 0, type: 'slam', gain: 0.8 }); }
    OP._shots = shots; OP.script = script;
    OP.duration = () => T.dur;
    OP.draw = draw;
    OP.frame = (t, q = 0.92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
    OP.shots = () => shots.map((s, i) => ({ id: s.id, at: +s.at.toFixed(3), end: +(i < shots.length - 1 ? shots[i + 1].at : T.dur).toFixed(3), note: s.note || '' }));
    OP.captions = () => captionList().map((c) => ({ s: +c.s.toFixed(3), e: +c.e.toFixed(3), text: c.words.map((w) => (w.hi ? '*' : '') + w.txt).join(' ') }));
    OP.cues = () => cues.slice().sort((a, b) => a.t - b.t);
    OP.ready = true;
    // preview mode (not capture): play in real time, ?t=12.3 to hold a frame
    const q = new URLSearchParams(location.search);
    if (!q.has('capture')) {
      if (q.has('t')) draw(+q.get('t'));
      else {
        const audio = new Audio('data/mix.wav'); let t0 = null;
        const btn = document.getElementById('play'); btn.hidden = false;
        btn.onclick = () => { btn.hidden = true; t0 = performance.now(); audio.currentTime = 0; audio.play().catch(() => {}); };
        const loop = (now) => { const t = t0 == null ? 0 : (now - t0) / 1000; draw(t0 == null ? 0 : t); if (t0 != null && t > T.dur) { t0 = null; btn.hidden = false; } requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }
  } catch (e) { OP.bootError = String(e && e.stack || e); console.error(e); }
})();
