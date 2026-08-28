#!/bin/bash
# Rebuild base.mp4 (28.7s picture+ambience) and mixed_audio.wav (31.7s full mix)
set -e
cd "$(dirname "$0")"
FF=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")

printf "file 's1.mp4'\nfile 's2.mp4'\nfile 's34.mp4'\nfile 's5.mp4'\nfile 'sblack.mp4'\n" > base.txt
$FF -hide_banner -v error -y -f concat -safe 0 -i base.txt -c copy base.mp4

$FF -hide_banner -v error -y -i base.mp4 -i ../audio/designed_layer_v2.wav -filter_complex "
[0:a]apad=whole_dur=31.7,atrim=0:31.7[amb];
[amb][1:a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[out]
" -map "[out]" -ar 44100 -ac 2 -c:a pcm_s16le mixed_audio.wav

$FF -i base.mp4 2>&1 | grep Duration
$FF -i mixed_audio.wav 2>&1 | grep Duration
echo "MIX OK"
