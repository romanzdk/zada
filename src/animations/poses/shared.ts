import { LENGTHS, reach, skeleton, type Frames, type Point, type Pose } from '../figure';

export type Prop = 'chair' | 'mat' | 'towel' | 'band' | 'kneePad' | 'kneeCaps' | 'thumbs';

export interface ExerciseAnimation {
  frames: Frames;
  props: Prop[];
  floorY: number;
  farOffset: Point;
  wallX?: number;
  postX?: number;
  ball?: { radius: number; kind: 'tennis' | 'overball' };
  // Mark the right and left side in the drawings that have a `spread`, so show both.
  sides?: boolean;
}

export type Animations = Record<string, ExerciseAnimation>;

export const handsAt = (pose: Pose, elbow: 1 | -1, near: Point, far: Point = near): Pose => {
  const s = skeleton(pose);
  const [upperArm, forearm] = reach(s.near.shoulder, near, LENGTHS.upperArm, LENGTHS.forearm, elbow);
  const [farUpperArm, farForearm] = reach(s.far.shoulder, far, LENGTHS.upperArm, LENGTHS.forearm, elbow);
  return { ...pose, upperArm, forearm, farUpperArm, farForearm };
};

export const feetAt = (pose: Pose, knee: 1 | -1, near: Point, far: Point = near): Pose => {
  const s = skeleton(pose);
  const [thigh, shin] = reach(s.near.hip, near, LENGTHS.thigh, LENGTHS.shin, knee);
  const [farThigh, farShin] = reach(s.far.hip, far, LENGTHS.thigh, LENGTHS.shin, knee);
  return { ...pose, thigh, shin, farThigh, farShin };
};
