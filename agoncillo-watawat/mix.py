"""Audio mix (Agoncillo): the voiceover untouched + music bed (~20 dB under) + ambience beds per shot + ~9 SFX per 10 s
(story cues + whooshes on fast camera moves, from work/cues.json) -> audio/mix.wav at -14 LUFS."""
import subprocess, io, json, numpy as np, soundfile as sf
SR = 48000
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
    y, _ = sf.read(io.BytesIO(raw), dtype='float32'); return y
db = lambda x: 10 ** (x / 20); rms = lambda x: float(np.sqrt(np.mean(x ** 2)) + 1e-9)
W = json.load(open('work/words.json')); PH = {}
for w, s, e, i in W: PH.setdefault(i, [s, e]); PH[i][1] = e
PF = lambda i: PH[i][0]; WF = lambda i, k: [w for w in W if w[3] == i][k][1]
CU = json.load(open('work/cues.json')); SH = {sid: (a / 30, b / 30) for sid, a, b in CU['shots']}
END = CU['total'] / 30
vraw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/narr.wav', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4', '-ac', '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
voice, _ = sf.read(io.BytesIO(vraw), dtype='float32'); total = int(END * SR)
out = np.zeros((total, 2), np.float32); n = min(total, len(voice)); out[:n] += voice[:n]
vref = rms(voice[np.abs(voice).max(1) > 0.02])
names = ['music_loop', 'erupt', 'rain', 'splash', 'crowd', 'stamp', 'lake', 'whoosh', 'chime', 'bell', 'rooster', 'boing', 'pop', 'birds', 'wow', 'laugh', 'murmur', 'coins']
S = {k: load(f'audio/{k}.mp3') for k in names}
def put(name, t, level=-12, dur=None, fade=0.12):
    x = S[name]; x = x[: int(dur * SR)] if dur else x; x = x * (vref / rms(x)) * db(level)
    if fade and len(x) > fade * SR: m = int(fade * SR); x = x.copy(); x[-m:] *= np.linspace(1, 0, m)[:, None]
    i = max(0, int(t * SR)); j = min(total, i + len(x))
    if j > i: out[i:j] += x[: j - i]
def loop(name, t0, t1, level, xf=0.25):
    x = S[name]; m = len(x); f = min(int(xf * SR), m // 3); w = np.linspace(0, 1, f)[:, None]; y = x.copy(); y[:f] *= w; y[-f:] *= 1 - w; y = y * (vref / rms(x)) * db(level)
    k = int(t0 * SR); e = min(total, int(t1 * SR))
    while k < e: j = min(e, k + m); out[k:j] += y[: j - k]; k += m - f
rng = lambda sid: SH[sid]
# music bed (the 3 s folk loop): quiet under the story, lifts for Kawit and the ending, dips for the lost flag
loop('music_loop', 0, PF(19), -21, 0.05); loop('music_loop', PF(19), PF(20), -18, 0.05); loop('music_loop', PF(20), PF(23), -25, 0.05); loop('music_loop', PF(23), END, -18, 0.05)
# ambience beds per place
for sid in ['hook', 'lost', 'end']: a, b = rng(sid); loop('birds', a, b, -28); loop('murmur', a, b, -31); loop('lake', a, b, -33)
a, b = rng('marcela'); loop('birds', a, b, -27); loop('murmur', a, b, -32)
for sid in ['hk', 'sew']: a, b = rng(sid); loop('murmur', a, b, -32); loop('lake', a, b, -30)
a, b = rng('map'); loop('birds', a, b, -30); loop('lake', a, b, -34)
a, b = rng('sea'); loop('lake', a, b, -24); loop('birds', a, b, -29)
a, b = rng('kawit'); loop('crowd', a, b, -24); loop('murmur', a, b, -27); loop('crowd', WF(19, 13) - 0.2, b, -20)
# cues from the story + camera
for c in CU['sfx']: put(c['name'], c['t'], c['level'])
fo = int(0.5 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= max(np.abs(out).max(), 1e-6) / 0.9
sf.write('audio/mix_raw.wav', out, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-2:LRA=7', '-ar', str(SR), 'audio/mix.wav'], check=True)
print('wrote audio/mix.wav', round(total / SR, 2), 's,', len(CU['sfx']), 'hits')
