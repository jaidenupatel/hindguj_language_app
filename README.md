# Rozana: daily Hindi and Gujarati

A 5–10 minute daily app for learning natural, spoken Hindi and Gujarati, alternating languages day by day. It runs as a claude.ai artifact, so it works on phone and laptop with synced progress.

**What a session has:**
- spaced-repetition reviews you answer by speaking or typing, checked by Claude
- short real-life dialogues and notes
- Claude-made fresh sentences, so you don't see the same phrases over and over
- "make your own sentence" challenges with native-style corrections
- handwriting practice on a drawing pad
- the Gujarati script, taught through Devanagari
- a Family review page where a native speaker can fix lines that sound unnatural

## Files
- `index.html`: page shell and styles
- `app.js`: app logic (storage, scheduler, sessions, pages)
- `content.js`: all course content
- `PROJECT.md`: goals, how it works, roadmap

To try it locally, serve the folder with any static server (for example `python3 -m http.server`) and open it in a browser. Without claude.ai, progress stays on that device and the Claude features are hidden.
