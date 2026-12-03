import type { Keyframe, Point } from './figure';

export type Prop = 'chair' | 'mat';

export interface ExerciseAnimation {
  frames: Keyframe[];
  props: Prop[];
  floorY: number;
  farOffset: Point;
}

const seated = { x: 80, y: 92 };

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

  // Bird-Dog: from all fours, the far arm and the near (opposite) leg reach out level with the back.
  a3: {
    props: ['mat'],
    floorY: 106,
    farOffset: { x: 3, y: -2 },
    frames: [
      {
        label: 'Vzpor klečmo, záda rovná jako stůl',
        hold: 900,
        move: 1400,
        pose: { hip: { x: 74, y: 74 }, torso: 0, neck: 18, face: 60, upperArm: 90, forearm: 90, thigh: 90, shin: 180, foot: 180 },
      },
      {
        label: 'Výdech: protilehlá ruka a noha do dálky',
        hold: 1800,
        move: 1400,
        pose: {
          hip: { x: 74, y: 74 }, torso: 0, neck: 18, face: 60, upperArm: 90, forearm: 90,
          thigh: 180, shin: 180, foot: 90,
          farUpperArm: -6, farForearm: -6, farThigh: 90, farShin: 180, farFoot: 180,
        },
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
