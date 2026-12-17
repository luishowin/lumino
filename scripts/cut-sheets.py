#!/usr/bin/env python3
"""Cut ChatGPT art sheets into game pieces.

    python3 scripts/cut-sheets.py              every sheet found in art/sheets/
    python3 scripts/cut-sheets.py 01-food      one sheet

Finds each object on a sheet, trims it, saves assets/objects/<name>.webp and rewrites
lumino-app/art-manifest.mjs. Backgrounds (bg-market.png ...) become assets/scenes/<name>.webp.
A sheet with the wrong number of objects is reported and skipped, so a bad sheet never half-lands.
A preview of everything cut goes to test-results/art-preview.png.
"""
import hashlib, json, re, sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SHEETS, PIECES, SCENES = ROOT / 'art/sheets', ROOT / 'assets/objects', ROOT / 'assets/scenes'
MANIFEST = ROOT / 'lumino-app/art-manifest.mjs'

# sheet file -> (columns, longest side in px, names in reading order)
GRID = {
    '01-food': (4, 320, 'mango orange apple banana lemon melon pineapple sweet mandazi chapati bread egg'),
    '02-containers': (3, 560, 'basket crate bag crate-empty plate box'),
    '03-treasure': (4, 320, 'coin coin-silver domino tile key padlock padlock-open chest chest-open magnifier pencil brush'),
    '04-machines': (3, 560, 'scale-stand scale-beam scale-pan machine gear jug'),
    '05-animals': (4, 320, 'frog frog-jump lilypad stone crocodile parrot butterfly goat people sun parachute scale'),
    '06-garden-party': (3, 400, 'cake-round cake-square knife paint-pot seedling maize carrot cup ribbon'),
    '07-electric-motion': (4, 320, 'battery bulb bulb-on wire switch cart bike runner ball bus car tyre'),
    '08-kitchen-science': (4, 320, 'soap ice candle fried-egg sugar butter milk salt toothpaste bottle chalk powder'),
    '09-materials-tools': (4, 320, 'clip band foil stick nail gate log parcel ruler clock thermometer book'),
    '10-body-cell': (4, 320, 'leaf nucleus chloroplast vacuole mitochondrion mouth stomach intestine beaker water drop flame'),
}
BACKGROUNDS = 'market river kitchen workshop garden vault'.split()


def solid_background(rgba):
    """Sheets sometimes come back on a flat colour. Clear it, starting from the edges, so white fruit shine survives."""
    if (rgba[..., 3] < 250).mean() > .05:
        return rgba
    rgb = rgba[..., :3].astype(int)
    edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    near = np.abs(rgb - np.median(edge, axis=0)).max(axis=2) < 26
    small = 2
    mask = near[::small, ::small]
    seen = np.zeros_like(mask)
    h, w = mask.shape
    todo = deque([(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)])
    while todo:
        y, x = todo.popleft()
        if not (0 <= y < h and 0 <= x < w) or seen[y, x] or not mask[y, x]:
            continue
        seen[y, x] = True
        todo.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    clear = np.kron(seen, np.ones((small, small), bool))[:rgba.shape[0], :rgba.shape[1]]
    out = rgba.copy()
    out[..., 3][clear & near] = 0
    return out


def blobs(alpha, step=4):
    """Connected regions of the sheet, as (pixel count, left, top, right, bottom, label) on a coarse grid."""
    solid = alpha > 40
    h, w = solid.shape[0] // step, solid.shape[1] // step
    grid = solid[:h * step, :w * step].reshape(h, step, w, step).any(axis=(1, 3))
    label = np.zeros((h, w), int)
    found = []
    for sy, sx in zip(*np.nonzero(grid)):
        if label[sy, sx]:
            continue
        n = len(found) + 1
        todo, count = deque([(sy, sx)]), 0
        l = r = sx; t = b = sy
        label[sy, sx] = n
        while todo:
            y, x = todo.popleft()
            count += 1
            l, r, t, b = min(l, x), max(r, x), min(t, y), max(b, y)
            for ny in (y - 1, y, y + 1):
                for nx in (x - 1, x, x + 1):
                    if 0 <= ny < h and 0 <= nx < w and grid[ny, nx] and not label[ny, nx]:
                        label[ny, nx] = n
                        todo.append((ny, nx))
        found.append([count, l, t, r, b, {n}])
    return found, label, step


def find_objects(rgba, wanted):
    """The `wanted` biggest regions, with nearby crumbs (a bubble, a loose leaf) joined to the closest one."""
    found, label, step = blobs(rgba[..., 3])
    found.sort(key=lambda b: -b[0])
    main = [b for b in found if b[0] > .08 * np.median([x[0] for x in found[:wanted]])]
    if len(main) != wanted:
        return None, len(main)
    for crumb in found[wanted:]:
        if crumb[0] < 6:
            continue
        cx, cy = (crumb[1] + crumb[3]) / 2, (crumb[2] + crumb[4]) / 2
        gap = lambda b: max(b[1] - cx, cx - b[3], 0) + max(b[2] - cy, cy - b[4], 0)
        owner = min(main, key=gap)
        owner[1], owner[2] = min(owner[1], crumb[1]), min(owner[2], crumb[2])
        owner[3], owner[4] = max(owner[3], crumb[3]), max(owner[4], crumb[4])
        owner[5] |= crumb[5]
    pieces = []
    for _, l, t, r, b, ids in main:
        y0, y1, x0, x1 = t * step, (b + 1) * step, l * step, (r + 1) * step
        part = rgba[y0:y1, x0:x1].copy()
        # Leave out anything that belongs to a neighbour.
        own = np.isin(label[t:b + 1, l:r + 1], list(ids))
        own = np.kron(own, np.ones((step, step), bool))[:part.shape[0], :part.shape[1]]
        part[..., 3][~own] = 0
        pieces.append(((y0 + y1) / 2, (x0 + x1) / 2, part))
    return pieces, wanted


def reading_order(pieces, columns):
    pieces = sorted(pieces, key=lambda p: p[0])
    return [piece for i in range(0, len(pieces), columns) for piece in sorted(pieces[i:i + columns], key=lambda p: p[1])]


def cut(name):
    columns, longest, names = GRID[name]
    names = names.split()
    rgba = solid_background(np.array(Image.open(SHEETS / f'{name}.png').convert('RGBA')))
    pieces, count = find_objects(rgba, len(names))
    if pieces is None:
        print(f'✗ {name}: found {count} objects, expected {len(names)}. Ask ChatGPT for the sheet again with more space between them.')
        return False
    PIECES.mkdir(parents=True, exist_ok=True)
    for piece, (_, _, part) in zip(names, reading_order(pieces, columns)):
        image = Image.fromarray(part)
        image = image.crop(image.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox())
        image.thumbnail((longest, longest), Image.LANCZOS)
        image.save(PIECES / f'{piece}.webp', quality=86, method=6)
    print(f'✓ {name}: {len(names)} pieces')
    return True


def background(name):
    SCENES.mkdir(parents=True, exist_ok=True)
    image = Image.open(SHEETS / f'bg-{name}.png').convert('RGB')
    image.thumbnail((1400, 1400), Image.LANCZOS)
    image.save(SCENES / f'{name}.webp', quality=76, method=6)
    print(f'✓ background {name}')


def manifest():
    stamp = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()[:6]
    sizes = {p.stem: [*Image.open(p).size, stamp(p)] for p in sorted(PIECES.glob('*.webp'))} if PIECES.exists() else {}
    scenes = {p.stem: stamp(p) for p in sorted(SCENES.glob('*.webp'))} if SCENES.exists() else {}
    lines = ''.join(f'  {json.dumps(k)}: {json.dumps(v)},\n' for k, v in sizes.items())
    MANIFEST.write_text('// Written by scripts/cut-sheets.py. Objects that have a picture, with its size and version, and painted stage backdrops.\n'
                        '// Anything not listed here is drawn by objects.mjs.\n'
                        f'export const PICTURES = {{{chr(10) + lines if lines else ""}}};\nexport const BACKDROPS = {json.dumps(scenes)};\n')
    # The offline cache lists every picture between the two art markers.
    worker = ROOT / 'sw.js'
    files = [f'./assets/objects/{k}.webp?v={v[2]}' for k, v in sizes.items()] + [f'./assets/scenes/{k}.webp?v={v}' for k, v in scenes.items()]
    block = ''.join(f'  "{f}",\n' for f in files)
    worker.write_text(re.sub(r'(  // art:start\n).*?(  // art:end\n)', lambda m: m[1] + block + m[2], worker.read_text(), flags=re.S))
    return sizes


def preview(sizes):
    if not sizes:
        return
    cell, across = 150, 8
    sheet = Image.new('RGB', (cell * across, cell * -(-len(sizes) // across)), '#dff3ff')
    draw = ImageDraw.Draw(sheet)
    for i, name in enumerate(sizes):
        x, y = i % across * cell, i // across * cell
        if (i + i // across) % 2:
            draw.rectangle((x, y, x + cell, y + cell), fill='#1c2a33')
        image = Image.open(PIECES / f'{name}.webp').convert('RGBA')
        image.thumbnail((cell - 24, cell - 34), Image.LANCZOS)
        sheet.paste(image, (x + (cell - image.width) // 2, y + 6), image)
        draw.text((x + 6, y + cell - 16), name, fill='#8aa')
    out = ROOT / 'test-results/art-preview.png'
    out.parent.mkdir(exist_ok=True)
    sheet.save(out)
    print(f'Preview: {out}\nNow bump the version of lumino-app/art-manifest.mjs and lumino-app/objects.mjs with scripts/bump.mjs.')


if __name__ == '__main__':
    only = sys.argv[1:]
    ready = [n for n in GRID if (SHEETS / f'{n}.png').exists() and (not only or n in only)]
    scenes = [n for n in BACKGROUNDS if (SHEETS / f'bg-{n}.png').exists() and (not only or f'bg-{n}' in only)]
    if not ready and not scenes:
        print(f'No sheets to cut yet. Save them in {SHEETS}')
    results = [cut(n) for n in ready]
    for n in scenes:
        background(n)
    preview(manifest())
    sys.exit(0 if all(results) else 1)
