#!/usr/bin/env python3
"""Deck-parity gate (G8): every deck image must be re-derived when its
canonical source changes.

img/manifest.json maps each deck image to the canonical asset(s) it was
derived from or must stay visually consistent with, plus the sha256 of each
source at derivation time. This script recomputes the hashes:

  python3 check_parity.py            # report OK / STALE / UNMAPPED, exit 1 on failure
  python3 check_parity.py --update   # after refreshing deck images, re-record hashes

STALE means a canonical asset changed after the deck image was derived —
regenerate that deck image (and rebuild the deck), then run --update.
"""
import hashlib, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)  # marketing/tiny-colleagues
MANIFEST = os.path.join(HERE, 'img', 'manifest.json')

def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def main():
    update = '--update' in sys.argv
    man = json.load(open(MANIFEST))
    failed = False
    for img, entry in sorted(man.items()):
        img_path = os.path.join(HERE, 'img', img)
        if not os.path.exists(img_path):
            print(f'MISSING  {img} (listed in manifest, not on disk)')
            failed = True
            continue
        for src, recorded in entry['sources'].items():
            src_path = os.path.join(ROOT, src)
            if not os.path.exists(src_path):
                print(f'NO-SRC   {img}: source {src} not found')
                failed = True
                continue
            cur = sha(src_path)
            if update:
                entry['sources'][src] = cur
            if cur != recorded:
                if update:
                    print(f'UPDATED  {img} <- {src}')
                else:
                    print(f'STALE    {img}: {src} changed since derivation — regenerate this deck image')
                    failed = True
            else:
                print(f'OK       {img} <- {src}')
    unmapped = [f for f in sorted(os.listdir(os.path.join(HERE, 'img')))
                if f.lower().endswith(('.jpg', '.png')) and f not in man]
    for f in unmapped:
        print(f'UNMAPPED {f}: add it to img/manifest.json with its canonical source')
        failed = True
    if update:
        json.dump(man, open(MANIFEST, 'w'), indent=2, ensure_ascii=False)
        print('manifest updated')
        return 0
    print('PARITY ' + ('FAILED' if failed else 'OK'))
    return 1 if failed else 0

if __name__ == '__main__':
    sys.exit(main())
