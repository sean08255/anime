"""Audio mix: compressed voice + music bed (~20 dB under) + SFX cues (~12 dB under) -> audio/mix.wav (-14 LUFS, -2 dBTP).
Usage: python3 mix.py"""
import subprocess, io, numpy as np, soundfile as sf
SR = 48000
def load(p, mono=False):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1' if mono else '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
    y, _ = sf.read(io.BytesIO(raw), dtype='float32'); return y if not mono else y[:, None].repeat(2, 1)
def db(x): return 10 ** (x / 20)
def rms(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)

# voice: gentle compression (~3:1) in ffmpeg, then measure
vraw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/narr.wav', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4', '-ac', '2', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
voice, _ = sf.read(io.BytesIO(vraw), dtype='float32')
FRAMES = 2014; total = int((FRAMES / 30) * SR) + SR // 4
out = np.zeros((total, 2), np.float32); out[:len(voice)] += voice[:total]
vact = voice[np.abs(voice).max(1) > 0.02]; vref = rms(vact)

# music: 0–43 s + 33–60 s with a 3 s crossfade (lands the big finish on the finale), fade out at the end
m = load('audio/music.mp3'); A = m[:43 * SR]; B = m[33 * SR:60 * SR]; xf = 3 * SR
w = np.linspace(0, 1, xf)[:, None]
music = np.concatenate([A[:-xf], A[-xf:] * (1 - w) + B[:xf] * w, B[xf:]])
music = music[:total] if len(music) >= total else np.concatenate([music, np.zeros((total - len(music), 2), np.float32)])
fo = int(1.2 * SR); music[-fo:] *= np.linspace(1, 0, fo)[:, None]
music *= vref / rms(music[: 40 * SR]) * db(-20)
out += music

S = {k: load(f'audio/{k}.mp3') for k in ['whoosh', 'roulette', 'coins', 'laugh', 'scribble', 'chime', 'marble', 'ambience', 'mill']}
def put(name, t, level=-12, dur=None, fade=0.15):
    x = S[name]; x = x[: int(dur * SR)] if dur else x
    x = x * (vref / max(rms(x), 1e-6)) * db(level)
    if fade and len(x) > fade * SR: n = int(fade * SR); x = x.copy(); x[-n:] *= np.linspace(1, 0, n)[:, None]
    i = int(t * SR); j = min(total, i + len(x)); out[i:j] += x[: j - i]
def loop(name, t0, t1, level):
    x = S[name]; n = len(x); xf = int(0.25 * SR); seg = []
    k = int(t0 * SR); w = np.linspace(0, 1, xf)[:, None]
    while k < int(t1 * SR):
        y = x.copy(); y[:xf] *= w; y[-xf:] *= (1 - w)
        y = y * (vref / rms(x)) * db(level); j = min(total, k + n); out[k:j] += y[: j - k]; k += n - xf

F = lambda fr: fr / 30
# beds
loop('ambience', 0.0, F(538), -27); loop('ambience', F(944), F(1354), -27); loop('ambience', F(1421), F(1703), -27); loop('ambience', F(1809), F(1960), -27)
loop('mill', F(539), F(943), -25)
# whooshes on the big camera moves (about 1 in 3 composition changes)
for fr in [76, 539, 944, 1013, 1530, 1846, 1960]: put('whoosh', F(fr) - 0.12, -14)
# roulette ball drops
for fr in [380, 1090, 1222, 1652]: put('roulette', F(fr), -13)
# scribbles
put('scribble', F(352), -18, dur=2.2); put('scribble', F(975), -18, dur=1.6)
# laugh
put('laugh', F(428), -12)
# marbles
for fr in [826, 880, 902]: put('marble', F(fr), -13, dur=1.6)
# chimes on reveals
for fr in [1069, 1578, 1612]: put('chime', F(fr), -14)
# coins
for fr in [222, 262, 1232, 1261, 1288, 1662, 1850, 1964, 1988]: put('coins', F(fr), -12)
# end 0.3 s after the last word
peak = np.abs(out).max(); out /= max(peak, 1e-6) / 0.9
sf.write('audio/mix_raw.wav', out, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-2:LRA=7', '-ar', str(SR), 'audio/mix.wav'], check=True)
print('wrote audio/mix.wav', total / SR, 's')
