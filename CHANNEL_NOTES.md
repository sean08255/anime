# Paper Passport: channel notes (everything decided so far)

Read this together with VIDEO_RULES.md (how to write every video) and UPLOAD_KIT.md (titles/descriptions/tags).

## The channel
- Name: **Paper Passport** · handle **@paperpassports** · channel ID UC_o9OWVHJcOTrd8EIXRTmoQ
- Idea: a country (or place) in about 30 seconds, told in cut-paper animation. English. Faceless channel, but the
  animated people DO have faces (the owner asked for faces).
- Channel description (already set on YouTube):
  "Welcome to Paper Passport! 🌍✂️ Every country has a story. We tell it in about 30 seconds, using hand-cut paper
  animation. Quick facts, famous places, and history you didn't learn in school ... New country every week ...
  Subscribe and tell us which country to visit next in the comments!"
- Profile picture + banner: made in ChatGPT from prompts. Banner rule from the owner: NO landmarks, NO jeepney,
  NO country symbols; just a paper world map, dotted flight path, plane, "PAPER PASSPORT" ribbon, all text centered
  (2048 x 1152, safe area in the middle).

## How the videos are made
- Tool: the "faceless-shorts" skill (owner's zip FACELESS_2D_ANIMATION_SHORTS_SKILLS.zip), style **Paper Atlas**
  (cut paper on parchment, crimson for key words, gold ribbons for dates).
- Each video folder (egypt-30s, usa-30s, germany-30s, philippines-30s, philippines-15s) is a full project:
  script.json (narration + captions + sources), src/shots.js (the animation), src/core/kit.js (drawing kit WITH the
  face code: figure({ skin, hair, mood: 'smile'|'grin'|'wow'|'calm', t, seed }), plus a 'pharaoh' role in egypt-30s).
- Start a new video by copying the newest project's src/core/kit.js (it has the faces), then new script.json + shots.js.
- Voices: bm_george (British documentary, used for Philippines/Germany/Egypt), am_michael (American, used for USA).
- Length: 25 to 40 s (aim ~30-35 s). Shorts first; long videos (8+ min) later once there is an audience.
- Always check facts against reliable sources and list them in script.json "sources".
- QA every frame (contact sheet) before rendering; fix collisions, covered faces, cut-off labels, captions without a highlight.
- Known issue in the cloud session: Whisper word timing couldn't download, so word highlights were estimated.
  On the owner's own computer it should download normally.

## Videos so far
| Video | Status | Notes |
|---|---|---|
| Egypt (34 s) "Cleopatra Is Closer to Us Than to the Pyramids 🇪🇬" | uploaded UNLISTED, id 3849Huay6g0 | built to VIDEO_RULES (hook, re-hook "the twist", CTA). Description/tags/category updated by Claude |
| USA (29 s) "50 States, One Big Story 🇺🇸" | not uploaded yet | old-style opening (no strong hook) |
| Germany (31 s) "The Night the Berlin Wall Fell 🇩🇪" | not uploaded yet | old-style opening |
| Philippines (30 s) "They Carried a Whole House! 🇵🇭" | not uploaded yet | old-style opening |
| Philippines (15 s) "The Philippines Isn't One Island 🇵🇭" | not uploaded yet | post a week after the 30 s one |
Thumbnails for all five: thumbnails/*.jpg (1080x1920, set in the YouTube phone app via the pencil icon).

## Upload & posting decisions
- Upload as Unlisted, check on phone, then **Schedule** (don't leave unlisted for days).
- Post **one video per day at 8:00 AM Philippine time** (= US evening). After ~2 weeks check
  Studio > Analytics > Audience > "When your viewers are on YouTube" and adjust.
- Order: Egypt, USA, Germany, Philippines 30 s, then Iceland, then Philippines 15 s a week later.
- Every video: "No, it's not made for kids" (it's general audience; "made for kids" would turn off comments and
  the CTA asks for comments), age restriction: No, category: Education.
- Don't publish many at once (splits views, can look mass-produced). Verify the account by phone in YouTube Studio.
- Uploading from the cloud session failed (files couldn't leave the container); upload from the owner's computer or the YouTube app.

## Next videos (in this order)
1. **Iceland**: "A country with no mosquitoes, and it's made of fire and ice."
2. **Japan**: trains late by seconds, and they apologize.
3. **Australia**: more kangaroos than people.
4. **Italy**: one of the most UNESCO World Heritage sites on Earth.
5. **Netherlands**: a big part of the land below sea level.
(Verify every hook fact before writing. Write 10 hooks, pick the best, offer 3 alternates.)

## Monetization (what we know)
- YouTube Partner Program: 1,000 subs + 4,000 watch hours (12 months) OR 10M Shorts views (90 days);
  early tier: 500 subs + 3,000 hours OR 3M Shorts views + 3 uploads in 90 days. Check YouTube's page, rules change.
- Biggest risk: "mass-produced / repetitive content" review. Make each video genuinely different, keep facts accurate,
  review every video, mix formats later. Shorts pay little per view; long videos earn more.
- Never buy views/subs.

## Working with Claude
- Model: Opus for new styles/big changes, Sonnet for routine videos.
- Project repo: github.com/sean08255/anime (branch ccr-fe95ca4b-yzvrts).
- At the start of a new session: "Read CHANNEL_NOTES.md, VIDEO_RULES.md and UPLOAD_KIT.md first."
