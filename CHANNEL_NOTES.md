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
| Japan (31 s) "Japan's Train Left 20 Seconds Early… and Said Sorry 🇯🇵" | ready, not uploaded | batch 2 (built to VIDEO_RULES) |
| Australia (29 s) "Australia Lost a War… to Emus 🇦🇺" | ready, not uploaded | batch 2 |
| Italy (27 s) "Venice Is Standing on a Hidden Forest 🇮🇹" | ready, not uploaded | batch 2 |
| Netherlands (28 s) "This Country Lives Below the Sea 🇳🇱" | ready, not uploaded | batch 2 |
| Brazil (29 s) "Brazil Touches Almost Every Country in South America 🇧🇷" | ready, not uploaded | batch 2 |
| India (27 s) "1 in 6 People on Earth Lives Here 🇮🇳" | ready, not uploaded | batch 2 |
| Mexico (29 s) "Mexico City Is Sinking (Up to Half a Metre a Year) 🇲🇽" | ready, not uploaded | batch 3 |
| Greece (29 s) "The Parthenon Has No Straight Lines 🇬🇷" | ready, not uploaded | batch 3 |
| Canada (28 s) "Thieves Stole Canada's Maple Syrup Reserve 🇨🇦" | ready, not uploaded | batch 3 |
| South Korea (29 s) "In Korea, Babies Were Born 1 Year Old 🇰🇷" | ready, not uploaded | batch 3 (voice af_heart) |
| Peru (29 s) "Not Even a Knife Fits Between These Stones 🇵🇪" | ready, not uploaded | batch 3 (voice bf_emma) |
| China (31 s) "China Is 5 Time Zones Wide… But Uses 1 Clock 🇨🇳" | ready, not uploaded | batch 3 |
| Iceland | made by the owner (not in this repo) | |
Batch 2 videos each have a youtube/ folder: thumbnail, .srt captions file, upload sheet (title, description, tags, script, sources).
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

## Next videos (ideas, not made yet)
France, Morocco, Kenya, Norway, Turkey, Thailand, Vietnam, Spain, UK, Nigeria, Argentina, New Zealand.
Shared helpers for new videos: copy src/common.js and src/core/kit.js from any batch-2 project (japan-30s etc.).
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

## Remake (v2)
All 16 earlier videos were remade in the v2 style (see VIDEO_RULES.md "v2 style"): first line now starts with "Did you know…?", a DID YOU KNOW? stamp opens every video, torn-paper wipes, auto screen-shake, colour grade. The old USA video is replaced by usa-v2 (new facts). Egypt on YouTube (3849Huay6g0) is the OLD version — replace it with the v2 render if you want.

## Paper Diorama (current style, from Nov 2026)
The owner chose the **Paper Diorama** style for the channel after comparing flat paper, Tall Tale 3D and diorama versions of the Great Emu War.
- What it is: a 3D shoebox stage built from cut card (three.js). Layered card hills with cream cut edges and soft halo shadows, a painted
  card backdrop with a paper sun, clouds on threads, card trees/props, papercraft boxes for vehicles/buildings. Characters are paper
  puppets (the Tall Tale Toon cut-outs with a cream rim + paper fibre). Animation steps 12×/s ("on twos") with a slight boil; voice and
  captions stay smooth. Strong depth of field (miniature look). Stickers are torn paper slips (Caladea), dates are gold card ribbons.
- Every video keeps: "Did you know?" opener, Pip the mascot (boater, red scarf, red passport), one-word white captions, re-hook, CTA.
- Projects: <country>-dio folders (germany-dio, philippines-dio, japan-dio, italy-dio, netherlands-dio, brazil-dio, india-dio, mexico-dio,
  greece-dio, canada-dio, korea-dio, peru-dio, china-dio, philippines15-dio) + emu-war-diorama. Same narration as the old versions.
- Kit: src/core/dio.js (stage(), room(), F() card cut-outs, D.* drawings, person()/PIP/pipSt(), rig() camera, sticker/badge/bubble/counter/cta)
  and src/core/paper.js (paperize, card textures, overlay). New video = copy a -dio project, new script + data, write src/shots.js.
- Render: SOFTWARE_GL=1 QS='&res=0.6&aa=0&shadow=1024' FPS=24 node tools/capture.mjs video … (~6 min per 30 s video without a GPU).

## One story per video (current format, from Nov 2026)
Feedback from the owner: the fact-list videos had too much information at once; they want each video to be fun and engaging,
and to end with "Want more? Like and subscribe!". So every video is now ONE true story told start to finish:
hook ("Did you know…?") → setup → what happened → funny/surprising turn → payoff → "Want more stories like this? Like and subscribe!"
- One sticker on screen at a time; characters react (Pip, comedy beats); no "But here's the twist" filler line.
- Ending: Pip slaps giant paper LIKE (turns blue) and SUBSCRIBE (turns grey "SUBSCRIBED ✓") buttons, bell rings — likeSub() in src/core/dio.js.
- Folders: <country>-story (germany, philippines, japan, italy, netherlands, brazil, india, mexico, greece, canada, korea, peru, china,
  philippines15) + emu-war-story. Stories: Berlin Wall opened by mistake · bayanihan (carrying a house) · train 20 s early · Venice's
  upside-down forest · tulip mania · Brasília built in <4 years · Taj Mahal · Mexico City's Angel gets new steps · first marathon (legend) ·
  maple syrup heist · Korean age · who really found Machu Picchu · Great Wall not visible from space · Philippines named after a prince ·
  the Great Emu War.
- New video = scaffold from a -dio project (tools: story.sh), write script.json (one story, ~30–38 s, sources!), voice, src/shots.js, QA, render.
