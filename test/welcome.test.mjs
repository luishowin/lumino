import assert from 'node:assert/strict';
import test from 'node:test';
import { WARMUP, placement } from '../lumino-app/onboarding.mjs';
import { POSES, poseStyle, resolvePose } from '../lumino-app/tutor-poses.mjs';

test('warm-up places learners by how many puzzles they got right in a row', () => {
  assert.equal(placement(0), 'beginner');
  assert.equal(placement(1), 'beginner');
  assert.equal(placement(2), 'beginner-plus');
  assert.equal(placement(3), 'intermediate');
  assert.equal(placement(WARMUP.length), 'advanced');
});

test('every warm-up puzzle has a valid answer and a reveal', () => {
  for (const puzzle of WARMUP) {
    assert.ok(puzzle.answer >= 0 && puzzle.answer < puzzle.options.length);
    assert.ok(puzzle.reveal);
    if (puzzle.labels) assert.equal(puzzle.labels.length, puzzle.options.length);
  }
});

test('planned poses fall back to a pose that has artwork', () => {
  for (const pose of Object.keys(POSES)) {
    const resolved = resolvePose(pose);
    assert.ok(POSES[resolved].sheet || POSES[resolved].file, `${pose} → ${resolved}`);
  }
  assert.equal(resolvePose('celebrating'), 'encouraging');
  assert.equal(resolvePose('no-such-pose'), 'explaining');
});

test('sheet poses point at the right cell', () => {
  assert.match(poseStyle('linda', 'thinking'), /linda-poses\.webp.*background-position:0% 100%/);
  assert.match(poseStyle('charles', 'explaining'), /charles-poses\.webp.*background-position:100% 0%/);
});
