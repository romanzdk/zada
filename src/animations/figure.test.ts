import { exerciseAnimations } from './exerciseAnimations';
import { ANGLES, blend, poseAt, skeleton, withFarLimbs, type Point } from './figure';
import { routines } from '@/data/exercises';

const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

describe('exercise animations', () => {
  const exerciseIds = new Set(routines.flatMap((r) => r.variants.flatMap((v) => v.exercises.map((e) => e.id))));

  it.each(Object.keys(exerciseAnimations))('%s belongs to an existing exercise', (id) => {
    expect(exerciseIds.has(id)).toBe(true);
  });

  it.each(Object.entries(exerciseAnimations))('%s never swings a limb the long way round', (_, spec) => {
    spec.frames.forEach((frame, i) => {
      const from = withFarLimbs(frame.pose);
      const to = withFarLimbs(spec.frames[(i + 1) % spec.frames.length].pose);
      for (const key of ANGLES) expect(Math.abs(to[key] - from[key])).toBeLessThan(180);
    });
  });

  it('alternates sides in bird-dog, always with the opposite arm and leg', () => {
    const reaching = exerciseAnimations.a3.frames
      .map((f) => withFarLimbs(f.pose))
      .filter((p) => p.upperArm !== p.farUpperArm)
      .map((p) => ({ nearArm: p.upperArm < 45, farArm: p.farUpperArm < 45, nearLeg: p.thigh > 135, farLeg: p.farThigh > 135 }));
    expect(reaching).toEqual([
      { nearArm: true, farArm: false, nearLeg: false, farLeg: true },
      { nearArm: false, farArm: true, nearLeg: true, farLeg: false },
    ]);
  });

  it('holds the start pose, then the end pose with its own label', () => {
    const frames = exerciseAnimations.k2.frames;
    expect(poseAt(frames, 0)).toEqual({ pose: frames[0].pose, label: frames[0].label });
    const inEndHold = frames[0].hold + frames[0].move + 10;
    expect(poseAt(frames, inEndHold)).toEqual({ pose: frames[1].pose, label: frames[1].label });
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
