export type Point = { x: number; y: number };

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
}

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

interface Limbs {
  elbow: Point;
  wrist: Point;
  knee: Point;
  ankle: Point;
  toe: Point;
}

const step = (from: Point, angle: number, length: number): Point => {
  const rad = (angle * Math.PI) / 180;
  return { x: from.x + Math.cos(rad) * length, y: from.y + Math.sin(rad) * length };
};

const limbs = (shoulder: Point, hip: Point, upperArm: number, forearm: number, thigh: number, shin: number, foot: number): Limbs => {
  const elbow = step(shoulder, upperArm, LENGTHS.upperArm);
  const wrist = step(elbow, forearm, LENGTHS.forearm);
  const knee = step(hip, thigh, LENGTHS.thigh);
  const ankle = step(knee, shin, LENGTHS.shin);
  const toe = step(ankle, foot, LENGTHS.foot);
  return { elbow, wrist, knee, ankle, toe };
};

export const ANGLES = [
  'torso', 'neck', 'face', 'upperArm', 'forearm', 'thigh', 'shin', 'foot',
  'farUpperArm', 'farForearm', 'farThigh', 'farShin', 'farFoot',
] as const;

export const withFarLimbs = (p: Pose): Required<Pose> => ({
  ...p,
  farUpperArm: p.farUpperArm ?? p.upperArm,
  farForearm: p.farForearm ?? p.forearm,
  farThigh: p.farThigh ?? p.thigh,
  farShin: p.farShin ?? p.shin,
  farFoot: p.farFoot ?? p.foot,
});

export const skeleton = (input: Pose): Skeleton => {
  const pose = withFarLimbs(input);
  const shoulder = step(pose.hip, pose.torso, LENGTHS.torso);
  const head = step(shoulder, pose.neck, LENGTHS.neck + LENGTHS.headRadius);
  return {
    hip: pose.hip,
    shoulder,
    head,
    eye: step(head, pose.face, LENGTHS.headRadius * 0.55),
    near: limbs(shoulder, pose.hip, pose.upperArm, pose.forearm, pose.thigh, pose.shin, pose.foot),
    far: limbs(shoulder, pose.hip, pose.farUpperArm, pose.farForearm, pose.farThigh, pose.farShin, pose.farFoot),
  };
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const blend = (a: Pose, b: Pose, t: number): Pose => {
  const from = withFarLimbs(a);
  const to = withFarLimbs(b);
  const pose = { hip: { x: lerp(a.hip.x, b.hip.x, t), y: lerp(a.hip.y, b.hip.y, t) } } as Required<Pose>;
  for (const key of ANGLES) pose[key] = lerp(from[key], to[key], t);
  return pose;
};

export const easeInOut = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

export interface Keyframe {
  pose: Pose;
  label: string;
  hold: number;
  move: number;
}

export type Frames = [Keyframe, Keyframe, ...Keyframe[]];

// Each keyframe holds its pose for `hold` ms, then moves to the next one over `move` ms; the last one moves back to the first.
export const poseAt = (frames: Frames, ms: number): { pose: Pose; label: string } => {
  const total = frames.reduce((sum, f) => sum + f.hold + f.move, 0);
  let t = ms % total;
  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i];
    if (t < frame.hold) return { pose: frame.pose, label: frame.label };
    t -= frame.hold;
    if (t < frame.move) {
      const next = frames[(i + 1) % frames.length];
      const p = easeInOut(t / frame.move);
      return { pose: blend(frame.pose, next.pose, p), label: p < 0.5 ? frame.label : next.label };
    }
    t -= frame.move;
  }
  return { pose: frames[0].pose, label: frames[0].label };
};
