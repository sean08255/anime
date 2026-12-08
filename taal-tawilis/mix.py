"""Audio mix (Taal): the voiceover untouched + music bed (~20 dB under) + ambience beds per shot + ~9 SFX per 10 s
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
names = ['music_loop', 'erupt', 'rain', 'splash', 'underwater', 'crowd', 'stamp', 'lake', 'whoosh', 'chime', 'bell', 'rooster', 'boing', 'pop', 'birds', 'wow', 'laugh', 'murmur']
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
# music bed (the 3 s folk loop) — quiet, lifts for the reveal and the ending
loop('music_loop', 0, PF(7), -21, 0.05); loop('music_loop', PF(13), PF(24), -23, 0.05); loop('music_loop', PF(24), END, -19, 0.05)
# ambience beds
for sid in ['hook', 'tuyo', 'proud', 'endang', 'end']: a, b = rng(sid); loop('lake', a, b, -26); loop('birds', a, b, -28)
a, b = rng('volc'); loop('lake', a, PF(4), -26); loop('birds', a, PF(4), -28)
a, b = rng('town'); loop('birds', a, PF(7), -27); loop('murmur', a, PF(7), -27); loop('crowd', PF(7) + 0.3, b, -24); loop('erupt', PF(7) + 1, b, -27)
a, b = rng('carry'); loop('crowd', a, b, -25); loop('erupt', a, b, -28)
a, b = rng('river'); loop('lake', a, b, -25); loop('birds', a, b, -29)
a, b = rng('rain'); loop('rain', a, b, -19); loop('underwater', a + 2.6, b, -21)
a, b = rng('under'); loop('lake', a, PF(20), -26); loop('underwater', PF(20) + 0.4, b, -21)
a, b = rng('reveal'); loop('underwater', a, PF(25), -21); loop('lake', PF(25), b, -26)
# hand-placed story hits
put('erupt', PF(4) + 0.05, -15); put('erupt', PF(7), -9); put('crowd', PF(7) + 0.4, -14); put('erupt', PF(8) + 1.5, -17); put('crowd', PF(10) + 0.3, -16)
put('chime', WF(2, 6), -15); put('chime', PF(24), -12); put('chime', PF(26) + 0.9, -14); put('chime', PF(28) + 0.2, -15); put('stamp', WF(30, 6), -10)
put('erupt', PF(31) + 0.1, -20); put('splash', PF(35) + 0.27, -11); put('chime', PF(35) + 1.0, -14); put('splash', PF(35) + 1.2, -15)
# cues from the story + camera
for c in CU['sfx']: put(c['name'], c['t'], c['level'])
fo = int(0.5 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= max(np.abs(out).max(), 1e-6) / 0.9
sf.write('audio/mix_raw.wav', out, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-2:LRA=7', '-ar', str(SR), 'audio/mix.wav'], check=True)
print('wrote audio/mix.wav', round(total / SR, 2), 's,', len(CU['sfx']) + 14, 'hits')
