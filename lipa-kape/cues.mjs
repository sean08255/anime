// node cues.mjs -> work/cues.json : story SFX list + whooshes at fast camera turns + shot ranges
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage(); await pg.goto(`http://localhost:${srv.address().port}/web/index.html?res=0.2&aa=0`);
await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 120000 });
const out = await pg.evaluate(async () => {
  const S = await import('./story.js'); const N = S.TOTAL; const ang = [];
  const dir = (c) => { const d = c.look.map((v, i) => v - c.pos[i]); const l = Math.hypot(...d); return d.map((v) => v / l); };
  let prev = S.camAt(0);
  for (let f = 1; f < N; f++) { const c = S.camAt(f); const a = dir(prev), b2 = dir(c); const jump = Math.hypot(...c.pos.map((v, i) => v - prev.pos[i])); ang.push(jump > 1.5 ? 0 : Math.acos(Math.min(1, a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2])) + jump * 0.05); prev = c; }
  return { sfx: S.SFX(), ang, shots: S.SHOTS.map((s) => [s.id, s.a, Math.min(s.b, N)]), total: N };
});
// whooshes: local maxima of camera speed above a threshold, at least 1.2 s apart
const W = []; let last = -99;
for (let f = 2; f < out.ang.length - 2; f++) { const a = out.ang[f]; if (a > 0.022 && a >= out.ang[f - 1] && a >= out.ang[f + 1] && f - last > 36) { W.push({ t: (f - 6) / 30, name: 'whoosh', level: a > 0.05 ? -14 : -18 }); last = f; } }
fs.writeFileSync('work/cues.json', JSON.stringify({ sfx: [...out.sfx, ...W].sort((a, b) => a.t - b.t), shots: out.shots, total: out.total }));
console.log('sfx', out.sfx.length, 'whooshes', W.length, 'total frames', out.total);
await b.close(); srv.close();
