# Lumino project state

**Last updated 8 December 2026**

Lumino’s first public prototype is live. The local build uses eight-section story lessons, with **“Build your way through this”** as the direction for the exploration game. [Open the live prototype](https://luishowin.github.io/lumino/lumino-app/)

## Current prototype

- Lumino is for learners aged 7–11. The welcome is a tap-to-continue introduction that is read aloud. Learners pick Linda or Charles, add a name and avatar, then play a four-puzzle warm-up that quietly places them at Cambridge Primary Stage 3–6. The tutors use scripted explanations and hints.
- Maths follows Cambridge Primary Stages 3–6. Stage 3 has eight three-minute micro lessons across four topics: place value, adding and subtracting, equal groups, and halves and quarters. They use pictures (base-ten blocks, number lines, fraction bars and groups), a number keypad, drag-to-order questions and an embedded Number Balance playground. The Number Balance playground is also on the roadmap with five challenges. The earlier IGCSE maths lessons were retired. Saves that referred to them keep their XP and streak.
- Physics, Chemistry, Biology and English each have four playable topic introductions. Motion also has eight skills lessons. Chemistry, Biology and English each keep their original starter.
- Six landscape trails include the Rice Fields bridge build and the canyon relay. Chemistry and Biology offer optional trail activities alongside their starter lessons.
- Profile shows the learner’s actual XP, streak, completed starters and trophies, with editable name and avatar, subject plans and tutor selection. Settings cover local goals, reminders, lesson help, display preferences and the sample league.
- The read-only guardian preview uses two sample learners. Guardian invitations, household accounts, enforcement of limits, and sound and music are future work.
- Progress, XP and streaks are saved on the learner’s device. The prototype can work offline after a successful first load. The public site runs on GitHub Pages from `main`.

The Physics and Chemistry gadget-building game, Biology Lab, Math Playground, English spaced practice and live AI tutoring are planned. Accounts, payments and full syllabus coverage are also future work.

## Original story lesson migration · 23 November 2026

The twelve original skills lessons moved to the shared story player. Each has worked and real-world examples, six scored choices, an ungraded explanation with a model answer, and a summary. Typed responses work without speech support. The player retains answers when moving back and returns learners to the same example after an optional trail or workshop. Sandbox is marked “Coming soon”.

The v4 storage key and lesson IDs carry forward. Historical best scores retain their original denominators, earlier starter misses join the matching curriculum skill, and existing completions keep their XP. That release used offline cache `lumino-v59`. Browser walkthroughs completed all twelve lessons, including Biology after an offline reload. Optional activity returns were checked for Cart Workshop, Rice Fields and the canyon relay. All twelve lessons still need educational review. See the [lesson checklist](docs/lesson-migration-plan.md).

## Interface update · 22 November 2026

- Added pixel-art navigation, subject and reward icons, plus four hoodie avatars. The subject artwork appears in onboarding, Learn and Profile. Trophy tiers and inactive reward states remain visually distinct.
- Added a progressive blur below scrolling content and kept the dock controls sharp. The active starter lesson keeps the yellow outline, and the learning-plan card uses a muted `#2E4353` outline.
- Added the Profile and Settings views without a new progress storage key. Existing progress and tutor choices carry over. New artwork and modules are included in the offline cache.
- Refined the Learn roadmaps: the landscape scenery now reaches the bottom edge behind the dock, a dark scrim keeps map and dock text legible, and the join between the two scene images sits behind the middle topic marker. Removed the seam under the top bar, hid the Learn scrollbar and added about 30px more breathing room beneath the dock on desktop. On touch devices, including iOS, the bottom inset matches the side gutter so the dock does not sit too high above the bottom edge.

## Chapter markers · 23 November 2026

- Rebuilt the Learn roadmap headings as chapter markers. Each band now shows its level, a larger topic title and a soft radial haze instead of a solid card. The active band and its “Your level” chip use the banana accent.
- The two landscape images now overlap in a masked crossfade with a dusk haze at the join. The route stays above the haze and below the marker text.
- Bumped the app, roadmap module, stylesheet and offline cache versions so the new markup and styles load together.

## PWA icons · 23 November 2026

- The installed app icons now use a white background: 192px and 512px any-purpose icons, a safe-zone maskable icon and a 180px Apple touch icon generated from the voxel mark. The transparent in-app logo and favicon are unchanged. That release used offline cache `lumino-v54`.

## Curriculum progress

Maths now follows Cambridge Primary Mathematics, Stages 3–6. The other four subjects are still mapped to the handpicked Cambridge IGCSE syllabuses below until they are rebased for ages 7–11. The private authoring workbook maps 1,466 entries to syllabus pages and links five current starters and six planned activities to objectives. Five one-page subject maps give authors a quick overview. The workbook, source PDFs and maps are kept in the local curriculum folder.

| Subject | Cambridge IGCSE syllabus | Exam years |
| --- | --- | --- |
| Physics | 0625 | 2026–2028 |
| Chemistry | 0620 | 2026–2028 |
| Biology | 0610 | 2023–2025 |
| First Language English | 0500 | 2027–2029 |

## Roadmap milestone in the local build

Learn opens each subject at its current lesson on a downward roadmap. Each of the 20 topics has a four-minute introduction in the story player. Lesson numbers follow topic and group order. The two sides of the winding path alternate, with gold marking the current lesson and mint marking completed lessons. Learners can start any published lesson directly. The confidence check still marks the suggested level.

Cart Workshop and the desert relay follow the average-speed group. The Rocky Mountains swing follows conservation of energy. The Rice Fields, City, Rainforest and Wheat Fields trails follow their subject starters. Each topic ends with a named sandbox or workshop marked “Coming soon”.

The current offline cache is `lumino-v63`. Older v4 saves retain their previous next lesson by ID. Migration adds no completions or rewards. All 20 new introductions await educational review.

- Each run shows approach distance, time, average speed and braking distance. The simplified model holds the cart, track and braking speed constant while learners change the tyres.
- Practise uses tagged Physics answers to find skills for review and offers fresh questions in the lesson interface. The other subjects offer starter review. Lesson-level saves preserve existing starter completions, XP and streaks.
- Ranks includes the streak calendar, goals and trophies. The first eligible lesson each day activates a 30-minute double-XP boost.
- Next, have an educator review the model and prompts. In a small learner test, check whether learners can connect their changes to the result and explain what the evidence shows.

## Follow-on activities

| Subject | Planned experience |
| --- | --- |
| Chemistry | Build an insulated carrier, compare melting across materials, and use the revised carrier on a warm trail. |
| Biology | Run a virtual photosynthesis experiment. Change light intensity while holding other variables steady and interpret the results. |
| Mathematics | Change a line’s slope or intercept and see the equation, graph and value table update together. |
| First Language English | Read short and long stories, discuss texts with AI tutors, and practise gap-fills, sentence writing, rewriting and passage reconstruction through spaced review. Use text evidence in comprehension and analysis answers. |

## Release checks

The roadmap build passed `npm run check` and `npm test`. A 390 × 844 Chrome walkthrough opened all 20 introductions using the keyboard, launched all seven playable activities, checked the coming-soon feedback and completed the first introduction in each subject. Biology also completed after an offline reload. Returning to Learn centred the next lesson and updated the path colour. Desktop layout was checked at 1280 × 800.

The 23 November chapter-marker and PWA-icon update passed syntax checks and all 15 progress tests. Local browser checks covered desktop and mobile layout, the blended roadmap scenery, chapter-marker contrast and wrapping, route alignment, dock spacing, the simulated iOS safe-area inset, scrollbar behaviour and the white install icons. The service-worker asset list was checked against the repository files. Verify the public prototype after GitHub Pages finishes publishing.
