export type Point = { x: number; y: number };

export const ANGLES = [
  'torso', 'neck', 'face', 'upperArm', 'forearm', 'thigh', 'shin', 'foot',
  'farUpperArm', 'farForearm', 'farThigh', 'farShin', 'farFoot',
] as const;

export type Segment = (typeof ANGLES)[number] | 'eye';

// Absolute segment angles in degrees, SVG coordinates: 0 = right, 90 = down. They are blended
// numerically, so write neighbouring poses less than 180 apart or the limb swings the long way round.
export interface Pose {
  hip: Point;
  torso: number;
  neck: number;
  face: number;
  upperArm: number;
  forearm: number;
  thigh: number;
  shin: number;
  foot: number;
  farUpperArm?: number;
  farForearm?: number;
  farThigh?: number;
  farShin?: number;
  farFoot?: number;
  // How far the middle of the back leaves the straight line: positive rounds it, negative arches it.
  bend?: number;
  // Half the shoulder and hip width, for views that show both sides; the near side is the right one.
  spread?: number;
  hipSpread?: number;
  shrug?: number;
  turn?: number;
  blades?: number;
  // Length factors: below 1 foreshortens a segment, below 0 points it the other way.
  stretch?: Partial<Record<Segment, number>>;
  ball?: Point;
}

export type FullPose = Required<Omit<Pose, 'stretch' | 'ball'>> & Pick<Pose, 'stretch' | 'ball'>;

export const LENGTHS = {
  torso: 38,
  neck: 9,
  headRadius: 9,
  upperArm: 17,
  forearm: 15,
  thigh: 28,
  shin: 27,
  foot: 9,
};

export interface Skeleton {
  hip: Point;
  shoulder: Point;
  head: Point;
  eye: Point;
  near: Limbs;
  far: Limbs;
}

export interface Limbs {
  shoulder: Point;
  hip: Point;
  elbow: Point;
  wrist: Point;
  knee: Point;
  ankle: Point;
  toe: Point;
}

export const step = (from: Point, angle: number, length: number): Point => {
  const rad = (angle * Math.PI) / 180;
  return { x: from.x + Math.cos(rad) * length, y: from.y + Math.sin(rad) * length };
};

export const withDefaults = (p: Pose): FullPose => ({
  ...p,
  farUpperArm: p.farUpperArm ?? p.upperArm,
  farForearm: p.farForearm ?? p.forearm,
  farThigh: p.farThigh ?? p.thigh,
  farShin: p.farShin ?? p.shin,
  farFoot: p.farFoot ?? p.foot,
  bend: p.bend ?? 0,
  spread: p.spread ?? 0,
  hipSpread: p.hipSpread ?? (p.spread ?? 0) * 0.6,
  shrug: p.shrug ?? 0,
  turn: p.turn ?? 0,
  blades: p.blades ?? 0,
});

const factor = (p: Pose, segment: Segment) => p.stretch?.[segment] ?? 1;

export const skeleton = (input: Pose): Skeleton => {
  const pose = withDefaults(input);
  const shoulder = step(pose.hip, pose.torso, LENGTHS.torso);
  const head = step(shoulder, pose.neck, (LENGTHS.neck + LENGTHS.headRadius) * factor(pose, 'neck'));
  const side = (from: Point, sign: number, width: number) => step(from, pose.torso - 90, sign * width);
  const limbs = (sign: number, [upperArm, forearm, thigh, shin, foot]: readonly (typeof ANGLES)[number][]): Limbs => {
    const root = side(step(shoulder, pose.torso, pose.shrug), sign, pose.spread);
    const hip = side(pose.hip, sign, pose.hipSpread);
    const next = (from: Point, segment: (typeof ANGLES)[number], length: number) =>
      step(from, pose[segment], length * factor(pose, segment));
    const elbow = next(root, upperArm, LENGTHS.upperArm);
    const knee = next(hip, thigh, LENGTHS.thigh);
    const ankle = next(knee, shin, LENGTHS.shin);
    return { shoulder: root, hip, elbow, wrist: next(elbow, forearm, LENGTHS.forearm), knee, ankle, toe: next(ankle, foot, LENGTHS.foot) };
  };
  return {
    hip: pose.hip,
    shoulder,
    head,
    eye: step(head, pose.face, LENGTHS.headRadius * 0.55 * factor(pose, 'eye')),
    near: limbs(1, ['upperArm', 'forearm', 'thigh', 'shin', 'foot']),
    far: limbs(-1, ['farUpperArm', 'farForearm', 'farThigh', 'farShin', 'farFoot']),
  };
};

// Angles that put the end of a two-part limb on `target`; `elbow` picks which way the joint points.
export const reach = (root: Point, target: Point, upper: number, lower: number, elbow: 1 | -1): [number, number] => {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const distance = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(upper - lower) + 1e-6), upper + lower);
  const toDegrees = 180 / Math.PI;
  const opening = Math.acos((upper ** 2 + distance ** 2 - lower ** 2) / (2 * upper * distance));
  const first = (Math.atan2(dy, dx) + elbow * opening) * toDegrees;
  const joint = step(root, first, upper);
  return [first, Math.atan2(target.y - joint.y, target.x - joint.x) * toDegrees];
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpPoint = (a: Point, b: Point, t: number): Point => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });

export const blend = (a: Pose, b: Pose, t: number): Pose => {
  const from = withDefaults(a);
  const to = withDefaults(b);
  const pose: FullPose = { ...from, hip: lerpPoint(from.hip, to.hip, t) };
  for (const key of [...ANGLES, 'bend', 'spread', 'hipSpread', 'shrug', 'turn', 'blades'] as const) pose[key] = lerp(from[key], to[key], t);
  const segments = new Set(Object.keys({ ...from.stretch, ...to.stretch }) as Segment[]);
  if (segments.size) pose.stretch = Object.fromEntries([...segments].map((s) => [s, lerp(factor(from, s), factor(to, s), t)]));
  if (from.ball && to.ball) pose.ball = lerpPoint(from.ball, to.ball, t);
  return pose;
};

export const easeInOut = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

export type View = 'front' | 'back' | 'top';

export interface Keyframe {
  pose: Pose;
  label: string;
  hold: number;
  move: number;
  // Drawing setup of this position. Positions that differ in it must be joined by a cut (move 0).
  view?: View;
  mirror?: boolean;
  zoom?: string;
  behind?: 'near' | 'far';
  legsInFront?: boolean;
  arrows?: Point[][];
  // A waypoint whose drawing does not show its caption yet; a pause never stops on it.
  passing?: boolean;
}

export type Frames = [Keyframe, Keyframe, ...Keyframe[]];

const duration = (frames: Keyframe[]) => frames.reduce((sum, f) => sum + f.hold + f.move, 0);

const locate = (frames: Frames, ms: number) => {
  let t = ms % duration(frames);
  let index = 0;
  while (t >= frames[index].hold + frames[index].move) {
    t -= frames[index].hold + frames[index].move;
    index++;
  }
  return { index, t };
};

// Each keyframe holds its pose for `hold` ms, then moves to the next one over `move` ms; the last one moves back to the first.
export const poseAt = (frames: Frames, ms: number): { pose: Pose; label: string; index: number } => {
  const { index, t } = locate(frames, ms);
  const frame = frames[index];
  if (t < frame.hold) return { pose: frame.pose, label: frame.label, index };
  const nextIndex = (index + 1) % frames.length;
  const next = frames[nextIndex];
  const p = easeInOut((t - frame.hold) / frame.move);
  const named = p < 0.5 ? index : nextIndex;
  return { pose: blend(frame.pose, next.pose, p), label: p < 0.5 ? frame.label : next.label, index: named };
};

// The time to stop at when paused, so that the drawing is exactly the position its caption names.
export const settle = (frames: Frames, ms: number): number => {
  const { index, t } = locate(frames, ms);
  const { hold, move } = frames[index];
  if (t < hold) return ms;
  const forward = easeInOut((t - hold) / move) >= 0.5;
  const target = forward ? (index + 1) % frames.length : index;
  if (!frames[target].passing) return ms - t + hold + (forward ? move : 0);
  const ahead = frames.map((_, i) => (target + i) % frames.length).filter((i) => !frames[i].passing);
  const rest = ahead.find((i) => frames[i].label === frames[target].label) ?? ahead[0];
  return duration(frames.slice(0, rest));
};
