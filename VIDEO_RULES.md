# Video rules (read this BEFORE writing any new video)

Source: two guides by Coach Angry ("Viral Hooks" and "Retention Scripts"), summarized here.
Channel idea: "Paper Passport" (cut-paper country shorts). Tool: the faceless-shorts skill, Paper Atlas style,
people WITH faces (face code is in each project's src/core/kit.js, `figure({ skin, hair, mood })`).

## Hook (first 3 to 5 seconds, never longer than 5 to 8 s)
1. Pattern interrupt: say or show something unexpected in the first second.
2. Curiosity gap: open a question the viewer must see answered.
3. One clear promise: what they get if they stay.
4. Fast pace: no dead air, no logo, no greeting.
Hook formulas: Bold Claim (a surprising, REAL stat), Curiosity Gap (tease, pay it off later),
Story/Challenge (start at the climax, then rewind).
- Write 10 hook variations per idea, pick the 3 strongest, choose 1.
- NEVER start with "Hey guys" / "In this video" / "Welcome". Never clickbait with no payoff.
- Use real, checked numbers. Never invent stats or claims.

## Script skeleton (4 parts)
1. Hook (0-5 s): bold, one promise.
2. Setup (5-15 s): one or two sentences of context only. Cut it if the value works without it.
3. Value: tight beats, one point + one example each, then move on. Numbered beats show progress.
4. Payoff + ONE call to action: close the loop opened in the hook, then one clear next step
   (e.g. "Which country next? Comment below" or "Watch the next one").

## Rules
- One video = one idea. Test: describe it in one sentence; if you need "and also" twice, split it.
- Write the way you talk: short sentences, contractions, "you", no essay words ("furthermore").
  Read it out loud; every stumble is a line to rewrite.
- Open loops: tease something coming later, ALWAYS pay it off.
- Re-hook every 15 to 20 seconds (twist, surprising fact, direct question) AND change the visual at the same moment.
- Length: ~100-120 spoken words for 45 s; ~75-90 words for 30 s. Trim the first draft by 20-30%.
- Vary pace: mix sentence lengths, one fast section, pause for emphasis, new visual every few seconds.
- Ending: finish on the payoff, then ONE action. Never "so yeah, that's it".

## Mistakes to avoid
Slow intros, filler/repeating a point, flat pacing, weak ending, too much explaining, too many ideas.

## Workflow for each new video
1. Pick the topic, write the one-sentence promise.
2. Write 10 hooks, score them, pick the best.
3. Draft in spoken style following the skeleton; add a re-hook before each slow spot; trim 20-30%.
4. Read aloud, then voice (voice.py) + timing + shots (see the faceless-shorts skill SKILL.md) + QA every frame.
5. Give the user: video, title, description, hashtags, and 3 alternate hooks.
6. After publishing: check the retention graph, note where viewers drop, save winning hook patterns here.

## Lessons from the first videos (philippines-15s, philippines-30s, usa-30s, germany-30s)
- They opened with a plain statement ("The Philippines isn't one island", "Germany has sixteen states").
  Next time open with a pattern interrupt or curiosity gap, and end with one call to action.
- The Whisper model could not be downloaded (network proxy), so caption highlights are estimated per line.
- GitHub push to sean08255/anime failed (Claude GitHub App not installed); videos are in each project's renders/ folder.

## v2 style (from usa-v2 onward) — fixes "plain and boring"
Feedback from experts: the animation felt plain. Every new video now uses the v2 engine and these rules:
- **Open with "Did you know…?"** spoken in the first line, and a big DID YOU KNOW? stamp slamming in at 0.0 s on a
  spinning burst (no fade-in). Cut to the surprising picture by ~1 s.
- **Transitions:** torn-paper wipes between every shot (v2 main.js), not hard cuts.
- **Camera:** stronger punch-in on each cut, drift + pan, and screen shake on impacts (shot.shake = [[time, amp]]).
- **Transform, don't just pop:** things change colour, fly in and land, fill up, break, grow (e.g. statue copper → green,
  states flying into Alaska, windows lighting up).
- **One BIG text per shot** (the big() helper) instead of several small slips repeating the caption.
- **Brighter colours:** saturated skies and flags, plus a colour grade on export (saturation 1.22, contrast 1.06).
- **Bigger, bouncier captions** (v2 captions.js).
- Mix wide shots and close-ups; something should move in every frame.
