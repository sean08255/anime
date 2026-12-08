"""Moving dissolves: python3 dissolve.py tokens  -> prints render tokens; python3 dissolve.py blend <framesdir> <dissolvedir>
For each cut c, frames c..c+7 are blended with the outgoing shot rendered past the cut (cap = c-1)."""
import sys, os
from PIL import Image
CUTS = [26, 50, 79, 303, 345, 389, 580, 638, 749, 772, 980, 1010, 1227, 1302, 1534, 1568, 1605, 1685, 1733, 1817, 1870, 2167, 2244, 2306, 2354, 2420, 2523, 2595, 2639, 2713]; N = 8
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
