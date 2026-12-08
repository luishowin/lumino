#!/usr/bin/env bash
# Generate iOS launch screens (apple-touch-startup-image) from the Lumino mark.
# Usage: scripts/make-splash.sh  — writes assets/splash/*.png and prints the <link> tags.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets/splash
BG="#0A141C"
# width height css-width css-height ratio
DEVICES="
1320 2868 440 956 3
1206 2622 402 874 3
1290 2796 430 932 3
1179 2556 393 852 3
1284 2778 428 926 3
1170 2532 390 844 3
1125 2436 375 812 3
1242 2688 414 896 3
828 1792 414 896 2
750 1334 375 667 2
1488 2266 744 1133 2
1620 2160 810 1080 2
1640 2360 820 1180 2
1668 2388 834 1194 2
2048 2732 1024 1366 2
"
echo "$DEVICES" | while read -r w h cw ch r; do
  [ -z "$w" ] && continue
  logo=$(( w * 28 / 100 ))
  out="assets/splash/splash-${w}x${h}.png"
  magick -size "${w}x${h}" "xc:${BG}" \( assets/lumino-icon-512.png -filter point -resize "${logo}x${logo}" \) \
    -gravity center -compose over -composite -strip -define png:compression-level=9 PNG8:"$out"
  echo "<link rel=\"apple-touch-startup-image\" href=\"../${out}\" media=\"(device-width: ${cw}px) and (device-height: ${ch}px) and (-webkit-device-pixel-ratio: ${r}) and (orientation: portrait)\">"
done
