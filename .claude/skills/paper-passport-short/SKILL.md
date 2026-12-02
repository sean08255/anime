---
name: paper-passport-short
description: Make a finished Paper Passport YouTube Short (one true "Did you know?" story, ~30–40 s, 3D paper-diorama animation, ElevenLabs "Mike" voice, custom thumbnail, title/description/hashtags, zipped). Use whenever the user asks for a new Paper Passport video, a remake of a country video, or "make <country/story>". The Germany video (germany-story/) is the gold standard this skill reproduces.
---

# Paper Passport Short — the Germany standard

Goal: a Short people watch to the END. Every video must have ALL of these (they are what made Germany good):

1. **One story, start to finish.** Hook → setup → what happened → funny/surprising turn → payoff → CTA. Never a list of facts.
2. **A hook a scroller gets in ONE second (pro feedback).** Line 0 states the surprising angle in plain words about something on screen — e.g. "This man opened the Berlin Wall by accident, with just one word." Not a vague topic ("what Iceland has with mosquitoes" gets skipped). Frame 1 shows the person/thing the line is about, with a big sticker (THIS MAN…). Cut to the payoff picture only when the narration names it, then back. No confusing REWIND tricks. **Frame 1 must be ACTION, never people standing still** (user feedback on Texas: "why is it focusing on 3 people… I would scroll"): a charge at the camera, something falling/exploding/ripping, a chase. And every 4–6 s add a small visual gag or surprise (a map piece rips off, someone pops out of a bush, hats fly, a sly "SHHH…" peek) so no stretch feels dull.
3. **Motivated cuts only (pro feedback: "weird pacing, random angle changes").** Cut ONLY when something new happens: a new speaker, a reaction, an action (stamp, gate opens), or the narration names a new place/thing. Usually 1–2 beats per line, never a new angle "just because". No automatic punch-in zooms (removed from main.js). Camera moves are slow and short (the rig shortens every move to 40 %). Screen shake only on real impacts.
4. **Character acting.** People walk in, turn heads (`look`, `flip`), jump (`legs: 'jump'`), sprint off, shrug, hug, react with big moods (shock/laugh/worried/sly). Nobody just stands and talks.
5. **Sound design — less is more (expert feedback: "too many whooshes/SFX").** No whoosh on every cut; at most ~1 cue per real action, no rows of footstep ticks, and the CTA gets only a pop (Like) and a ding (Subscribe). Useful cues: `crowd` murmur, `cheer`, `typewriter`, `flash`, `stamp`, `slam`, `boing`, `gulp`, `heartbeat`, `whoosh`, `pop`, `tock`… (see tools/mix.py FX list).
6. **Big, few words.** One 1–3-word sticker per beat, size 110–160 (`BIG('OPEN!', ...)`). Never sentences on screen.
7. **Look:** real 3D sets (boxes/cylinders, lit windows, spot/flood lights with shadows) + paper-puppet characters; calm textures (no heavy grain); smooth motion (no stop-motion stepping). **No character drift (pro feedback):** cut-outs stay planted — no idle sway, and they face one fixed point per shot (the rig does this); people only move when they act (walk in, jump, run off).
8. **CTA ending:** "Want more stories like this? Like and subscribe!" with Pip slapping the giant LIKE / SUBSCRIBE buttons (`likeSub()`).
9. **One voice, one style for the whole channel (pro feedback).** Never mix voices or art styles between videos.
10. **Voice:** ElevenLabs **"Mike – Animation, Explainers & Gaming"** (voice_id `cBTYF7NiJbR8Bvmdeuse`, model `eleven_v4`, 1 take). ~556 credits ≈ $0.06 per video. Tell the user the cost.

## Pipeline (all commands: `.claude/skills/paper-passport-short/scripts/pps.sh <cmd> <name> …`)

Name projects `<country>-story` in the repo root. Read `examples/germany-shots.js` before writing scenes — copy its structure.

1. **Story + facts.** Pick ONE surprising true story. Verify every fact with reliable sources (Britannica, official/government sites, museums, major news) and list them in `script.json` "sources". Mark legends as legends.
2. `pps.sh new <name>` → write `<name>/script.json` (see `examples/germany-script.json`): 7–9 lines, ~90–110 words total, line 0 = the one-second hook (rule 2; "Did you know …?" only if the rest of the sentence is instantly clear), last line = "Want more stories like this? Like and subscribe!". Keys: title, voice "elevenlabs:Mike", lead 0.15, outro 1.0, music "bounce" (or "bed" for emotional stories), sources, lines[{text}].
3. **Voice (ElevenLabs MCP).** `creative_create_flow` → `creative_generate_speech` (prompt = all line texts joined with spaces, model_id `eleven_v4`, voice_id `cBTYF7NiJbR8Bvmdeuse`, flow_id, generations_count 1) → poll `creative_get_flow_run_status` → `curl -sS -f -o <scratch>/voice.mp3 "<content_url>"` (host elevenlabsusercontent.com must be allowed — the "anime" cloud environment allows it). Never re-call generate to retry (it charges again).
4. `pps.sh align <name> <voice.mp3>` → narration.wav + line/word timings. CHECK the printed line times look right (each line should start right after a pause).
5. **Scenes:** write `<name>/src/shots.js` like the Germany example: sets built with `stage()`/`room()` + 3D boxes/cylinders/lights, characters with `person()`, one `add({...})` per script line, `beat()` for 1–2 motivated camera angles per line (rule 3), `BIG()` stickers, `cue()` sounds, the rule-2 hook in shot 1, `likeSub()` CTA in the last shot. Use `Wd('word', line)` for timing. Always set every character's position (`.at()`) inside each shot that shows it (frames are rendered out of order during QA).
6. `pps.sh check <name>` then `pps.sh sheet <name>` and LOOK at `review/all.jpg`. Fix: cut-off faces, people blocking the camera (hide crowds in close-ups), props sinking into furniture (put them ~0.05 above the top), stickers covering faces, empty frames. Re-check problem spots with `pps.sh frames <name> "t1,t2"`.
7. `pps.sh render <name>` (run in background, ~25 min) → `renders/<name>.mp4` + `youtube/<name>.srt`. Look at a contact sheet of the final mp4 (`ffmpeg -i … -vf fps=1/2,scale=180:320,tile=10x2`).
8. **Thumbnail:** pick the payoff frame (background) and a shocked character close-up (inset); `pps.sh clean <name> "29.0,18.0"`; look at the clean frames; write `<name>/thumb.json` (see `examples/germany-thumb.json`: bg, inset {t, crop}, line1 white, line2 yellow hook 2–4 words, tag); `pps.sh thumb <name>`; LOOK at both thumbnails (the inset must show a face + the key prop).
9. **Upload sheet:** write `<name>/youtube/<name>-YOUTUBE.txt` exactly like `examples/germany-YOUTUBE.txt`: title (≤ 60 chars, emoji flag, ends "#shorts") + 2 alternates, description (hook question, 2–3 sentence story, "Want more stories like this? Like and subscribe! 👍🔔", channel line, Sources, hashtags), 8–10 hashtags, tags line, settings (not made for kids, no age restriction, Education, Unlisted → schedule 8:00 AM Philippine time).
10. `pps.sh zip <name> <Country>` → `PaperPassport-<Country>.zip` (video, 9:16 + 16:9 thumbnails, .srt, upload sheet). Send it to the user. Commit + push the project (zips are git-ignored).

## Continuity checks (expert feedback — check these on every contact sheet)
- **Nobody floats:** people standing on walls/props must stand on a real surface (watch gaps, gates, doorways).
- **Nobody respawns:** when a shot continues a crowd/person from the previous shot, start them exactly where the last shot left them.
- **Nobody is clipped:** hats and raised arms must stay whole (Toon cards have `PAD_T`/`PAD_X` padding — keep it).
- **Entrances are visible:** when the script says people arrive/rush in, show them crossing into frame from the edges.
- **Props never cover faces** (flying papers, scrolls, letter cards).
- **Wall pictures float in front of the wall:** cards on a `room()` back wall go at z ≥ back + 0.4 (about -3.6), or the wall beams poke through and flicker.
- **Writing sits ON the paper:** a card laid flat grows from its bottom edge toward -z — check signatures/ink land inside the sheet.
- **Never the same sound twice in a row:** e.g. one crowd/cheer per ~10 s at most; use a ding/pop for the next beat instead.

## Requirements / notes
- Chromium+Playwright preinstalled (pps.sh finds it); `ffmpeg`; Python 3 with numpy, scipy, Pillow (mix.py, thumb.py).
- Rendering is CPU-only (software GL) and slow; never run two renders at once in one container. For many videos, use separate cloud sessions in parallel.
- Toon cards are padded (`PAD_X` in src/core/toon.js) so props held at arm's length are never cropped — keep it.
- Thumbnails for Shorts can only be set in the YouTube phone app.
- Channel context: CHANNEL_NOTES.md, VIDEO_RULES.md, SCHEDULE.md in the repo root.
