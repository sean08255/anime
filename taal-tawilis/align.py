"""Align script phrases to the voice using pauses (no ASR). Anchors = phrase ends matched to pauses by DP;
word times = piecewise-linear over characters (vowel-weighted). Then mapped through the pause cuts and the tempo change.
Usage: python3 align.py audio/voice.mp3 audio/voice_tight.wav TEMPO"""
import sys, json, re, subprocess, io, numpy as np, soundfile as sf
src, tight, TEMPO = sys.argv[1], sys.argv[2], float(sys.argv[3])
ph = json.load(open('work/phrases.json')); G = json.load(open(tight + '.cuts.json')); gaps, cuts = G['gaps'], G['cuts']
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-f', 'wav', '-'], capture_output=True).stdout
y, SR = sf.read(io.BytesIO(raw), dtype='float32'); n = 320; F = len(y) // n
rms = 20 * np.log10(np.sqrt(np.mean(y[:F * n].reshape(F, n) ** 2, 1)) + 1e-9); loud = np.where(rms > -40)[0]
t0, t1 = loud[0] * 0.02, (loud[-1] + 1) * 0.02
# weights per phrase: vowel count (≈ syllables) + punctuation pauses
SPOKEN = {'1754': 'seventeen fifty four', '2019': 'twenty nineteen'}
syl = lambda s: max(1, len(re.findall(r'[aeiouAEIOU]', ' '.join(SPOKEN.get(re.sub(r'[^0-9]', '', w), w) if re.sub(r'[^0-9]', '', w) else w for w in s.split()))))
W = [syl(p) for p in ph]; cum = np.cumsum(W); tot = cum[-1]
speech = (t1 - t0) - sum(min(b - a, 0.9) for a, b in gaps) * 0.6
B = len(ph) - 1; exp = [t0 + (t1 - t0) * cum[k] / tot for k in range(B)]
# DP over matched pairs: state (k, j) = boundary k sits in gap j. Cost = duration mismatch (log ratio) of the speech
# between consecutive anchors vs the syllable-predicted duration, + skip penalties; long gaps want to be used.
gl = [min(b - a, 1.5) for a, b in gaps]
rate = ((t1 - t0) - sum(b - a for a, b in gaps)) / tot
pts = [(-1, -1, t0)] ; INF = 1e18
best = {(-1, -1): 0.0}; back = {}
for k in range(B + 1):
    for j in list(range(len(gaps))) + ([len(gaps)] if k == B else []):
        if k == B and j != len(gaps): continue
        end_t = gaps[j][0] if j < len(gaps) else t1
        bc, bp = INF, None
        for (pk, pj), pc in best.items():
            if pk >= k or pj >= j: continue
            st = gaps[pj][1] if pj >= 0 else t0
            act = end_t - st
            if act <= 0.05: continue
            wsum = cum[k] - (cum[pk] if pk >= 0 else 0) if k < B else tot - (cum[pk] if pk >= 0 else 0)
            exp_d = wsum * rate + sum(gl[x] for x in range(pj + 1, j)) * 0.5
            c = pc + 4.0 * abs(np.log(act / max(exp_d, 0.05))) + 0.7 * (k - pk - 1) + sum(0.9 * gl[x] + 0.1 for x in range(pj + 1, j)) - (1.2 * gl[j] if j < len(gaps) else 0)
            if c < bc: bc, bp = c, (pk, pj)
        if bp is not None: best[(k, j)] = bc; back[(k, j)] = bp
node = (B, len(gaps)); match = {}
while node != (-1, -1):
    k, j = node
    if k < B: match[k] = gaps[j]
    node = back[node]
# phrase start/end times
starts, ends = [t0] + [None] * B, [None] * B + [t1]
anch = [(0, t0)]  # (cum weight, time)
for kk in range(B):
    if kk in match: a, b = match[kk]; ends[kk] = a; starts[kk + 1] = b
for kk in range(B + 1):  # fill unmatched by interpolation in weight space between known anchors
    pass
known = [(0.0, t0)] + [(float(cum[kk]), (match[kk][0] + match[kk][1]) / 2) for kk in sorted(match)] + [(float(tot), t1)]
kw, kt = zip(*known)
def T(w): return float(np.interp(w, kw, kt))
words = []
for i, p in enumerate(ph):
    w0 = cum[i] - W[i]; ws = p.split(); sy = [syl(x) for x in ws]; acc = 0
    ps = starts[i] if starts[i] is not None else T(w0); pe = ends[i] if ends[i] is not None else T(cum[i])
    if i > 0 and starts[i] is None: ps = T(w0) + 0.05
    if ends[i] is None: pe = T(cum[i]) - 0.05
    for x, s in zip(ws, sy):
        a = ps + (pe - ps) * acc / sum(sy); acc += s; b = ps + (pe - ps) * acc / sum(sy); words.append([x, a, b, i])
def m(t):
    s = 0
    for a, b in cuts:
        if b <= t: s += b - a
        elif a < t: s += t - a
    return (t - s) / TEMPO
out = [[w, round(m(a), 3), round(m(b), 3), i] for w, a, b, i in words]
json.dump(out, open('work/words.json', 'w'), ensure_ascii=False)
print('matched', len(match), 'of', B, 'boundaries; speech', round(t0, 2), '-', round(t1, 2))
for i, p in enumerate(ph):
    ws = [w for w in out if w[3] == i]; print(f"{i:2d} {ws[0][1]:6.2f}-{ws[-1][2]:6.2f} {'*' if i in match else ' '} {p[:60]}")
