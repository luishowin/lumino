# LUTOS Learn — Product, Learning and Engineering Specification

**Version:** 2.0 · 4 December 2026  
**Status:** Active product direction; implementation pending  
**Repository:** luishowin/lumino (legacy repository name retained)  
**Release target:** Investor-ready working MVP by 25 December 2026  
**Historical baseline:** [Archived prototype](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04) at `15bbadff3d61413808d2c0253b9be2bd4a435ca5`

This specification supersedes the adventure/platformer, gaming-ratio and lesson-first product plans. It defines the product to build next, not a claim that the features described here already exist. MUST denotes a release requirement; SHOULD denotes a design recommendation; MAY denotes an optional improvement. Targets, technical choices and illustrative content marked proposed are subject to validation and scope review. The [project state](../PROJECT_STATE.md) describes implementation status, not future intent.

## 1. Product charter

LUTOS Learn is an interactive educational platform that transforms abstract academic concepts into tangible digital experiences. Learners touch, manipulate, construct, predict, experiment, observe and discover relationships before encountering their formal academic representation. Purposeful visual design, animation, sound and accessible interaction support curiosity and sustained attention.

**Product promise:** Make learning worth paying attention to.  
**Design mantra:** Play. Discover. Understand.  
**Positioning:** An interactive learning playground, not a conventional game with lessons attached and not a quiz app with decorative rewards.

The client clarified that gaming means the qualities that make play compelling, illustrated by children learning mathematics with physical counting blocks. The platform should reproduce the useful qualities of physical manipulatives in age-appropriate digital environments, with additional capabilities such as controlled variables, repeated trials, reversible actions and immediate representations of otherwise invisible processes.

### 1.1 Decisions recorded

| Decision | Status |
| --- | --- |
| Interaction-first learning; structured material follows experiential discovery | Agreed direction |
| Remove platformer campaign, character movement, traversal and story gating from the active product | Agreed direction |
| Visual quality, animation, sound design, accessibility and disability inclusion are core product concerns | Agreed direction |
| Sustained attention through meaningful digital interactives is the differentiating hypothesis | Agreed direction; evidence not yet established |
| Initial curriculum Years 7–11; English, Mathematics, Physics, Chemistry, Biology | Agreed scope; school-year interpretation provisional |
| Mobile, tablet and desktop | Retained target platforms |
| Investor-ready working MVP, beautifully packaged by Christmas 2026 | Agreed deadline |
| Research education systems in the US, UK, African countries, India, China and Australia | Agreed workstream |
| Preserve a copy of existing prototype before updating the original | Agreed migration strategy |
| Five exemplar experiences, three-experience fallback, browser-first architecture and research design below | Proposed implementation baseline |

Retire the former 80:20 or 20:80 split: play and education are not separate allocations of screen time. A game mechanic qualifies when it advances the learning objective. Remove obligatory XP, streak pressure, timed boosts, leaderboards, combat, lives, coins and unrelated movement from the MVP experience. Existing progress may be retained without using reward loops as a primary design mechanism.

### 1.2 Problem, audience and value

Learners encounter many competing sources of stimulation. Passive explanations and abstract representations can be difficult to engage with, especially when the learner has no prior mental model. LUTOS aims to offer a more inviting and cognitively productive alternative: a learner acts on a system, sees a consequence, develops a hypothesis, and connects that experience to disciplinary language.

Primary users are secondary-school learners, with earlier project positioning around teenagers (13+). Years 7–11 in England normally encompass ages 11–16; the scope therefore cannot simultaneously be treated as a strict 13+ age gate. Confirm age bands and consent handling before recruitment or public accounts. The later “12 to 18” expansion from the meeting is ambiguous (school years versus ages), and is not a committed grade range. Do not model Year 18 as a real grade. Provide curriculum pathways rather than assuming equivalence between age and grade.

Secondary stakeholders: parents/guardians, teachers, content reviewers and potential investors. The MVP is learner-facing and investor-demonstrable; school administration, live AI tutoring, paid subscriptions and guardian accounts are not needed to prove the thesis.

### 1.3 Ethical attention design

Meaningful interaction, not maximum stimulation, is the objective. Avoid infinite scrolling, random rewards, artificial scarcity, manipulative notifications, forced replay, compulsory timers, public ranking and punitive streaks. No advertising or third-party behavioral tracking in the MVP. Sessions should have clear stopping points and voluntary replay. Decorative motion, background music and effects must not obscure the concept or interrupt concentration. Offer a quieter experience without reducing academic access.

Do not claim LUTOS treats ADHD, increases concentration in every child, or is clinically proven. Engagement is not identical to attention, enjoyment is not equivalent to learning, and completion time alone is not an outcome. The intended benefit must be tested against appropriate controls.

## 2. Learning architecture

### 2.1 Core loop

1. **Play:** enter an immediately understandable scene with one inviting action and a low-cost reset. Minimal instruction.
2. **Experiment:** vary, compare, combine, separate, predict or construct. Give immediate consequential feedback.
3. **Discover:** guide the learner to notice an invariant, causal relationship, pattern or useful strategy. Ask what they predict and why.
4. **Understand:** connect the concrete behavior to diagrams, notation, vocabulary, equations, worked examples and formal definitions. Reveal progressively rather than withholding help.
5. **Apply:** solve a novel problem without simply copying the original action. Give explanatory feedback, and offer a return to the experiment.

The concrete–pictorial–abstract sequence, guided discovery, formative feedback and retrieval practice are conceptual foundations. They are not proof that this particular product improves learning. Use scaffolds; unguided exploration alone can lead to misconceptions. Include an explicit bridge from visual representation to symbolic representation and a transfer task. Allow returning to earlier stages, skipping familiar material, opening accessible explanations immediately, and choosing another experience.

### 2.2 Experience modes

- **Playground:** open-ended manipulation within bounded, accurate rules. No grading, compulsory countdown, or penalty for failure.
- **Challenge:** short, meaningful objective with initial state, constraints, optional prediction, progressive hints, observable success condition and feedback.
- **Study:** concise formal material linked to the same objects and outcomes. Includes vocabulary, diagrams, formulas/units, worked example, misconception correction, retrieval and transfer.

Modes are different views/configurations of the same conceptual system, not three independently coded products. A learner may enter via any mode; recommended first-time sequence is playground → challenge → study → apply. Do not lock necessary accessibility alternatives behind progression. Completion marks evidence of a competency, not simply time spent.

### 2.3 Authoring requirements

Every published experience MUST have a stable identifier and version, subject, concept/competency IDs, prerequisite IDs, intended learner band, objectives phrased as observable abilities, interaction instructions, simplified-model assumptions, initial state, possible actions, feedback rules, reset behavior, one guided challenge, formal explanation, one independent assessment, accessibility alternatives, curriculum evidence, review status, source/asset rights and known limitations. An educator checks both the simulation and structured material. No invented mapping or automatic publication of AI-generated content.

Hints should progress from attention cue → relevant relationship → partial worked step → explanation. Hints are available without shame. Assess with both a near-transfer task and, where practical, a different representation or context. Support numerical tolerance and valid alternative responses; never grade by fragile exact string matching where reasoning is the goal. Open responses may use self-comparison/model answers in the MVP, explicitly labeled ungraded.

## 3. Curriculum and international research

### 3.1 Common knowledge framework

Separate the canonical knowledge model from national pathways. Concepts carry stable IDs, prerequisite edges, competencies, misconceptions, representations and difficulty; country/board mappings are versioned relationships to those concepts, not duplicates of simulations. Use English-language content initially, SI units where appropriate, configurable unit/notation examples and localization-ready text. No assumption that one English curriculum maps to an additional-language curriculum.

The existing project state records a private Cambridge IGCSE authoring workbook with 1,466 entries and subject maps. Retain that mapping as a starting resource; its contents have not been inspected for this update. Review dates and editions (particularly the expired Biology 2023–25 syllabus) before reusing. Keep private source documents and licensed material out of this public repository.

### 3.2 Research scope and source register

The following are starting references, not a completed or verified cross-curriculum intersection. Researchers must capture the effective edition, jurisdiction, exact standard code and source passage before marking a mapping reviewed.

| Geography | Starting authority | Important differences to record |
| --- | --- | --- |
| US | [Common Core](https://www.thecorestandards.org/), [NGSS](https://www.nextgenscience.org/), state education agencies | State adoption, middle/high school bands, integrated versus discipline-specific science |
| UK | [England KS3/KS4](https://www.gov.uk/national-curriculum/key-stage-3-and-4), relevant GCSE boards; later Scotland, Wales, Northern Ireland | Separate national systems and qualifications; changing curriculum editions |
| Kenya | [KICD](https://kicd.ac.ke/), junior and senior school curriculum designs | Competency-based structure, transition and integrated science |
| South Africa | [DBE CAPS](https://www.education.gov.za/Curriculum/CurriculumAssessmentPolicyStatements%28CAPS%29.aspx) | Senior Phase vs FET, Natural Sciences and later discipline choices |
| Nigeria | [NERDC](https://www.nerdc.gov.ng/) | Junior/senior secondary structure and applicable edition |
| Ghana | [NaCCA](https://nacca.gov.gh/) | Common Core Programme and secondary pathways |
| India | [NCERT](https://ncert.nic.in/), [CBSE](https://cbseacademic.nic.in/) | National/state boards, effective editions, integrated science |
| China | [Ministry of Education](https://www.moe.gov.cn/) | Compulsory education vs upper secondary; language/translation and local implementation |
| Australia | [Australian Curriculum](https://www.australiancurriculum.edu.au/), [government overview](https://www.education.gov.au/australian-curriculum) | F–10 v9 and jurisdiction-specific senior secondary pathways |
| International reference | [Cambridge International](https://www.cambridgeinternational.org/) | IGCSE subject codes, examination years and curriculum level |

Kenya, South Africa, Nigeria and Ghana are a proposed initial African sample, not a claim of continental representation. England is the initial UK comparator. Verify direct subject documents, licensing, jurisdiction and version before production. Prioritize breadth of mapping for five MVP concepts, then deepen coverage; do not wait for every country to be completely mapped to begin implementation.

### 3.3 Research workflow and deliverables

1. Acquire authoritative current framework and syllabus for each relevant school band; log source, effective dates, version, retrieval date, grade labels and assessment structure.
2. Extract learning outcomes in original language; use reviewed translations where needed, not automatic translation alone. Paraphrase to avoid reproducing copyrighted texts; retain exact source locators.
3. Normalize subject, concept, prerequisite, observable competency, depth and representation (concrete, pictorial, abstract, laboratory, reading, writing).
4. Map each outcome to one or more canonical concept IDs and classify equivalence as exact, partial, absent or not reviewed. Distinguish absence of evidence from true absence.
5. Build a country-by-concept matrix, including grade range and differences in teaching sequence or assessment demand. Count distinct jurisdictions with verified matches; report denominators and gaps.
6. Record teaching concepts that recur: inquiry, prediction/testing, fair tests, observation, data interpretation, mathematical modeling, evidence-based reading/writing, problem solving and scientific reasoning. Validate these against the actual frameworks, not generic assumptions.
7. Rank common concepts by curricular breadth, prerequisite leverage, interaction suitability, misconception importance, accessibility and estimated development effort. Have subject specialists sign off.
8. Produce authoring briefs, review records and a versioned curriculum catalogue. Update mappings when standards change; do not rewrite the underlying simulation solely because a grade boundary changes.

Required matrix fields: jurisdiction, board, source URL, edition/effective dates, retrieval date, grade/age band as stated, subject, standard code/page/section, paraphrased outcome, concept ID, competency ID, prerequisite IDs, depth, mapping status, assessment evidence, interaction candidate, reviewer, date reviewed, notes and licensing constraints.

### 3.4 Candidate subject taxonomy (unverified)

| Subject | Foundational domains | Representative later extensions |
| --- | --- | --- |
| Mathematics | Number, fractions, ratio, percentages, algebra, geometry, measurement, statistics, probability | Functions, simultaneous equations, trigonometry, transformations, distributions |
| Physics | Measurement, motion, forces, energy, heat, electricity, magnetism, light, sound | Fields, waves, momentum, circuits, quantitative modeling |
| Chemistry | Particle model, matter, elements, atoms, compounds, mixtures, separation | Bonding, equations, acids/bases, rates, conservation, quantitative chemistry |
| Biology | Cells, organisms, nutrition, body systems, ecosystems | Photosynthesis, respiration, heredity, reproduction, evolution, homeostasis |
| English | Vocabulary, sentence structure, comprehension, composition | Inference, evidence, rhetoric, editing, argument, genre and comparative analysis |

These domains are research candidates, not guaranteed material for every year or jurisdiction. Develop progression as prerequisite-based clusters with school-year labels applied through curriculum mapping. Content for Years 7–11 is the initial product breadth, not a promise of complete syllabuses by Christmas.

## 4. User experience and information architecture

### 4.1 Product surfaces

| Surface | Required behavior |
| --- | --- |
| Public introduction | Communicate interaction-first proposition; invite immediate demo; clearly label MVP and actual coverage |
| Explore / Home | Subject cards, featured experience, resume recent activity, browse by concept and level |
| Subject detail | Topic clusters, objectives, prerequisites, playable vs planned status and progress |
| Interactive workspace | Main scene, clear action affordances, contextual instruction, reset/undo as appropriate, accessible controls, mode switch, sound and motion settings |
| Challenge | Objective, feedback, hints, completion and next suggested learning step; no compulsory speed |
| Study | Structured explanation, diagrams, formulas, examples, retrieval/transfer, back to relevant interactive |
| Progress / Profile | Competency evidence and optional preferences; local state and reset/delete controls |
| Settings | Sound levels, mute, reduced motion, text size, contrast/visual alternatives, input preferences and focus mode |

Navigation SHOULD be shallow: Explore, Progress, Settings (profile may contain settings). No mandatory sign-up for demonstration. Existing subject selector, reusable icons and profile preferences may be adapted if they meet the new visual and accessibility system. No fake content entries that appear playable; clearly mark future topics or omit them from demo. Learners can return to the workspace with state intact and exit without losing completed work.

### 4.2 Interaction grammar

Use direct manipulation where it expresses a concept: select, move, stack, snap, connect, rotate, split, group, adjust, compare, run, pause, step, reset. Every action should have a visible affordance and immediate feedback. Objects must have predictable hit areas, meaningful boundaries and consistent behavior. Invalid moves explain why and are reversible. The learner should be able to identify the main variable and change it without accidentally scrolling the page.

Use mouse, touch and keyboard input via common semantic commands. Select-and-place, plus/minus buttons, lists or numeric controls must provide equivalent non-drag operation. In narrow viewports prioritize the scene, with accessible controls below or beside it; never hide the only method behind hover. Respect safe-area insets, browser zoom, orientation and back navigation. Avoid accidental double actions from mixed pointer/click handling.

### 4.3 Visual art direction

The desired feeling is premium, playful, tangible and age-appropriate: an interactive museum exhibit or creative workshop, not preschool clip art and not an intimidating worksheet. Strong hierarchy, clean typography, clear silhouettes, textured or dimensional objects where useful, restrained palettes, visually distinct subjects and coherent materials. Use color to guide attention, not encode the only meaning. Reserve the most salient accent for actionable objects or observations relevant to the task. Avoid unnecessary decorative motion, tiny labels, overloaded dashboards and busy backgrounds. Reuse legacy artwork only when appropriate and licensed; final name, logo, exact palette and typeface remain open. LUTOS Learn is the working product name; do not rename the repository, PWA identifiers or deployment during this documentation commit.

Establish tokens for surfaces, foreground, accents, subject palettes, status, type scales, spacing, radii, depth, control size and motion. Define object states (idle, hover/focus, selected, held, valid target, invalid, placed, changed, completed, disabled). Every state must remain distinguishable in reduced motion and without sound. Test light/dark or high-contrast variants if included; do not sacrifice legibility for glass or atmospheric effects.

### 4.4 Motion and audio design

Motion must explain changes or confirm actions: acceleration, settling, snapping, linking, state transitions, comparisons and cause-and-effect. Animate with transform/opacity when possible; avoid layout thrash. Proposed design tokens: immediate response 0–100 ms, simple confirmation 100–200 ms, transitions 180–350 ms; physically meaningful simulation duration follows the model, not UI timing. Do not imply motion or magnitude incorrectly. Honor prefers-reduced-motion and explicit settings; substitute instant transitions, clear before/after values or static highlights. Provide pause and step controls for changing scenes.

Sound should feel intentional: tactile clicks, soft placement, material-specific impacts, connection sounds and subtle discovery cues. Use distinct sounds for event semantics, not a continuous reward soundtrack. Separate effects, ambience and optional narration controls; default ambience off or low, never autoplay before user gesture, offer mute everywhere, avoid sudden loudness and repetitive rapid triggering. All information conveyed in sound must also appear in text/visual/state feedback. No sound dependency for task completion. Use licensed or original audio; document source, license and attribution. Optional haptics only on supported devices, opt-in or easily disabled; never convey essential information solely through vibration.

### 4.5 Accessibility and inclusive design

Target WCAG 2.2 AA for web surfaces, supplemented by game-specific accessibility review. This is a target, not a conformance claim. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [dragging alternatives](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements) are reference standards.

| Requirement | Acceptance approach |
| --- | --- |
| Keyboard and motor access | Every required action via keyboard and single-pointer alternative to dragging; visible focus, logical order, no traps, no forced precision/timing |
| Visual access | Semantic controls, descriptive labels, readable text, structured state summaries, non-color indicators, contrast target 4.5:1 normal text / 3:1 large text and essential UI as applicable |
| Touch | Aim for 44×44 CSS px controls, respect WCAG minimum target criteria, avoid overlapping targets and hover-only controls |
| Screen readers | Announce relevant state changes without flooding live regions; expose values, relationships, objective and accessible equivalent scene controls |
| Blind/low vision learners | Text/numeric/table alternatives and nonvisual workflows conveying the same learning objective, not merely alt text for a canvas |
| Hearing access | Captions/transcripts and non-audio equivalents; no audio-only task or cue |
| Reading and cognitive access | Plain language, short instruction chunks, consistent layout, adjustable text/spacing, optional narration and replayable instructions |
| Sensory/attention access | Reduced motion, quiet/focus mode, no flashing effects, independent audio controls and no compulsory timers |
| Zoom/reflow | Test 200% text zoom and applicable reflow; provide accessible alternatives to essential spatial layouts |
| Error recovery | Reset/undo, actionable error text, preserve work across modal navigation; confirmation for destructive resets |

Settings persist locally and apply across modules. Offer alternatives without requiring a disability disclosure. Include disabled learners in appropriate usability research when feasible; do not infer diagnoses or promise treatment. Automated checks are necessary but insufficient: conduct keyboard-only, screen-reader, touch and reduced-motion manual testing. Where an equivalent interaction is not ready, block that experience from a release claiming accessibility or clearly restrict demo coverage and document the issue.

## 5. Christmas MVP experience briefs

Target one polished end-to-end experience per subject, with mathematics and physics as flagship vertical slices. The minimum contingency is three excellent complete experiences, proposed Mathematics, Physics and Chemistry, with clearly labeled future English/Biology coverage; this reduction requires product lead agreement and must not be hidden from investors. All five remain the target. Build depth before breadth.

### 5.1 Mathematics: Balance Workshop (P0 flagship)

**Competency:** Understand equality as an invariant and solve a linear equation by applying the same operation to both sides.  
**Scene:** Balanced beam, labeled unit weights, unknown crates, numerical/symbolic representation revealed progressively.  
**Play:** Add/remove known weights on either side; watch beam and readable balance state change. Select and place or use keyboard/buttons.  
**Challenge:** Start with x + 3 = 9. Predict what happens if one unit is removed from one side, then isolate x by removing matched weights. Recover from imbalance with undo/reset. The unknown equals 6.  
**Study:** Connect each legal action to symbolic operations; explain equality, variable, inverse operations and units; show worked example.  
**Apply:** Solve a different equation such as x + 4 = 11 and explain why both sides must change together. Extension: 2x + 2 = 10 with equal unknown weights, division represented by fair partition.  
**Model:** Exact discrete nonnegative integer weights for base module; do not suggest negative physical masses. Distinguish imbalance experimentation from equality-preserving solution steps.  
**Tests:** Initial state balanced; unmatched change changes balance; equal removal preserves equality; unsupported operation rejected with reason; equation and visible state stay synchronized; no success from an unbalanced state; reset restores seed; accessible numeric alternative produces same solution.

### 5.2 Physics: Machine Room / Cart Workshop (P0 flagship)

**Competency:** Predict and investigate how changing one variable changes motion; distinguish observation from explanation.  
**Scene:** Cart and track with configurable grip, mass or ramp angle; use existing Cart Workshop model only after review. Begin with one independent variable and controls for run/pause/reset.  
**Play:** Change grip and compare stops under controlled initial speed, or use a bounded ramp model after review.  
**Challenge:** Choose two grip conditions, predict relative stopping distances, run a fair test, compare measured distances and explain. Hold other variables constant.  
**Study:** Friction, speed, force, units and relevant model assumptions. If using constant deceleration, clearly explain simplification and use consistent equations.  
**Apply:** Interpret a new comparison or predict how stopping distance changes under a different specified condition.  
**Tests:** Repeated same seed/parameters yield consistent results; graph/readout matches model; pause does not advance simulation time; changed variables are labeled; impossible parameters are blocked; no reliance on visual tracking; numerical units and educational review required. Ramp, pulley and construction modes are follow-on, not compulsory for MVP.

### 5.3 Chemistry: Molecular Lab (P1)

**Competency:** Distinguish atom, element, molecule and compound; interpret particle representations and conserve atoms when illustrating rearrangement.  
**Scene:** Small library of atom pieces with symbol labels, snap sites, inspect panel and molecule tray.  
**Play:** Build reviewed molecules such as H₂, O₂, H₂O and CO₂ using bounded templates; explore allowed connections.  
**Challenge:** Construct water and carbon dioxide with correct counts, compare element/molecule/compound examples. Optional atom-conserving rearrangement challenge only if vetted.  
**Study:** Explain symbols, subscripts, count, bond representation and distinction between a physical model and real reaction conditions.  
**Apply:** Identify and count atoms in an unfamiliar reviewed formula or classify an arrangement.  
**Tests:** Valid templates accepted, invalid counts rejected with explanation; all types distinguished without color; no implication that dragging atoms is a real chemical reaction or that all bonding follows a simplistic fixed rule; keyboard selectable atoms and count/table alternative.

### 5.4 Biology: Living World (P1)

**Competency:** Explain relationships among producers, consumers and resources, and predict the effect of a change in a simplified ecosystem.  
**Scene:** Small model of plants, herbivores and predators with resource/rainfall control, pause/step and population chart.  
**Play:** Change one variable, observe population trends and compare with baseline.  
**Challenge:** Predict the effect of reduced plant resources, simulate two comparable scenarios, explain downstream effects using data.  
**Study:** Food chains/webs, energy transfer and limiting factors; label assumptions and limitations.  
**Apply:** Interpret a new trend chart and explain a plausible causal chain.  
**Tests:** Bounded nonnegative populations, deterministic repeat with same seed, transparent model rules and time steps, no claim of real-world forecasting, accessible table/text event summaries. If ecological model review is unavailable, use a simpler fair-test photosynthesis model as an approved substitute.

### 5.5 English: Wordsmith (P1)

**Competency:** Construct coherent sentences/paragraphs and explain how word choice or ordering changes meaning.  
**Scene:** Manipulable sentence tiles, a short original or licensed passage, evidence highlights and an editor; use accessible semantic text controls.  
**Play:** Rearrange sentence parts, choose alternatives and see punctuation or meaning change; do not force physical simulation for language.  
**Challenge:** Reconstruct a coherent paragraph or improve clarity by selecting appropriate connectors; compare more than one valid answer when possible.  
**Study:** Topic sentence, cohesion, syntax, vocabulary, register and evidence; distinguish grammar from stylistic judgment.  
**Apply:** Revise a fresh sentence or answer a passage question using evidence. Show model answer and rubric, not brittle AI grading.  
**Tests:** Reordering works with keyboard/buttons, screen readers announce position, text remains selectable/zoomable, reasonable alternative solutions receive fair feedback, passages have rights metadata. English-first and additional-language pathways must not be conflated.

## 6. Engineering architecture

### 6.1 Existing baseline and approach

The repository is a browser-first HTML/CSS/ES module application. Root `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`, `lumino-app/`, `adventure/`, `tutor/`, `assets/`, `scripts/` and `test/` are present. Existing commands: `npm run check`, `npm test`, `npm start` (Python HTTP server on port 4173). GitHub Pages and offline behavior are described in the previous state. No live server or tests were run for this docs update.

Retain the existing web stack for the MVP unless a measured blocker justifies a change. Native mobile/desktop applications, a generalized 3D engine, a new framework migration and backend infrastructure are out of scope. Use DOM/SVG for manipulatives with accessible controls; Canvas may be appropriate for denser systems if a semantic equivalent is provided. Start with deterministic state transitions and bounded models. Add a physics library only if the cart or later simulations genuinely need it and license, bundle size, mobile performance, accessibility and determinism have been assessed. Do not build a general-purpose game engine in three weeks.

### 6.2 Proposed module boundaries

```text
lumino-app/
  app-shell/       navigation, routing, subject catalogue, settings
  experiences/     experience modules (math, physics, chem, bio, english)
  interaction/     commands, selection, placement, keyboard/pointer adapters
  simulation/      model clock, state, quantities, rules, reusable primitives
  presentation/    UI tokens, accessible controls, motion, audio, rendering
  curriculum/      canonical concepts, competencies, mappings, versioned content
  learning/        modes, challenge predicates, hints, study, assessment
  progress/        persistence, evidence, migration and export/reset
  research/        optional local event collection, aggregate export
test/              model, content schema, migration and integration tests
docs/              active specification and research/release records
```

Illustrative layout, not existing files or mandatory filenames. Map existing modules before moving them; avoid gratuitous directory churn. The shell owns routes, mode and settings. Experience owns domain model and task rules. Rendering reads state, never owns truth. Shared controls dispatch semantic actions. Progress consumes completion/evidence, not render frames. Audio/motion respond to domain events and may be disabled without changing the learning outcome.

### 6.3 Reusable simulation primitives

- Quantities and units, discrete counts, grouped objects, numerical bounds, comparisons and linked representations.
- Selection, dragging, snapping, placement, stacking, connection, splitting, rotation and reordering with non-drag alternatives.
- Constraints, collisions and limited force/motion models where needed; do not fake physics visually in ways that teach wrong relationships.
- Model time (run/pause/step), repeatable seeded randomness, independent/dependent variables, reset, snapshots and undo for relevant actions.
- Tables, graphs, equations, observable state, accessible text summaries and annotation.
- Goals/predicates, scaffold stages, hints, misconception feedback, retrieval and transfer questions.
- Asset and event catalogues, motion/audio policies, input adapters and per-experience lifecycle.

Only generalize after two real modules reveal shared needs. Keep subject-specific behavior explicit; a language exercise need not use a physics clock. Prevent every experience from becoming a separate application while avoiding premature abstractions.

### 6.4 Data contracts (illustrative, versioned)

```text
Concept { id, subject, title, prerequisites[], representations[], misconceptions[] }
Competency { id, conceptId, observableOutcome, difficulty, assessmentCriteria[] }
CurriculumMapping { id, conceptId, competencyId, jurisdiction, board,
  standardCode, sourceUrl, locator, edition, effectiveDates, gradeBand,
  alignmentStatus, reviewer, reviewedAt }
Experience { id, version, subject, conceptIds[], competencyIds[],
  objectives[], modelId, modelVersion, initialState, modes[], challengeIds[],
  studyId, assessmentIds[], accessibility, sources[], reviewStatus }
Challenge { id, experienceId, initialState, constraints, goalPredicateId,
  hints[], feedbackRules[], assessmentIds[] }
Evidence { competencyId, experienceId, contentVersion, assessmentId,
  result, hintLevel, completedAt, attemptId }
Preferences { schemaVersion, audio, reducedMotion, textScale, contrast,
  focusMode, inputPreference }
```

Stable IDs do not depend on display titles or ordering. Version data/model changes separately. Validate IDs, references, prerequisite cycles, challenge reachability, review status, source fields and localization keys at build time. Store plain serializable state and explicit units. Model uses a pure or controlled reducer-style action interface, for example init(config, seed), dispatch(action), step(dt), snapshot(), restore(snapshot), reset(), observe() and dispose(). Input adapters normalize events to domain commands. Derive completion from explicit predicates; track action history only as needed for feedback or consented research. Reject malformed data and nonfinite numbers; cap simulation workload. Destroy listeners, animation loops, audio nodes and timers on exit.

### 6.5 Persistence, offline, deployment

The existing v4 browser save contains legacy completion IDs, best scores, XP, review tags and settings. Do not overwrite it or silently reinterpret old completions as new mastery. Introduce a versioned v2 product namespace (name/schema to be finalized), preserve legacy state unchanged, migrate compatible settings only after validation, make conversion idempotent, handle corrupt data without crashing and offer export/reset. Avoid storing personal or sensitive learner data. Use localStorage for small settings and compact progress; consider IndexedDB only if durable structured state requires it.

Retain offline-first capability where practical: precache shell and required demo assets; version cache with build; avoid mixing incompatible content/model versions; show offline state and retry path. Test fresh online load, offline reload, cache upgrade, clearing site data and recovery. Offline availability begins after successful first load; do not claim otherwise. GitHub Pages or equivalent HTTPS static hosting can serve a client-only MVP. No secrets in client bundles, no backend keys or private data in public repository. Preserve existing deployment URL until the new build passes release checks; confirm base-path behavior under /lumino/. Document rollback to known-good commit and service-worker cache transition. Use HTTPS, safe text rendering, restrict executable content, avoid arbitrary HTML in curriculum and review dependency/asset licenses.

### 6.6 Proposed nonfunctional budgets and verification

| Area | Target / test |
| --- | --- |
| Mobile performance | Aim for 60 fps when possible, usable at 30 fps; verify on representative mid/low-tier Android and iOS, not just desktop |
| Responsiveness | Immediate input feedback; target under 100 ms for common actions on reference devices |
| Loading | Proposed initial compressed shell ≤500 KB excluding lazy-loaded media; first experience ≤2 MB compressed where feasible; measure cold/warm loads and revise with evidence |
| Layout | Test at 320/390 px mobile, 768 px tablet and 1280 px desktop; portrait/landscape, zoom, safe areas |
| Browser coverage | Current Chromium, Firefox, Safari/iOS and Android Chrome; record actual versions/devices |
| Stability | No uncaught errors in core flow; repeated resets and route changes do not leak loops/listeners or lose progress |
| Correctness | Deterministic model tests, unit/rounding checks, reviewed assumptions, challenge and answer validation |
| Accessibility | Automated checks plus keyboard, touch alternatives, screen reader, reduced motion, contrast and reflow manual checks |
| Offline | Successful replay after first complete load; no stale mixed-version application on update |
| Release | All current checks/test commands plus new model/content/migration tests green before deploying |

These are proposed targets, not measured baseline results. Record actual measurements, failures and exceptions. Graceful degradation must maintain academic correctness; don't skip physics updates to make animation look smooth.

## 7. Evidence, research, privacy and safeguarding

### 7.1 Research hypothesis

Interaction-first experiences may improve on-task engagement and subsequent understanding compared with equivalent structured material. Test engagement and learning separately. A small formative study (proposed 10–20 learners) is directional evidence, not a powered efficacy trial.

Compare matched content, comparable time opportunity, device conditions and difficulty. Use counterbalanced order or randomized assignment when practical; use equivalent but not identical assessment items to limit practice effects. Collect baseline familiarity, then immediate and delayed transfer/retention (proposed 24–72 hours if feasible). Record novelty, accessibility barriers, prior knowledge, and limitations. Analyze per condition, not just total app use.

| Measure | Operational definition |
| --- | --- |
| Active on-task time | Time engaged with relevant task actions or observed focused work; exclude background/inactive intervals; idle thresholds are imperfect proxies |
| Abandonment | Start without reaching objective or self-chosen stop; distinguish technical failure and voluntary exit |
| Voluntary replay | Optional restart/revisit after completion, without reward pressure |
| Hint dependency | Hint level/count needed relative to task and prior familiarity |
| Immediate learning | Correctness and reasoning on equivalent post-task assessment |
| Delayed retention | Later equivalent assessment, report interval and attrition |
| Transfer | Accuracy and explanation in unfamiliar context or representation |
| Experience | Short self-report and observation of perceived focus, enjoyment, effort and confusion |

Research event examples: experience_started, mode_entered, meaningful_action, prediction_submitted, hint_opened, trial_completed, challenge_completed, assessment_submitted, experience_exited. Define semantics and version. Do not infer attention from cursor movement, continuously record keystrokes, capture cameras/microphones, collect raw free-text analytics or create a diagnostic score. Default public demo uses local progress; consented study data collection is separate, minimal, pseudonymous and access controlled. Obtain appropriate guardian consent and learner assent where needed; provide withdrawal/deletion, avoid pressure, use private records, define retention and delete raw records on schedule. Review applicable child privacy laws by launch market before accounts or remote analytics. Public GitHub must never contain participant data, consent records, internal commercial terms or confidential curriculum workbooks.

### 7.2 Success criteria and investor evidence

Show a learner can start without a tutorial, perform meaningful actions, discover a relationship, connect it to structured material and complete a novel task. Report observed issues and corrections. Proposed formative usability target: at least 80% of a small pilot can complete a flagship task with no facilitator intervention beyond standard prompts; report exact numerator/denominator and uncertainty rather than claiming statistical proof. Record accessibility task completion with equivalent controls. Do not invent metrics, testimonials, scientific evidence, coverage or traction. If testing cannot be completed before Christmas, clearly state this and show a test protocol and planned follow-up instead.

## 8. MVP delivery plan

Calendar baseline 4–25 December 2026, 21 days elapsed to deadline. Dates are proposed sequencing; resource capacity and holiday availability are not confirmed. Workstreams run in parallel, with one product lead responsible for scope and quality.

| Dates | Gate | Deliverables |
| --- | --- | --- |
| 4–7 Dec | Define / scope freeze | Archive, canonical spec, design system brief, content shortlist, curriculum source matrix template, model assumptions, accessibility controls and ownership |
| 8–11 Dec | Vertical slice | Shell and interaction contract; complete first Mathematics loop, touch/keyboard, reset, model tests, study and assessment; performance baseline |
| 12–17 Dec | Build | Physics and Chemistry; English and Biology as capacity allows; reused primitives, vetted formal material and mappings; integrated local progress |
| 18–21 Dec | Polish / evidence | Visual/motion/audio consistency, cross-device tests, accessibility, small consented pilot if feasible, educator review, bug triage |
| 22–24 Dec | Investor packaging | Release candidate, deployment, demo script, short video, pitch, research summary and roadmap; verify offline and fallback |
| 25 Dec | Delivery | Working investor-ready release, actual coverage/limitations stated, release record and handover |

Scope decision by 7 December; assess fallback by 15 December rather than discovering it on Christmas Eve. Freeze new features by 18 December; no untested additions after release candidate. Reserve time for deployment and recovery. Prioritize product usability and concept accuracy over number of experiences. Avoid spending the sprint on the introduction site while the actual experience remains unfinished.

### 8.1 Workstream responsibilities (roles, not headcount)

Product/UX: scope, interaction prototypes, design tokens, user flows, accessibility. Engineering: model/runtime, shell, persistence, integration, tests, deployment. Curriculum: research matrix, content briefs, accuracy and educator approval. Visual/motion: artwork, component states, motion guidance and assets. Audio: event sound library, mixing, licenses, accessibility. Research/QA: protocol, usability, consent, device/accessibility verification, defects and evidence. Commercial: truthful investor narrative, product demonstration, coverage and roadmap. Assign owners and reviewers at kickoff; one person may cover multiple roles.

Proposed effort allocation: interactive experiences 40%, visual/motion/audio 20%, curriculum/content 15%, core platform/accessibility 10%, testing/refinement 10%, packaging 5%. Accessibility is cross-cutting and must not be constrained to the 10% bucket. Rebalance according to actual team capacity.

### 8.2 Priority backlog

| Priority | Work |
| --- | --- |
| P0 | Archive, documentation, subject catalogue, reusable input and model primitives, flagship math/physics, accessible controls, settings, structured study/assessment, local persistence, release verification |
| P1 | Chemistry/Biology/English demos, coherent art/motion/audio, curriculum matrix, progress view, pilot research, investor packaging |
| P2 / later | Broader curriculum, additional simulations, personalization, spaced retrieval, international pathways/localization, teacher/guardian support |
| Excluded | Platformer campaign, multiplayer, complex AI tutors, accounts/payments, native clients, school administration, public leaderboards, full Years 7–11 coverage by Christmas |

P1 visual, motion and audio polish plus investor packaging are release-critical, even though implementation can follow the core vertical slice. The five-subject target remains; P1 experience fallback is a scope contingency. No public clinical claims or comprehensive compliance claims.

### 8.3 Definition of done

- Deploy an accessible browser URL with an honest introductory page and no mandatory account.
- Demonstrate five reviewed playable experiences (or approved three-experience fallback, explicitly disclose missing subjects).
- Each demo has playground, challenge, study, independent apply task, reset, accessible controls and clear feedback; no dead ends or placeholder-as-complete.
- Cohesive visual identity, object states, purposeful motion, sound with mute/independent controls, responsive layout.
- Tested mobile/tablet/desktop behavior, keyboard and non-drag alternatives, reduced motion and screen-reader semantic workflow; log remaining limitations.
- Curriculum matrix for MVP concepts with source/version/status; subject specialist review of models and materials.
- Preserve compatible preferences, avoid damaging legacy saves, verify service worker/cache and release rollback.
- Pass existing and new automated checks, documented manual device matrix and educational review; resolve release-blocking errors.
- Small learner pilot and documented observations if consent/recruitment permits; otherwise disclose absence of outcome evidence.
- Investor pitch deck, 60–90 second video, live demo script, static/recorded fallback, product roadmap, actual scope and known risks.

Severity: blocker = unsafe or incorrect concept, inaccessible essential flow without equivalent, data loss, unusable release or unrecoverable crash; high = core device/interaction failure or serious confusion; medium = workaround exists; low = minor polish. Blockers and high core-flow bugs must be fixed or affected experience removed from release.

## 9. Migration and source control

### 9.1 Preserve the prototype

A full committed snapshot was archived at [archive/legacy-prototype-2026-12-04](https://github.com/luishowin/lumino/tree/archive/legacy-prototype-2026-12-04). Both main and game-first pointed to the same original commit when inspected. The archive is a Git branch, not a separately deployed copy or a backup of uncommitted local files. Treat it as read-only; optionally protect the branch or add an immutable release/tag and separate offline backup through normal repo maintenance. Do not force-push or delete history. Retain game-first unchanged as another historical reference.

The original repository/main remains the intended development line. Implement via short-lived feature branches or reviewed changes merged into main; do not build a second permanent divergent product. This documentation change does not implement UI or alter runtime. Review local uncommitted work before pulling. Keep deployed legacy prototype until the replacement is ready, then switch the public experience in a controlled release.

### 9.2 Reuse, adapt, retire

| Existing area | Decision |
| --- | --- |
| Root landing and PWA | Adapt message and launch entry after new experience works; preserve deployment base path and offline handling |
| Subject catalogue/curriculum and existing lesson modules | Reuse objectives, reviewed examples and permanent identifiers when equivalent; transform story sequence into interaction-linked study content; re-review |
| Cart Workshop | Audit, reuse model/controls if appropriate, improve prediction/feedback and accessibility |
| Existing profile/preferences/progress | Reuse accessible controls and local persistence patterns; migrate selectively; legacy XP not mastery |
| Story player | Reuse useful formal material/assessment components; no mandatory eight-card lesson-first flow |
| Roadmap, adventure, levels, landscape trails | Retire from new active navigation; preserved in archive; selectively reuse assets only when suitable |
| Ranks, rewards, boosts, streak mechanics | Remove as default motivation; no manipulative reward loops |
| Tutor and guardian demos | Scripted contextual hints may be adapted; live AI, guardian accounts and sample dashboards not core MVP |
| Legacy artwork / avatars / sound | Inventory licenses and reuse on fit, not sunk cost; do not require character selection |

### 9.3 Implementation order

1. Verify archive and clean working tree; run current checks/tests and record baseline before any code change.
2. Inventory reusable modules/assets, isolate old routes and define a migration map. No destructive deletion until replacement and archive confirmed.
3. Build first vertical slice behind a development route/feature branch: shell → Balance Workshop → challenge → study → transfer → progress.
4. Add shared input, accessibility settings, audio/motion and model tests; review with educator and real devices.
5. Add second experience and generalize only proven shared primitives; then build remaining subjects.
6. Integrate curriculum mappings, new navigation and progress; preserve old save, implement and test migrations.
7. Update landing, manifest, service worker and public entry only after release checks. Remove obsolete active routes and code as deliberate later cleanup, not archive destruction.
8. Release on main, verify deployed URL, preserve rollback reference, update PROJECT_STATE.md and release notes with actual features/test evidence.

## 10. References, risks and open decisions

Design references (for studying mechanics, not copying assets): [PhET](https://phet.colorado.edu/) for guided simulations, [Algodoo](https://www.algodoo.com/) for physics experimentation, [The Powder Toy](https://powdertoy.co.uk/) for emergent sandbox systems; Monument Valley for visual composition, World of Goo for tactile construction, Townscaper for low-friction experimentation, Baba Is You for rule discovery, Minecraft and Kerbal Space Program for emergent learning. No franchise art or third-party code assumed licensed. Review guided discovery and concrete manipulatives literature (e.g. Alfieri et al. 2011 and Carbonneau et al. 2013) before making efficacy claims; these are research leads rather than a completed literature review.

| Risk | Mitigation |
| --- | --- |
| Deadline vs five polished modules | First vertical slice, early fallback gate, no campaign/backend |
| Scope creep / engine overengineering | Shared primitives only after real need; strict non-goals |
| Attention claim unproven | Separate engagement from learning, pilot, conservative claims |
| Scientific misconception | Explicit model boundaries, educator review, model tests |
| International mapping complexity | Canonical concepts + versioned regional mappings; distinguish unreviewed |
| Accessibility regression | Accessible interaction contract before building modules; manual review |
| Mobile performance / audio browser behavior | Asset budgets, lazy loading, gesture-based audio and device tests |
| Legacy save/cache breakage | Versioned storage, idempotent migration, archive and rollback |
| Minors' privacy / public repo | Minimize data, consented research only, no participant records or secrets in Git |
| Branding uncertainty | Working LUTOS name, retain repo and PWA identity until explicit brand decision |

Open decisions: exact interpretation of later 12–18 range and minimum age; first release geography and curriculum/board priority; final brand/type/palette and URL; ownership and actual team capacity; whether five demos can meet quality gates; qualified curriculum reviewers; study consent/recruitment/retention protocol; model detail and optional libraries after spikes; offline scope and asset budgets after device profiling; production privacy/legal requirements and eventual commercial model. No financial terms or confidential client details belong in this public specification.

## 11. Documentation governance

This document is canonical for product intent. PROJECT_STATE.md records what actually exists. README.md is the entry point. Historical story-migration notes are retained for engineering context, not active requirements. Change major scope by documented decision with date, rationale, owner and impact; update spec, state and acceptance checks together. Store curriculum sources and review metadata in separate versioned records as research progresses. Every release must distinguish implemented, tested, proposed and deferred. A documentation update is not implementation, deployment, educator approval, accessibility certification or research validation.
