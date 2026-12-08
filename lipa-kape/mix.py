"""Audio mix (Lipa): the voiceover untouched + music bed (~20 dB under) + ambience beds per shot + ~9 SFX per 10 s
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
# music bed (the 3 s folk loop): quiet, dips for the sickness, lifts for the replanting and the ending
loop('music_loop', 0, PF(21), -21, 0.05); loop('music_loop', PF(21), PF(28), -25, 0.05); loop('music_loop', PF(28), END, -19, 0.05)
# ambience beds per place
for sid in ['hook', 'end']: a, b = rng(sid); loop('birds', a, b, -28); loop('murmur', a, b, -31); loop('lake', a, b, -32)
a, b = rng('teka'); loop('murmur', a, PF(19), -31); loop('birds', a, b, -30)
a, b = rng('farm1700'); loop('birds', a, b, -27); loop('lake', a, b, -29); loop('rain', PF(7) - 0.2, PF(8) + 0.7, -17)
for sid in ['map', 'twist']: a, b = rng(sid); loop('birds', a, b, -31); loop('lake', a, b, -32)
a, b = rng('town'); loop('crowd', a, b, -25); loop('murmur', a, b, -27); loop('birds', a, b, -31)
a, b = rng('sick'); loop('lake', a, b, -26); loop('erupt', WF(21, 1), b, -31)
a, b = rng('replant'); loop('birds', a, b, -26); loop('lake', a, b, -30)
# hand-placed story hits
put('splash', PF(4) + 0.1, -17); put('chime', WF(2, 8), -17); put('pop', PF(1) + 0.2, -18)
put('erupt', WF(21, 1), -15); put('erupt', PF(23) + 0.2, -19); put('stamp', PF(23) + 0.4, -18); put('erupt', PF(26) + 0.1, -18)
put('rooster', PF(28) + 0.3, -15); put('coins', PF(30) + 0.5, -20); put('bell', PF(33) + 0.2, -17)
# cues from the story + camera
for c in CU['sfx']: put(c['name'], c['t'], c['level'])
fo = int(0.5 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= max(np.abs(out).max(), 1e-6) / 0.9
sf.write('audio/mix_raw.wav', out, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-2:LRA=7', '-ar', str(SR), 'audio/mix.wav'], check=True)
print('wrote audio/mix.wav', round(total / SR, 2), 's,', len(CU['sfx']) + 14, 'hits')
