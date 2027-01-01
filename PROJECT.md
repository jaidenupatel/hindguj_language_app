# Rozana: project notes

Read this first in any new session working on Rozana.

## The learner and the goals
- Learning **Hindi** and **Gujarati** toward fluency: speaking, listening, reading and writing.
- Hindi: reads Devanagari, speaks basics and knows cricket vocabulary. Needs depth: grammar, natural phrasing and nuance.
- Gujarati: understands basics by ear, can't read the script yet.
- **Natural, spoken language** that people actually use (registers, Hinglish, filler words, regional usage), not formal textbook language.
- **5–10 minutes a day**, alternating languages day by day.
- First wanted no game elements. In January 2027 they asked for a **little** gamification: a streak, to build a daily habit. Keep it light.
- Wants to **form their own sentences**, not repeat the same fixed phrases, but **built up gradually**: parts of sentences first, then translating bigger sentences. Open-ended situations felt too advanced early on.
- **Learns best through grammar patterns and tricks** (for example "add ने in the past with verbs that take an object"). They're strong at grammar in other languages, so explicit rules, patterns and memory tricks should be central.
- **Handwriting on a touchscreen is never neat.** Writing practice should focus on which characters are which, how and when they combine, and stroke order, not on matching the guide exactly.
- Uses it on **phone and laptop**. Claude writes all the code.
- A **native-speaker family member** can review content.
- Open to outside APIs and platforms in later versions.

## How the current version works
A claude.ai artifact app (no build step). Files:
- `index.html`: shell and all CSS.
- `content.js`: all course content (`window.BH`). Phrase rows are `[script, romanization, English, register, note]`.
- `syllabus.js`: the whole course plan, beginner to advanced (45 Hindi units A1–C1, 30 Gujarati units A1–C1). Each entry: level, title, `can` (the goal), `pattern`, `theme`. The first entries match the hand-written units in `content.js`, in order. It also holds `BH.alphabet`, the alphabet in order (rows of `[letter, sound]`); Gujarati letters are made from these by adding 0x180.
- `patterns.js`: grammar patterns (`window.BH.hi.patterns`, `window.BH.gu.patterns`). Each has a title, rule, trick, examples, an optional `compare` with the other language, and drills `[instruction, given, answer, romanization, English, [wrong answers], given romanization]`. A pattern with `unit` unlocks when that unit is reached; one without is a core pattern. List order is teaching order.
- `app.js`: everything else, in plain script.

The code lives in the GitHub repo `jaidenupatel/hindguj_language_app` (branch `main`, no PRs needed). The live app is a claude.ai artifact with slug `8daa8e8c-ce60-4d5c-aaef-ca0a1e7ef2e4`. After changing code, commit and push, then update the artifact with `publish_files` (index.html, app.js, content.js, patterns.js, syllabus.js, PROJECT.md). It's published from these files with `publish_files`, and its capabilities are db, user, sample (with images), tts and dictation.

**Data** (artifact db, private per user under `data/users/<id>/`):
- `profile`: placement results, known units, position in each course, script lesson, writing drill index, practice days, voice settings.
- `c_<itemId>`: one scheduler state per card: `{s, d, reps, lapses, last, due}`.
- Shared collection `reviews/<itemId>`: family feedback `{verdict: ok|awkward|wrong, better, note, at}`.
- If there's no db (not signed in), it falls back to localStorage.

**Scheduling:** FSRS-4.5 with default weights.
- The grade buttons (Forgot / Hard / Got it / Easy) set the next review date.
- A card counts as due for today's language if it's due within the next 24 hours, since the next session in that language is two days away.
- Up to 4 overdue cards from the other language are mixed in.

**Daily session** (`buildSession`), in this order:
1. Reviews, up to 15.
2. New material:
   - Hindi: a unit chunk (dialogue and notes, then 4 phrases with a quick check) and 2 new writing drills.
   - Gujarati: a script lesson (letter grid, a quiz per letter, tracing), then 3–4 phrases.
3. One "make your own sentence" challenge, once 6 or more phrases are learned and Claude is available.
4. Two listening multiple-choice questions.

**Review modes for a phrase card:**
- First 3 reviews rotate through: recognize (script → meaning), listen (audio → meaning), produce (English → say it).
- After that: fresh Claude-made sentences using the phrase (variation), plus produce and listen.
- Every answer can be spoken (dictation) or typed. Claude judges it as correct, close or wrong and suggests a grade.
- "Give me choices" makes the wrong options hard to rule out. With Claude, each one is the right answer with one key detail changed: person, time, place, object, negation, or for Hindi/Gujarati answers a wrong ending or postposition. Without Claude, the options are other course sentences of about the same length.

**Sentence ladder** (`sentenceLevel` counts learned phrases in that language):
1. Under 30 phrases: **word order**. Tap word tiles into the right order. Romanization appears under each tile, plus 2 extra words as distractors. A wrong answer shows the word-order pattern. No Claude needed.
2. 30–69 phrases: **translate**. Claude takes a phrase you know and changes exactly one thing (person, object, time or negation). You translate the new sentence, and "Show the pattern" gives the grammar rule for that change.
3. 70+ phrases: **free situations**, where you make your own sentence for a situation.

The Sentences page offers all three levels and marks the recommended one.

**Writing check:** Claude grades leniently. It accepts the word if a native reader would recognise it, and judges only the characters, joins, vowel-sign side, nukta and top line. Neatness and straightness never count. "How do I write this?" breaks the word into its characters, with stroke order, how they combine, and a memory trick.
- "Give me choices" falls back to multiple choice. "Just show me" reveals the answer.

**Pages:**
- Today (home)
- Course (browse all units and script lessons)
- Rules (grammar cheat sheet: every pattern with its rule, trick, examples and comparison, and unlimited practice drills; Claude makes new drills once the written ones run out)
- Sentences (unlimited sentence challenges)
- Writing (free drawing-pad practice, with "Check with Claude" for handwriting)
- Family review
- Settings

**How the whole course gets taught:**
- `syllabus.js` plans every unit. Hand-written units (`content.js`) come first, with ids like `hi-u3`.
- When the learner is on the last written unit, Claude drafts the next planned unit in the background from its plan, in the same format as `content.js` plus a grammar pattern. Drafted units have ids like `hi-d11`. They're saved per user (`u_<lang>_<index>` docs, stored as JSON strings, or localStorage) and labelled "Drafted by Claude" until family checks them on the Family review page. The roadmap also has a "Write it now" button for the next planned unit.
- To replace drafts with hand-written units, append them to `content.js`. Drafts only fill in after the written units. A learner who already passed a drafted unit keeps their place.

**Roadmap** (the `#course` route): a Duolingo-style path per language, grouped by level. It shows the script lessons (Gujarati), the alphabet, and every syllabus unit as done, "You are here" or later/planned, with a summary of "You can now / Working on / Coming up". Tap a step to see its contents.

**Alphabet:**
- Sessions teach one row of the alphabet order at a time: a row card showing the whole grid, then putting the row in order, then a "What comes next?" question. The trick: rows go from the throat to the lips, and every row of the 5 × 5 grid goes plain → +air → voiced → voiced+air → nasal.
- Gujarati rows start after the script lessons. The Alphabet page shows the grid any time, with practice.
- Progress is stored in `profile.abc`.

**Letter add-ons** (`BH.addons` in `syllabus.js`): marks that change a letter's sound (bindu, chandrabindu, nukta, halant, reph, r below, रु/रू, ृ, ॉ, visarga, the silent 'a'), 11 for Hindi and 8 for Gujarati.
- Sessions alternate between an alphabet row and one add-on; Gujarati waits until the script lessons are done.
- Each add-on is a card (what it does, trick, examples), then "How is this word said?" questions. The wrong options are near-misses of the same word, made by applying a typical misreading to the romanization.
- Add-ons are reviewed like other cards and are all listed on the Alphabet page.

**Memory:** see `TEACHING.md`.
- New cards use learning steps: back the next day, then within a few days, before the normal FSRS gaps (see `schedule()`).
- Busy days teach less.
- End-of-session listening reuses the phrases learned that day.

**Writing check:** the image sent to Claude is cropped to the writing and redrawn with thick, even strokes. Claude is told to assume the intended word and to accept it if a native reader would agree the letters are right. A missing or crooked top line, wobbly or uneven letters never count. Only a swapped, missing or misplaced letter or sign gives "Nearly there".

**Streak** (`streakStep`, `profile.streak` = `{n, rest, last, best}`): days with a finished session in either language. Rest days cover missed days automatically: start with 1, earn 1 per 7 days, hold at most 2. Extra rounds on the same day don't add. Shown on Today and on the done screen, with a few milestones. First built from the saved `profile.days`.

**Random order:** reviews, new phrases, new words and script-lesson letters are shuffled each session. Items are still *chosen* in teaching order. First checks of today's words and phrases are pooled and shuffled after all of them are taught (`mixChecks`), and up to 3 new letters are asked again near the end, in the other direction. Alphabet rows stay in order, because the order is what they teach.

**Listening** (`#listen`, from video 1 in TEACHING.md):
- Claude writes a short story at the learner's level (`profile.lis.<lang>.lvl`, 1–8) on a chosen topic, reusing known words. Audio first, script optional, English only after the learner rates how much they followed. The rating moves the level.
- Understood time (`profile.lis.<lang>.min`) counts listening rated about a third or more, including minutes logged from outside. `profile.lis.log` keeps the last 300 entries.
- Stories are saved per user (`s_<lang>_<time>` docs, JSON strings). One first heard 3+ weeks ago and not fully understood is offered again as "Then and now". Without Claude, a unit dialogue is used.

**Gujarati core words** (`words.js`, ids `gu-k<row>`, only add rows at the end): 78 common words, 2–3 per Gujarati session, with 2 new phrases instead of 3–4 while they last. Chosen by Claude, not counted from a corpus, and not yet checked by a native speaker.

**Grammar patterns** (started in Phase 2):
- Each session teaches at most one new pattern: the first unlearned one in list order whose unit has been reached. A unit's pattern comes right after that unit's notes; core patterns come after the day's new material.
- A new pattern is a lesson card (rule, trick, examples, Hindi ↔ Gujarati comparison) followed by 2 drills. The second drill schedules the pattern as an FSRS card.
- Pattern reviews are drills. Written drills come first, then Claude-made ones on alternate reviews. Answers can be spoken, typed or picked from choices; the wrong choices are the typical slips for that rule. Exact matches and known slips are checked locally; Claude judges the rest and points back to the rule.
- With 3+ patterns learned, each session adds a "Which rule is this?" question: a before → after pair, and you pick the pattern. A wrong pick brings that pattern's review forward.

## Content so far
- **Hindi:** 10 units (A2–B1):
  1. tu/tum/aap
  2. toh/hi/bhi/na
  3. compound verbs with lena/dena
  4. compound verbs with jaana/baithna/daalna/padna
  5. the past with ने
  6. मुझे-constructions
  7. Hinglish
  8. requests and "shall we"
  9. guessing with होगा
  10. cricket talk

  Also 30 writing drills and a 14-question placement check.
- **Gujarati:** 9 script lessons, taught through Devanagari, and 3 speaking units (greetings, છે/નથી, મને). Also a 7-question placement check.
- **Grammar patterns:** 14 Hindi (one per unit, plus gender endings, the tense ladder, oblique case and questions) and 4 Gujarati (તમે/તું endings, three genders, છે/નથી, મને/મારે).
- **Planned themes** (in `syllabus.js`): cricket commentary, Bollywood songs, bhajans and ghazals, festivals, temple visits and religion, the epics, idioms and proverbs, regional speech, and formal register.
- **All content was written by Claude**, so it needs native-speaker review, especially the Gujarati.

## Roadmap
**Phase 2: grammar patterns + speaking**
- **Grammar patterns at the centre** (done: pattern lessons, drills, Rules page, "which rule" reviews, Hindi ↔ Gujarati comparisons). Next: patterns on the Family review page, and every new unit written around one pattern.
- Smaller steps before full sentences: word → phrase → sentence chains.
- Pronunciation feedback.
- A roleplay conversation partner (chaiwala, cousin, cricket fan).
- Family members' own recordings used in place of computer voices.
- More Gujarati speaking units.

**Phase 3: depth**
- Hindi and Gujarati up to C1:
  - causatives
  - "if… would" (conditionals)
  - idioms (मुहावरे)
  - formal and news Hindi
  - Urdu-origin words
- Listening built on real media.
- Regional notes. Not yet known: which region the family's Gujarati is from.

**Start screen and level test** (`start.js` for content, "start screen" and "level test" in `app.js`):
- New people land on `#start`: languages (`profile.langs`), then `want`, `likes` and `mins`. Existing learners aren't interrupted; Settings links to it. `want: null` (existing learners) keeps the original session mix.
- The level test (`#placement`) places understanding, reading and speaking separately. Understanding: 4 questions a level, A1–C1, 3 right passes and moves up, 2 wrong fails and moves down; audio plus English letters, so the script isn't needed. Reading: 6 words. Speaking: self-report, which sets how hard the sentence exercises are. The course starts at the level above the highest passed, and can be moved easier or harder. On a retake "Keep my place" is the default.
- `profile`: `level` (-1 to 4), `reads`, `talk`, `startAt` (patterns of skipped units aren't taught). Up to 12 phrases from skipped units go into review as a check.
- Six beginner Hindi units have ids `hi-a1`–`hi-a6` and sit before `hi-u1`. `BH.hi.early` is their count; draft keys (`hi_10`) don't include them. Profiles with `v` below 2 are moved along by 6 once (`migrate`).
- People placed past the written units get units generated on demand, so `C[lang].units` can have holes.
- **No native speaker has checked** the test questions, the six units or their four patterns.

**Opening Rozana to more people** (learner's ideas, January 2027, in suggested order):
1. **Start screen: done (January 2027).** See "Start screen and level test" above.
2. **Personalization: partly done.** The start screen asks for languages, interests (they only order the story topics), what to do more of, and minutes per day. Still open: a goal, and adjusting from results. Also a Hindi script course for people who can't read Devanagari (today they get English letters, or Gujarati script if they read that, under each line). The app was tuned to one learner (patterns and tricks first). Let people choose how they learn (patterns, listening, conversation, script or no script), their goal, interests and minutes per day, and adjust from results.
3. **Feedback button** on every page, sending the page, the item and a note.
4. **Standalone website** with accounts and synced progress. The claude.ai artifact isn't enough: people outside the owner's organization can't save progress or use the Claude features through a public link (checked in Claude's help pages, January 2027). Needs hosting, login and a database, and a server that holds the Claude API key, with per-user limits. Also a privacy page.
5. **Language packs:** move everything language-specific (script, syllabus, patterns, words, voices, romanization rules) into one folder per language, so adding one needs no logic changes. Every pack needs a native-speaker check.
6. **Be the best for South Asian languages:** research what people dislike in language apps and keep testing ideas with real users.

**Research:** `reports/` holds the market and learning research and the video analysis, which ends with a list of ideas not built yet.

**Reminders:** the learner asked to be reminded of these. After finishing a task, name the next open item in one line.

**Later, with outside services** (the learner is okay with this):
- Azure or Google speech for pronunciation scores at the sound level (retroflex vs dental, aspiration).
- Better Gujarati voices.
- Generate content with the Claude API in batches and store it.
- Possibly a standalone app outside claude.ai.

## Open questions
- Which region the family's Gujarati is from, and where their Hindi comes from.
- Whether the family reviewer can get Editor access to the artifact. The learner's account is a school account, which may block outside invites. If it does, the reviewer uses the "Copy all feedback" fallback.
- How good the Claude voice sounds in Gujarati compared with device voices.
