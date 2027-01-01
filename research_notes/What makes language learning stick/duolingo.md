# Duolingo: why it succeeds and which learner problems it does not solve

**Read first: evidence status (notes compiled 1 January 2027).** Page access was blocked for sec.gov, investors.duolingo.com, blog.duolingo.com, lennysnewsletter.com, scholarspace.manoa.hawaii.edu, arxiv.org, androidauthority.com, duolingodata.com and clozemaster.com. They were tried directly and not worked around. Labels used below:
- **[OPENED]** = the source text was read. This applies only to the Shuttleworth podcast transcript and one reader's notes on the Mazal article, both on GitHub.
- **[SNIPPET]** = seen only in search results or search-engine summaries. The URL is the source the summary pointed to, but the wording was not checked on the page. Verify before quoting.
- Source types: **company**, **independent**, **competitor** (sells a rival product), **secondary** (press, blog or tracker).

## 1. Success: what drove growth?

### Takeaway
Duolingo grew by making existing users come back daily, not mainly by adding new ones. Its streak work is the best-documented lever. The company itself concedes that pushing free users too hard to pay slowed growth, and it changed course in 2026.

### Cited Findings

**Current scale (company figures)**

| Period | Daily active users | Growth, year on year | Paid subscribers (period end) | Source |
|---|---|---|---|---|
| Q3 2025 | 50.5M | not captured | 11.5M | [Q3 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm) [SNIPPET] |
| Q4 2025 | 52.7M | 30% | 12.2M | DAU and growth: [Class Central](https://www.classcentral.com/report/duolingos-q4-2025/), [Q4 2025 letter](https://investors.duolingo.com/static-files/961ce633-3cee-49d0-bd7a-2c63731d45fb); subscribers: [annual report](https://www.sec.gov/Archives/edgar/data/1562088/000162828026025737/duolingodecember312025an.htm) [SNIPPET] |
| Q2 2026 | 58.7M | 23% | 12.7M | [Q2 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026053299/q2fy26duolingo6-30x26share.htm) [SNIPPET] |
| Q3 2026 (reported 3 Nov 2026) | 64.9M | 29% | 13.1M (+14%) | [Q3 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm) [SNIPPET] |

- Q3 2026 revenue was $309.0M (+14%) and bookings $316.1M (+12%) — [Q3 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm) [SNIPPET, company]
- Monthly users: "more than 130 million" in Q4 2025 — [10-K for 2025](https://www.sec.gov/Archives/edgar/data/1562088/000162828026012494/duol-20251231.htm). About 133M, down from about 135M in Q3 2025 — [Class Central](https://www.classcentral.com/report/duolingos-q4-2025/) [both SNIPPET]
- Retention: current user retention rate (CURR) was an all-time high of 84% in the June 2026 quarter, according to a [secondary blog](https://okara.ai/blog/how-duolingo-grew) citing the shareholder letter. A follow-up search did not find the figure in the letter. [SNIPPET, unverified]

**What the company says drove growth**
- Q2 2026: the acceleration came from product changes, marketing impact, and a one-time event to revive lost streaks — [Q2 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026053299/q2fy26duolingo6-30x26share.htm) [SNIPPET, company]
- Q3 2026 call: the CEO said most of this year's growth comes from product improvements, and described a strict internal guardrail against degrading the free experience — [Q3 2026 call transcript](https://www.fool.com/earnings/call-transcripts/2026/11/04/duolingo-duol-q3-2026-earnings-call-transcript/) [SNIPPET, company]
- **Company admission:** the Q4 2025 letter partly ties slower user growth to "extra friction" from monetization. It says the company chose user growth over monetization, expecting about 20% DAU growth in 2026 and targeting 100M DAUs in 2028 — [Q4 2025 letter](https://investors.duolingo.com/static-files/961ce633-3cee-49d0-bd7a-2c63731d45fb) [SNIPPET]

**Mazal (former product chief) on the earlier turnaround**
- DAUs grew about 4.5x over four years. CURR rose 21% (relative), which he equates to cutting daily churn among the best users by over 40% — [Mazal, Lenny's Newsletter](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) [SNIPPET, company insider]
- Leaderboards: "Overall learning time increased by 17%", and users spending at least an hour a day, five days a week, tripled — [reader's notes quoting Mazal](https://github.com/kmoo/software-talks/blob/main/docs/articles/how_duolingo_reignited_user_growth.md) [OPENED]
- What failed: a referral program raised new users by only 3% — [same notes](https://github.com/kmoo/software-talks/blob/main/docs/articles/how_duolingo_reignited_user_growth.md) [OPENED]. A Gardenscapes-style moves counter had no retention effect — [PM Atlas summary](https://pmatlas.fyi/i/ae410964ff/how-duolingo-reignited-user-growth) [SNIPPET; source inferred from a group of results]. Both were copied from apps with a different context.
- Focusing on CURR meant deprioritizing new-user retention work — [same notes](https://github.com/kmoo/software-talks/blob/main/docs/articles/how_duolingo_reignited_user_growth.md) [OPENED]
- Notifications: reminders stop after a user ignores them for a week — [Amplitude AMA with Mazal](https://amplitude.com/community/events/ama-jorge-mazal-duolingo) [SNIPPET; source inferred from a group of results]

**Streak lessons from Jackson Shuttleworth, who led the retention team.** All from the [podcast transcript](https://github.com/ChatPRD/lennys-podcast-transcripts/blob/main/episodes/jackson-shuttleworth/transcript.md) [OPENED, company insider]. The copy carries no confirmed date; the host calls Duolingo a $14 billion company at the time.
- "Over 9 million users with a year plus streak", and "I think it's been our biggest growth lever".
- More than 600 streak experiments in four years; roughly half do not win.
- Moving from a points goal to "one lesson a day" was "a huge driver of DAUs".
- Retention jumps with each streak day up to day 7, then flattens. The team concentrates on days 0 to 7.
- An eight-word explanation of how the streak works added on the order of 10,000 DAUs, because many users did not understand it.
- Two streak freezes beat one; three were no better than two. Giving two free at the start was one of the biggest freeze wins.
- Letting users "earn back" a lost streak with a few lessons worked "way better" than charging gems.
- The practice reminder goes out 23.5 hours after the last session. This beat more complex timing logic. A second, late "streak saver" is also sent.
- Counting a single exercise, rather than a full lesson, did not move DAUs.
- An in-lesson points display won on engagement but was shut down to protect learning. He adds that something like it might be accepted today.
- "Streaks work best when they're sitting on top of an app that users care about."

**Forgiveness in streaks**
- A summary attributed to Duolingo reports that streak forgiveness gave relative lifts of 3.3% in day-14 retention and 1% in daily active learners — [secondary page](https://breme.com.au/insights/duolingo-streak-designing-a-reason-to-come-back/) [SNIPPET; original not located, and source inferred from a group of results]

**AI and brand**
- The April 2025 "AI-first" memo said contractors would gradually stop doing work AI can handle. The CEO later said it "did not give enough context" — [TechCrunch, 17 Aug 2025](https://techcrunch.com/2025/08/17/duolingo-ceo-says-controversial-ai-memo-was-misunderstood) [SNIPPET]
- The CEO reportedly said the controversy pushed results to the low end of projections and forced a change in social media strategy — [Inc.](https://www.inc.com/robin-landa/duolingos-ai-first-backlash-a-lesson-in-trust-for-marketers/91228672) [SNIPPET, secondary]

### Inferences
- Paid subscribers equal about 20% of daily users in Q3 2026 (13.1M / 64.9M). This is a ratio, not a conversion rate: some subscribers are not daily users.
- The growth evidence is nearly all self-reported. It shows that features raised return visits, not that they raised proficiency.
- A small app cannot run 600 experiments. It can adopt the settled results: one-lesson streak, two free freezes, earn-back, and a reminder tied to yesterday's practice time.

### Gaps
- MAU for Q3 2026 was not found.
- 84% CURR needs checking in the Q2 2026 letter. Sources also define CURR differently (next day versus weekly).
- No independent estimate separates the effect of streaks, brand and the free tier.
- The TikTok/owl brand effect on growth was not quantified in anything found.

## 2. Outcomes: how much do people actually learn?

### Takeaway
Persistent learners make real beginner-level gains, strongest in reading and vocabulary. Evidence on speaking and listening is weaker or mixed. Studies count people who kept going, so they overstate what a typical downloader achieves.

### Cited Findings

**Published in academic journals**
- *Classroom versus app, 2025, Language Learning & Technology:* 337 Spanish speakers learning English over 16 weeks. App learners did better on general proficiency and receptive vocabulary; classroom learners improved significantly more in listening. App minutes correlated with written but not oral gains — [paper](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/c9d28f53-52cc-44b8-932e-fa637874fefc/content), [abstract page](https://www.researchgate.net/publication/395833174_The_effectiveness_of_app-based_and_classroom-based_instruction_on_L2_learning_and_motivation) [SNIPPET]
  - 207 of 544 invited participants dropped out, more of them from the app group. The authors warn that the remaining app users may be the most motivated — [paper](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/c9d28f53-52cc-44b8-932e-fa637874fefc/content) [SNIPPET]
- *Spanish from English, 2024, Language Learning & Technology:* 48 independent learners gained on all receptive and productive measures after about 27 hours over three months. Attrition was 30% — [paper](https://scholarspace.manoa.hawaii.edu/items/140c6a0c-0035-4c87-b678-a0d74dd53de3) [SNIPPET; independence not confirmed]
- *Turkish case study, 2019, ReCALL:* nine participants, one semester. All-round improvement and a moderate link between time and gains, with mixed motivation and dissatisfaction with teaching materials. Participants were also the researchers — [ERIC record](https://eric.ed.gov/?id=EJ1226279) [SNIPPET]
- *Review of 20 studies, 2024, Curricula:* works best as a complement to teaching, and questions whether it builds conversation on its own — [review](https://ejournal.upi.edu/index.php/CURRICULA/article/view/75706) [SNIPPET]
- *Attrition, 2025, Learning and Individual Differences:* among 601 Spanish and French beginners followed for six months, perseverance and age predicted who stopped. Effects were reported as small — [paper](https://www.sciencedirect.com/science/article/pii/S1041608025000809), [university page](https://experts.nau.edu/en/publications/l2-grit-and-age-as-predictors-of-attrition-in-mobile-assisted-lan/) [SNIPPET]. A related report by the same group is hosted by [Duolingo](https://duolingo-papers.s3.amazonaws.com/reports/Plonsky_etal_whitepaper_language_learning_grit_motivation_2023.pdf), so do not assume full independence.

**Company-run or company-promoted**
- *Jiang et al., 2021, Foreign Language Annals:* people who finished beginner Spanish or French had reading and listening scores in line with fourth-semester US university students — [paper](https://onlinelibrary.wiley.com/doi/10.1111/flan.12600), [Duolingo press release](https://investors.duolingo.com/news-releases/news-release-details/leading-language-research-journal-publishes-study-showing) [SNIPPET]
  - Critique: Duolingo's speaking study compared users with Duolingo's own targets, not with university learners — [CALL-EJ review](https://callej.org/index.php/journal/article/download/419/347/1013) [SNIPPET]
- *AI Video Call trial:* Japanese learners of English did at least two calls daily for 30 days. The effect on speaking was positive but small, and confidence did not change. Dropout was 20.1% with Video Call versus 7.6% in the control group — [Duolingo white paper](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_language_video_call_improves_speaking_2025.pdf) [SNIPPET; publication date conflicts, 2025 in the file name versus March 2026 in one commentary]

### Inferences
- "Equal to four semesters" applies to course completers, in reading and listening, in Duolingo's biggest courses. It should not be transferred to Hindi, whose course is far shorter.
- No study found covers Hindi or any other Indian language as the target.
- Honest marketing for a new app would promise a narrow, testable skill (for example, a five-minute chat with a grandparent) rather than "fluency".

### Gaps
- No large, independent, multi-year study of speaking was found.
- Share of all starters who reach A2 or finish a course: not found.
- Funding and author affiliations need checking in full texts, especially the 2024 study.

## 3. Gaps: what do learners complain about?

### Takeaway
The best-supported complaints are limits on free practice, disruptive course changes, pressure from game features, and weak spoken practice. Claims about grammar depth and AI errors are common, but rest mostly on user reports.

### Cited Findings

| Problem | Best evidence | Strength |
|---|---|---|
| **Speaking** | App time linked to written, not oral, gains in a [337-learner study](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/c9d28f53-52cc-44b8-932e-fa637874fefc/content) | Academic [SNIPPET] |
| **Hearts and energy** | Energy is used up by every exercise, even correct ones; [Android Authority writer quit over it](https://www.androidauthority.com/quitting-duolingo-energy-system-3599842/); [petition to restore hearts](https://www.change.org/p/duolingo-hearts-not-energy) | Press and users [SNIPPET] |
| **Course reshuffles** | Majority of about 5,100 respondents to a [July 2026 reader poll](https://www.androidauthority.com/duolingo-course-updates-poll-results-3690803/) said changes hurt them | Self-selected poll [SNIPPET] |
| **Streak and league pressure** | [Peer-reviewed qualitative study](https://dl.acm.org/doi/10.1145/3491140.3528274), 2022: forum posts plus 15 interviews | Academic, no prevalence figure [SNIPPET] |
| **Grammar explanations** | [Trustpilot](https://fi.trustpilot.com/review/duolingo.com) and [G2](https://learn.g2.com/is-duolingo-good) reviewers call them limited | Anecdotal [SNIPPET] |
| **AI content errors** | Users report repeated answers and mismatched Japanese audio; [one analysis](https://magica.com/news/duolingo-ai-first-course-changes-user-backlash) says an AI cause is not established | Anecdotal [SNIPPET; source inferred from a group of results] |
| **Small courses neglected** | April 2026 B2 expansion covered nine big courses and left out Hindi: [Android Authority](https://www.androidauthority.com/duolingo-course-upgrade-complaints-3685447/) | Press [SNIPPET] |

**Duolingo's side**
- Energy: the company says hearts penalized mistakes, and that learners do more under energy. No detailed data was found — [Duolingo blog](https://blog.duolingo.com/duolingo-energy/) [SNIPPET]
- Course changes: it said catch-up lessons were coming — [PiunikaWeb, 2 Apr 2026](https://piunikaweb.com/2026/04/02/duolingo-adding-catch-up-lessons-after-course-update-complaints/) [SNIPPET]
- Grammar: it argues explicit grammar teaching is mostly unnecessary — [blog](https://blog.duolingo.com/does-duolingo-teach-grammar). "Explain My Answer" is now free — [blog](https://blog.duolingo.com/explain-my-answer-now-free) [SNIPPET]
- Speaking: AI Video Call is due to reach all Super subscribers by the end of 2026 — [Q3 2026 letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm). Cost fell from about $0.30 to well under $0.01 per call — [Q3 2026 call](https://www.fool.com/earnings/call-transcripts/2026/11/04/duolingo-duol-q3-2026-earnings-call-transcript/) [SNIPPET]

**Courses made with AI**
- The 148 courses launched in 2025 used generative AI and mainly support beginner levels — [Duolingo release](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses) [SNIPPET, company]

### Inferences
- The energy complaint and the company's "friction" admission point the same way: limiting practice to sell subscriptions costs goodwill and growth.
- Speaking is a shrinking gap in big languages, at least for paying users. It is a safer opening in languages Duolingo serves thinly.

### Gaps
- No representative survey ranking complaints was found, so "most reported" cannot be established.
- Reddit could not be searched and no usable Hacker News threads surfaced. Ads and slow pace were not evidenced with a good source.
- App store ratings were not retrieved.

## 4. Hindi, Gujarati and other South Asian languages

### Takeaway
Duolingo's Hindi course is beginner level and much shorter than its flagships. No Gujarati course was found. Hindi appears to be the only South Asian language it teaches to English speakers.

### Cited Findings

**Hindi from English**
- May 2026: 28 units and 474 lessons, made up of an intro section (5 units) and an A1 section (23 units) — [unofficial tracker](https://www.duolingodata.com/) [SNIPPET; the exact page URL was not confirmed]
- July 2025: 32 units and 516 lessons, with intro and A1 — [unofficial tracker](https://duolingodata.com/dat/hifen32v2.html) [SNIPPET]
- On 25 May 2026 the tracker said the first four letter-and-sound units had been removed, and that a 60-unit A2 section was in beta. Release is unconfirmed — [tracker news](https://duolingodata.com/dailynews.html) [SNIPPET]
- Not among the nine courses extended to B2 in April 2026: English, Spanish, French, German, Italian, Portuguese, Japanese, Korean and Chinese — [Android Authority](https://www.androidauthority.com/duolingo-course-upgrade-complaints-3685447/) [SNIPPET]

**Hindi complaints**
- Competitor claim: Clozemaster calls it one of Duolingo's weakest courses, with roughly a third of the content of Spanish and a ceiling around A2 — [Clozemaster](https://www.clozemaster.com/blog/?p=7776) [SNIPPET, sells an alternative]. The tracker supports A1 rather than A2 as of May 2026.
- Learner, 2019: a Hinglish speaker found the tree "very short", struggled with grammar, disliked the alphabet section and wanted more everyday vocabulary — [blog](http://hindiforchristmas.blogspot.com/2019/02/duolingo-hindi.html) [SNIPPET, one person, old version]
- Learner who finished (date unknown): too short, and genders and verbs hard to work out from memorizing — [archived Duolingo forum](https://duolingo.hobune.stream/comment/54919903/I-finished-the-Hindi-course-Tips) [SNIPPET]

**Other South Asian languages**

| Language | Teaches it to English speakers? | Teaches English (or others) from it? |
|---|---|---|
| **Gujarati** | No, per [Preply](https://preply.com/en/blog/best-apps-to-learn-gujarati/), [Talkpal](https://talkpal.ai/culture/is-gujarati-available-on-duolingo/) and [Ling](https://ling-app.com/blog/no-gujarati-on-duolingo/) (all competitors) | None found |
| **Punjabi** | No, per [Ladoo](https://ladoo.net/is-punjabi-on-duolingo/) (competitor) | Yes, [English from Punjabi](https://lbbonline.com/news/Duolingo-Punjabi-English-course) |
| **Bengali, Tamil, Telugu** | No, per [Ladoo](https://ladoo.net/is-punjabi-on-duolingo/), which says Hindi is the only Indian language taught to English speakers | Yes, seven major languages: [Duolingo release](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses) |
| **Urdu** | None found | English from Urdu in A/B test from 25 June 2026: [tracker](https://www.duolingodata.com/dailynews.html) |

All rows are [SNIPPET].

### Inferences
- Duolingo treats South Asia mainly as a market for learning English. Diaspora learners who want a family language are poorly served, which is the clearest opening for a Hindi and Gujarati app.
- Gujarati is an open field on Duolingo. Hindi is not: a 60-unit A2 section would narrow the gap, so "longer than Duolingo" is not a durable advantage.
- The removal of letter units (if confirmed) makes guided script teaching a possible point of difference.

### Gaps
- No official Duolingo statement on Gujarati, or on Hindi's level, was found. Check the app's own course list before publishing the claim.
- Recent Hindi learner reviews on tone (tum/aap), audio quality or unnatural sentences were not found.
- Whether the A2 Hindi section has launched since May 2026 is unknown.

## 5. What to copy, what to avoid

### Takeaway
Copy the low daily bar, forgiveness and well-timed reminders. Avoid rationing practice, paid streak rescue and default-on competition.

### Cited Findings
- Misuse of game features was linked to competitiveness, overindulgence in playfulness and herding, with learners becoming fixated on the game and distracted from learning — [Mogavi et al., 2022, ACM Learning at Scale](https://dl.acm.org/doi/10.1145/3491140.3528274) [SNIPPET, academic]
- One interviewee's daily streak became a source of stress — [same paper, arXiv copy](https://arxiv.org/pdf/2203.16175) [SNIPPET]
- A student thesis reports seven participants feeling stress, guilt or superficial engagement from keeping a streak — [thesis, DiVA](https://www.diva-portal.org/smash/get/diva2:1971949/FULLTEXT01.pdf) [SNIPPET, not peer reviewed; total sample not captured]
- Shuttleworth on notifications: another one will usually show a win, until "at some point it'll be a bad experience", which is hard to see in tests — [transcript](https://github.com/ChatPRD/lennys-podcast-transcripts/blob/main/episodes/jackson-shuttleworth/transcript.md) [OPENED]

### Inferences
Judgments drawn from sections 1 to 4, not findings from any one source:

| Mechanic | Verdict | Reason |
|---|---|---|
| **One short lesson keeps the streak** | Copy | Big DAU driver; a single exercise was too little |
| **Two free freezes, plus earn-back** | Copy | Forgiveness beat payment for retention |
| **Explain the streak in one line** | Copy | Cheap, and a proven win |
| **Reminder near yesterday's time; stop if ignored** | Copy | Timing won tests; stopping limits nagging |
| **Focus on the first seven days** | Copy | Most of the retention gain is there |
| **Streak as the headline number** | Adapt | Pair with a real-skill measure, such as "can greet grandparents" |
| **Leaderboards** | Adapt: opt-in, or family and friends | Raised learning time 17%, but linked to misuse |
| **AI conversation** | Adapt | Small gain and higher dropout in Duolingo's own trial |
| **Energy or hearts** | Avoid | Rations practice; the company admits monetization friction |
| **Reordering courses under learners** | Avoid | Clear 2026 backlash; migrate progress carefully |
| **Unreviewed AI content** | Avoid | Trust risk; have native speakers check every Hindi and Gujarati line |

### Gaps
- No controlled test was found of whether streaks or leagues raise proficiency, as opposed to time spent.
- How common streak anxiety is among users is unknown.
