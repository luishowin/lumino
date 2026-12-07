import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mathsLessons, startScene, solved, sceneDescription, inZone } from '../lumino-app/maths-scenes.mjs';
import { roadmapBands } from '../lumino-app/roadmap.mjs';
import { subjectById } from '../lumino-app/curriculum.mjs';

test('all Maths roadmap lessons have distinct unsolved playground and practice trials', () => {
  const route = roadmapBands(subjectById('math')).flatMap(band =>
    band.nodes.filter(node => node.type === 'lesson').map(node => node.id));
  assert.deepEqual(new Set(route), new Set(Object.keys(mathsLessons)));
  for (const lesson of Object.values(mathsLessons)) for (const scene of lesson.scenes) {
    assert.equal(solved(scene, startScene(scene)), false);
    assert.equal(new Set(scene.pieces.map(piece => piece.id)).size, scene.pieces.length);
  }
});

test('moving an eraser off one pan tips the scale and paired removal isolates the case', () => {
  const [scene] = mathsLessons['math-simple-equations-intro'].scenes;
  const state = startScene(scene);
  inZone(state, 'left')[0].zone = 'bench';
  assert.match(sceneDescription(scene, state), /Right pan is lower/);
  for (const piece of [...inZone(state, 'left'), ...inZone(state, 'right').slice(0, 3)]) piece.zone = 'bench';
  assert.equal(solved(scene, state), true);
});

test('the right total still needs equal splits between each refill', () => {
  const [scene] = mathsLessons['math-starter'].scenes;
  const state = startScene(scene);
  state.phase = 'share';
  state.pieces = inZone(state, 'right').slice(0, 8);
  state.pieces.forEach((piece, i) => { piece.zone = i < 3 ? 'bag0' : 'bag1'; });
  assert.equal(solved(scene, state), false);
  state.pieces[3].zone = 'bag0';
  assert.equal(solved(scene, state), true);
});

test('cake accepts either equivalent solution and rejects the small cake slice', () => {
  const [scene] = mathsLessons['math-fractions-intro'].scenes;
  const state = startScene(scene);
  state.pieces[0].zone = 'target';
  assert.equal(solved(scene, state), true);
  state.pieces[0].zone = 'bench';
  state.pieces[1].zone = state.pieces[3].zone = 'target';
  assert.equal(solved(scene, state), false);
  state.pieces[3].zone = 'bench';
  state.pieces[2].zone = 'target';
  assert.equal(solved(scene, state), true);
});

test('mosaic needs the fixed ends as well as the four motifs', () => {
  const [scene] = mathsLessons['math-patterns-and-rules-intro'].scenes;
  const state = startScene(scene);
  state.pieces.filter(piece => piece.kind === 'motif').slice(0, 4).forEach(piece => { piece.zone = 'target'; });
  assert.equal(solved(scene, state), false);
  state.pieces[0].zone = state.pieces[1].zone = 'target';
  assert.equal(solved(scene, state), true);
});

test('both patios require a filled frame of the matching dimensions', () => {
  for (const scene of mathsLessons['math-quadratics-intro'].scenes) {
    const state = startScene(scene);
    state.pieces.forEach(piece => { piece.zone = 'target'; });
    assert.equal(solved(scene, state), false);
    state.width = scene.width;
    assert.equal(solved(scene, state), true);
  }
});
