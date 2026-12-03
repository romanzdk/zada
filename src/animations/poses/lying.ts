import { LENGTHS, reach, skeleton, type Frames, type Keyframe, type Point, type Pose } from '../figure';
import { feetAt, handsAt, type Animations, type ExerciseAnimation } from './shared';

const mat = { props: ['mat'], floorY: 110, farOffset: { x: 3, y: -2 } } satisfies Partial<ExerciseAnimation>;

const onBack: Pose = {
  hip: { x: 100, y: 104 }, torso: 180, neck: 180, face: -90, upperArm: 0, forearm: 0, thigh: -45, shin: 53.9, foot: 0,
};
const bridge: Pose = { ...onBack, hip: { x: 97.7, y: 91 }, torso: 160, thigh: -20, shin: 64.6 };

const gluteBridge = (down: string, up: string, back: number): Frames => [
  { label: down, hold: 900, move: 1400, pose: onBack },
  { label: up, hold: 2000, move: back, pose: bridge },
];

// Chin tuck lying down: too small to read without a close-up and arrows.
const headZoom = '15 64 90 58.5';
const flatten: Point[][] = [
  [{ x: 31, y: 78 }, { x: 36, y: 92 }],
  [{ x: 44, y: 84 }, { x: 54, y: 86 }, { x: 59, y: 94 }],
];

// Knees to chest, seen from the side and then from above while rocking.
const hugged = handsAt({ ...onBack, thigh: -136, shin: 8, foot: -20 }, 1, { x: 86, y: 84 });
// The shoulders and head stay put; the hips and knees sway, and the hands stay on the knees.
const rocked = (side: -1 | 0 | 1): Pose => {
  const tilt = (side * 9 * Math.PI) / 180;
  const legs: Pose = {
    hip: { x: 74 + LENGTHS.torso * Math.cos(tilt), y: 65 + LENGTHS.torso * Math.sin(tilt) },
    torso: 180 + side * 9, neck: 180, face: 180, spread: 11, hipSpread: 8,
    upperArm: 0, forearm: 0,
    thigh: 191 - side * 14, shin: 0, foot: 0, farThigh: 169 - side * 14, farShin: 0, farFoot: 0,
    stretch: { thigh: 0.75, farThigh: 0.75, shin: 0.55, farShin: 0.55, foot: 0.6, farFoot: 0.6 },
  };
  const s = skeleton(legs);
  const [upperArm, forearm] = reach(s.near.shoulder, s.near.knee, LENGTHS.upperArm, LENGTHS.forearm, 1);
  const [farUpperArm, farForearm] = reach(s.far.shoulder, s.far.knee, LENGTHS.upperArm, LENGTHS.forearm, -1);
  return { ...legs, upperArm, forearm, farUpperArm, farForearm };
};
const rockArrows: Point[][] = [
  [{ x: 150, y: 58 }, { x: 150, y: 30 }],
  [{ x: 150, y: 72 }, { x: 150, y: 100 }],
];
const rocking: Keyframe = { view: 'top', label: 'Shora: jemné pohupování ze strany na stranu – 20–30 s', hold: 200, move: 900, pose: rocked(0), arrows: rockArrows };

// Windshield wipers, seen from above: the person's right side is at the bottom.
const armsOut: Pose = {
  hip: { x: 108, y: 65 }, torso: 180, neck: 180, face: 180, spread: 10, hipSpread: 8,
  upperArm: 90, forearm: 90, farUpperArm: -90, farForearm: -90,
  thigh: 0, shin: 0, foot: 0,
  stretch: { thigh: 0.65, farThigh: 0.65, shin: 0.7, farShin: 0.7 },
};
const wiped = (side: 1 | -1): Pose => ({
  ...armsOut,
  turn: -side,
  thigh: side * 60,
  shin: side * -30,
  foot: side * -20,
  stretch: { thigh: 0.95, farThigh: 0.95, shin: 0.95, farShin: 0.95 },
});

// Open book, seen from above: lying on one side, the top arm sweeps over to the floor behind and the chest follows.
const closedBook: Pose = {
  hip: { x: 112, y: 80 }, torso: 180, neck: 180, face: 180, spread: 3.5, hipSpread: 2, turn: -1,
  upperArm: -90, forearm: -90, thigh: -90, shin: 0, foot: 0,
};
const openBook: Pose = { ...closedBook, spread: 10, turn: 1, stretch: { upperArm: -1, forearm: -1 } };
const sweep: Point[][] = [[{ x: 88, y: 50 }, { x: 94, y: 70 }, { x: 94, y: 92 }, { x: 88, y: 112 }]];

const book = (mirror: boolean, start: string): Frames => [
  { view: 'top', mirror, label: start, hold: 1100, move: 2400, pose: closedBook },
  { view: 'top', mirror, label: 'S nádechem horní paži obloukem za sebe, pohled za rukou', hold: 1800, move: 2400, pose: openBook, arrows: sweep },
  { view: 'top', mirror, label: start, hold: 700, move: 0, pose: closedBook },
];

// Tennis ball under the buttock: hands and feet stay, the hips draw a small circle over the ball.
const gluteBall = { x: 98, y: 105.5 };
const circling = (dx: number, dy: number): Pose => {
  const sitting: Pose = { ...onBack, hip: { x: 98 + dx, y: 95 + dy }, torso: -148, neck: -122, face: -12, foot: 0, ball: gluteBall };
  return handsAt(feetAt(sitting, -1, { x: 131, y: 106 }), -1, { x: 55, y: 107 });
};
const circleArrow: Point[][] = [[200, 250, 300, 350, 400, 450].map((a) => ({
  x: 98 + 11 * Math.cos((a * Math.PI) / 180),
  y: 80 + 7 * Math.sin((a * Math.PI) / 180),
}))];

const kneading = (mirror: boolean, start: string): Frames => {
  const circle = (dx: number, dy: number): Keyframe => ({
    mirror, label: 'Pomalu kružte přes bolestivé body', hold: 0, move: 500, pose: circling(dx, dy), arrows: circleArrow,
  });
  const round: Frames = [circle(4, 0), circle(0, -2.5), circle(-4, 0), circle(0, 1.5)];
  return [
    { mirror, label: start, hold: 2200, move: 500, pose: circling(0, 0) },
    ...round,
    ...round,
    { mirror, label: 'Na bolestivém místě vydržte – celkem 1 min na stranu', hold: 1800, move: 0, pose: circling(4, 0) },
  ];
};

// Extension over a soft ball under the upper back, hands behind the head.
const overball = { x: 74, y: 102.5 };
const overBall = handsAt({ ...onBack, torso: 205, bend: -5, neck: 200, face: -58, ball: overball }, 1, { x: 45, y: 87 });
const extended: Pose = {
  ...onBack, torso: 186, bend: -15, neck: 176, face: -98, ball: overball,
  upperArm: -159, forearm: 131, stretch: { upperArm: 0.62, forearm: 0.95 },
};

// Dead bug: one knee and the opposite palm press a ball, the free pair reaches out. Near limbs are the right ones.
const bug: Pose = { ...onBack, hip: { x: 110, y: 104 }, thigh: -90, shin: 0, upperArm: -90, forearm: -90, ball: { x: 100, y: 79 } };
const rightKneeBall: Pose = { ...bug, thigh: -100, shin: 0, farUpperArm: -44, farForearm: -44, farThigh: -90, farShin: 0 };
const leftKneeBall: Pose = { ...bug, upperArm: -44, forearm: -44, thigh: -90, farThigh: -100, farShin: 0, farUpperArm: -90, farForearm: -90 };
const reachRightArm: Pose = { ...rightKneeBall, upperArm: -172, forearm: -172, farThigh: -14, farShin: -10 };
const reachLeftArm: Pose = { ...leftKneeBall, farUpperArm: -172, farForearm: -172, thigh: -14, shin: -10 };

// One knee to the chest, held with both hands; the other leg stays bent on the floor.
const rightKnee = handsAt({ ...onBack, thigh: -138, shin: 10, foot: -15, farThigh: -45, farShin: 53.9, farFoot: 0 }, 1, { x: 86, y: 83 });
const leftKnee = handsAt({ ...onBack, farThigh: -138, farShin: 10, farFoot: -15 }, 1, { x: 86, y: 83 });

export const lyingDown: Animations = {
  a4: {
    ...mat,
    frames: [
      { zoom: headZoom, label: 'Leh bez polštáře, pohled do stropu', hold: 1300, move: 1000, pose: { ...onBack, face: -94 } },
      { zoom: headZoom, label: 'Temeno do podložky, bradu ke krku – 3–5 s', hold: 4000, move: 1000, pose: { ...onBack, face: -66, stretch: { neck: 1.14 } }, arrows: flatten },
    ],
  },
  'a2-5': {
    ...mat,
    props: ['mat', 'kneeCaps'],
    frames: [
      { label: 'Leh na zádech', hold: 700, move: 1300, pose: onBack },
      { label: 'Obě kolena k hrudníku, obejmout rukama', hold: 1800, move: 0, pose: hugged },
      rocking,
      { ...rocking, pose: rocked(1) },
      { ...rocking, pose: rocked(-1) },
      { ...rocking, hold: 300, move: 0 },
      { label: 'Obě kolena k hrudníku, obejmout rukama', hold: 1200, move: 1300, pose: hugged },
    ],
  },
  b2: {
    ...mat,
    ball: { radius: 4.5, kind: 'tennis' },
    frames: [
      ...kneading(false, 'Polosed, tenisák pod pravou hýždí'),
      ...kneading(true, 'Druhá strana: tenisák pod levou hýždí'),
    ],
  },
  b3: {
    ...mat,
    ball: { radius: 7.5, kind: 'overball' },
    frames: [
      { label: 'Overball pod hrudní páteří, ruce v týl', hold: 1200, move: 2300, pose: overBall },
      { label: 'S nádechem záklon přes míč, lokty rozevřít', hold: 1500, move: 2300, pose: extended },
    ],
  },
  b4: {
    ...mat,
    frames: [
      ...book(false, 'Shora: leh na levém boku, ruce před sebou'),
      ...book(true, 'Druhá strana: leh na pravém boku'),
    ],
  },
  b5: {
    ...mat,
    farOffset: { x: 4, y: -2 },
    ball: { radius: 6, kind: 'overball' },
    frames: [
      { label: 'Overball mezi pravým kolenem a levou dlaní, tlačit', hold: 1000, move: 1700, pose: rightKneeBall },
      { label: 'S výdechem pravá ruka a levá noha do dálky', hold: 900, move: 1700, pose: reachRightArm },
      { label: 'Zpět – po 8–10× na jedné diagonále vyměnit', hold: 1200, move: 1100, pose: rightKneeBall },
      { label: 'Overball mezi levým kolenem a pravou dlaní, tlačit', hold: 1000, move: 1700, pose: leftKneeBall },
      { label: 'S výdechem levá ruka a pravá noha do dálky', hold: 900, move: 1700, pose: reachLeftArm },
      { label: 'Zpět – po 8–10× na jedné diagonále vyměnit', hold: 1200, move: 1100, pose: leftKneeBall },
    ],
  },
  b6: { ...mat, frames: gluteBridge('Leh na zádech, chodidla na zemi', 'Pánev nahoru, silně stiskněte hýždě', 1400) },
  'b2-7': { ...mat, frames: gluteBridge('Leh na zádech, kolena pokrčená', 'Zatnout hýždě, zvednout pánev – 2 s, pomalu dolů', 2200) },
  'b2-8': {
    ...mat,
    frames: [
      { label: 'Leh na zádech', hold: 800, move: 1300, pose: onBack },
      { label: 'Pravé koleno k hrudníku – 20 s', hold: 4000, move: 1300, pose: rightKnee },
      { label: 'Leh na zádech', hold: 600, move: 1300, pose: onBack },
      { label: 'Levé koleno k hrudníku – 20 s', hold: 4000, move: 1300, pose: leftKnee },
    ],
  },
  'b2-9': {
    ...mat,
    props: ['mat', 'kneeCaps'],
    sides: true,
    frames: [
      { view: 'top', label: 'Shora: kolena pokrčená, ruce do T', hold: 800, move: 1800, pose: armsOut },
      { view: 'top', label: 'Kolena doprava, hlava doleva', hold: 1500, move: 1800, pose: wiped(1) },
      { view: 'top', label: 'Zpět na střed', hold: 500, move: 1800, pose: armsOut },
      { view: 'top', label: 'Kolena doleva, hlava doprava', hold: 1500, move: 1800, pose: wiped(-1) },
    ],
  },
};
