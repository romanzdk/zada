import { LENGTHS, reach, skeleton, type Frames, type Keyframe, type Point, type Pose } from '../figure';
import { handsAt, type Animations, type ExerciseAnimation } from './shared';

const chair = { props: ['chair'], floorY: 121, farOffset: { x: -3, y: -1 } } satisfies Partial<ExerciseAnimation>;

const seat = { x: 80, y: 92 };

const sit: Pose = { hip: seat, torso: -88, neck: -80, face: 0, upperArm: 75, forearm: 65, thigh: 0, shin: 90, foot: 0 };

// Chin tuck: the head slides straight back, eyes stay on the horizon.
const chinOut: Pose = { ...sit, neck: -74 };
const chinIn: Pose = { ...sit, neck: -101 };
const chinZoom = '40 18 100 65';
const chinArrow: Point[][] = [[{ x: 106, y: 41 }, { x: 92, y: 41 }]];

const chinTuck = (start: string, end: string, hold: number): Frames => [
  { label: start, hold: 900, move: 1100, pose: chinOut, zoom: chinZoom },
  { label: end, hold, move: 1100, pose: chinIn, zoom: chinZoom, arrows: chinArrow },
];

// Brügger: from a slumped sit on the edge of the chair to an upright one.
const edge = { x: 96, y: 92 };
const slumped = handsAt({ ...sit, hip: edge, torso: -97, bend: 11, neck: -52, face: 14 }, 1, { x: 106, y: 82 });
const upright: Pose = { ...sit, hip: edge, torso: -84, bend: -7, neck: -88, upperArm: 97, forearm: 93 };
const uprightArrows: Point[][] = [
  [{ x: 114, y: 63 }, { x: 124, y: 52 }],
  [{ x: 76, y: 79 }, { x: 87, y: 79 }],
];
const uprightFront: Pose = {
  hip: { x: 100, y: 92 }, torso: -90, neck: -90, face: 0, spread: 11, hipSpread: 8,
  upperArm: 104, forearm: 100, farUpperArm: 76, farForearm: 80,
  thigh: 163, shin: 90, foot: 120, farThigh: 17, farShin: 90, farFoot: 60,
  stretch: { thigh: 0.65, farThigh: 0.65, shin: 0.82, farShin: 0.82, foot: 0.6, farFoot: 0.6 },
};

const seatedFront: Pose = {
  hip: { x: 100, y: 92 }, torso: -90, neck: -90, face: 0, spread: 12, hipSpread: 8,
  upperArm: 98, forearm: 80, farUpperArm: 82, farForearm: 100,
  thigh: 120, shin: 90, foot: 100, farThigh: 60, farShin: 90, farFoot: 80,
  stretch: { upperArm: 1.12, forearm: 1.12, farUpperArm: 1.12, farForearm: 1.12, thigh: 0.3, farThigh: 0.3, shin: 0.74, farShin: 0.74, foot: 0.5, farFoot: 0.5 },
};

// Rotation seen from the front: the shoulders narrow, the face turns, one hand reaches behind to the backrest.
const turnedRight = (thigh: Point): Pose => {
  const turned = { ...seatedFront, spread: 6, turn: 1 };
  const { near, far } = skeleton(turned);
  // The free arm reaches towards the viewer, so it is lengthened as much as it takes to meet the thigh.
  const length = Math.max(1, Math.hypot(thigh.x - far.shoulder.x, thigh.y - far.shoulder.y) / (LENGTHS.upperArm + LENGTHS.forearm) + 0.02);
  const [upperArm, forearm] = reach(near.shoulder, { x: 85, y: 72 }, LENGTHS.upperArm * 1.12, LENGTHS.forearm * 1.12, 1);
  const [farUpperArm, farForearm] = reach(far.shoulder, thigh, LENGTHS.upperArm * length, LENGTHS.forearm * length, -1);
  return { ...turned, upperArm, forearm, farUpperArm, farForearm, stretch: { ...turned.stretch, farUpperArm: length, farForearm: length } };
};

const flipAngle = (angle: number) => {
  const flipped = 180 - angle;
  return flipped > 180 ? flipped - 360 : flipped;
};

// The same position on the other side, for front views, where mirroring in place avoids a cut.
const otherSide = (p: Pose): Pose => ({
  ...p,
  torso: flipAngle(p.torso),
  neck: flipAngle(p.neck),
  turn: -(p.turn ?? 0),
  upperArm: flipAngle(p.farUpperArm ?? p.upperArm),
  forearm: flipAngle(p.farForearm ?? p.forearm),
  farUpperArm: flipAngle(p.upperArm),
  farForearm: flipAngle(p.forearm),
  stretch: {
    ...p.stretch,
    upperArm: p.stretch?.farUpperArm,
    forearm: p.stretch?.farForearm,
    farUpperArm: p.stretch?.upperArm,
    farForearm: p.stretch?.forearm,
  },
});

const turnArrow = (direction: 1 | -1): Point[][] => [
  [14, 8, -3, -13].map((dx, i) => ({ x: 100 + direction * dx, y: [24, 18, 17, 22][i] })),
];

const rotation = (
  right: Pose,
  labels: { start: string; right: string; left: string },
  hold: number,
): Frames => [
  { view: 'front', label: labels.start, hold: 800, move: 1500, pose: seatedFront },
  { view: 'front', label: labels.right, hold, move: 1500, pose: right, behind: 'near', arrows: turnArrow(1) },
  { view: 'front', label: labels.start, hold: 600, move: 1500, pose: seatedFront },
  { view: 'front', label: labels.left, hold, move: 1500, pose: otherSide(right), behind: 'far', arrows: turnArrow(-1) },
];

// Figure four: the ankle of one leg rests on the other knee.
const fourFront: Pose = {
  ...seatedFront,
  upperArm: 110, forearm: 93, farUpperArm: 70, farForearm: 87,
  thigh: 155, shin: -4, foot: 40, farThigh: 78, farShin: 90, farFoot: 80,
  stretch: { thigh: 0.65, shin: 1.25, foot: 0.8, farThigh: 0.3, farShin: 0.72, farFoot: 0.5 },
};
const crossed: Pose = { ...sit, neck: -84, thigh: -10, shin: -19, foot: 15, farThigh: 0, farShin: 90, farFoot: 0, stretch: { thigh: 0.46, shin: 0.55 } };
const fourUp = handsAt(crossed, 1, { x: 98, y: 80 });
const fourLean = handsAt(
  { ...crossed, torso: -63, neck: -58, face: 8, thigh: 14, shin: -37, stretch: { thigh: 0.46, shin: 0.64 } },
  1,
  { x: 107, y: 81 },
);

const figureFour = (mirror: boolean, onTop: string, lean: string): Frames => [
  { view: 'front', mirror, label: onTop, hold: 2400, move: 0, pose: fourFront, legsInFront: true },
  { mirror, label: 'Z boku: rovná záda', hold: 1500, move: 1500, pose: fourUp },
  { mirror, label: lean, hold: 3500, move: 1500, pose: fourLean },
  { mirror, label: 'Z boku: rovná záda', hold: 1000, move: 0, pose: fourUp },
];

// Cat on a chair.
const chairArch = handsAt({ ...sit, hip: edge, torso: -91, bend: -9, neck: -92, face: -10 }, 1, { x: 103, y: 84 });
const chairRound = handsAt({ ...sit, hip: edge, torso: -68, bend: 13, neck: -22, face: 75 }, 1, { x: 120, y: 85 });

// Shoulder blades, seen from behind: the right side is on the viewer's right.
const seatedBack: Pose = {
  hip: { x: 100, y: 92 }, torso: -90, neck: -90, face: 0, spread: -12, hipSpread: -8,
  upperArm: 78, forearm: 93, farUpperArm: 102, farForearm: 87,
  thigh: 60, shin: 90, foot: 90, farThigh: 120, farShin: 90, farFoot: 90,
  stretch: { thigh: 0.3, farThigh: 0.3, shin: 0.8, farShin: 0.8, foot: 0.2, farFoot: 0.2 },
};
const bladeZoom = '50 20 100 65';
const bladeArrows: Point[][] = [
  [{ x: 130, y: 50 }, { x: 122, y: 64 }],
  [{ x: 70, y: 50 }, { x: 78, y: 64 }],
];

const shrugArrows: Point[][] = [
  [{ x: 72, y: 58 }, { x: 72, y: 42 }],
  [{ x: 128, y: 58 }, { x: 128, y: 42 }],
];

const neckZoom = '50 18 100 65';
const neutralFront: Keyframe = { view: 'front', zoom: neckZoom, label: 'Sed rovně, ramena dole', hold: 700, move: 1300, pose: seatedFront };
const chinSide: Keyframe = { zoom: chinZoom, label: 'Z boku: sed rovně', hold: 1200, move: 1300, pose: sit };

// Towel behind the head: both hands hold it in front, the head does not move.
const towel = handsAt({ ...sit, torso: -90, neck: -87 }, 1, { x: 104, y: 59 }, { x: 103, y: 58 });
const towelZoom = '45 14 100 65';

export const seated: Animations = {
  k1: {
    ...chair,
    props: ['chair', 'thumbs'],
    frames: [
      { label: 'Sed na kraji židle', hold: 1200, move: 1500, pose: slumped },
      { label: 'Pánev vpřed, hrudní kost vzhůru, brada mírně vzad', hold: 2500, move: 0, pose: upright, arrows: uprightArrows },
      { view: 'front', label: 'Zepředu: nohy doširoka, dlaně vytočené ven', hold: 2800, move: 0, pose: uprightFront },
      { label: '3–5 nádechů do břicha, s výdechem žebra dolů', hold: 2500, move: 1500, pose: upright },
    ],
  },
  k2: { ...chair, frames: chinTuck('Vzpřímený sed, pohled na horizont', 'Brada vodorovně dozadu – výdrž 2–3 s', 2500) },
  k3: {
    ...chair,
    sides: true,
    frames: [
      ...figureFour(false, 'Pravý kotník na levém koleni', 'Mírný předklon, pravé koleno klesá – 30 s'),
      ...figureFour(true, 'Druhá strana: levý kotník na pravém koleni', 'Mírný předklon, levé koleno klesá – 30 s'),
    ],
  },
  k4: {
    ...chair,
    sides: true,
    frames: rotation(
      turnedRight({ x: 111, y: 93 }),
      { start: 'Sed, nohy pevně na zemi', right: 'S výdechem otočka doprava, pravá ruka na opěradle', left: 'S výdechem otočka doleva, levá ruka na opěradle' },
      2000,
    ),
  },
  'k2-1': { ...chair, frames: chinTuck('Sed rovně, ramena dole, pohled vpřed', 'Brada dozadu („dvojitá brada“) – 1–2 s, pak povolit', 1600) },
  'k2-2': {
    ...chair,
    frames: [
      { view: 'back', zoom: bladeZoom, label: 'Zezadu: sed rovně, ruce volně', hold: 2000, move: 900, pose: { ...seatedBack, shrug: 3, blades: 8 } },
      { view: 'back', zoom: bladeZoom, label: 'Lopatky dolů a lehce dozadu („do kapes“) – 2 s', hold: 2000, move: 900, pose: { ...seatedBack, shrug: -4, blades: 4.5 }, arrows: bladeArrows },
    ],
  },
  'k2-3': {
    ...chair,
    frames: [
      { label: 'Nádech: hrudník vpřed a vzhůru, ramena dozadu', hold: 1200, move: 2200, pose: chairArch },
      { label: 'Výdech: kulatá záda, brada k hrudi, ruce ke kolenům', hold: 1200, move: 2200, pose: chairRound },
    ],
  },
  'k2-4': {
    ...chair,
    sides: true,
    frames: rotation(
      turnedRight({ x: 90, y: 93 }),
      { start: 'Sed rovně, pánev se nehýbe', right: 'Doprava i s hlavou, levá ruka na pravém stehně – 5–10 s', left: 'Doleva i s hlavou, pravá ruka na levém stehně – 5–10 s' },
      5000,
    ),
  },
  'a2-1': {
    ...chair,
    sides: true,
    frames: [
      { ...neutralFront, hold: 1200 },
      { ...neutralFront, label: 'Ucho k pravému rameni – 10–15 s', hold: 3500, pose: { ...seatedFront, neck: -126 } },
      neutralFront,
      { ...neutralFront, label: 'Ucho k levému rameni – 10–15 s', hold: 3500, pose: { ...seatedFront, neck: -54 } },
      { ...neutralFront, hold: 1200, move: 0 },
      chinSide,
      { ...chinSide, label: 'Brada k hrudníku – 10–15 s', hold: 3500, pose: { ...sit, neck: -42, face: 58 } },
      { ...chinSide, hold: 1100, move: 0 },
    ],
  },
  'a2-2': {
    ...chair,
    frames: [
      { view: 'front', zoom: neckZoom, label: 'Sed rovně, ramena volně', hold: 1400, move: 900, pose: seatedFront },
      { view: 'front', zoom: neckZoom, label: 'Zvedněte ramena k uším', hold: 1200, move: 350, pose: { ...seatedFront, shrug: 8 }, arrows: shrugArrows },
      { view: 'front', zoom: neckZoom, label: 'Nechte je volně spadnout', hold: 1600, move: 0, pose: seatedFront },
    ],
  },
  'b2-1': { ...chair, wallX: 58, frames: chinTuck('Sed rovně u zdi, ramena dole', 'Brada dozadu – výdrž 1–2 s, pak povolit', 1600) },
  'b2-2': {
    ...chair,
    props: ['chair', 'towel'],
    frames: [
      { zoom: towelZoom, label: 'Ručník za hlavou, konce v rukou – pauza 5 s', hold: 5000, move: 400, pose: towel },
      {
        zoom: towelZoom, label: 'Tlačit hlavou do ručníku, hlava se nehýbe – 5 s', hold: 5000, move: 400, pose: towel,
        arrows: [
          [{ x: 91, y: 22 }, { x: 73, y: 22 }],
          [{ x: 110, y: 59 }, { x: 125, y: 59 }],
        ],
      },
    ],
  },
};
