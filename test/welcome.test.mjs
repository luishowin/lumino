import assert from 'node:assert/strict';
import test from 'node:test';
import { POSES, poseStyle, resolvePose } from '../lumino-app/tutor-poses.mjs';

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
