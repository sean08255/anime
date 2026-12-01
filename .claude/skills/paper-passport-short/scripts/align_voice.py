"""Align one ElevenLabs narration mp3 to script.json lines (no Whisper needed).
Usage: python3 align_voice.py <project_dir> <voice.mp3>
Finds the pauses (ffmpeg silencedetect), picks the N-1 pauses that best match where each line should end
(by character count), writes data/narration.wav (with lead/outro padding), data/lines.json and data/words.json.
Always eyeball the printed line times against the audio afterwards."""
import json, re, subprocess, sys
P, MP3 = sys.argv[1], sys.argv[2]
S = json.load(open(f'{P}/script.json')); lines = [l['text'] for l in S['lines']]
lead = S.get('lead', 0.15); outro = S.get('outro', 1.0)
def detect(th, d):
    o = subprocess.run(['ffmpeg', '-i', MP3, '-af', f'silencedetect=noise={th}dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)]
    return list(zip(st, en))
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', MP3], capture_output=True, text=True).stdout)
sil = detect(-35, 0.15)
head = sil[0][1] if sil and sil[0][0] < 0.05 else 0.03
tail = sil[-1][0] if sil and sil[-1][1] >= dur - 0.05 else dur
gaps = [(a, b) for a, b in sil if a > head + 0.3 and b < tail - 0.3]
n = len(lines)
if len(gaps) < n - 1: sys.exit(f'only {len(gaps)} pauses found for {n} lines — generate the voice with clearer sentence breaks')
# expected boundary times by cumulative characters
chars = [len(t) for t in lines]; tot = sum(chars); span = tail - head
exp = [head + span * sum(chars[:i + 1]) / tot for i in range(n - 1)]
# DP: choose n-1 increasing gaps minimising distance to expected boundaries, favouring longer pauses
INF = 1e9; G = len(gaps); best = [[INF] * (G + 1) for _ in range(n)]; prev = [[-1] * (G + 1) for _ in range(n)]
for j in range(G): best[0][j] = abs((gaps[j][0] + gaps[j][1]) / 2 - exp[0]) - 8.0 * (gaps[j][1] - gaps[j][0]) if n > 1 else 0
for i in range(1, n - 1):
    for j in range(G):
        c = abs((gaps[j][0] + gaps[j][1]) / 2 - exp[i]) - 8.0 * (gaps[j][1] - gaps[j][0])
        for k in range(j):
            if best[i - 1][k] + c < best[i][j]: best[i][j] = best[i - 1][k] + c; prev[i][j] = k
pick = []
if n > 1:
    j = min(range(G), key=lambda j: best[n - 2][j]); i = n - 2
    while i >= 0: pick.append(j); j = prev[i][j]; i -= 1
    pick.reverse()
bounds = [head] + [x for j in pick for x in gaps[j]] + [tail]
spans = [(bounds[2 * i], bounds[2 * i + 1]) for i in range(n)]
total = tail + lead + outro
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', MP3, '-af', f'adelay={int(lead*1000)}|{int(lead*1000)},apad=whole_dur={total}', '-ac', '1', '-ar', '24000', f'{P}/data/narration.wav'], check=True)
L = {'duration': round(total, 2), 'voice': S.get('voice', 'elevenlabs'), 'speed': S.get('speed', 1), 'lines': [{'i': i, 'text': t, 'start': round(a + lead, 3), 'end': round(b + lead, 3)} for i, (t, (a, b)) in enumerate(zip(lines, spans))]}
json.dump(L, open(f'{P}/data/lines.json', 'w'), indent=1)
# words: spread inside each line by character length
W = []
for ln in L['lines']:
    ws = ln['text'].split(); wt = [len(re.sub(r'[^A-Za-z0-9]', '', w)) + 2 for w in ws]; t0 = ln['start']; k = (ln['end'] - ln['start']) / sum(wt)
    for w, x in zip(ws, wt): W.append({'w': w, 'line': ln['i'], 's': round(t0, 3), 'e': round(t0 + x * k, 3)}); t0 += x * k
json.dump(W, open(f'{P}/data/words.json', 'w'), indent=1)
open(f'{P}/data/words.txt', 'w').write('\n'.join(f"{w['s']:6.2f}-{w['e']:6.2f}  {w['w']}" for w in W))
for ln in L['lines']: print(f"{ln['i']:2d} {ln['start']:6.2f}-{ln['end']:6.2f}  {ln['text']}")
print(f'total {total:.2f}s')
