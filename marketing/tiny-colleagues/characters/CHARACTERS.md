# Cast bible — locked identities

Source of truth: `lineup.png` (all four) + `hanko_sheet.png` (はん子 + stamp
spec). Every keyframe generation passes `lineup.png` as an image reference;
every QA comparison is against these files, never against a previous scene.

## のどか · Nodoka (the maker)

- Young Japanese office worker; black hair in a low bun; mint green cardigan
  over white top; dark skirt/trousers.
- **Clean natural skin — no freckles, no sparkle dots** (a sparkle-freckle
  regression shipped once; it is now a named check).
- Role: builds the trio out of frustration, then collaborates. **She is the
  approver** — the human approves, agents check.
- No voice (no-VO rule); her reactions live in animation.

## 読み丸 · Yomi-maru (the reader)

- Cream/wooden rounded body; **ONE large round camera-lens eye — never two
  eyes, never a monocle on a strap**; brown shoulder satchel with papers;
  stubby legs.
- Job: intake — scans documents with a soft beam. Telop: 【読み丸】よみとる！/ READS!
- Voice register (proposal): low, woody, curious hums + shutter chirp.

## わけじろう · Wake-jiro (the sorter)

- Pale blue **rounded pill body (never square)**; plain smooth face with two
  small dot eyes; **NO funnel/snout on face or chest**; two tube arms ending
  in small funnel tips; **small wheels at the base — wheels stay inside the
  gacha capsule until it exits** (a clipping regression shipped once; named check).
- Job: sorting — chaos into neat glowing stacks. Telop: 【わけじろう】整理する！/ SORTS!
- Voice register (proposal): mid, busy rhythmic pips + proud "ta-dah".

## はん子 · Hanko (the checker)

- Pink/coral round ball; small red heart antenna; rosy cheeks; tiny arms/legs.
- **Genderless mascot** — never gendered in copy (no "him/her" in any language).
- **The stamp**: slim light-wood hanko with rounded cap, blank face,
  **1.2× はん子's height** (see `hanko_sheet.png`). It stays in はん子's
  possession in every shot unless the action explicitly parts them.
  Baton-twirl stamp-play debuted in the Ep1 celebration.
- Job: checking — stamps to confirm. **Agents check, the human approves.**
  Telop: 【はん子】判子を押す！ + ポンッ！確認！ / "STAMP! Checked!"
- **Named regression — back-eyes**: during body turns, generated video has
  painted はん子's face on its back (camera-locked features). Every turn
  >90° gets per-frame review (gate G1b). Fix via the escalation ladder in
  PIPELINE.md (editorial cut first — that is what shipped in Ep1; pixel
  surgery on a moving turn was attempted twice and rejected).
- Star of every closing gag. Voice register (proposal): high squeaks,
  giggles, "pon!", worried whimper, dizzy warble.

## Copy rules

- JA leads, EN mirrors. Natural Japanese (です・ます調 where sentences occur);
  onomatopoeia in Mochiy Pop One at the unified telop size.
- Cast name pills: のどか coral, 読み丸 sand, はん子 coral-pink, わけじろう blue
  (matching the deck palette).
