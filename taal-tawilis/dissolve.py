"""Moving dissolves: python3 dissolve.py tokens  -> prints render tokens; python3 dissolve.py blend <framesdir> <dissolvedir>
For each cut c, frames c..c+7 are blended with the outgoing shot rendered past the cut (cap = c-1)."""
import sys, os
from PIL import Image
CUTS = [337, 792, 1238, 1450, 1596, 1784, 2052, 2124, 2262, 2350, 2408, 2524, 2595, 2736, 2781, 2870]; N = 8
if sys.argv[1] == 'tokens':
    print(','.join(f'{c + k}:{c - 1}' for c in CUTS for k in range(N)))
else:
    fd, dd = sys.argv[2], sys.argv[3]
    for c in CUTS:
        for k in range(N):
            f = c + k; a = Image.open(f'{dd}/d{f:04d}.jpg').convert('RGB'); b = Image.open(f'{fd}/f{f:04d}.jpg').convert('RGB')
            t = (k + 1) / (N + 1); t = t * t * (3 - 2 * t)
            Image.blend(a, b, t).save(f'{fd}/f{f:04d}.jpg', quality=95)
    print('blended', len(CUTS) * N, 'frames')
