#!/bin/bash
# Build one language master with mathematically centered pop animation: ./master.sh ja|en
set -e
L=$1
cd "$(dirname "$0")"
FF=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")
T=../telops
P=../telops/pop

printf "file 'base.mp4'\nfile 'scard_$L.mp4'\n" > full_$L.txt
$FF -hide_banner -v error -y -f concat -safe 0 -i full_$L.txt -c copy full_$L.mp4

# compute all positions (centered pops) in python, emit as shell vars
eval "$(python3 - <<EOF
from PIL import Image
L = "$L"
def dims(p):
    im = Image.open(p); return im.width, im.height
out = {}
# popped telops: (name, anchor_x_or_center, anchor_y)
pops = {
  'hook': ('center', 754),
  'pika': (1250, 110),
  'shu':  (170, 130),
  'pon':  (170, 140),
}
for name, (ax, ay) in pops.items():
    w, h = dims(f'../telops/{L}_{name}.png')
    bw, bh = dims(f'../telops/pop/{L}_{name}_big.png')
    x = (1920 - w)//2 if ax == 'center' else ax
    bx = x - (bw - w)//2
    by = ay - (bh - h)//2
    out[f'{name.upper()}_X'] = x; out[f'{name.upper()}_Y'] = ay
    out[f'{name.upper()}B_X'] = bx; out[f'{name.upper()}B_Y'] = by
w, h = dims(f'../telops/{L}_done.png')
out['DONE_X'] = (1920 - w)//2
for k, v in out.items(): print(f'{k}={v}')
EOF
)"

$FF -hide_banner -v error -y -i full_$L.mp4 \
  -loop 1 -i $P/${L}_hook_big.png -loop 1 -i $T/${L}_hook.png \
  -loop 1 -i $T/${L}_yomi.png -loop 1 -i $T/${L}_wake.png -loop 1 -i $T/${L}_hanko.png \
  -loop 1 -i $P/${L}_pika_big.png -loop 1 -i $T/${L}_pika.png \
  -loop 1 -i $P/${L}_shu_big.png -loop 1 -i $T/${L}_shu.png \
  -loop 1 -i $P/${L}_pon_big.png -loop 1 -i $T/${L}_pon.png \
  -loop 1 -i $T/${L}_done.png -loop 1 -i $T/${L}_ehehe.png \
  -i mixed_audio.wav \
  -filter_complex "
[3:v]format=rgba,fade=t=in:st=4.4:d=0.12:alpha=1,fade=t=out:st=9.75:d=0.15:alpha=1[tagY];
[4:v]format=rgba,fade=t=in:st=6.4:d=0.12:alpha=1,fade=t=out:st=9.75:d=0.15:alpha=1[tagW];
[5:v]format=rgba,fade=t=in:st=7.6:d=0.12:alpha=1,fade=t=out:st=9.75:d=0.15:alpha=1[tagH];
[12:v]format=rgba,fade=t=in:st=16.3:d=0.15:alpha=1,fade=t=out:st=17.2:d=0.2:alpha=1[done];
[13:v]format=rgba,fade=t=in:st=26.3:d=0.15:alpha=1,fade=t=out:st=28.1:d=0.25:alpha=1[ehe];
[0:v][1:v]overlay=$HOOKB_X:$HOOKB_Y:enable='between(t,0.7,0.85)'[v1];
[v1][2:v]overlay=$HOOK_X:$HOOK_Y:enable='between(t,0.85,3.2)'[v2];
[v2][tagY]overlay=380:140:enable='between(t,4.4,9.9)'[v3];
[v3][tagW]overlay=1230:140:enable='between(t,6.4,9.9)'[v4];
[v4][tagH]overlay=800:140:enable='between(t,7.6,9.9)'[v5];
[v5][6:v]overlay=$PIKAB_X:$PIKAB_Y:enable='between(t,11.0,11.15)'[v6];
[v6][7:v]overlay=$PIKA_X:$PIKA_Y:enable='between(t,11.15,12.4)'[v7];
[v7][8:v]overlay=$SHUB_X:$SHUB_Y:enable='between(t,12.6,12.75)'[v8];
[v8][9:v]overlay=$SHU_X:$SHU_Y:enable='between(t,12.75,13.9)'[v9];
[v9][10:v]overlay=$PONB_X:$PONB_Y:enable='between(t,14.3,14.45)'[v10];
[v10][11:v]overlay=$PON_X:$PON_Y:enable='between(t,14.45,15.3)'[v11];
[v11][done]overlay=$DONE_X:830:enable='between(t,16.3,17.4)'[v12];
[v12][ehe]overlay=330:230:enable='between(t,26.3,28.35)'[vout]
" -map "[vout]" -map 14:a -t 31.7 \
  -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -ar 44100 \
  -pix_fmt yuv420p -movflags +faststart paper_storm_ep1_${L}_1080.mp4

$FF -i paper_storm_ep1_${L}_1080.mp4 2>&1 | grep Duration
echo "MASTER $L OK"
