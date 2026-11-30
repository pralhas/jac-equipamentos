#!/usr/bin/env bash
# Demo photos of the used machines (Nano Banana Pro). Phase "main": one 3/4 dealer shot per machine.
# Phase "extra": two more angles using the main shot as reference so the gallery shows the same machine.
set -u; cd "$(dirname "$0")"; OUT=../img/maquinas
SET="Professional used-equipment dealer photograph, parked on the concrete yard of a Portuguese transport company, eucalyptus and pine trees in the background, soft overcast daylight, realistic signs of normal use (light dust, small scratches) but well maintained, whole machine in frame, no people, no added text or watermark, sharp, natural colours."
declare -A M=(
 [kubota-kx057]="a Kubota KX057-4 mini excavator, orange cab and arm, rubber tracks"
 [jcb-3cx]="a JCB 3CX backhoe loader, yellow, front loader bucket and rear backhoe arm"
 [cat-d6n]="a Caterpillar D6N crawler bulldozer, yellow, front blade and rear ripper"
 [volvo-ec220e]="a Volvo EC220E 22-tonne crawler excavator, yellow and grey"
 [manitou-mt1440]="a Manitou MT 1440 telehandler, red, with pallet forks, boom lowered"
 [jlg-450aj]="a JLG 450AJ articulating boom lift, orange and grey, boom stowed"
 [bomag-bw120]="a Bomag BW 120 AD tandem vibratory roller, yellow"
 [atlas-qas60]="an Atlas Copco QAS 60 mobile diesel generator on a two-wheel road trailer, yellow canopy"
)
gen(){ local out=$1 prompt=$2; shift 2
  higgsfield generate create nano_banana_pro --prompt "$prompt" "$@" --aspect_ratio 4:3 --resolution 1k --wait --wait-timeout 15m --json > $out.json 2>&1
  local url; url=$(python -c "import json;d=json.load(open('$out.json'));d=d[0] if isinstance(d,list) else d;print(d.get('result_url') or '')" 2>/dev/null)
  [ -n "$url" ] && curl -sL -o $out.png "$url" && python -c "from PIL import Image;Image.open('$out.png').convert('RGB').resize((1200,900)).save('$out.jpg',quality=84)" && echo "OK $out" || echo "FAIL $out"; }
for id in "${!M[@]}"; do mkdir -p $OUT/$id; done
if [ "$1" = main ]; then
  for id in "${!M[@]}"; do gen $OUT/$id/1 "Three-quarter front view of ${M[$id]}. $SET" & done; wait
elif [ "$1" = extra ]; then
  for id in "${!M[@]}"; do
    gen $OUT/$id/2 "The exact same machine as in the reference photo (same model, colours, wear and yard), now photographed from the rear three-quarter side. $SET" --image-references $OUT/$id/1.jpg &
    gen $OUT/$id/3 "The exact same machine as in the reference photo (same model, colours and wear), close-up detail of the operator cab and controls seen through the open door, plus the side of the machine. $SET" --image-references $OUT/$id/1.jpg &
  done; wait
fi
rm -f $OUT/*/*.png $OUT/*/*.json
