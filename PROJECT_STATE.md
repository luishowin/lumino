# LUTOS Learn — project state

**Last updated:** 4 December 2026  
**Phase:** Product pivot documented; implementation pending  
**Canonical requirements:** [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md)

## Confirmed repository baseline

- Default branch: `main`. The former `game-first` branch was at the same pre-pivot commit when inspected.
- Archived snapshot: [archive/legacy-prototype-2026-12-04](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04), verified at `15bbadff3d61413808d2c0253b9be2bd4a435ca5`.
- The root HTML/CSS/JS, `lumino-app/`, `adventure/`, `tutor/`, assets, manifest, service worker and tests remain the legacy implementation.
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
| New experience runtime / Balance Workshop | Not implemented |
| Physics / Chemistry / Biology / English new demos | Not implemented; legacy Cart Workshop is a reuse candidate |
| New design, motion and sound systems | Planned |
| Accessibility target and test plan | Specified; conformance not verified |
| Attention/learning pilot | Planned; no efficacy findings |
| Investor-ready Christmas MVP | Target, not delivered |

The public legacy application may still be available at [lumino-app/](https://luishowin.github.io/lumino/lumino-app/). Its live availability was not checked in this documentation change. No runtime edits, deployment, code execution or browser tests were performed.

## Next implementation sequence

1. Confirm scope, age-band interpretation, team ownership and review capacity by the proposed 7 December gate.
2. Pull current documentation, preserve any local changes, run `npm run check` and `npm test`; log baseline.
3. Build accessible interaction-first Mathematics vertical slice with model, reset, challenge, study and transfer.
4. Validate scientific model, usability and device performance. Add Physics as second flagship; implement shared primitives only as needed.
5. Build remaining subject demos, conduct curriculum mapping, polish, accessibility and formative research.
6. Freeze scope, prepare and deploy investor release after checks. Record actual coverage, test evidence, unresolved limitations and rollback.

Full details, acceptance criteria, dates and contingencies are in the canonical specification. The historical story lesson migration document is no longer an active product requirement.
