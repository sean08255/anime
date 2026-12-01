#!/bin/bash
# Paper Passport Short — one command per pipeline step. Run from anywhere; projects live in the repo root.
#   pps.sh new <name>                 make <repo>/<name>/ from the template (kit + empty data/)
#   pps.sh align <name> <voice.mp3>   ElevenLabs mp3 -> data/narration.wav + line/word timing (no Whisper needed)
#   pps.sh check <name>               load the page, list shots/timing, catch JS errors
#   pps.sh sheet <name>               contact sheet, 1 frame/s -> review/all.jpg   (LOOK AT IT)
#   pps.sh frames <name> "t1,t2,..."  specific frames -> review/fx.jpg            (LOOK AT IT)
#   pps.sh render <name>              cues + sound mix + video (~25 min on CPU) -> renders/<name>.mp4 + youtube/<name>.srt
#   pps.sh clean <name> "t1,t2,..."   full-res frames with NO captions/stickers -> review/clean/ (for the thumbnail)
#   pps.sh thumb <name>               build youtube/<name>-thumb.jpg (+16x9) from <name>/thumb.json
#   pps.sh zip <name> <Country>       package video + thumbnails + srt + upload sheet -> <repo>/PaperPassport-<Country>.zip
set -e -o pipefail
python3 -c 'import numpy, scipy, PIL' 2>/dev/null || pip install -q numpy scipy pillow >/dev/null 2>&1 || true
K="$(cd "$(dirname "$0")/.." && pwd)"; R="$(cd "$K/../../.." && pwd)"
[ -z "$CHROME" ] && for c in /opt/pw-browsers/chromium-*/chrome-linux*/chrome; do [ -x "$c" ] && export CHROME="$c"; done
LOW='&res=0.6&aa=0&shadow=2048'
cmd=$1; N=$2; P="$R/$N"
case "$cmd" in
new)   [ -e "$P" ] && { echo "$P exists"; exit 1; }
       mkdir -p "$P"/{data,renders,review,youtube}; cp -r "$K/template/." "$P/"; echo "created $P — now write script.json, then voice, then src/shots.js";;
align) python3 "$K/scripts/align_voice.py" "$P" "$3";;
check) cd "$P"; SOFTWARE_GL=1 QS="$LOW" timeout 300 node tools/capture.mjs check 2>&1 | tail -25;;
sheet) cd "$P"; SOFTWARE_GL=1 QS="$LOW" timeout 1200 node tools/capture.mjs sheet review/all.jpg 1 10 2>&1 | tail -1;;
frames) cd "$P"; rm -rf review/fx; SOFTWARE_GL=1 QS="$LOW" timeout 600 node tools/capture.mjs frames review/fx "$3" >/dev/null 2>&1
       ffmpeg -v error -y -pattern_type glob -i 'review/fx/*.jpg' -vf scale=360:640,tile=$(ls review/fx | wc -l)x1 review/fx.jpg; echo "$P/review/fx.jpg";;
render) cd "$P"; node tools/capture.mjs cues | tail -1; python3 tools/mix.py . | tail -1
       SOFTWARE_GL=1 QS="$LOW" FPS=24 timeout 3000 node tools/capture.mjs video renders/raw.mp4 2>&1 | tail -c 150; echo
       ffmpeg -v error -y -i renders/raw.mp4 -vf "eq=saturation=1.08:contrast=1.03" -c:v libx264 -crf 18 -preset medium -c:a copy "renders/$N.mp4" && rm renders/raw.mp4
       python3 "$K/scripts/srt.py" "$P" && echo "done: $P/renders/$N.mp4";;
clean) cd "$P"; rm -rf review/clean; SOFTWARE_GL=1 QS='&res=1&aa=4&shadow=4096&clean=1' timeout 900 node tools/capture.mjs frames review/clean "$3" 2>&1 | tail -1; ls review/clean;;
thumb) python3 "$K/scripts/thumb.py" "$P";;
zip)   Z="$R/PaperPassport-$3.zip"; T=$(mktemp -d); mkdir "$T/PaperPassport-$3"
       cp "$P/renders/$N.mp4" "$P"/youtube/* "$T/PaperPassport-$3/"; rm -f "$Z"; (cd "$T" && zip -qr "$Z" "PaperPassport-$3"); rm -rf "$T"; unzip -l "$Z";;
*) sed -n 2,12p "$0";;
esac
