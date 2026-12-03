import type { Frames, Keyframe, Point, Pose } from '../figure';
import { feetAt, handsAt, type Animations, type ExerciseAnimation } from './shared';

const mat = { props: ['mat'], floorY: 106, farOffset: { x: 3, y: -2 } } satisfies Partial<ExerciseAnimation>;

const allFours: Pose = {
  hip: { x: 74, y: 74 }, torso: 0, neck: 18, face: 60, upperArm: 90, forearm: 90, thigh: 90, shin: 180, foot: 180,
};

// Cat and camel: shoulders and hips stay put, the spine and head move.
const rounded: Pose = { ...allFours, bend: 18, neck: 62, face: 128 };
const arched: Pose = { ...allFours, bend: -11, neck: -18, face: 0 };

const catCow = (arch: string, round: string): Frames => [
  { label: arch, hold: 1100, move: 2000, pose: arched },
  { label: round, hold: 1100, move: 2000, pose: rounded },
];

// Bird-Dog: one arm and the opposite leg reach out level with the back, then the sides swap.
// The figure faces right, so its near limbs are the right ones.
const rightArm: Partial<Pose> = { upperArm: -6, forearm: -6, farUpperArm: 90, farForearm: 90, farThigh: 180, farShin: 180, farFoot: 90 };
const leftArm: Partial<Pose> = { thigh: 180, shin: 180, foot: 90, farUpperArm: -6, farForearm: -6, farThigh: 90, farShin: 180, farFoot: 180 };

const birdDog = (base: Pose, labels: [string, string, string], hold: number): Frames => {
  const start: Keyframe = { label: labels[0], hold: 900, move: 1400, pose: base };
  return [
    start,
    { label: labels[1], hold, move: 1400, pose: { ...base, ...rightArm } },
    start,
    { label: labels[2], hold, move: 1400, pose: { ...base, ...leftArm } },
  ];
};

// Child's pose: sit back on the heels, hands stay far in front, forehead down.
const hands = { x: 119, y: 103 };
const halfBack = handsAt({ ...allFours, hip: { x: 62, y: 81 }, torso: 5, neck: 14, face: 75, thigh: 56 }, 1, { x: 117, y: 103 });
const child = handsAt({ ...allFours, hip: { x: 50, y: 90 }, torso: 8, bend: 8, neck: 5, face: 90, thigh: 27 }, 1, hands);

// Half-kneeling hip flexor stretch: front foot and back knee stay where they are.
const frontFoot = { x: 108, y: 116 };
const kneeling: Pose = {
  hip: { x: 80, y: 89 }, torso: -90, neck: -90, face: 0, upperArm: 75, forearm: 30, thigh: 0, shin: 90, foot: 0,
  farThigh: 90, farShin: 180, farFoot: 180,
};
const kneelingStill = handsAt(kneeling, 1, { x: 97, y: 85 });
const kneelingForward: Pose = handsAt(
  { ...feetAt({ ...kneeling, hip: { x: 89, y: 90 } }, -1, frontFoot), farThigh: 108, farShin: 180 },
  1,
  { x: 105, y: 83 },
);
const tuckArrow: Point[][] = [[{ x: 67, y: 83 }, { x: 66, y: 94 }, { x: 74, y: 102 }]];
const forwardArrow: Point[][] = [[{ x: 102, y: 55 }, { x: 118, y: 55 }]];

const lunge = (mirror: boolean, labels: [string, string, string]): Keyframe[] => [
  { mirror, label: labels[0], hold: 1200, move: 700, pose: kneelingStill },
  { mirror, label: labels[1], hold: 1500, move: 1600, pose: kneelingStill, arrows: tuckArrow },
  { mirror, label: labels[2], hold: 3500, move: 1600, pose: kneelingForward, arrows: forwardArrow },
  { mirror, label: labels[0], hold: 400, move: 0, pose: kneelingStill },
];

export const onAllFours: Animations = {
  a1: {
    ...mat,
    frames: [
      { label: 'Vzpor klečmo: dlaně pod rameny, kolena pod kyčlemi', hold: 900, move: 1600, pose: allFours },
      { label: 'Výdech: vyhrbit záda ke stropu, brada na hrudník', hold: 1100, move: 2200, pose: rounded },
      { label: 'Nádech: prohnout, pohled vpřed', hold: 1100, move: 1600, pose: arched },
    ],
  },
  a2: {
    props: ['mat', 'kneePad'],
    floorY: 121,
    farOffset: { x: -3, y: -1 },
    sides: true,
    frames: [
      ...lunge(false, ['Pravá noha vpřed, levé koleno na podložce', 'Zatnout levou hýždi, podsadit pánev', 'Jemně přenést váhu vpřed – 30 s']),
      ...lunge(true, ['Druhá noha: levá vpřed, pravé koleno na podložce', 'Zatnout pravou hýždi, podsadit pánev', 'Jemně přenést váhu vpřed – 30 s']),
    ] as Keyframe[] as Frames,
  },
  a3: {
    ...mat,
    frames: birdDog(allFours, ['Vzpor klečmo, záda rovná jako stůl', 'Výdech: pravá ruka a levá noha do dálky', 'Výdech: levá ruka a pravá noha do dálky'], 1800),
  },
  'a2-3': { ...mat, frames: catCow('Nádech: prohnout záda, zvednout hlavu', 'Výdech: zakulatit záda, brada k hrudi') },
  'a2-4': {
    ...mat,
    frames: [
      { label: 'Klek na čtyřech', hold: 900, move: 900, pose: allFours },
      { label: 'Sed na paty, ruce dopředu, čelo k zemi', hold: 0, move: 900, pose: halfBack },
      { label: 'Sed na paty, ruce dopředu, čelo k zemi', hold: 2000, move: 1600, pose: child },
      { label: 'Volně dýchejte do břicha a boků – 30–45 s', hold: 400, move: 1600, pose: { ...child, bend: 11 } },
      { label: 'Volně dýchejte do břicha a boků – 30–45 s', hold: 400, move: 900, pose: child },
      { label: 'Klek na čtyřech', hold: 0, move: 900, pose: halfBack },
    ],
  },
  'b2-5': { ...mat, frames: catCow('Nádech: prohnout', 'Výdech: zakulatit') },
  'b2-6': {
    ...mat,
    frames: birdDog(
      { ...allFours, neck: 2, face: 75 },
      ['Na čtyřech, břicho lehce zpevněné', 'S nádechem pravá ruka a levá noha – výdrž 2 s', 'S nádechem levá ruka a pravá noha – výdrž 2 s'],
      2000,
    ),
  },
};
