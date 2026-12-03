import { exerciseAnimations } from './exerciseAnimations';
import { LENGTHS, blend, poseAt, skeleton, type Point } from './figure';
import { routines } from '@/data/exercises';

const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

describe('exercise animations', () => {
  const exerciseIds = new Set(routines.flatMap((r) => r.variants.flatMap((v) => v.exercises.map((e) => e.id))));

  it.each(Object.keys(exerciseAnimations))('%s belongs to an existing exercise', (id) => {
    expect(exerciseIds.has(id)).toBe(true);
  });

  it.each(Object.entries(exerciseAnimations))('%s keeps limb lengths while moving', (_, spec) => {
    const [a, b] = spec.frames;
    for (const t of [0, 0.3, 0.5, 0.8, 1]) {
      const s = skeleton(blend(a.pose, b.pose, t));
      for (const side of [s.near, s.far]) {
        expect(dist(s.hip, side.knee)).toBeCloseTo(LENGTHS.thigh);
        expect(dist(side.knee, side.ankle)).toBeCloseTo(LENGTHS.shin);
        expect(dist(s.shoulder, side.elbow)).toBeCloseTo(LENGTHS.upperArm);
      }
    }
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
