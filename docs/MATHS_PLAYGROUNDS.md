# Maths playgrounds for the existing chapters

Design for review · 8 December 2026 · [Lesson formula](LESSON_FORMULA.md)

The [learner route](../lumino-app/roadmap.mjs) exposes four Maths chapters and five authored lessons. The first chapter displays as **Linear equations** and uses the curriculum key `simple-equations`. It contains both an introduction and **Balancing equations**. The [curriculum catalogue](../lumino-app/curriculum.mjs) separately contains a later topic keyed `linear-equations`. Preserve these identities and the existing lesson progress when implementing.

## 1. Linear equations · Introduction to Linear equations

**“What weighs the same as this sealed pencil case?”** Put the case and three erasers on the left pan of a level balance, nine identical erasers on the right. Give the learner a desk to set things down. All loose erasers have the same mass. The case stands for an unknown mass measured in erasers.

- **Play.** Lift an eraser from either pan. Allow the imbalance to persist. The learner can restore it by returning the eraser or taking one from the other side. Let them lift several at once. The goal is reached when the case stands alone and the other pan balances it with six erasers. A balanced starting scene cannot trigger success.
- **Explain.** Briefly highlight the three removed pairs. “Correct! Removing three erasers from each side left one case balancing six erasers.” Show **x + 3 = 9 → x = 6**.
- **Practise.** Swap the case for a tin and start at **x + 2 = 7**. Let the learner isolate the tin, then predict what happens if one eraser goes back on just the left.
- **Hint and depth.** “The right pan dropped when you lifted the left eraser. Can you make it level while keeping that eraser on the desk?” The structured route names equality and inverse operations and retains the existing ticket-and-fee example.
- **Reuse.** Adapt the existing Balance Workshop. Hang equal pans at fixed distances from the pivot. Sliding an eraser across one pan must leave its contribution unchanged.

## 2. Linear equations · Balancing equations

**“Pack one refill bag to match one mystery bag.”** Return to the same bench with two identical sealed bead bags and four loose beads on the left, twelve loose beads on the right. Introduce sharing as a second move after the learner has experienced equality.

- **Play.** Remove four matching pairs to leave two bags balancing eight beads. Slide a divider onto the packing tray and distribute the eight beads between two refill bags. The learner can test either refill against a sealed bag. A 3-and-5 split fits on the tray but fails the individual weigh-in. Accept any order of moves that preserves the quantities and proves both equal shares.
- **Explain.** “Correct! Two equal bags share eight beads, so each bag holds four.” Show **2x + 4 = 12 → 2x = 8 → x = 4**. Treat empty containers as tared and keep bead mass uniform.
- **Practise.** Use three equal bags and two loose stones totalling seventeen. Pack one bag, then tap its value back into the original arrangement to check **3 × 5 + 2 = 17**.
- **Hint and depth.** “Those refill bags contain eight beads altogether. Would each balance the same mystery bag?” **Work it through** opens the equivalent step of the existing Balancing equations chapter and retains its harder questions. This lesson adds division and substitution to the first lesson's subtraction.

## 3. Fractions · Introduction to Fractions

**“Finish the cake before the guests arrive.”** Put three quarters of one round cake on a plate. Offer a matching quarter, two eighths of the same cake and a quarter cut from a smaller cake. Let learners choose, turn and replace pieces.

- **Play.** Both the matching quarter and the two eighths fill the gap. Snap a well-chosen piece into the opening. The smaller quarter leaves a visible gap even though its label also says ¼. Validate coverage of the reference cake without overlap. Use exact fraction values behind the picture.
- **Explain.** For one wedge, “Correct! Adding a quarter to three quarters makes one whole cake.” For the other solution, highlight the two eighths together and show **⅛ + ⅛ = ¼** before **¾ + ¼ = 1**.
- **Practise.** Repair a chocolate bar with two of eight squares missing. Offer a two-square piece and single squares, then ask which fraction was missing. Accept **2/8** and **1/4** when entered freely.
- **Hint and depth.** “Both wedges say a quarter. Which cake did each come from?” The structured route revisits equal parts of the same whole and moves on to common denominators. Reuse the same coverage check for cake, chocolate and paper strips.

## 4. Patterns and rules · Introduction to Patterns and rules

**“The tiler has left for lunch. Finish the next doorstep.”** Three mosaic strips have five, eight and eleven tiles. Each has the same two brass end tiles and one additional three-tile motif per doorstep. Show the construction so the intended rule is visible. Three bare numbers alone admit many continuations.

- **Play.** Drag or tap groups of ceramic tiles onto an unmarked fourth strip. A short or long strip can still be assembled and compared against its neighbours. Account for the two ends and four repeats to complete a fourteen-tile strip. Group placement avoids fourteen repetitive taps.
- **Explain.** Outline the end tiles, then the four motifs. “Correct! Each doorstep adds three tiles. Two end tiles and four groups of three make fourteen.” Show **2 + 3 × 4 = 14**.
- **Practise.** At a stall, shelves display seven, nine and eleven jars in the same growing arrangement. Ask the learner to pack the fourth shelf, then predict the sixth without building the fifth. Expected counts are thirteen and seventeen.
- **Hint and depth.** “Which tiles stay in place when you move between two doorsteps?” Compare the equivalent rules **2 + 3n** and **5 + 3(n − 1)** in the structured view. This makes the first-position versus first-jump distinction visible. Reuse the snap grid and counted groups from the chocolate bar.

## 5. Quadratics · Introduction to Quadratics

**“Can these twelve paving stones make the requested patio?”** Put twelve square pavers in a yard and two linked handles on a rectangular frame. As the learner changes its width by one tile, its length always stays one tile longer.

- **Play.** Pull the handle through widths 2, 3 and 4. A 2 × 3 frame leaves six pavers outside. A 4 × 5 frame has eight empty spaces. A 3 × 4 frame uses all twelve. Let learners lay tiles or slide a whole row. Evaluate the side relationship and filled area together.
- **Explain.** Outline the 3 × 3 square, then the extra column. “Correct! A square of nine and one more column of three use all twelve stones.” Show **w² + w = 12**. Connecting the squared term to an actual square is the playground's foundation.
- **Practise.** Give the learner twenty pavers with the same side rule. Have them set the dimensions before releasing the pavers, then select the matching area expression. The fitting width is four.
- **Hint and depth.** “If you widen the frame, which other side changes too?” In the structured route, rearrange the twelve-paver example to **w² + w − 12 = 0**. Both 3 and −4 solve the algebraic equation. Only 3 is a possible physical width. Reuse the tiling surface; change the constraint from repeating a strip to filling an area.

## Extending the same playgrounds

These twelve catalogue entries sit outside the four current roadmap chapters. Each idea gives a first experiment and a small transfer check for future authoring.

| Catalogue topic | First experiment | Fresh check |
| --- | --- | --- |
| Number sense | A stationer's shelf has boxes of ten pencils and loose singles. Trade ten singles for a box while keeping the order total fixed. | Build 32 in two ways and identify the value of its 3. |
| Add and subtract | Ride a lift from basement level −2. Tap floors or drag the car up five stops. Keep zero visible. | Start at +2, descend five and predict the destination before the doors open. |
| Multiply and divide | Pack oranges into three equal lunch baskets. Switch between number of baskets and oranges per basket. | Share twelve oranges between four baskets, then pack twelve into bags of four. Compare what the answer counts. |
| Letters for numbers | A stamp marked x prints the same number of stickers on every sheet in a run. Turn its dial and watch two sheets plus a loose sticker update. | Set x to 4 and predict the count for three sheets plus two. |
| Expressions | Sort a stationery order into sealed packs of x pencils and loose pencils. Keep packs sealed while combining two orders. | Combine 2x + 1 and x + 2, then open sample packs to check the result for x = 4. |
| Linear equations | Use the two-pan bench with identical mystery tins on both sides. Remove matching tins as well as loose weights. | Transform 3x + 1 = x + 9, then test the solution on both original pans. |
| Brackets and factorising | Pack three identical party bags, each with one sealed sweet roll and two loose sweets. Unpack all three, then reverse the action. | Regroup four rolls and twelve sweets into four equal bags. Read 4(x + 3) from the trays. |
| Simultaneous equations | Two fruit receipts share one pair of apple and mango price dials. A dial changes both totals. | Find prices that satisfy both receipts, then predict a third receipt. Show why matching only one receipt is insufficient. |
| Gradients from tangents | Place a short straight ruler against a curved toy-car ramp. Drag two contact markers closer around a marked point. | Align a ruler at a new point and estimate rise over run on its extended line. |
| Derivatives | Move the ruler along a smooth model hill. Stamp a dot at each position recording the signed slope on a second graph. | Predict the sign and relative size of the next slope before placing the ruler. |
| Stationary points | Roll the ruler along a hill profile and park it where its bubble level centres. Include a flat point on a rising stretch. | Mark a horizontal tangent, then inspect slopes on both sides to see whether the hill turns. |
| Maxima and minima | Use the same profile as a neighbourhood skyline. Roll a fingertip along the roof and place markers at local peaks and dips. | On a two-peak roof, distinguish a local maximum from the highest point in the displayed interval. |

## First build and review

Start with the two balance lessons as a pair. They test whether the same simulator can support two different discoveries and whether a learner can move between free play and structured work midway through a mistake. Next build Fractions to test multiple valid solutions, then Patterns and Quadratics to test reuse of the grid. Keep payloads specific to each lesson: goal, initial objects, allowed operations, observable state, success conditions, explanation variants and transfer prompts.

The first classroom check is small enough to observe directly. Give a learner the introductory balance with no demonstration. Watch whether they find a first move and repair an imbalance themselves. Then hand them the tin with different numbers. Completing the first scene and predicting the second is stronger evidence of understanding than a fast first solve.
