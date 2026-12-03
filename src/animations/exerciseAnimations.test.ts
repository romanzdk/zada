import { exerciseAnimations } from './exerciseAnimations';
import { poseAt, settle, skeleton, withDefaults, type Keyframe, type Point } from './figure';
import { routines } from '@/data/exercises';

const exercises = routines.flatMap((r) => r.variants.flatMap((v) => v.exercises));
const animations = Object.entries(exerciseAnimations);
const frames = (id: string): Keyframe[] => exerciseAnimations[id].frames;
const poses = (id: string) => frames(id).map((f) => ({ frame: f, pose: withDefaults(f.pose), s: skeleton(f.pose) }));
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);

describe('every exercise animation', () => {
  it.each(exercises.map((e) => e.id))('%s has one', (id) => {
    expect(exerciseAnimations[id]).toBeDefined();
  });

  it.each(animations)('%s changes view, side, zoom or hidden arm only with a hard cut', (_, spec) => {
    spec.frames.forEach((frame, i) => {
      const next = spec.frames[(i + 1) % spec.frames.length];
      const setup = (f: Keyframe) => JSON.stringify([f.view ?? 'side', !!f.mirror, f.zoom]);
      if (setup(frame) !== setup(next)) expect(frame.move).toBe(0);
    });
  });

  it.each(animations)('%s keeps the figure inside the picture and above the floor, also while moving', (_, spec) => {
    const total = spec.frames.reduce((sum, f) => sum + f.hold + f.move, 0);
    for (let ms = 0; ms < total; ms += 100) {
      const { pose, index } = poseAt(spec.frames, ms);
      const frame = spec.frames[index];
      const s = skeleton(pose);
      const points = [s.head, ...[s.near, s.far].flatMap((l) => [l.elbow, l.wrist, l.knee, l.ankle, l.toe])];
      for (const p of points) {
        expect(p.x).toBeGreaterThanOrEqual(0);
        expect(p.x).toBeLessThanOrEqual(200);
        expect(p.y).toBeGreaterThanOrEqual(0);
        expect(p.y).toBeLessThanOrEqual((frame.view === 'top' ? 130 : spec.floorY + 4));
      }
    }
  });

  it.each(animations)('%s keeps every caption on screen long enough to read', (_, spec) => {
    const total = spec.frames.reduce((sum, f) => sum + f.hold + f.move, 0);
    const runs: { label: string; ms: number }[] = [];
    for (let ms = 0; ms < total; ms += 50) {
      const { label } = poseAt(spec.frames, ms);
      const last = runs[runs.length - 1];
      if (last?.label === label) last.ms += 50;
      else runs.push({ label, ms: 50 });
    }
    if (runs.length > 1 && runs[0].label === runs[runs.length - 1].label) runs[0].ms += runs.pop()!.ms;
    for (const run of runs) expect(run, run.label).toSatisfy((r: { ms: number }) => r.ms >= 1700);
  });

  it.each(animations)('%s stops on a pause only where the drawing shows its caption', (_, spec) => {
    const total = spec.frames.reduce((sum, f) => sum + f.hold + f.move, 0);
    for (let ms = 0; ms < total; ms += 100) {
      const settled = settle(spec.frames, ms);
      if (settled === ms) continue;
      expect(spec.frames[poseAt(spec.frames, settled).index].passing).toBeFalsy();
    }
  });

  it.each(animations)('%s gives two-sided drawings a width', (_, spec) => {
    for (const frame of spec.frames) if (frame.view === 'front' || frame.view === 'back') expect(frame.pose.spread).toBeTruthy();
    if (spec.sides) expect(spec.frames.some((f) => f.pose.spread)).toBe(true);
  });

  it.each(animations)('%s has a short caption for every position', (_, spec) => {
    for (const frame of spec.frames) expect(frame.label.length).toBeLessThanOrEqual(75);
  });
});

describe('both sides are shown', () => {
  it.each(['k3', 'a2', 'b1', 'b2', 'b4'])('%s is drawn for one side and mirrored for the other', (id) => {
    expect(new Set(frames(id).map((f) => !!f.mirror))).toEqual(new Set([false, true]));
  });

  it.each(['k4', 'k2-4'])('%s turns right and then left, with the hand of that side behind', (id) => {
    const turned = poses(id).filter(({ pose }) => pose.turn);
    expect(turned.map(({ frame, pose }) => [Math.sign(pose.turn), frame.behind])).toEqual([
      [1, 'near'],
      [-1, 'far'],
    ]);
  });

  it.each(['a3', 'b2-6'])('%s reaches with the opposite arm and leg, then swaps', (id) => {
    const reaching = poses(id)
      .filter(({ pose }) => pose.upperArm !== pose.farUpperArm)
      .map(({ pose }) => [pose.upperArm < 45, pose.farUpperArm < 45, pose.thigh > 135, pose.farThigh > 135]);
    expect(reaching).toEqual([
      [true, false, false, true],
      [false, true, true, false],
    ]);
  });

  it('dead bug holds the ball with one diagonal and extends the other, then swaps', () => {
    const extended = poses('b5')
      .filter(({ pose }) => pose.upperArm < -150 || pose.farUpperArm < -150)
      .map(({ pose, s }) => {
        const right = pose.upperArm < -150;
        const arm = right ? s.far.wrist : s.near.wrist;
        const knee = right ? s.near.knee : s.far.knee;
        expect(dist(arm, pose.ball!)).toBeLessThan(10);
        expect(dist(knee, pose.ball!)).toBeLessThan(10);
        expect(right ? pose.farThigh : pose.thigh).toBeGreaterThan(-40);
        return right ? 'right arm' : 'left arm';
      });
    expect(extended).toEqual(['right arm', 'left arm']);
  });

  it('pulls the right knee to the chest, then the left one', () => {
    const pulled = poses('b2-8')
      .filter(({ pose }) => pose.thigh < -120 || pose.farThigh < -120)
      .map(({ pose }) => (pose.thigh < -120 ? 'right' : 'left'));
    expect(pulled).toEqual(['right', 'left']);
  });

  it('tips the knees to both sides with the head turned the other way', () => {
    const tipped = poses('b2-9').filter(({ s }) => Math.abs(s.near.knee.y + s.far.knee.y - 2 * s.hip.y) > 20);
    expect(tipped.map(({ s }) => Math.sign(s.near.knee.y + s.far.knee.y - 2 * s.hip.y))).toEqual([1, -1]);
    expect(tipped.map(({ pose }) => Math.sign(pose.turn))).toEqual([-1, 1]);
  });

  it('bends the neck right, left and forward', () => {
    const front = poses('a2-1').filter(({ frame }) => frame.view === 'front');
    expect(Math.min(...front.map(({ pose }) => pose.neck))).toBeLessThan(-110);
    expect(Math.max(...front.map(({ pose }) => pose.neck))).toBeGreaterThan(-70);
    expect(poses('a2-1').some(({ frame, pose }) => !frame.view && pose.face > 40)).toBe(true);
  });
});

describe('what the texts hold still or move', () => {
  it.each(['k2', 'k2-1', 'b2-1'])('%s slides the head straight back from just ahead of the shoulder', (id) => {
    const [start, end] = poses(id);
    expect(start.s.head.x - start.s.shoulder.x).toBeLessThan(6);
    expect(start.s.head.x - end.s.head.x).toBeGreaterThan(7);
    expect(Math.abs(start.s.head.y - end.s.head.y)).toBeLessThan(1.5);
    expect(start.pose.face).toBe(end.pose.face);
    expect(start.frame.zoom).toBeDefined();
  });

  it('keeps the head still while pressing into the towel', () => {
    const heads = poses('b2-2').map(({ s }) => s.head);
    expect(spread(heads.map((h) => h.x))).toBeLessThan(0.01);
    expect(spread(heads.map((h) => h.y))).toBeLessThan(0.01);
  });

  it('keeps the knees on the floor during the open book', () => {
    const knees = poses('b4').filter(({ frame }) => !frame.mirror).map(({ s }) => s.near.knee);
    expect(spread(knees.map((k) => k.x))).toBeLessThan(0.01);
    expect(spread(knees.map((k) => k.y))).toBeLessThan(0.01);
  });

  it('keeps the elbows on the door frame', () => {
    const post = exerciseAnimations['b2-3'].postX!;
    for (const { s } of poses('b2-3')) expect(Math.abs(s.near.elbow.x - post)).toBeLessThan(4);
  });

  it.each(['b6', 'b2-7'])('%s keeps the feet planted', (id) => {
    const ankles = poses(id).map(({ s }) => s.near.ankle);
    expect(spread(ankles.map((a) => a.x))).toBeLessThan(1);
  });

  it.each(['a1', 'a2-3', 'b2-5', 'k2-3'])('%s both rounds and arches the back', (id) => {
    const bends = poses(id).map(({ pose }) => pose.bend);
    expect(Math.max(...bends)).toBeGreaterThan(8);
    expect(Math.min(...bends)).toBeLessThan(-5);
  });

  it('lifts the shoulders towards the ears, then lets them drop', () => {
    expect(spread(poses('a2-2').map(({ pose }) => pose.shrug))).toBeGreaterThan(5);
  });

  it('pulls the shoulders down and the blades together', () => {
    const [relaxed, pulled] = poses('k2-2');
    expect(pulled.pose.shrug).toBeLessThan(relaxed.pose.shrug);
    expect(pulled.pose.blades).toBeLessThan(relaxed.pose.blades);
  });

  it('keeps the arms straight through the whole band pull-apart', () => {
    const { frames: all } = exerciseAnimations.b7;
    const total = all.reduce((sum, f) => sum + f.hold + f.move, 0);
    for (let ms = 0; ms < total; ms += 100) {
      const { pose, index } = poseAt(all, ms);
      if (all[index].view !== 'front') continue;
      const p = withDefaults(pose);
      expect(Math.abs(p.upperArm - p.forearm)).toBeLessThan(5);
      expect(Math.abs(p.farUpperArm - p.farForearm)).toBeLessThan(5);
    }
  });

  it('keeps the hands on both knees and the head still while rocking', () => {
    const above = poses('a2-5').filter(({ frame }) => frame.view === 'top');
    for (const { s } of above) {
      expect(dist(s.near.wrist, s.near.knee)).toBeLessThan(4);
      expect(dist(s.far.wrist, s.far.knee)).toBeLessThan(4);
    }
    expect(spread(above.map(({ s }) => s.head.y))).toBeLessThan(0.5);
    expect(spread(above.map(({ s }) => s.near.knee.y))).toBeGreaterThan(14);
  });

  it('shows the arms on their way back under the caption that says so', () => {
    const [passingBy, halfway] = frames('b2-4').filter((f) => f.label === 'S nádechem pomalu zpět');
    const width = (f: Keyframe) => dist(skeleton(f.pose).near.wrist, skeleton(f.pose).far.wrist);
    expect(passingBy.passing).toBe(true);
    expect(halfway.hold).toBeGreaterThan(0);
    expect(width(halfway)).toBeLessThan(0.8 * width(passingBy));
  });

  it.each(['k4', 'k2-4'])('%s rests the free hand on a thigh, not in mid air', (id) => {
    for (const { frame, s } of poses(id).filter(({ pose }) => pose.turn)) {
      const hand = frame.behind === 'near' ? s.far.wrist : s.near.wrist;
      const thighs = [s.near, s.far].map((l) => ({ x: (l.hip.x + l.knee.x) / 2, y: (l.hip.y + l.knee.y) / 2 }));
      expect(Math.min(...thighs.map((t) => dist(hand, t)))).toBeLessThan(6);
    }
  });

  it('tips the knees in the wipers with the legs clearly bent', () => {
    for (const { pose } of poses('b2-9').filter(({ pose }) => pose.turn)) {
      expect(Math.abs(pose.thigh - pose.shin)).toBeGreaterThan(75);
    }
  });

  it('opens the chest together with the top arm in the open book', () => {
    const [closed, open] = poses('b4');
    expect(open.pose.spread).toBeGreaterThan(2 * closed.pose.spread);
    expect(open.s.near.shoulder.y - closed.s.near.shoulder.y).toBeGreaterThan(4);
    expect(open.s.near.wrist.y).toBeGreaterThan(open.s.near.shoulder.y + 20);
    expect(Math.sign(open.pose.turn)).toBe(-Math.sign(closed.pose.turn));
  });

  it.each(['b7', 'b2-4'])('%s spreads the hands far apart', (id) => {
    const widths = poses(id).filter(({ frame }) => frame.view === 'front').map(({ s }) => dist(s.near.wrist, s.far.wrist));
    expect(Math.max(...widths)).toBeGreaterThan(2 * Math.min(...widths));
  });
});
