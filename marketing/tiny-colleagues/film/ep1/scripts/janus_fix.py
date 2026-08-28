#!/usr/bin/env python3
# Deterministic Janus repair: erase facial features wrongly visible on the
# back of a turning character. Hand-keyframed ellipse + ball-constrained
# color gates + two-pass inpaint (pass 2 removes glint remnants only near
# pass-1 removals, preserving the ball's natural sheen).
import cv2, numpy as np, os, glob

SRC, OUT = 'janus/all', 'janus/fixed'
os.makedirs(OUT, exist_ok=True)

KEYS = {113: (1130, 695), 120: (1160, 695), 129: (1110, 705),
        134: (1125, 685), 139: (1180, 655), 143: (1140, 655)}
RX, RY_UP, RY_DN = 155, 95, 60
FADE = {113: 0.25, 114: 0.5, 115: 0.75, 116: 1.0}
FULL_FROM, LAST = 117, 143

def center(n):
    ks = sorted(KEYS)
    if n <= ks[0]: return KEYS[ks[0]]
    if n >= ks[-1]: return KEYS[ks[-1]]
    for a, b in zip(ks, ks[1:]):
        if a <= n <= b:
            t = (n - a) / (b - a)
            return (KEYS[a][0] + t * (KEYS[b][0] - KEYS[a][0]),
                    KEYS[a][1] + t * (KEYS[b][1] - KEYS[a][1]))

def ball_mask(hsv):
    H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    coral = (((H < 14) | (H > 168)) & (S > 60) & (V > 110)).astype(np.uint8) * 255
    roi = np.zeros_like(coral); roi[550:880, 950:1360] = 255
    m = cv2.bitwise_and(coral, roi)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    if n < 2: return np.zeros_like(m)
    big = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    comp = (lab == big).astype(np.uint8) * 255
    # fill interior holes (eyes/features punch holes in the coral mask)
    ff = comp.copy()
    h, w = comp.shape
    fmask = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(ff, fmask, (0, 0), 255)
    filled = comp | cv2.bitwise_not(ff)
    # erode so inpainting never crosses the silhouette
    return cv2.erode(filled, np.ones((3, 3), np.uint8))

def half_ellipse(shape, cx, cy):
    e = np.zeros(shape, np.uint8)
    cv2.ellipse(e, (int(cx), int(cy)), (RX, RY_UP), 0, 180, 360, 255, -1)  # upper
    cv2.ellipse(e, (int(cx), int(cy)), (RX, RY_DN), 0, 0, 180, 255, -1)    # lower
    return e

def repair(bgr, cx, cy):
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    S, V = hsv[..., 1].astype(int), hsv[..., 2].astype(int)
    ball = ball_mask(hsv)
    ell = cv2.bitwise_and(half_ellipse(bgr.shape[:2], cx, cy), ball)
    # features: dark (lashes/iris/mouth) + oversaturated blush marks
    m1 = ((((V < 150) | (S > 155)).astype(np.uint8)) * 255)
    m1 = cv2.bitwise_and(m1, ell)
    m1 = cv2.morphologyEx(m1, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    # bright eye-white/glint pixels, only near dark features
    mw = (((V > 150) & (S < 80)).astype(np.uint8) * 255)
    mw = cv2.bitwise_and(mw, cv2.dilate(m1, np.ones((31, 31), np.uint8)))
    m = cv2.bitwise_or(m1, cv2.bitwise_and(mw, ell))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    m = cv2.bitwise_and(m, ell)
    # normalized-convolution fill: rebuild masked pixels from the ball's own
    # unmasked surface only — background can never bleed in
    valid = ((ball > 0) & (m == 0)).astype(np.float32)
    img = bgr.astype(np.float32)
    num = cv2.GaussianBlur(img * valid[..., None], (0, 0), 25)
    den = cv2.GaussianBlur(valid, (0, 0), 25)
    fill = num / np.maximum(den, 1e-4)[..., None]
    alpha = cv2.GaussianBlur((m > 0).astype(np.float32), (0, 0), 5)[..., None]
    out = img * (1 - alpha) + fill * alpha
    return np.clip(out, 0, 255).astype(np.uint8)

changed = 0
for f in sorted(glob.glob(f'{SRC}/a_*.png')):
    n = int(os.path.basename(f)[2:5])
    bgr = cv2.imread(f)
    if 113 <= n <= LAST:
        cx, cy = center(n)
        fixed = repair(bgr, cx, cy)
        a = FADE.get(n, 1.0)
        outimg = cv2.addWeighted(fixed, a, bgr, 1 - a, 0)
        changed += 1
    else:
        outimg = bgr
    cv2.imwrite(f'{OUT}/{os.path.basename(f)}', outimg)
print('frames written, repaired:', changed)
