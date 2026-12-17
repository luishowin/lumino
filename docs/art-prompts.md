# Art prompts for ChatGPT

The play pieces are cut from sheets made in ChatGPT. `python3 scripts/cut-sheets.py` turns a sheet in `art/sheets/` into pieces in `assets/objects/`; any object without a picture keeps its drawing from `lumino-app/objects.mjs`.

**How to use them**
1. Open one new ChatGPT chat and paste the **Rules** message first. Keep every sheet in that chat so the style stays the same.
2. Paste one sheet message at a time and download each result as a PNG.
3. Save it in `art/sheets/` with the file name shown.
4. **Make sheet 1 first and stop.** I'll cut it and show it in the game before you spend time on the rest.

Do 1–6 and the backgrounds for maths. Sheets 7–10 cover science and English and can wait. I draw anything where the count or wording must be exact (base-ten blocks, domino dots, fraction slices, CO₂ labels), because image models often get those wrong.

If a sheet comes out wrong, reply: `Same objects, same order and style. Space them further apart, remove all shadows and text, and make the background fully transparent.`

### Rules (paste first)

```
You are making asset sheets for a children's learning app (ages 7 to 11). Follow these rules for every image in this chat.

STYLE: polished 3D-rendered game props, like toys from an animated film. Rich, real materials with fine detail: wood grain, woven cane, burlap weave, glossy fruit skin with tiny pores, brushed brass, thick clear glass. Rounded, slightly chunky shapes. Bright, warm, saturated colours. Soft studio light from the top left and a gentle rim light on the right edge. No black outlines.
CAMERA: each object is whole and upright, seen from the front and slightly above, unless I say otherwise.
LAYOUT: one object per cell on an invisible, evenly spaced grid. Each object is centred in its cell, fills about 75% of it, and has clear empty space all round. Objects never touch, overlap or leave the canvas. Do not draw grid lines, frames or labels.
BACKGROUND: fully transparent PNG. No ground, no cast shadows, no glow, no sparkles.
NO text, letters, numbers, logos or brand marks anywhere. No faces on objects, unless I ask.
ORDER: draw exactly the objects I list, once each, left to right, then top to bottom.

Reply "ready" and wait for my first sheet.
```

### Sheet 1 → `01-food.png`

```
Sheet 1. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects:
1 ripe mango, orange blushing to red, with a short stem and one leaf
2 whole orange with one leaf
3 shiny red apple with a stem and one leaf
4 single ripe banana
5 whole lemon
6 whole round watermelon with dark green stripes
7 whole pineapple with its crown
8 wrapped pink boiled sweet with twisted ends
9 mandazi: a puffy golden triangular East African doughnut, lightly sugared
10 chapati: one round, soft, layered flatbread with brown toasted spots, seen from above
11 loaf of crusty bread
12 single cream-coloured egg
```

### Sheet 2 → `02-containers.png`

```
Sheet 2. Landscape 1536 x 1024, 3 columns x 2 rows, 6 large objects with extra fine detail:
1 wide woven cane basket with an arched handle, EMPTY, with the inside back wall visible through the opening
2 slatted wooden crate heaped with ripe mangoes
3 plump burlap sack tied at the neck with red cord
4 the same slatted wooden crate, EMPTY, with the inside visible
5 white enamel plate with a blue rim, EMPTY, seen from a higher angle so its surface shows as a wide oval
6 open cardboard box, EMPTY, flaps folded out
```

### Sheet 3 → `03-treasure.png`

```
Sheet 3. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects:
1 thick gold coin facing the camera, raised rim, blank smooth centre
2 thick silver coin facing the camera, raised rim, blank smooth centre
3 ivory domino lying horizontally, facing the camera, one line down the middle, completely blank with no dots
4 square wooden tile facing the camera, rounded corners, blank
5 ornate brass key
6 chunky brass padlock, closed
7 the same padlock, open
8 wooden treasure chest with brass bands, closed
9 the same treasure chest, open and full of gold
10 magnifying glass with a red wooden handle
11 yellow pencil with a pink eraser, lying diagonally
12 wooden paintbrush with blue paint on its tip, lying diagonally
```

### Sheet 4 → `04-machines.png`

```
Sheet 4. Landscape 1536 x 1024, 3 columns x 2 rows, 6 large separate parts. I will animate these, so draw every part straight from the front and do not join them together:
1 stand of a brass balance scale: heavy round base and a tall column with a pointed top, no beam and no pans
2 the beam only: one long, perfectly horizontal brass bar with a small ring at each end and a pivot hole in the centre
3 one shallow brass pan hanging from three chains that meet at a single hook
4 friendly wood-and-brass machine: a funnel on its left side, a chute on its right side, a blank round plate in the middle
5 single brass gear wheel
6 clear glass jug with a handle, EMPTY, no markings
```

### Sheet 5 → `05-animals.png`

```
Sheet 5. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects. Animals and people may have friendly faces:
1 bright green frog sitting, side view, facing right
2 the same frog in mid-leap, side view, facing right, legs stretched out
3 round green lily pad with one notch, seen from above at an angle
4 flat grey stepping stone with a little moss
5 cheerful crocodile, side view, facing left, mouth slightly open
6 colourful parrot, side view
7 butterfly with open, perfectly symmetrical wings, seen from above
8 brown and white goat, side view
9 two smiling Kenyan primary school children standing side by side, shown to the waist
10 smiling sun with short rounded rays
11 red and yellow striped parachute carrying a small wooden crate
12 complete brass balance scale with two empty pans, level
```

### Sheet 6 → `06-garden-party.png`

```
Sheet 6. Square 1024 x 1024, 3 columns x 3 rows, 9 objects:
1 round iced cake seen directly from above, plain white icing, no slices cut
2 square iced cake seen directly from above, plain pink icing, no slices cut
3 kitchen knife with a wooden handle, lying horizontally
4 open pot of blue paint
5 small green seedling in a mound of soil
6 maize cob with its husk half peeled
7 single orange carrot with leafy top
8 red enamel cup
9 straight, flat blue satin ribbon, lying horizontally
```

### Backgrounds → `bg-market.png`, `bg-river.png`, `bg-kitchen.png`, `bg-workshop.png`, `bg-garden.png`, `bg-vault.png`

```
Now 6 background scenes in the same style, with different rules: landscape 1536 x 1024, fully opaque, filling the whole canvas. Game pieces will sit on top, so keep the middle and lower middle calm and uncluttered, and put the detail at the top and side edges. Use softer focus and lower contrast than the props. No people, animals, text or numbers. Make them one at a time as separate images. Start with 1, then wait for me to say "next".
1 market: an open-air Kenyan fruit market stall, striped awning along the top, empty wooden counter across the lower third
2 river: a wide calm river seen from the bank, reeds and rocks at the sides, flat open water in the middle
3 kitchen: a sunny kitchen with a large empty wooden table filling the lower half
4 workshop: an inventor's workshop, tools and shelves at the edges, clean empty workbench across the lower half
5 garden: a vegetable garden seen from above at an angle, with one large empty bed of dark soil in the middle
6 vault: an underground treasure room with warm lanterns at the sides and a large plain round steel door in the centre
```

### Sheet 7 → `07-electric-motion.png`

```
Sheet 7. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects:
1 chunky battery lying horizontally, teal body, silver terminal on the right, no symbols
2 clear light bulb, switched off
3 the same light bulb, glowing warm yellow inside the glass only
4 short curved red wire with a gold clip at each end
5 open knife switch on a dark base with a raised metal lever
6 small red four-wheeled laboratory trolley, side view
7 blue bicycle, side view
8 child running, side view, facing right, orange sports kit
9 blue and white rubber ball
10 yellow minibus, side view, facing right
11 red car, side view, facing right
12 black rubber tyre, facing the camera
```

### Sheet 8 → `08-kitchen-science.png`

```
Sheet 8. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects:
1 pink bar of soap with a few bubbles
2 single clear ice cube
3 lit white candle
4 fried egg seen from above
5 single white sugar cube
6 block of butter on a small dish, starting to melt
7 plain milk carton, blue and white
8 glass salt shaker with a metal top
9 toothpaste tube with a blue cap, lying horizontally
10 glass bottle of cooking oil with a red cap
11 rough lump of white chalk rock
12 small heap of fine white powder
```

### Sheet 9 → `09-materials-tools.png`

```
Sheet 9. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects:
1 silver paper clip
2 orange rubber band, a loose oval
3 crumpled sheet of aluminium foil
4 brown twig with one side branch
5 iron nail with patches of orange rust
6 small iron garden gate with patches of rust
7 short cut log showing its growth rings
8 brown paper parcel tied with red string
9 yellow ruler lying horizontally, with tick marks but no numbers
10 round wall clock with tick marks but no numbers, hands at ten past ten
11 glass thermometer with red liquid, no numbers
12 open book with blank cream pages
```

### Sheet 10 → `10-body-cell.png`

```
Sheet 10. Landscape 1536 x 1024, 4 columns x 3 rows, 12 objects. Make the biology accurate but clean and friendly, never gory:
1 fresh green leaf with clear veins
2 cell nucleus: a purple sphere with a darker nucleolus inside
3 chloroplast: a green oval cut open to show stacks of green discs
4 plant cell vacuole: a large, pale blue, see-through rounded sac
5 mitochondrion: an orange oval cut open to show its folded inner membrane
6 open mouth with teeth and tongue
7 human stomach, pink, with the tube entering at the top
8 small intestine, pink, neatly coiled
9 tall clear glass laboratory beaker, EMPTY, no markings
10 single blue water droplet
11 single purple liquid droplet
12 orange and yellow flame
```
