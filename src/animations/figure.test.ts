import { exerciseAnimations } from './exerciseAnimations';
import { ANGLES, LENGTHS, blend, poseAt, reach, settle, skeleton, withDefaults, type Frames, type Point, type Pose } from './figure';
import { routines } from '@/data/exercises';

const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

describe('exercise animations', () => {
  const exerciseIds = new Set(routines.flatMap((r) => r.variants.flatMap((v) => v.exercises.map((e) => e.id))));

  it.each(Object.keys(exerciseAnimations))('%s belongs to an existing exercise', (id) => {
    expect(exerciseIds.has(id)).toBe(true);
  });

  it.each(Object.entries(exerciseAnimations))('%s never swings a limb the long way round', (_, spec) => {
    spec.frames.forEach((frame, i) => {
      if (!frame.move) return;
      const from = withDefaults(frame.pose);
      const to = withDefaults(spec.frames[(i + 1) % spec.frames.length].pose);
      for (const key of ANGLES) expect(Math.abs(to[key] - from[key])).toBeLessThan(180);
    });
  });

  it('alternates sides in bird-dog, always with the opposite arm and leg', () => {
    const reaching = exerciseAnimations.a3.frames
      .map((f) => withDefaults(f.pose))
      .filter((p) => p.upperArm !== p.farUpperArm)
      .map((p) => ({ nearArm: p.upperArm < 45, farArm: p.farUpperArm < 45, nearLeg: p.thigh > 135, farLeg: p.farThigh > 135 }));
    expect(reaching).toEqual([
      { nearArm: true, farArm: false, nearLeg: false, farLeg: true },
      { nearArm: false, farArm: true, nearLeg: true, farLeg: false },
    ]);
  });

  it('holds the start pose, then the end pose with its own label', () => {
    const frames = exerciseAnimations.k2.frames;
    expect(poseAt(frames, 0)).toEqual({ pose: frames[0].pose, label: frames[0].label, index: 0 });
    const inEndHold = frames[0].hold + frames[0].move + 10;
    expect(poseAt(frames, inEndHold)).toEqual({ pose: frames[1].pose, label: frames[1].label, index: 1 });
  });

  it('keeps the feet planted during the glute bridge', () => {
    const [a, b] = exerciseAnimations.b6.frames;
    const ankle = (t: number) => skeleton(blend(a.pose, b.pose, t)).near.ankle;
    for (const t of [0.25, 0.5, 0.75, 1]) expect(dist(ankle(0), ankle(t))).toBeLessThan(1);
  });

  it('moves the chin tuck head straight back, not up or down', () => {
    const [a, b] = exerciseAnimations.k2.frames;
    const start = skeleton(a.pose).head;
    const end = skeleton(b.pose).head;
    expect(start.x - end.x).toBeGreaterThan(5);
    expect(Math.abs(start.y - end.y)).toBeLessThan(1.5);
  });
});

describe('figure engine', () => {
  const standing: Pose = { hip: { x: 100, y: 70 }, torso: -90, neck: -90, face: 0, upperArm: 90, forearm: 90, thigh: 90, shin: 90, foot: 0 };
  const frames: Frames = [
    { label: 'a', hold: 100, move: 1000, pose: standing },
    { label: 'b', hold: 100, move: 1000, pose: { ...standing, upperArm: 0 } },
  ];

  it.each([
    [400, 'a', 0],
    [800, 'b', 1],
    [1900, 'a', 0],
    [2200 + 800, 'b', 1],
  ])('settles a pause at %i ms on the position its caption names', (ms, label, index) => {
    const at = poseAt(frames, settle(frames, ms));
    expect(settle(frames, settle(frames, ms))).toBe(settle(frames, ms));
    expect(at).toMatchObject({ label, index });
    expect(withDefaults(at.pose)).toEqual(withDefaults(frames[index].pose));
  });

  it.each([400, 1900])('does not settle on a passing position when paused at %i ms', (ms) => {
    const passing: Frames = [
      { label: 'a', hold: 100, move: 500, pose: standing },
      { label: 'b', hold: 0, move: 500, passing: true, pose: { ...standing, upperArm: 45 } },
      { label: 'b', hold: 100, move: 500, pose: { ...standing, upperArm: 0 } },
      { label: 'a', hold: 0, move: 500, passing: true, pose: { ...standing, upperArm: 45 } },
    ];
    const at = poseAt(passing, settle(passing, ms));
    expect(at.index).toBe(ms === 400 ? 2 : 0);
  });

  it('keeps the place when paused during a hold', () => {
    expect(settle(frames, 50)).toBe(50);
    expect(settle(frames, 1150)).toBe(1150);
  });

  it('bends the limbs so that a hand lands on its target', () => {
    const root = { x: 80, y: 50 };
    const target = { x: 95, y: 70 };
    const [upper, lower] = reach(root, target, LENGTHS.upperArm, LENGTHS.forearm, 1);
    const wrist = skeleton({ ...standing, hip: { x: 80, y: 88 }, upperArm: upper, forearm: lower }).near.wrist;
    expect(dist(wrist, target)).toBeLessThan(0.01);
  });

  it('puts the right side of a front view on the viewer\'s left', () => {
    const s = skeleton({ ...standing, spread: 10 });
    expect(s.near.shoulder.x).toBeCloseTo(90);
    expect(s.far.shoulder.x).toBeCloseTo(110);
  });

  it('foreshortens a limb and can point it the other way', () => {
    const s = skeleton({ ...standing, stretch: { upperArm: -0.5 } });
    expect(s.near.elbow.y).toBeCloseTo(s.near.shoulder.y - LENGTHS.upperArm / 2);
    expect(blend(standing, { ...standing, stretch: { upperArm: -1 } }, 0.5).stretch?.upperArm).toBeCloseTo(0);
  });
});
