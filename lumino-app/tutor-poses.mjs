// Tutor poses. To add a pose: drop `tutor/assets/poses/<tutor>-<pose>.webp` (square, transparent,
// same art style) for each tutor, then add `<pose>: { file: true }` below and bump the offline cache.
// Poses without their own file use a cell of the original 2×2 sheet, or fall back to another pose.

const SHEET_CELLS = { greeting: [0, 0], explaining: [1, 0], thinking: [0, 1], encouraging: [1, 1] };

export const POSES = {
  greeting: { sheet: true },
  explaining: { sheet: true },
  thinking: { sheet: true },
  encouraging: { sheet: true },
  // Planned poses: switch to { file: true } once the artwork exists.
  celebrating: { fallback: 'encouraging' },
  oops: { fallback: 'thinking' },
  'pointing-right': { fallback: 'explaining' },
  'pointing-down': { fallback: 'explaining' },
  listening: { fallback: 'thinking' },
  idle: { fallback: 'greeting' },
};

export function resolvePose(pose) {
  const seen = new Set();
  let name = POSES[pose] ? pose : 'explaining';
  while (!POSES[name].file && !POSES[name].sheet && !seen.has(name)) {
    seen.add(name);
    name = POSES[name].fallback ?? 'explaining';
  }
  return name;
}

/** Inline style for an element showing `tutor` in `pose`. `base` is the path to the repo root. */
export function poseStyle(tutor, pose, base = '../') {
  const name = resolvePose(pose);
  if (POSES[name].file) {
    return `background-image:url('${base}tutor/assets/poses/${tutor}-${name}.webp');background-size:contain;background-position:center bottom;background-repeat:no-repeat`;
  }
  const [x, y] = SHEET_CELLS[name];
  return `background-image:url('${base}tutor/assets/${tutor}-poses.webp');background-size:200% 200%;background-position:${x * 100}% ${y * 100}%;background-repeat:no-repeat`;
}

export function tutorPose(tutor, pose, className = 'tutor-pose') {
  return `<span class="${className}" data-pose="${resolvePose(pose)}" aria-hidden="true" style="${poseStyle(tutor, pose)}"></span>`;
}
