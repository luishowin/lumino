import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENES, SCENE_NAMES, renderScene, stageAt } from '../lumino-app/scenes.mjs';
import { renderVisual } from '../lumino-app/visuals.mjs';
import { stories } from '../lumino-app/lessons/index.mjs';

test('every scene has a title, a control and stages that start at 0 and move forwards', () => {
  assert.ok(SCENE_NAMES.length >= 25);
  for (const [name, scene] of Object.entries(SCENES)) {
    assert.ok(scene.title && scene.control, name);
    assert.equal(scene.stages[0][0], 0, name);
    assert.ok(scene.stages.length >= 3, name);
    scene.stages.forEach(([from, caption], i) => {
      assert.ok(caption.length > 5, name);
      if (i) assert.ok(from > scene.stages[i - 1][0] && from <= 1, `${name} stage ${i}`);
    });
  }
});

test('scenes render as plain markup with nothing left unfilled', () => {
  for (const name of SCENE_NAMES) {
    const html = renderScene({ name, at: 0.4 });
    assert.match(html, /^<figure class="scene" data-scene=/, name);
    assert.match(html, /<input type="range"/, name);
    assert.doesNotMatch(html, /NaN|undefined|\[object|\/ 0[,)]/, name);
  }
});

test('a still is a fixed picture without controls; an unknown scene renders nothing', () => {
  const still = renderScene({ name: 'boiling', at: 0.5, still: true });
  assert.match(still, /class="scene still"/);
  assert.match(still, /--t:0.5/);
  assert.doesNotMatch(still, /range|scene-play|aria-live/);
  assert.equal(renderScene({ name: 'nope' }), '');
  assert.equal(renderVisual({ kind: 'scene', name: 'ice-melt' }), renderScene({ name: 'ice-melt' }));
});

test('the caption follows the slider', () => {
  const ice = SCENES['ice-melt'];
  assert.equal(stageAt(ice, 0), ice.stages[0][1]);
  assert.equal(stageAt(ice, 0.65), ice.stages[2][1]);
  assert.equal(stageAt(ice, 1), ice.stages.at(-1)[1]);
});

test('every science and English lesson pictures its big idea, and every scene it names exists', () => {
  for (const lesson of stories) {
    if (lesson.subject !== 'math') assert.ok(SCENES[lesson.concept[0].scene], lesson.id);
    for (const card of [...lesson.concept, ...(lesson.examples ?? [])]) if (card.scene) assert.ok(SCENES[card.scene], `${lesson.id}: ${card.scene}`);
  }
});
