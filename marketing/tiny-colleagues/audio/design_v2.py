#!/usr/bin/env python3
# Rebuild the designed SFX+music layer for the 31.7s cut, matching the old
# layer's per-event levels via a measure/correct second pass.
import subprocess, re, os, json

os.chdir(os.path.dirname(os.path.abspath(__file__)))
FF = subprocess.run(['python3','-c','import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'],
                    capture_output=True, text=True).stdout.strip()
TOTAL = 31.7
MUSIC_FADE_ST, MUSIC_FADE_D = 28.2, 0.3

# name -> (file, old_time_s, new_time_s)
EVENTS = [
    ('whoosh1', 'sfx_whoosh.mp3', 3.35, 3.35),
    ('gacha',   'sfx_gacha.mp3',  4.70, 4.00),
    ('sparkle1','sfx_sparkle.mp3',8.60, 8.60),
    ('scan',    'sfx_scan.mp3',  10.60,10.60),
    ('whoosh2', 'sfx_whoosh.mp3',12.30,12.30),
    ('stamps',  'sfx_stamps.mp3',14.00,14.00),
    ('whoosh3', 'sfx_whoosh.mp3',16.10,16.10),
    ('sparkle2','sfx_sparkle.mp3',18.10,18.60),
    ('pon',     'sfx_pon.mp3',   23.80,24.80),
    ('taiko',   'sfx_taiko.mp3', 27.30,28.30),  # measured at +0.2s: music fade pollutes the first 0.2s
    ('twinkle', 'sfx_twinkle.mp3',27.85,28.85),
]

MEAS_OFS = {'taiko': 0.2}

def peak(path, ss, t):
    r = subprocess.run([FF,'-v','info','-ss',str(ss),'-t',str(t),'-i',path,
                        '-af','volumedetect','-f','null','-'],
                       capture_output=True, text=True)
    m = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
    return float(m.group(1)) if m else None

def build(out, gains, music_gain):
    inputs = ['-i','music_bed.mp3']
    fc = [f"[0:a]volume={music_gain:.4f},afade=t=out:st={MUSIC_FADE_ST}:d={MUSIC_FADE_D},"
          f"apad=whole_dur={TOTAL},atrim=0:{TOTAL}[m]"]
    mix = '[m]'
    for i,(name,f,_,nt) in enumerate(EVENTS, start=1):
        inputs += ['-i', f]
        d = int(nt*1000)
        fc.append(f"[{i}:a]volume={gains[name]:.4f},adelay={d}|{d},"
                  f"apad=whole_dur={TOTAL},atrim=0:{TOTAL}[e{i}]")
        mix += f'[e{i}]'
    fc.append(f"{mix}amix=inputs={len(EVENTS)+1}:normalize=0[out]")
    cmd = [FF,'-hide_banner','-v','error','-y'] + inputs + \
          ['-filter_complex',';'.join(fc),'-map','[out]',
           '-ar','44100','-ac','2','-c:a','pcm_s16le','-t',str(TOTAL), out]
    subprocess.run(cmd, check=True)

# pass 1: unity gains
g = {name: 1.0 for name,_,_,_ in EVENTS}
build('designed_layer_v2_p1.wav', g, 1.0)

# music reference: same absolute music-only window in old and new layers
old_music = peak('designed_layer_ep1_ref.wav', 20.5, 3.0)
new_music = peak('designed_layer_v2_p1.wav', 20.5, 3.0)
music_gain = 10 ** ((old_music - new_music) / 20)
print(f'music: old {old_music} new {new_music} gain {music_gain:.3f}')

corr = {}
for name, f, ot, nt in EVENTS:
    op = peak('designed_layer_ep1_ref.wav', ot + MEAS_OFS.get(name,0), 0.5)
    np_ = peak('designed_layer_v2_p1.wav', nt + MEAS_OFS.get(name,0), 0.5)
    corr[name] = 10 ** ((op - np_) / 20)
    print(f'{name}: old {op} new {np_} gain {corr[name]:.3f}')

# pass 2+: corrected gains, iterating until every event window is within 1 dB
targets = {name: peak('designed_layer_ep1_ref.wav', ot + MEAS_OFS.get(name,0), 0.5) for name, f, ot, nt in EVENTS}
for it in range(3):
    build('designed_layer_v2.wav', corr, music_gain)
    print(f'--- verify (iteration {it+1}) ---')
    print('music', peak('designed_layer_v2.wav', 20.5, 3.0), 'target', old_music)
    worst = 0.0
    for name, f, ot, nt in EVENTS:
        got = peak('designed_layer_v2.wav', nt + MEAS_OFS.get(name,0), 0.5)
        off = got - targets[name]
        print(name, got, 'target', targets[name], f'off {off:+.1f}')
        if abs(off) > 1.0:
            corr[name] *= 10 ** (-off / 20)
        worst = max(worst, abs(off))
    if worst <= 1.0:
        break
r = subprocess.run([FF,'-i','designed_layer_v2.wav'], capture_output=True, text=True)
print([l for l in r.stderr.splitlines() if 'Duration' in l])
