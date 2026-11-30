#!/usr/bin/env bash
# Remove invented third-party company names from the generated photos (keeps the photo otherwise identical).
set -u; cd "$(dirname "$0")"; OUT=../img/maquinas
gen(){ local out=$1 prompt=$2; shift 2
  higgsfield generate create nano_banana_pro --prompt "$prompt" "$@" --aspect_ratio 4:3 --resolution 1k --wait --wait-timeout 15m --json > $out.json 2>&1
  local url; url=$(python -c "import json;d=json.load(open('$out.json'));d=d[0] if isinstance(d,list) else d;print(d.get('result_url') or '')" 2>/dev/null)
  [ -n "$url" ] && curl -sL -o $out.png "$url" && python -c "from PIL import Image;Image.open('$out.png').convert('RGB').resize((1200,900)).save('$out.jpg',quality=84)" && rm -f $out.png $out.json && echo "OK $out" || echo "FAIL $out"; }
CLEAN="Return this exact same photograph, unchanged in every way (same machine, same angle, framing, light and background), except: every sign, board and lettering on the buildings, containers and signposts in the background becomes plain and blank, with no company names, no words and no logos. Keep the brand name and model lettering on the machine itself."
for f in jcb-3cx/1 jcb-3cx/2 volvo-ec220e/1 volvo-ec220e/3 manitou-mt1440/1 manitou-mt1440/2 manitou-mt1440/3 jlg-450aj/1 jlg-450aj/2 bomag-bw120/1 bomag-bw120/3 atlas-qas60/3; do
  cp $OUT/$f.jpg $OUT/$f.orig.jpg
  gen $OUT/$f "$CLEAN" --image-references $OUT/$f.orig.jpg &
done
wait
gen $OUT/jcb-3cx/3 "The exact same machine as in the reference photo (same model, colours and wear), close-up detail of the operator cab and controls seen through the open door, plus the side of the machine. Professional used-equipment dealer photograph on a concrete yard, eucalyptus and pine trees behind, soft overcast daylight, no people, no signs or lettering on any building." --image-references $OUT/jcb-3cx/1.jpg
rm -f $OUT/*/*.orig.jpg $OUT/*/*.json $OUT/*/*.png
