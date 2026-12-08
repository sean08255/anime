"""Audio mix for the Taal video: compressed voice + music bed (~20 dB under) + ambiences + SFX (~12 dB under) -> audio/mix.wav (-14 LUFS)."""
import subprocess, io, json, numpy as np, soundfile as sf
SR = 48000
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
    y, _ = sf.read(io.BytesIO(raw), dtype='float32'); return y
db = lambda x: 10 ** (x / 20); rms = lambda x: float(np.sqrt(np.mean(x ** 2)) + 1e-9)
W = json.load(open('work/words.json')); PH = {}
for w, s, e, i in W: PH.setdefault(i, [s, e]); PH[i][1] = e
PF = lambda i: PH[i][0]; WF = lambda i, k: [w for w in W if w[3] == i][k][1]
END = W[-1][2] + 0.35
vraw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/narr.wav', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4', '-ac', '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
voice, _ = sf.read(io.BytesIO(vraw), dtype='float32'); total = int(END * SR)
out = np.zeros((total, 2), np.float32); n = min(total, len(voice)); out[:n] += voice[:n]
vref = rms(voice[np.abs(voice).max(1) > 0.02])
S = {k: load(f'audio/{k}.mp3') for k in ['music_loop', 'erupt', 'rain', 'splash', 'underwater', 'crowd', 'stamp', 'lake', 'whoosh', 'chime']}
def put(name, t, level=-12, dur=None, fade=0.15):
    x = S[name]; x = x[: int(dur * SR)] if dur else x; x = x * (vref / rms(x)) * db(level)
    if fade and len(x) > fade * SR: m = int(fade * SR); x = x.copy(); x[-m:] *= np.linspace(1, 0, m)[:, None]
    i = int(t * SR); j = min(total, i + len(x)); 
    if j > i: out[i:j] += x[: j - i]
def loop(name, t0, t1, level, xf=0.25):
    x = S[name]; n = len(x); f = int(xf * SR); w = np.linspace(0, 1, f)[:, None]; y = x.copy(); y[:f] *= w; y[-f:] *= 1 - w; y = y * (vref / rms(x)) * db(level)
    k = int(t0 * SR); e = min(total, int(t1 * SR))
    while k < e: j = min(e, k + n); out[k:j] += y[: j - k]; k += n - f
# music bed: the 3 s folk loop, quiet, with a lift in the reveal and the ending
loop('music_loop', 0, PF(7), -21, 0.05); loop('music_loop', PF(13), PF(24), -23, 0.05); loop('music_loop', PF(24), END, -19, 0.05)
# ambiences
loop('lake', 0, PF(5), -25); loop('lake', PF(16), PF(16) + 2.4, -25); loop('lake', PF(17), PF(20), -25); loop('lake', PF(25), PF(26), -25); loop('lake', PF(27), END, -25)
loop('rain', PF(16), PF(17), -19); loop('underwater', PF(16) + 2.6, PF(17), -21); loop('underwater', PF(20) + 0.4, PF(25), -21)
# hits
put('whoosh', PF(3) - 0.1, -14); put('erupt', PF(4) + 0.05, -15); put('erupt', PF(7), -9); put('crowd', PF(7) + 0.4, -14); put('erupt', PF(8) + 1.5, -17); put('crowd', PF(10) + 0.3, -16)
put('whoosh', PF(12) + 7.4, -15); put('whoosh', PF(20) + 0.4, -14); put('chime', WF(2, 6), -15); put('chime', PF(24), -12); put('whoosh', PF(26), -14); put('chime', PF(26) + 0.9, -14)
put('chime', PF(28) + 0.2, -15); put('stamp', WF(30, 6), -10); put('erupt', PF(31) + 0.1, -20); put('whoosh', PF(32) - 0.1, -15); put('splash', PF(35) + 0.27, -11); put('chime', PF(35) + 1.0, -14)
fo = int(0.6 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= max(np.abs(out).max(), 1e-6) / 0.9
sf.write('audio/mix_raw.wav', out, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-2:LRA=7', '-ar', str(SR), 'audio/mix.wav'], check=True)
print('wrote audio/mix.wav', round(total / SR, 2), 's')
