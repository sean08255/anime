#!/bin/bash
# Full render in the cloud: 4 parallel workers -> work/frames, then glow + captions + audio -> renders/<name>.mp4
# Usage: ./render_all.sh [name]   (RESUME=1 to keep existing frames)
set -e; cd "$(dirname "$0")"; NAME=${1:-monte-carlo-scratch}; N=2014; W=4; Q="res=1&aa=4"
mkdir -p work/frames renders
for i in $(seq 0 $((W-1))); do a=$((i*N/W)); b=$(( (i+1)*N/W - 1 )); RESUME=1 node render.mjs work/frames "$a-$b" "$Q" > work/render_$i.log 2>&1 & done; wait
ls work/frames | wc -l
RESUME=1 node render.mjs work/dis "$(python3 dissolve.py tokens)" "$Q" > work/render_dis.log 2>&1
python3 dissolve.py blend work/frames work/dis
ffmpeg -v error -y -framerate 30 -i work/frames/f%04d.jpg -i audio/mix.wav -filter_complex "[0:v]format=gbrp,split[a][b];[b]curves=all='0/0 0.5/0 1/1',gblur=sigma=20[g];[a][g]blend=all_mode=screen:all_opacity=0.4,format=yuv420p,ass=work/captions.ass:fontsdir=fonts[v]" -map "[v]" -map 1:a -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -shortest -movflags +faststart renders/$NAME.mp4
echo "done: renders/$NAME.mp4"
