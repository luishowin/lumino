# LUTOS Learn (Lumino repository)

LUTOS Learn is an interaction-first educational platform: learners manipulate tangible digital objects and experiment with systems before connecting their discoveries to structured academic material.

**Current direction:** interactive learning playground for Years 7–11 (initial scope), covering Mathematics, English, Physics, Chemistry and Biology. Target devices: mobile, tablet and desktop. Investor-ready MVP target: 25 December 2026.

## Start here

- [Canonical product, learning and engineering specification](docs/PRODUCT_SPEC.md) — v2.0, 4 December 2026.
- [Project state](PROJECT_STATE.md) — actual implementation status and next actions.
- [Archived legacy prototype](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04) — original platformer/story-lesson prototype, frozen at commit `15bbadff3d61413808d2c0253b9be2bd4a435ca5`.
- [Historical story lesson migration](docs/lesson-migration-plan.md) — superseded product flow; retained as technical history.

The platformer campaign is no longer the product direction. This branch integrates the first Balance Workshop into the existing Mathematics roadmap. The public demo at [lumino-app](https://luishowin.github.io/lumino/lumino-app/) is the legacy prototype, not the new MVP. The repository name remains lumino; final branding is pending.

Mathematics now follows Cambridge Primary Stages 3–6 for learners aged 7–11. Its roadmap has short micro lessons with a number keypad and drag-to-order questions, plus the Number Balance playground. The Stage 6 lesson The mystery crate opens with the Balance Workshop.

## Run the existing prototype locally

Requires Node.js, npm and Python 3. From the repository root:

```sh
npm run check
npm test
npm start
```

Open http://localhost:4173/ for the introduction or http://localhost:4173/lumino-app/ for the app. The existing application uses browser-local progress and supports offline operation after a successful initial load. To play the workshop, open Mathematics → Linear equations → Introduction to Linear equations.

## Development

Read the canonical specification before implementing features. Preserve the archive branch and local uncommitted work. Start with a reviewed, accessible vertical slice of the Balance Workshop, then reuse proven primitives for other subjects. Do not reintroduce the campaign or require unrelated gameplay to access educational material.

Content must have stable identifiers, observable learning objectives, accurate reviewed models, a structured explanation, assessment, accessible equivalents and source/rights metadata. Do not commit secrets, private curriculum workbooks, learner data or unlicensed material.

Released under the [MIT License](LICENSE).
