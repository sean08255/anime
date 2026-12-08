"""Forced alignment of the Tagalog script to the voiceover with pocketsphinx (English acoustic model + Tagalog
letter-to-phoneme rules). Usage: python3 align_ps.py audio/voice_v4.mp3 -> work/words_raw.json [word, start, end, phrase]"""
import sys, json, re, subprocess, os
from pocketsphinx import Decoder, get_model_path
src = sys.argv[1]
ph = json.load(open('work/phrases.json'))
V = {'a': 'AA', 'e': 'EH', 'i': 'IY', 'o': 'OW', 'u': 'UW'}
C = {'ñ': 'N Y', 'b': 'B', 'c': 'K', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'HH', 'j': 'JH', 'k': 'K', 'l': 'L', 'm': 'M', 'n': 'N', 'p': 'P', 'q': 'K', 'r': 'R', 's': 'S', 't': 'T', 'v': 'V', 'w': 'W', 'x': 'K S', 'y': 'Y', 'z': 'Z'}
def g2p(w):
    w = w.lower().replace("'", '').replace('-', '')
    if w == 'mga': return 'M AH NG AA'
    out, i = [], 0
    while i < len(w):
        c = w[i]
        if w[i:i + 2] == 'ng': out.append('NG'); i += 2; continue
        if c in V: out.append(V[c])
        elif c in C: out.append(C[c])
        i += 1
    return ' '.join(out)
SPECIAL = {'1700s': ['S EH V AH N T IY N HH AH N D R AH D Z', 'L AA B IY M P IY T OW NG D AA AA N'],
           '1887': ['EY T IY N EY T IY S EH V AH N', 'L AA B IY NG W AA L OW NG D AA AA N W AA L UW M P UW T P IY T OW'],
           '1889': ['EY T IY N EY T IY N AY N', 'L AA B IY NG W AA L OW NG D AA AA N W AA L UW M P UW T S IY AA M'],
           '1891': ['EY T IY N N AY N T IY W AH N', 'L AA B IY NG W AA L OW NG D AA AA N S IY AA M N AA P UW T IY S AA'],
           'villa': ['V IY L AH', 'B IY L Y AA', 'V IY L Y AA'], 'java': ['JH AA V AA', 'HH AA B AA', 'JH AA B AA'], 'ceylon': ['S EY L AA N', 'S IY L OW N', 'S EH L OW N'],
           'europa': ['Y UW R OW P AA', 'EH Y UW R OW P AA'], '1754': ['S EH V AH N T IY N F IH F T IY F AO R', 'L AA B IH M P IY T OW NG D AA AA N L IY M AA M P UW T AA P AA T'],
           '2019': ['T W EH N T IY N AY N T IY N', 'D AA L AA W AA NG L IY B OW T L AA B IY N S IY AA M'],
           'endangered': ['EH N D EY N JH ER D', 'EH N D AA N JH EH R D']}
key = lambda w: re.sub(r"[^a-z0-9'\-]", '', w.lower()).replace("'", '').replace('-', '')
tokens = []  # (display word, dict key, phrase)
for i, p in enumerate(ph):
    for w in p.split():
        k = key(w)
        if k: tokens.append((w, k, i))
dic = {}
for _, k, _ in tokens:
    if k in SPECIAL: dic[k] = SPECIAL[k]
    else: dic[k] = [g2p(k)]
with open('work/tl.dict', 'w') as f:
    for k, prons in dic.items():
        for j, p in enumerate(prons): f.write(f"{k if j == 0 else f'{k}({j + 1})'} {p}\n")
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
mp = get_model_path()
d = Decoder(hmm=os.path.join(mp, 'en-us', 'en-us'), dict='work/tl.dict', lm=None, samprate=16000, loglevel='ERROR', beam=1e-120, wbeam=1e-100, pbeam=1e-120, maxhmmpf=-1)
d.set_align_text(' '.join(k for _, k, _ in tokens))
d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
segs = [(s.word, s.start_frame / 100, (s.end_frame + 1) / 100, s.ascore) for s in d.seg()]
words = [s for s in segs if s[0] not in ('<s>', '</s>', '<sil>', '[NOISE]')]
print('aligned', len(words), 'of', len(tokens))
out = []
for (disp, k, pi), (w, a, b, sc) in zip(tokens, words):
    out.append([disp, round(a, 3), round(b, 3), pi])
if len(out) < len(tokens):  # words the aligner dropped at the very end: share the remaining audio
    t0 = out[-1][2] if out else 0; dur = len(raw) / 32000; rest = tokens[len(out):]; step = max(0.2, (dur - t0) / len(rest))
    for j, (disp, k, pi) in enumerate(rest): out.append([disp, round(t0 + j * step, 3), round(min(dur, t0 + (j + 1) * step), 3), pi])
json.dump(out, open('work/words_raw.json', 'w'), ensure_ascii=False)
for i, p in enumerate(ph):
    ws = [w for w in out if w[3] == i]
    if ws: print(f"{i:2d} {ws[0][1]:7.2f}-{ws[-1][2]:7.2f}  {p[:60]}")
