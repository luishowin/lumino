# LUTOS Learn — project state

**Last updated:** 8 December 2026  
**Phase:** Five Maths playground lessons implemented on the design branch  
**Canonical requirements:** [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md)

## Confirmed repository baseline

- Default branch: `main`. The former `game-first` branch was at the same pre-pivot commit when inspected.
- Archived snapshot: [archive/legacy-prototype-2026-12-04](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04), verified at `15bbadff3d61413808d2c0253b9be2bd4a435ca5`.
- The root HTML/CSS/JS, `lumino-app/`, `adventure/`, `tutor/`, assets, manifest, service worker and tests formed the starting point for this branch.
- Previous documentation records 32 playable story lessons, five subject roadmaps, local progress, scripted tutors, Cart Workshop, landscape trails and offline capability. Historical tests and educational review gaps are preserved in the [previous project state](https://github.com/luishowin/lumino/blob/archive/legacy-prototype-2026-12-04/PROJECT_STATE.md).
- The existing curriculum workbook is described in previous docs but is private and was not inspected. Curriculum research for the new international framework is not complete.

## Direction and release status

| Area | State |
| --- | --- |
| Interaction-first product direction | Agreed |
| Platformer removal from active product | Agreed, not implemented |
| Archive of committed prototype | Created and verified |
| Canonical specification v2.0 | Documented |
| International curriculum source matrix | Planned; starting sources and schema documented |
| Maths playground lessons | Five lessons on the design branch, with practice and next-lesson navigation |
| Physics / Chemistry / Biology / English new demos | Not implemented; legacy Cart Workshop is a reuse candidate |
| New design, motion and sound systems | Planned |
| Accessibility target and test plan | Specified; conformance not verified |
| Attention/learning pilot | Planned; no efficacy findings |
| Investor-ready Christmas MVP | Target, not delivered |

## Changes on the feature branch

- Open Mathematics and choose any of the five lessons. Each opens on an interactive scene, then explains the solved state, offers a fresh practice problem and opens the next lesson. **Work it through** retains the longer story lesson. The two equation lessons share one balance and packing scene. Fractions, Patterns and Quadratics reuse touch and snap placement. The hint widget uses local scene state. See the [lesson formula](docs/LESSON_FORMULA.md) and [chapter plans](docs/MATHS_PLAYGROUNDS.md).
- The introduction now uses illustrated sandpit, wooden block, brick and balance scenes to explain learning through play. The public website describes the approach and links three research sources. The tutor picker shows Lizzie and Charles, with a matching Charles portrait across the picker and dialogue. Dialogue boxes use the shared panel style without the edge stripe.
- Learn and Practise share a top-left subject dropdown with subject icons, a selected checkmark, keyboard navigation and a focus outline that follows the angled corner. Switching subjects preserves the current tab.
- All five roadmaps display full-height seasonal park strips with transitions sampled from adjoining artwork. The playground footer, seasonal scenery and new lesson assets are included in offline cache `lumino-v77`.

## Verification and next steps

`npm run check` validates 32 story entries and their offline declarations. `npm test` covers the Maths route and scene validation alongside progress, roadmap, practice and installation behaviour. Verify the dropdown, seasonal seams, touch controls and offline reload on devices before release.

Review the maths lesson with learners, then build the Physics, Chemistry, Biology and English playgrounds. Curriculum mapping, accessibility testing and the learning pilot remain open. See the [product specification](docs/PRODUCT_SPEC.md) for the release criteria.
