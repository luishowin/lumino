# LUTOS Learn — project state

**Last updated:** 14 December 2026  
**Phase:** Play-first Learn, a Practise classroom, Socratic hints and process scenes  
**Canonical requirements:** [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md)

## Confirmed repository baseline

- Default branch: `main`. The former `game-first` branch was at the same pre-pivot commit when inspected.
- Archived snapshot: [archive/legacy-prototype-2026-12-04](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04), verified at `15bbadff3d61413808d2c0253b9be2bd4a435ca5`.
- The root HTML/CSS/JS, `lumino-app/`, `adventure/`, `tutor/`, assets, manifest, service worker and tests formed the starting point for this branch.
- Previous documentation records 32 playable story lessons, five subject roadmaps, local progress, scripted tutors, Cart Workshop, landscape trails and offline capability. Historical tests and educational review gaps are preserved in the [previous project state](https://github.com/luishowin/lumino/blob/archive/legacy-prototype-2026-12-04/PROJECT_STATE.md).
- The existing curriculum workbook is described in previous docs but is private and was not inspected. Curriculum research for the new international framework is not complete.

## Learn plays, Practise teaches · 14 December 2026

- **Learn is play-first.** A Learn lesson is the hands-on opener, one Big idea card with an animated scene, the play questions and one quick check: about a fifth of the lesson's text. The full lesson (goals, key words, concepts, worked examples, every quiz question and the summary) is a **class** in Practise. Both come from the same lesson file (`storySession(lesson, { mode: 'play' | 'class' })`). Classes are always open; if the learner has not played the Learn lesson yet, the class suggests it first. `classResults` keeps class stars apart from `lessonResults`, which still drives the roadmap.
- **Socratic hints.** Every graded question and every opener has three hints, each a question: what to look at, how the parts relate, then a partial step. Multiple-choice questions also have a guiding question for each wrong option. A first wrong answer strikes the option out and asks that question; the learner gets one retry before the answer is shown. Only the first attempt counts towards mistakes. The Practise tutor explains by asking ("I’m not sure" moves down the ladder, "Show me" explains). `scripts/check-lessons.mjs` rejects hints that are not questions or that give the answer away. The contract for a live model is in [docs/tutor-socratic.md](docs/tutor-socratic.md).
- **Process scenes.** `lumino-app/scenes.mjs` draws 29 animated SVG scenes the learner can scrub with a slider or play: an ice cube melting, water boiling, sugar dissolving, a nail rusting, atoms rearranging, neutralisation, reaction rates, circuits, energy on a ramp, collisions, braking, photosynthesis, cells, digestion, inheritance, a paragraph burger, inference, persuasion, word choice, regrouping and sharing. Every science and English lesson shows one on its Big idea card. Worked-example steps light up their stage, and some quiz questions show a still.
- **Space on every screen.** In landscape, lessons put the card on the left and the tutor, hints and buttons in a rail on the right. Short landscape phones get a compact layout. Tablets get a wider card, and the box of play pieces sits beside the stage when there is room. On wide screens and short landscape phones the four sections move into a left side rail; very wide screens show the daily lesson as a Today panel. Ranks and You use two columns from 60rem.
- **Swarm layout test.** `npm run swarm` opens every main screen and lesson card in headless Chrome at 24 viewports (phones, tablets, laptops and desktops, portrait and landscape). It reports overflow, covered or overlapping controls and clipped text in `test-results/swarm/`, with screenshots. Run it after UI changes.

## Primary maths and playgrounds · 8 December 2026

- Mathematics follows Cambridge Primary Stages 3–6 for learners aged 7–11. Stage 3 has eight three-minute micro lessons across place value, adding and subtracting, equal groups, and halves and quarters. The lessons use pictures (base-ten blocks, number lines, fraction bars and groups), a number keypad and drag-to-order questions. The earlier IGCSE maths lessons were retired. Old saves keep their XP and streak and restart maths at 1.01.
- Number Balance is a drag-and-drop pan balance with five challenges. It appears on the roadmap and inside lesson 3.02, Balance it!. The Balance Workshop, which used to sit in the retired linear-equations lesson, now opens lesson 5.01, The mystery crate, in Stage 6 Missing numbers. There, letters stand for unknown numbers.
- Dictation shows live text and keeps the last words when you tap Submit. The PWA adds iOS splash screens, home-screen shortcuts and an update prompt.

## Direction and release status

| Area | State |
| --- | --- |
| Interaction-first product direction | Agreed |
| Platformer removal from active product | Agreed, not implemented |
| Archive of committed prototype | Created and verified |
| Canonical specification v2.0 | Documented |
| International curriculum source matrix | Planned; starting sources and schema documented |
| Balance Workshop | Integrated into the first Linear Equations lesson |
| Physics / Chemistry / Biology / English new demos | Not implemented; legacy Cart Workshop is a reuse candidate |
| New design, motion and sound systems | Planned |
| Accessibility target and test plan | Specified; conformance not verified |
| Attention/learning pilot | Planned; no efficacy findings |
| Investor-ready Christmas MVP | Target, not delivered |

## Changes on the feature branch

- Open Mathematics → Linear equations → Introduction to Linear equations. In Playground, learners add or remove weights, undo a move or reset. Challenge asks for a prediction and matching moves. The existing lesson cards connect those moves to equations and a graded quiz. The lesson keeps its original ID and progress history.
- The introduction now uses illustrated sandpit, wooden block, brick and balance scenes to explain learning through play. The public website describes the approach and links three research sources. The tutor picker shows Lizzie and Charles, with a matching Charles portrait across the picker and dialogue. Dialogue boxes use the shared panel style without the edge stripe.
- Learn and Practise share a top-left subject dropdown with subject icons, a selected checkmark, keyboard navigation and a focus outline that follows the angled corner. Switching subjects preserves the current tab.
- All five roadmaps display full-height seasonal park strips with transitions sampled from adjoining artwork. The playground footer, seasonal scenery and new lesson assets are included in offline cache `lumino-v76`.

## Verification and next steps

`npm run check` validates 36 story entries, their offline declarations, hints and scenes. `npm run swarm` checks layout on 24 viewports. `npm test` covers the balance model and lesson flow alongside progress, roadmap, practice and installation behaviour. Verify the dropdown, seasonal seams, touch controls and offline reload on devices before release.

Review the maths lesson with learners, then build the Physics, Chemistry, Biology and English playgrounds. Curriculum mapping, accessibility testing and the learning pilot remain open. See the [product specification](docs/PRODUCT_SPEC.md) for the release criteria.
