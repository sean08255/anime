"""Write youtube/<name>.srt from data/lines.json (one cue per script line)."""
import json, os, sys
P = sys.argv[1].rstrip('/'); N = os.path.basename(P); os.makedirs(f'{P}/youtube', exist_ok=True)
L = json.load(open(f'{P}/data/lines.json'))['lines']
ts = lambda t: f'{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}'
open(f'{P}/youtube/{N}.srt', 'w').write('\n'.join(f"{i + 1}\n{ts(l['start'])} --> {ts(l['end'])}\n{l['text']}\n" for i, l in enumerate(L)))
print(f'{P}/youtube/{N}.srt')
