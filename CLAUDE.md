# Instructions for Claude

Read `PROJECT.md` before doing anything: it describes the learner's goals, how the app works, the content, the roadmap and open questions.

Read `TEACHING.md` before changing lessons, the session flow, the scheduler or content: it holds the teaching rules, from the learner's feedback and the learning-method videos they shared.

- Plain HTML/JS, no build step. Content lives in `content.js`; logic in `app.js`; styles in `index.html`.
- Taught language must be natural and spoken, not textbook-formal. Label registers.
- Push straight to `main`. Then update the live claude.ai artifact (slug in `PROJECT.md`) with `publish_files`.
- Keep `PROJECT.md` up to date when features or plans change.
- When a task is finished, remind the learner of the next open item under "Opening Rozana to more people" in `PROJECT.md`, in one line.
- On-screen text says what is happening ("Generating a story…", "Check"), not that Claude is doing it. Keep labels that mark content as an unchecked Claude draft.
