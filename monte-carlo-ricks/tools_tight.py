"""Shrink pauses (below -40 dB for >=0.22 s) to KEEP seconds, cutting only from the middle of each pause."""
import sys, subprocess, re, numpy as np, soundfile as sf, io
src, dst, KEEP = sys.argv[1], sys.argv[2], float(sys.argv[3])
o = subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=noise=-40dB:d=0.22','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','48000','-f','wav','-'],capture_output=True).stdout
y,SR=sf.read(io.BytesIO(raw),dtype='float32')
out=[];pos=0;saved=0;cuts=[]
for a,b in zip(st,en):
    if a<0.05 or b>len(y)/SR-0.05: continue
    g=b-a
    if g<=KEEP: continue
    m=(a+b)/2; c0=m-(g-KEEP)/2; c1=m+(g-KEEP)/2
    out.append(y[pos:int(c0*SR)]); pos=int(c1*SR); saved+=c1-c0; cuts.append([c0,c1])
out.append(y[pos:]); z=np.concatenate(out)
# 10 ms crossfade-free: cuts are inside silence so fine
sf.write(dst,z,SR); print(f"{len(y)/SR:.2f}s -> {len(z)/SR:.2f}s saved {saved:.2f}")
import json; json.dump(cuts, open(dst+'.cuts.json','w'))
