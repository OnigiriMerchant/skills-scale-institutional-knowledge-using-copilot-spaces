# Episode 1 — generation job registry (Higgsfield)

Every adopted asset's job ID, so takes can be re-fetched, upscaled, or used as
image references without regeneration. (CDN URLs expire; job IDs don't.)

## Canonical images

| Asset | Job ID | Notes |
|---|---|---|
| Character lineup (canon) | a5a6d693-4925-4e7d-9d4a-acaf46389432 | Identity source of truth |
| はん子 + stamp sheet | 6ce52dd1 (prefix) | Stamp spec: 1.2× height |
| Birth keyframe v6 (current) | 626cfa94-2d7e-4e6f-8f60-6d1821bf1e2a | v5 + wheels-inside-capsule physics fix |
| Birth keyframe v5 | 0d15125a-9c10-4ee5-86d6-96a14b2d2c36 | Cast fix + freckle removal (superseded) |
| Collab keyframe v3 | 54d00e78 (prefix) | Twirl scene source |
| Gag still | afabd37a-9b42-4de1-8bde-d18b75f53efc | |
| Ep2 night keyframe v2 (cast-locked) | 9ce6cb3e-9b48-4d7e-b871-f60d5c8e1999 | characters/night_keyframe_v2.png |
| Ep3 kaiju keyframe v2 (cast-locked) | b7cc6034-54c2-4f82-8f1f-d23ecc5c31ed | characters/kaiju_keyframe_v2.png |

## Adopted video takes

| Segment | Source take | Job ID | In/out used |
|---|---|---|---|
| s1 hook | 1080p hook clip | aae15860 (prefix) | @5.8, 3.5s |
| s2 birth | v6-based re-animation (wheels fix) | 6c05a650-5760-4502-9001-46b36603b6a3 | @2.0, 6.5s |
| s3n montage | 720p montage → Topaz 1080p | 9bedc7a5 → 25f0f9ee | @0, 8.7s |
| s4n collab | twirl take (composite) | 3998652c (prefix) | @0–4.708s + @6.333–7.625s, match-cut on the stamp catch (6.0s total) |
| s5 gag | 720p gag → Topaz 1080p | 786f8ffa → cb77b851 | @4.7, 4.5s |

## Superseded birth takes (kept for reference)

- e44234ee (prefix) — v4-based; off-model 読み丸/わけじろう at emergence
- 5c92fc36-d855-4ba6-83b7-ad155d75849d — v5-based; わけじろう rode the capsule
- 38c17895-23ab-471a-ac72-8a437723fc06 — v5-based; approved performance but
  inherited the wheels-through-capsule clip from v5

## Preset decline IDs (resubmit with `declined_preset_id` when intercepted)

- "IN THE DARK": 24bae836-2c4a-48e0-89b6-49fcc0b21612
- "Earth zoom out": 37ff659c-3345-491f-ace1-36b8215187da
