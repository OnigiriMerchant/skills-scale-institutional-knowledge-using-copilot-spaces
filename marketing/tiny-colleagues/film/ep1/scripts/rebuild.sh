#!/bin/bash
# Rebuild the Ep1 master from library segments: ./rebuild.sh ja|en
# Requires: python3 + imageio-ffmpeg + Pillow; run from this directory.
set -e
L=${1:-ja}
cd "$(dirname "$0")"
FF=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")
S=../segments
A=../../../audio

# 1) montage ∿ collab cross-dissolve (0.7s at montage-local 8.0s)
$FF -hide_banner -v error -y -i $S/s3n.mp4 -i $S/s4n.mp4 -filter_complex \
  "[0:v][1:v]xfade=transition=fade:duration=0.7:offset=8.0[v];[0:a][1:a]acrossfade=d=0.7[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 160k -ar 44100 s34.mp4

# 2) stage segments + the sound-design layer where mix.sh/master.sh expect them.
#    The shipped designed_layer_v2.wav is the approved mix; to re-derive it
#    (e.g. after retiming), run: python3 ../../../audio/design_v2.py
for f in s1 s2 s5 sblack scard_ja scard_en; do cp -f $S/$f.mp4 .; done
mkdir -p ../audio && cp -f $A/designed_layer_v2.wav ../audio/designed_layer_v2.wav

# 3) base + mix + master
bash mix.sh
bash master.sh $L
echo "Rebuilt paper_storm_ep1_${L}_1080.mp4"
