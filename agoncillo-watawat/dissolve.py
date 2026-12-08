"""Moving dissolves: python3 dissolve.py tokens  -> prints render tokens; python3 dissolve.py blend <framesdir> <dissolvedir>
For each cut c, frames c..c+7 are blended with the outgoing shot rendered past the cut (cap = c-1)."""
import sys, os
from PIL import Image
CUTS = [42,90,160,205,266,298,359,421,497,519,562,590,655,687,733,771,797,862,917,961,997,1045,1074,1141,1179,1232,1267,1289,1326,1364,1397,1437,1467,1512,1561,1611,1660,1678,1740,1792,1859,1898,1928,1971,2010,2042,2073,2117,2189,2255,2316,2369,2415,2443,2487,2532]; N = 8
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
