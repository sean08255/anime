"""Shrink pauses without touching words: RMS (20 ms windows) below THR dB for >= MIN s counts as a pause;
each pause is shortened to KEEP s by cutting from its middle (a 90 ms guard stays next to every word).
Usage: python3 tools_tight.py in.mp3 out.wav KEEP [THR=-40] [MIN=0.3]   -> also writes out.wav.cuts.json"""
import sys, subprocess, io, json, numpy as np, soundfile as sf
src, dst, KEEP = sys.argv[1], sys.argv[2], float(sys.argv[3]); THR = float(sys.argv[4]) if len(sys.argv) > 4 else -40; MIN = float(sys.argv[5]) if len(sys.argv) > 5 else 0.3
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '48000', '-f', 'wav', '-'], capture_output=True).stdout
y, SR = sf.read(io.BytesIO(raw), dtype='float32'); n = int(0.02 * SR); F = len(y) // n
rms = 20 * np.log10(np.sqrt(np.mean(y[:F * n].reshape(F, n) ** 2, 1)) + 1e-9); quiet = rms < THR
gaps = []; i = 0
while i < F:
    if quiet[i]:
        j = i
        while j < F and quiet[j]: j += 1
        a, b = i * 0.02, j * 0.02
        if b - a >= MIN and a > 0.05 and b < len(y) / SR - 0.05: gaps.append((a, b))
        i = j
    else: i += 1
out, pos, cuts = [], 0, []
for a, b in gaps:
    a2, b2 = a + 0.09, b - 0.09
    if b2 - a2 <= KEEP: continue
    m = (a2 + b2) / 2; c0, c1 = m - (b2 - a2 - KEEP) / 2, m + (b2 - a2 - KEEP) / 2
    out.append(y[pos:int(c0 * SR)]); pos = int(c1 * SR); cuts.append([c0, c1])
out.append(y[pos:]); z = np.concatenate(out); sf.write(dst, z, SR)
json.dump({'cuts': cuts, 'gaps': gaps}, open(dst + '.cuts.json', 'w'))
print(f"{len(y)/SR:.2f}s -> {len(z)/SR:.2f}s, {len(gaps)} pauses, {len(cuts)} shortened")
