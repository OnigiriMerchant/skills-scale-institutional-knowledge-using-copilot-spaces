# Production pipeline & QA gates

Everything Episode 1 taught us, written down so Episodes 2–3 (and any future
asset) start at this quality bar instead of re-learning it. The bar is
**Pixar-worthy**: character identity never drifts, physics never glitches,
cuts follow film grammar, text never wobbles, audio is mixed to broadcast
loudness.

## 0. Golden rules

1. **Root-cause lives in the still.** Every video defect we shipped or caught
   (off-model robots, sparkle freckles, wheels clipping through the gacha
   capsule) was already present in the start image the animation was generated
   from. Fix the keyframe, not the clip. Never animate a still that hasn't
   passed the still-level gates below.
2. **Never re-roll what's approved — upscale or edit it.** When a take is
   loved (the 720p montage camera, the 720p gag), Topaz-upscale that exact
   take to 1080p instead of re-rolling and hoping. Re-rolls are for defects,
   and a re-roll is adopted only if it beats the incumbent on *every* gate.
3. **One canonical identity source.** `characters/lineup.png` (+
   `hanko_sheet.png` for the stamp spec) is the single source of truth. Every
   scene still is generated with it as an image reference, and every QA
   comparison is against it — not against a previous scene.
4. **Gate everything, with frames.** No asset is "done" because it looks fine
   in motion. Extract frames and look. Every gate below produces a contact
   sheet that a human can audit.

## 1. Asset flow

```
character sheet ──► lineup (canon)
                       │ image_reference
                       ▼
             scene keyframe (nano_banana edit)
                       │  gates S1–S3
                       ▼
             animate (seedance, 1080p, 10s)
                       │  gates G1–G2, per-clip
                       ▼
             edit segments (ffmpeg, uniform encode)
                       │  gates G3–G7, per-master
                       ▼
                 delivered master
```

## 2. Still-level gates (before ANY animation)

- **S1 Identity**: zoom-crop every character; compare against lineup point by
  point (eye count/shape, body shape, colors, props — 読み丸's single lens eye,
  わけじろう's plain face + funnel-tip arms + wheels, はん子's heart antenna +
  stamp at 1.2× its height, のどか's clean skin, black low bun, mint cardigan).
- **S2 Physics**: nothing interpenetrates (wheels inside capsule shells, feet
  contact surfaces, held props actually gripped). Solid objects never poke
  through other solids.
- **S3 World**: no brand logos, no garbled text, props consistent with the
  scene's location sheet.

## 3. Clip-level gates (per generated video)

- **G1 Identity sweep**: extract frames every 0.5s for the full clip; verify
  every character stays on-model in every frame (generative video morphs
  DURING actions — emergence/unfolding beats are the highest risk).
- **G1c Motion cadence (automated)**: generated clips sometimes ship with
  baked-in duplicate frames (rendered at effective ~18fps, padded to 24) —
  invisible until an edit point exposes the cadence break as stutter. Run
  `scripts/cadence_check.py <clip>` on EVERY take before adoption; an
  adopted take must be ~0% consecutive near-duplicates (near-static holds
  can flag benignly — read the indices). The original collab take failed
  this at ~25% and had to be re-rolled; all other Ep1 takes pass at 0%.
- **G1b Rotation / Janus check**: 0.5s sampling is NOT enough for turns.
  Whenever a character rotates more than ~90° in a take, review EVERY frame
  of the turn span. Named failure: facial features (eyes, lashes, mouth,
  blush) staying camera-locked and appearing on the BACK of the head/body
  ("back-eyes" — shipped once on はん子, caught by the user at Ep1 ~00:23).
- **G2 Physics & contact**: same sweep, different lens — interpenetration,
  floating contacts, props vanishing mid-scene (the stamp must stay in はん子's
  possession unless the action says otherwise), fine-step (0.08s) any
  transition moment (e.g. capsule → bubble pop).
- **Fixing a defect inside an approved take — the quality bar is
  uncompromised** (standing directive from the project owner, 2026-08-28:
  no patched-pixel "surgical" fixes, ever). Every frame that ships must be
  real production footage, indistinguishable from a first-pass render. Two
  acceptable paths only:
  1. **Editorial.** Remove the defective span entirely with real footage:
     trim the out-point, or a **match-cut on action** using clean footage
     elsewhere in the SAME take (Ep1 shipped this — the Janus turn was
     replaced by cutting from "stamp airborne" to the take's later "stamp
     caught, facing camera" beat: zero fabricated pixels, same segment
     duration, no timeline or audio ripple, and a better story beat).
     Survey the take's unused footage before anything else.
  2. **Regenerate at the source.** Fix the keyframe, re-animate with
     strengthened prompt locks (e.g. anti-Janus: "when a character faces
     away, the back of its head/body is plain — its face is never visible
     from behind"), and adopt only after full gated QA vs the incumbent.
  Pixel inpainting/cloning on footage is NOT on this ladder. It was tried
  twice on the back-eyes defect and rejected both times — blur fills smear
  on textured surfaces in motion, and clone tools have no clean donor on
  moving geometry. Do not propose it.

## 4. Master-level gates (per edit/master)

- **G3 Junctions**: ±2 frames at every cut. No mid-blink in-points, no
  end-of-clip camera lurch, dissolves start/end where planned.
- **G4 Telops**: frame every telop at start/mid/end in BOTH languages.
  Unified sizes (onomatopoeia 72pt), mathematically centered pop (112% for
  ~4 frames, computed from PIL image dims — never hand-positioned), name tags
  fire on the actual landing beats.
- **G5 Motion/camera**: hard cuts into gags; dissolve ONLY for time passage
  (night→dawn = 0.7s xfade); check upscaled takes for artifacts.
- **G6 Environment continuity**: props/lighting stable within a scene and
  coherent across scenes. Ep1 accepted risk: the desk lamp drifts position
  slightly between shots (same-room read holds). Mitigation for Ep2+:
  generate a per-location environment reference sheet and pass it as an
  additional image reference for every keyframe in that location.
- **G7 Audio**: two-pass gain-matching against the approved mix (see
  `audio/design_v2.py` — measure per-event peaks, correct, verify
  within 1 dB; beware measurement windows polluted by music fades). Final
  loudnorm I=-14:TP=-1.5:LRA=9. volumedetect sanity: overall mean ≈ −17 dB,
  peak < −1 dB, end-card window quiet.
- **G8 Deck parity (auto-checked)**: the pitch deck is a downstream render of
  the canonical assets — ANY artistic-direction or asset change (a fixed
  keyframe, a re-adopted take, a revised sticker set) triggers a deck sweep
  in the SAME work session, never later. Enforced by
  `deck/img/manifest.json` (each deck image ↦ its canonical source + the
  source's sha256 at derivation) and `python3 deck/check_parity.py`, which
  reports STALE the moment a canonical source changes after its deck image
  was derived, and UNMAPPED for any deck image without a declared source.
  Run it before every deck commit; after intentionally refreshing deck
  images, re-record hashes with `--update`. This gate exists because it was
  missed twice on 2026-08-28: the title slide kept a pre-wheels-fix birth
  frame, and the Ep2/Ep3 slides kept pre-cast-lock concept art.

## 5. Prompt blocks (copy-paste)

**CHARACTER LOCK** (append to every animation prompt):
> CHARACTER LOCK: throughout the ENTIRE clip the robots keep EXACTLY the
> designs of the start image — the cream wooden robot always has one single
> large round lens eye (never two eyes, no monocle) and its brown satchel;
> the pale blue robot always has a plain smooth face with two tiny dot eyes,
> NO funnel on its face, arms ending in small funnel tips, small wheels;
> the pink robot always keeps its heart antenna and its wooden stamp.
> The woman's face stays clean and natural with no freckles or sparkle dots.
> No design morphing, no extra parts, no new characters.

**PHYSICS LOCK** (append when objects interact):
> IMPORTANT physics: solid objects never clip or pass through each other;
> wheels/limbs stay inside or on top of surfaces correctly; nothing pokes
> through shells or walls; held props stay gripped; contacts stay grounded.

**Camera language that worked**: "one single continuous shot, no cuts",
"gentle slow camera push-in", "smooth cinematic Pixar animation".

## 6. Edit grammar (Ep1 reference cut, 31.7s)

| Time | Segment | Transition in |
|---|---|---|
| 0.0–3.5 | s1 hook | — |
| 3.5–10.0 | s2 birth | hard cut (energy match, cut INTO the gacha gag) |
| 10.0–18.7 | s3n montage (ends on face push-in) | hard cut (action pickup) |
| 18.0–24.0 | s4n collab (sunrise) | **0.7s cross-dissolve** (time passage) |
| 24.0–28.5 | s5 gag | hard smash-in to ECU (comedy) |
| 28.5–28.7 | black | smash (the button) |
| 28.7–31.7 | end card | — |

ffmpeg gotchas learned the hard way:
- `-loop 1` PNG overlay inputs run forever — ALWAYS cap output with `-t`.
- Per-segment audio: `loudnorm I=-30` + afades, or act boundaries jump 20 dB.
- xfade + acrossfade the montage→collab pair into one `s34.mp4`, then concat.
- Uniform encode everything first (1920x1080, fps 24, yuv420p, crf 18, aac
  44.1k) or the concat demuxer glitches.

## 7. Platform quirks (Higgsfield)

- Preset interception: prompts sometimes trigger a preset recommendation;
  resubmit with `declined_preset_id` ("IN THE DARK"
  24bae836-2c4a-48e0-89b6-49fcc0b21612, "Earth zoom out"
  37ff659c-3345-491f-ace1-36b8215187da).
- Transient "out of credits" bursts with a healthy balance: just resubmit.
- One-off generation failures: resubmit before diagnosing.
- seedance 1080p 10s ≈ 92 credits; nano_banana edits are cheap; Topaz
  upscale (`upscale_video`, provider topaz, resolution 1080p) preserves a
  beloved take.

## 8. Tiny voices (approved proposal, not yet produced)

Fixed pitch register per character so each is identifiable eyes-closed:
読み丸 low woody hums + shutter chirp · わけじろう mid busy pips + "ta-dah" ·
はん子 high squeaks, giggles, "pon!", dizzy warble · のどか stays voiceless.
Rules: react, don't narrate; ≤10 vocal moments per 30s; vocals sit ~6 dB
under SFX accents. Production: prototype with ElevenLabs Sound Effects
(current key scope), upgrade はん子 via Voice-Design gibberish or recorded +
pitch-shift (+5–7 semitones, formants preserved) for Ep2+.

## 9. Episode 1 audit log (final)

| Finding | Severity | Resolution |
|---|---|---|
| わけじろう wheels through capsule shell (birth) | Real physics defect | Fixed at keyframe (v6) + re-animated, gated adoption |
| はん子 back-eyes during collab turn (Janus) | Real identity defect | Superseded: the whole take was re-rolled (below); G1b gate added |
| Collab take baked-in duplicate frames (~25%, effective ~18fps) | Real cadence defect | Take re-rolled from the keyframe with anti-Janus + smooth-motion locks (job 19c38dcb); new take: 0% dups, clean featureless back during its turn; G1c gate added |
| Desk lamp position drifts slightly between scenes | Minor | Accepted for Ep1; location reference sheets for Ep2+ |
| Floating glowing envelopes / gag vignette background | None | Intentional stylization, documented |
| Everything else (identity, junctions, telops, audio) | — | Passed all gates |
