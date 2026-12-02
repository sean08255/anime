import sys, glob
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 10
fs=sorted(glob.glob(d+'/f*.jpg')); ims=[Image.open(f).resize((216,384)) for f in fs]
sh=Image.new('RGB',(216*W,384*((len(ims)+W-1)//W)),'white'); dr=ImageDraw.Draw(sh)
for i,(im,f) in enumerate(zip(ims,fs)): x,y=(i%W)*216,(i//W)*384; sh.paste(im,(x,y)); dr.text((x+5,y+5),f[-8:-4],fill='yellow')
sh.save(out,quality=85); print(out,len(ims))
