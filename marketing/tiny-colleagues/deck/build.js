const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5

// palette drawn from the art
const NAVY = "1B2033";     // night ground (title/close)
const CREAM = "F6EEE0";    // warm text on navy
const INK = "2A2F3E";      // body text on white
const MUTED = "6E7480";
const CORAL = "E8796A";    // Pon
const CORALD = "C95F51";   // darker coral for text accents
const MINT = "BFE0D0";     // maker cardigan tint
const BLUE = "C7DDEB";     // Poni tint
const SAND = "EFE6D6";     // Yomi tint
const WHITE = "FFFFFF";
const PANEL = "F4F1EA";    // light panel on white

const IMG = (n) => `img/${n}.jpg`;
const H = "Calibri";

// ---------- helpers ----------
function chip(slide, x, y, d, color, txt, txtColor) {
  slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color } });
  slide.addText(txt, { x, y: y - 0.02, w: d, h: d, align: "center", valign: "middle",
    fontFace: H, fontSize: 15, bold: true, color: txtColor || WHITE, isTextBox: true, margin: 0 });
}

// ---------- 1. TITLE ----------
let s = pres.addSlide();
s.background = { color: NAVY };
s.addImage({ path: IMG("gag"), x: 6.7, y: 0, w: 6.63, h: 3.7 });
s.addImage({ path: IMG("birth"), x: 6.7, y: 3.8, w: 6.63, h: 3.7 });
s.addText("MINI-SERIES PITCH", { x: 0.7, y: 0.85, w: 5.6, h: 0.4, fontFace: H, fontSize: 14,
  charSpacing: 4, color: CORAL, bold: true, isTextBox: true, margin: 0 });
s.addText("Tiny Colleagues", { x: 0.7, y: 1.25, w: 5.9, h: 0.85, fontFace: H, fontSize: 40,
  bold: true, color: WHITE, isTextBox: true, margin: 0 });
s.addText("ちいさな同僚たち（working title）", { x: 0.7, y: 2.2, w: 5.6, h: 0.5, fontFace: H,
  fontSize: 17, color: CREAM, isTextBox: true, margin: 0 });
s.addText("A Pixar-style animated series that makes Japan say:\n“AI agents look cool — I want to try them!”",
  { x: 0.7, y: 3.15, w: 5.6, h: 1.1, fontFace: H, fontSize: 17, color: CREAM, isTextBox: true, margin: 0 });
s.addText("Episode 1: FINAL CUT — 31.7s, 1080p, bilingual JA/EN", { x: 0.7, y: 5.0, w: 5.6, h: 0.4,
  fontFace: H, fontSize: 14, bold: true, color: CORAL, isTextBox: true, margin: 0 });
s.addText("3 episodes designed  ·  cast locked  ·  music + SFX mixed  ·  sticker kit in design", { x: 0.7, y: 5.45, w: 5.6, h: 0.4,
  fontFace: H, fontSize: 13, color: "9AA1B0", isTextBox: true, margin: 0 });
s.addNotes("Working title is placeholder. Right side: the closing gag and the gacha birth moment from the finished Episode 1 final cut.");

// ---------- 2. THE IDEA ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addText("Why little robots, why Japan, why now", { x: 0.7, y: 0.5, w: 12, h: 0.7,
  fontFace: H, fontSize: 32, bold: true, color: INK, isTextBox: true, margin: 0 });
const ideas = [
  ["Feeling, not features", "Nobody falls in love with a workflow diagram. They fall in love with a tiny robot that stamps documents. The series sells the FEELING of agentic AI: small colleagues that get things done."],
  ["Kawaii is strategy", "Character/mascot marketing is a proven, multi-billion-dollar channel in Japan across all ages. Round shapes, big eyes, one lovable flaw — our clumsy はん子 (Hanko) is designed to that formula."],
  ["Plausible magic", "Every gag maps to a real agent pipeline: read → sort → approve → send, triggered by one plain-language instruction. Fun on the surface, accurate underneath."],
  ["Built by a human", "The maker builds them out of frustration, then collaborates with them. That is the adoption story we want viewers to imagine for themselves."],
];
ideas.forEach((it, i) => {
  const x = 0.7 + (i % 2) * 6.2, y = 1.6 + Math.floor(i / 2) * 2.6;
  s.addShape("roundRect", { x, y, w: 5.85, h: 2.3, rectRadius: 0.12, fill: { color: PANEL } });
  chip(s, x + 0.3, y + 0.3, 0.5, CORAL, String(i + 1));
  s.addText(it[0], { x: x + 1.0, y: y + 0.28, w: 4.6, h: 0.5, fontFace: H, fontSize: 18, bold: true,
    color: INK, isTextBox: true, margin: 0 });
  s.addText(it[1], { x: x + 0.35, y: y + 0.95, w: 5.2, h: 1.25, fontFace: H, fontSize: 13.5,
    color: MUTED, isTextBox: true, margin: 0 });
});
s.addNotes("Research basis: 30s teasers need one hook + one memorable gag; kawaii mascot marketing effectiveness in Japan; yuru-kyara design principles.");

// ---------- 3. THE CAST ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addText("The cast", { x: 0.7, y: 0.45, w: 8, h: 0.7, fontFace: H, fontSize: 32, bold: true,
  color: INK, isTextBox: true, margin: 0 });
s.addText("One maker, three tiny agents — each with one visually obvious job, so the workflow reads instantly.",
  { x: 0.7, y: 1.15, w: 11.9, h: 0.4, fontFace: H, fontSize: 15, color: MUTED, isTextBox: true, margin: 0 });
const cast = [
  ["cast_maker", "のどか · Nodoka", MINT, "An ordinary office worker drowning in busywork. Builds the trio out of frustration — then becomes their teammate, and the one who approves."],
  ["cast_yomi", "読み丸 · Yomi-maru", SAND, "The reader. One big lens eye scans any document with a soft beam. Intake of the pipeline."],
  ["cast_poni", "わけじろう · Wake-jiro", BLUE, "The sorter. Funnel-tip arms turn chaos into neat glowing stacks. The engine room."],
  ["cast_pon", "はん子 · Hanko", CORAL, "The checker — a genderless little mascot with a hanko stamp. Agents check, the human approves. Star of every closing gag."],
];
// true aspect ratios of the crops (w/h) so nothing distorts
const castAspect = { cast_maker: 633 / 1475, cast_yomi: 468 / 706, cast_poni: 495 / 768, cast_pon: 550 / 706 };
cast.forEach((c, i) => {
  const x = 0.7 + i * 3.12;
  s.addShape("roundRect", { x, y: 1.75, w: 2.9, h: 5.15, rectRadius: 0.12, fill: { color: PANEL } });
  s.addShape("roundRect", { x: x + 0.25, y: 2.0, w: 2.4, h: 2.6, rectRadius: 0.08, fill: { color: WHITE } });
  const ih = i === 0 ? 2.45 : 2.25;
  const iw = ih * castAspect[c[0]];
  s.addImage({ path: IMG(c[0]), x: x + (2.9 - iw) / 2, y: 2.0 + (2.6 - ih) / 2, w: iw, h: ih });
  s.addShape("ellipse", { x: x + 0.25, y: 4.75, w: 0.28, h: 0.28, fill: { color: c[2] } });
  s.addText(c[1], { x: x + 0.6, y: 4.7, w: 2.28, h: 0.45, fontFace: H, fontSize: 13.5, bold: true,
    color: INK, isTextBox: true, margin: 0 });
  s.addText(c[3], { x: x + 0.27, y: 5.2, w: 2.4, h: 1.6, fontFace: H, fontSize: 11.5, color: MUTED,
    isTextBox: true, margin: 0 });
});
s.addNotes("All characters original. Designs locked with a character-sheet workflow; identity carried across shots via image references and frame-by-frame identity QA.");

// ---------- 4. CHAT STICKERS & EMOJI ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addText("Chat stickers & emoji — reusable cast assets", { x: 0.7, y: 0.45, w: 12, h: 0.65,
  fontFace: H, fontSize: 30, bold: true, color: INK, isTextBox: true, margin: 0 });
s.addText("For the announcement mail, group chats and internal comms. Three directions — pick one, and the full set ships as transparent PNGs sized for chat.",
  { x: 0.7, y: 1.15, w: 12.0, h: 0.4, fontFace: H, fontSize: 14, color: MUTED, isTextBox: true, margin: 0 });
const emojiOpts = [
  ["emoji_a", "OPTION A — LINE-stamp stickers", "Flat kawaii redraw, bold outlines. Most expressive; classic JP group-chat energy."],
  ["emoji_b", "OPTION B — 3D die-cut stickers", "The film's own renders as stickers. Zero identity drift; premium feel."],
  ["emoji_c", "OPTION C — minimal emoji", "Identity-anchored circles (messy bun, lens eye, heart+stamp, funnel arms) — proven readable at 64/32 px."],
];
emojiOpts.forEach((o, i) => {
  const x = 0.55 + i * 4.13;
  s.addText(o[1], { x, y: 1.75, w: 4.0, h: 0.35, fontFace: H, fontSize: 12.5, bold: true, color: CORALD,
    isTextBox: true, margin: 0 });
  s.addImage({ path: IMG(o[0]), x, y: 2.12, w: 4.0, h: 2.23 });
  s.addText(o[2], { x, y: 4.45, w: 4.0, h: 0.85, fontFace: H, fontSize: 11.5, color: MUTED,
    isTextBox: true, margin: 0 });
});
s.addShape("roundRect", { x: 0.7, y: 5.6, w: 11.9, h: 1.35, rectRadius: 0.12, fill: { color: PANEL } });
s.addText([
  { text: "Recommendation: ", options: { bold: true, color: INK } },
  { text: "Option B for stickers (guaranteed on-model) + Option C for reaction emoji. ", options: { color: INK } },
  { text: "Next step: pick a direction → we cut each character into individual transparent PNGs (512 px stickers, 128/32 px emoji) ready to upload to LINE / Slack / Teams.", options: { color: MUTED } },
], { x: 1.0, y: 5.8, w: 11.3, h: 1.0, fontFace: H, fontSize: 13, isTextBox: true, margin: 0 });
s.addNotes("Concept options generated from the locked character lineup. Final set is cut per character/expression with transparent backgrounds after a direction is picked.");

// ---------- 5. THE FORMAT ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addText("The ~30-second format", { x: 0.7, y: 0.5, w: 9, h: 0.7, fontFace: H, fontSize: 32, bold: true,
  color: INK, isTextBox: true, margin: 0 });
s.addText("Every episode teaser follows the same proven shape: one hook, one wow, one gag — cut with film grammar (hard cuts into gags, a dissolve where time passes).",
  { x: 0.7, y: 1.2, w: 11.9, h: 0.4, fontFace: H, fontSize: 15, color: MUTED, isTextBox: true, margin: 0 });
const beats = [
  ["0–3s", "Hook", "Frustration, instantly readable (paper storm, 2 a.m., kaiju)"],
  ["3–10s", "The birth", "The robots are BORN from one keystroke — wow #1"],
  ["10–18s", "Getting it done", "Scan → sort → stamp → send montage — wow #2"],
  ["18–24s", "Together", "Night dissolves to sunrise: maker + robots collaborate, fist-bump"],
  ["24–32s", "The gag", "Funny close-up → SMASH TO BLACK → お楽しみに。"],
];
beats.forEach((b, i) => {
  const y = 1.85 + i * 0.92;
  chip(s, 0.7, y, 0.55, i === 4 ? CORAL : NAVY, String(i + 1));
  s.addText(b[0], { x: 1.5, y: y + 0.03, w: 1.1, h: 0.5, fontFace: H, fontSize: 15, bold: true,
    color: CORALD, isTextBox: true, margin: 0 });
  s.addText(b[1], { x: 2.6, y: y + 0.03, w: 2.2, h: 0.5, fontFace: H, fontSize: 16, bold: true,
    color: INK, isTextBox: true, margin: 0 });
  s.addText(b[2], { x: 4.9, y: y + 0.03, w: 4.2, h: 0.8, fontFace: H, fontSize: 13, color: MUTED,
    isTextBox: true, margin: 0 });
});
s.addImage({ path: IMG("endcard"), x: 9.3, y: 4.9, w: 3.5, h: 1.97 });
s.addText("No dialogue — music + robot SFX only, so nothing needs localizing except the end card.",
  { x: 0.7, y: 6.6, w: 6.9, h: 0.6, fontFace: H, fontSize: 13, italic: true, color: MUTED, isTextBox: true, margin: 0 });
s.addNotes("Structure based on teaser research: single hook, character gag as memory anchor, ending carries recall. End card shown bottom-right with launch-date slot.");

// ---------- 5. EPISODE 1 ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addImage({ path: IMG("hook"), x: 6.9, y: 0, w: 6.43, h: 3.59 });
s.addImage({ path: IMG("montage"), x: 6.9, y: 3.7, w: 6.43, h: 3.59 });
s.addText("EPISODE 1 — FINAL CUT DELIVERED", { x: 0.7, y: 0.6, w: 5.8, h: 0.4, fontFace: H, fontSize: 13,
  charSpacing: 3, bold: true, color: CORALD, isTextBox: true, margin: 0 });
s.addText("The Paper Storm", { x: 0.7, y: 1.0, w: 5.9, h: 0.7, fontFace: H, fontSize: 34, bold: true,
  color: INK, isTextBox: true, margin: 0 });
s.addText("紙の嵐", { x: 0.7, y: 1.75, w: 5.8, h: 0.5, fontFace: H, fontSize: 18, color: MUTED,
  isTextBox: true, margin: 0 });
s.addText([
  { text: "A typhoon of paperwork engulfs the maker's desk. One frustrated keystroke — and a gacha capsule pops out of the laptop. ", options: {} },
  { text: "The trio bursts free and processes the storm: scan, sort, stamp, send. ", options: { bold: true, color: INK } },
  { text: "At sunrise they fist-bump; はん子 finds one last sticky note, panics, and stamps its own face.", options: {} },
], { x: 0.7, y: 2.45, w: 5.9, h: 2.0, fontFace: H, fontSize: 14.5, color: MUTED, isTextBox: true, margin: 0 });
const ep1facts = [["31.7s", "final cinema cut"], ["1080p", "bilingual JA + EN"], ["Full QA", "frames · cuts · identity"]];
ep1facts.forEach((f, i) => {
  const x = 0.7 + i * 2.0;
  s.addText(f[0], { x, y: 4.85, w: 1.9, h: 0.55, fontFace: H, fontSize: 24, bold: true, color: CORALD,
    isTextBox: true, margin: 0 });
  s.addText(f[1], { x, y: 5.4, w: 1.9, h: 0.6, fontFace: H, fontSize: 11, color: MUTED, isTextBox: true, margin: 0 });
});
s.addText("Watch: paper_storm_ep1_ja_1080.mp4 (delivered in chat) — music + SFX mixed via ElevenLabs",
  { x: 0.7, y: 6.35, w: 5.9, h: 0.6, fontFace: H, fontSize: 12.5, italic: true, color: MUTED, isTextBox: true, margin: 0 });
s.addNotes("Right: the paper-storm hook and the actual はん子 stamp beat (with JA telop) from the delivered final cut. Gacha capsule, hanko stamp and the closing gag are deliberately Japanese-coded beats.");

// ---------- 6. EPISODE 2 ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addImage({ path: IMG("night"), x: 0, y: 1.95, w: 6.43, h: 3.59 });
s.addText("EPISODE 2 — CONCEPT APPROVED", { x: 7.0, y: 0.6, w: 5.6, h: 0.4, fontFace: H, fontSize: 13,
  charSpacing: 3, bold: true, color: CORALD, isTextBox: true, margin: 0 });
s.addText("Night-Shift Helpers", { x: 7.0, y: 1.0, w: 5.8, h: 0.7, fontFace: H, fontSize: 34, bold: true,
  color: INK, isTextBox: true, margin: 0 });
s.addText("夜のこびと工場", { x: 7.0, y: 1.75, w: 5.6, h: 0.5, fontFace: H, fontSize: 18, color: MUTED,
  isTextBox: true, margin: 0 });
s.addText([
  { text: "A modern ", options: {} },
  { text: "Elves and the Shoemaker", options: { italic: true } },
  { text: " — a fairy tale every Japanese viewer grew up with. At 2 a.m. she sketches a robot and falls asleep; the sketch comes alive, builds two teammates from desk junk, and runs an adorable overnight assembly line. She wakes to finished work — and three proud little colleagues waiting for the next task.", options: {} },
], { x: 7.0, y: 2.45, w: 5.7, h: 2.3, fontFace: H, fontSize: 14.5, color: MUTED, isTextBox: true, margin: 0 });
s.addText("Tone: warmest of the three. The message: they work while you rest — then you work together.",
  { x: 7.0, y: 5.0, w: 5.7, h: 0.9, fontFace: H, fontSize: 13.5, bold: true, color: INK, isTextBox: true, margin: 0 });
s.addText("Gag: the littlest robot asleep inside the coffee mug, snoring bubbles.",
  { x: 7.0, y: 5.9, w: 5.7, h: 0.6, fontFace: H, fontSize: 13, italic: true, color: CORALD, isTextBox: true, margin: 0 });
s.addNotes("Left: approved concept keyframe plus the fist-bump collaboration beat that recurs across the series.");

// ---------- 7. EPISODE 3 ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addImage({ path: IMG("kaiju"), x: 6.9, y: 1.95, w: 6.43, h: 3.59 });
s.addText("EPISODE 3 — CONCEPT APPROVED", { x: 0.7, y: 0.6, w: 5.8, h: 0.4, fontFace: H, fontSize: 13,
  charSpacing: 3, bold: true, color: CORALD, isTextBox: true, margin: 0 });
s.addText("Kaiju Deadline", { x: 0.7, y: 1.0, w: 5.9, h: 0.7, fontFace: H, fontSize: 34, bold: true,
  color: INK, isTextBox: true, margin: 0 });
s.addText("締切カイジュウ", { x: 0.7, y: 1.75, w: 5.8, h: 0.5, fontFace: H, fontSize: 18, color: MUTED,
  isTextBox: true, margin: 0 });
s.addText("A goofy kaiju made of calendar pages and clock hands stomps toward the desk city. Instead of fighting it, the maker launches the trio from a sentai-style laptop hangar — and they simply process the monster: slice it into task cards, sort, stamp, file. The deadline shrinks into a cute pocket pet.",
  { x: 0.7, y: 2.45, w: 5.9, h: 2.2, fontFace: H, fontSize: 14.5, color: MUTED, isTextBox: true, margin: 0 });
s.addText("Tone: biggest spectacle, most meme-able. The message: big scary work is just tasks once agents break it down.",
  { x: 0.7, y: 4.75, w: 5.9, h: 0.95, fontFace: H, fontSize: 13.5, bold: true, color: INK, isTextBox: true, margin: 0 });
s.addText("Gag: はん子 attempts the hero pose. Tips over.",
  { x: 0.7, y: 5.75, w: 5.9, h: 0.5, fontFace: H, fontSize: 13, italic: true, color: CORALD, isTextBox: true, margin: 0 });
s.addNotes("Tokusatsu/sentai parody energy. Kaiju stays cute so the read is 'AI does your work', never 'AI fights you'.");

// ---------- 8. PRODUCTION & STATUS ----------
s = pres.addSlide();
s.background = { color: WHITE };
s.addText("How it gets made", { x: 0.7, y: 0.5, w: 9, h: 0.7, fontFace: H, fontSize: 32, bold: true,
  color: INK, isTextBox: true, margin: 0 });
const steps = [
  ["Design", "Character sheets + concept keyframes, QA'd for style and IP-safety"],
  ["Stills", "Every shot generated as a keyframe first, characters locked by reference"],
  ["Animate", "Image-to-video per shot (10s), frame-by-frame identity QA, retries as needed"],
  ["Cut", "Cinema edit (dissolves, junction QA), bilingual telops, ElevenLabs music + SFX, loudness-normalized"],
];
steps.forEach((st, i) => {
  const x = 0.7 + i * 3.12;
  s.addShape("roundRect", { x, y: 1.5, w: 2.9, h: 2.15, rectRadius: 0.12, fill: { color: PANEL } });
  chip(s, x + 0.25, y = 1.75, 0.5, NAVY, String(i + 1));
  s.addText(st[0], { x: x + 0.9, y: 1.73, w: 1.9, h: 0.5, fontFace: H, fontSize: 16, bold: true,
    color: INK, isTextBox: true, margin: 0 });
  s.addText(st[1], { x: x + 0.28, y: 2.35, w: 2.45, h: 1.2, fontFace: H, fontSize: 11.5, color: MUTED,
    isTextBox: true, margin: 0 });
});
s.addText("Status & economics", { x: 0.7, y: 4.0, w: 8, h: 0.5, fontFace: H, fontSize: 20, bold: true,
  color: INK, isTextBox: true, margin: 0 });
const rows = [
  ["Episode 1", "FINAL: 31.7s bilingual 1080p cinema cut, mixed audio, full QA — delivered"],
  ["Episodes 2 & 3", "Concepts + art approved; ~1 day each with the proven pipeline + QA gates"],
  ["Credits", "≈ 3,400 available — comfortably covers Episodes 2–3 through finals"],
  ["Open items", "Launch date for end card · EN master sign-off · tiny voices (proposal ready) · sticker direction"],
];
rows.forEach((r, i) => {
  const y = 4.6 + i * 0.62;
  s.addText(r[0], { x: 0.7, y, w: 3.3, h: 0.5, fontFace: H, fontSize: 14, bold: true, color: CORALD,
    isTextBox: true, margin: 0 });
  s.addText(r[1], { x: 4.1, y, w: 8.5, h: 0.5, fontFace: H, fontSize: 14, color: MUTED,
    isTextBox: true, margin: 0 });
});
s.addNotes("Pipeline is proven: Episode 1 went brief to polished bilingual final across two sessions, including every feedback pass. Credits are Higgsfield generation costs.");

// ---------- 9. CLOSE ----------
s = pres.addSlide();
s.background = { color: NAVY };
s.addImage({ path: IMG("lineup"), x: 3.17, y: 1.3, w: 7.0, h: 3.91 });
s.addText("Small robots. Big feeling.", { x: 0.7, y: 5.55, w: 11.9, h: 0.7, fontFace: H, fontSize: 30,
  bold: true, color: WHITE, align: "center", isTextBox: true, margin: 0 });
s.addText("Episode 1 is finished — 31.7s, 1080p, JA and EN. Say go, and Episodes 2 and 3 follow.",
  { x: 0.7, y: 6.3, w: 11.9, h: 0.5, fontFace: H, fontSize: 16, color: CREAM, align: "center",
    isTextBox: true, margin: 0 });
s.addText("お楽しみに。", { x: 0.7, y: 0.55, w: 11.9, h: 0.5, fontFace: H, fontSize: 18, color: CORAL,
  align: "center", isTextBox: true, margin: 0 });
s.addNotes("Close on the cast. Ask: alignment on series direction, launch date, and budget for finals.");

pres.writeFile({ fileName: "tiny_colleagues_pitch.pptx" }).then(() => console.log("deck written"));
