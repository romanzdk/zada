import type { Frames, Point, Pose } from './figure';

export type Prop = 'chair' | 'mat';

export interface ExerciseAnimation {
  frames: Frames;
  props: Prop[];
  floorY: number;
  farOffset: Point;
}

const seated = { x: 80, y: 92 };

const allFours: Pose = {
  hip: { x: 74, y: 74 }, torso: 0, neck: 18, face: 60, upperArm: 90, forearm: 90, thigh: 90, shin: 180, foot: 180,
};
const allFoursStart = { label: 'Vzpor klečmo, záda rovná jako stůl', hold: 900, move: 1400, pose: allFours };

export const exerciseAnimations: Record<string, ExerciseAnimation> = {
  // Zásuvka (Chin Tuck): the head slides straight back, eyes stay on the horizon.
  k2: {
    props: ['chair'],
    floorY: 121,
    farOffset: { x: -3, y: -1 },
    frames: [
      {
        label: 'Vzpřímený sed, pohled na horizont',
        hold: 900,
        move: 1100,
        pose: { hip: seated, torso: -88, neck: -68, face: 0, upperArm: 75, forearm: 65, thigh: 0, shin: 90, foot: 0 },
      },
      {
        label: 'Brada vodorovně dozadu – výdrž 2–3 s',
        hold: 2500,
        move: 1100,
        pose: { hip: seated, torso: -88, neck: -93, face: 0, upperArm: 75, forearm: 65, thigh: 0, shin: 90, foot: 0 },
      },
    ],
  },

  // Bird-Dog: from all fours, one arm and the opposite leg reach out level with the back, then the sides swap.
  // The figure faces right, so its near limbs are the right ones.
  a3: {
    props: ['mat'],
    floorY: 106,
    farOffset: { x: 3, y: -2 },
    frames: [
      allFoursStart,
      {
        label: 'Výdech: pravá ruka a levá noha do dálky',
        hold: 1800,
        move: 1400,
        pose: { ...allFours, upperArm: -6, forearm: -6, farUpperArm: 90, farForearm: 90, farThigh: 180, farShin: 180, farFoot: 90 },
      },
      allFoursStart,
      {
        label: 'Výdech: levá ruka a pravá noha do dálky',
        hold: 1800,
        move: 1400,
        pose: { ...allFours, thigh: 180, shin: 180, foot: 90, farUpperArm: -6, farForearm: -6, farThigh: 90, farShin: 180, farFoot: 180 },
      },
    ],
  },

  // Pánevní most: lying on the back, feet planted; the pelvis lifts until shoulders, hips and knees line up.
  b6: {
    props: ['mat'],
    floorY: 110,
    farOffset: { x: 3, y: -2 },
    frames: [
      {
        label: 'Leh na zádech, chodidla na zemi',
        hold: 900,
        move: 1400,
        pose: { hip: { x: 100, y: 104 }, torso: 180, neck: 180, face: -90, upperArm: 0, forearm: 0, thigh: -45, shin: 53.9, foot: 0 },
      },
      {
        label: 'Pánev nahoru, silně stiskněte hýždě',
        hold: 1800,
        move: 1400,
        pose: { hip: { x: 97.7, y: 91 }, torso: 160, neck: 180, face: -90, upperArm: 0, forearm: 0, thigh: -20, shin: 64.6, foot: 0 },
      },
    ],
  },
};
