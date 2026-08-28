#!/usr/bin/env python3
"""Gate G1c — motion cadence check.

Generated video sometimes ships with baked-in duplicate frames (rendered at
an effective ~18fps and padded to 24fps), which reads as micro-stutter and
becomes glaring at any edit point. This scan decodes a clip and reports
consecutive near-duplicate frames; an adopted take must be ~0%.

  python3 cadence_check.py <video> [start_s] [dur_s]

Exit 1 if more than 5% of consecutive frame pairs are near-duplicates.
"""
import glob, os, shutil, subprocess, sys
import numpy as np
from PIL import Image

FF = subprocess.run(['python3', '-c',
                     'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'],
                    capture_output=True, text=True).stdout.strip()

def scan(video, ss=0.0, dur=None):
    d = '/tmp/cadence_scan'
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    cmd = [FF, '-v', 'error', '-y', '-ss', str(ss)]
    if dur: cmd += ['-t', str(dur)]
    cmd += ['-i', video, f'{d}/x_%04d.png']
    subprocess.run(cmd, check=True)
    files = sorted(glob.glob(f'{d}/x_*.png'))
    prev, dups, pairs, runs = None, 0, 0, []
    for i, f in enumerate(files):
        a = np.asarray(Image.open(f).convert('L'), dtype=np.int16)
        if prev is not None:
            pairs += 1
            if float(np.abs(a - prev).mean()) < 0.5:
                dups += 1; runs.append(i)
        prev = a
    return dups, pairs, runs

if __name__ == '__main__':
    video = sys.argv[1]
    ss = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
    dur = float(sys.argv[3]) if len(sys.argv) > 3 else None
    dups, pairs, runs = scan(video, ss, dur)
    pct = 100.0 * dups / max(pairs, 1)
    print(f'{video}: {dups}/{pairs} consecutive near-duplicate frame pairs ({pct:.1f}%)')
    if runs[:12]:
        print('first duplicate frame indices:', runs[:12])
    print('CADENCE ' + ('FAILED — reject this take' if pct > 5.0 else 'OK'))
    sys.exit(1 if pct > 5.0 else 0)
