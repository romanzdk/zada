import { blend, type Frames, type Point, type Pose } from '../figure';
import { feetAt, type Animations, type ExerciseAnimation } from './shared';

const floor = { props: [], floorY: 124, farOffset: { x: -3, y: -1 } } satisfies Partial<ExerciseAnimation>;

const stand: Pose = { hip: { x: 100, y: 67 }, torso: -90, neck: -90, face: 0, upperArm: 88, forearm: 80, thigh: 90, shin: 90, foot: 0 };

// Tennis ball between the wall and the upper shoulder; bending the knees rolls the spot over the ball.
const heel = { x: 108, y: 121 };
const onWall = (hip: Point, ball: Point): Pose => feetAt({ ...stand, hip, torso: -95, neck: -88, ball }, -1, heel);
const pressing = onWall({ x: 101.5, y: 67.5 }, { x: 88.7, y: 31 });
const lower = onWall({ x: 101.5, y: 73 }, { x: 88.7, y: 34 });
const intoWall: Point[][] = [[{ x: 122, y: 38 }, { x: 108, y: 38 }]];
const upDown: Point[][] = [[{ x: 116, y: 30 }, { x: 116, y: 48 }]];
const wallZoom = '40 0 120 78';

const trapezius = (mirror: boolean, start: string): Frames => [
  { mirror, zoom: wallZoom, label: start, hold: 1500, move: 1200, pose: pressing, arrows: intoWall },
  { mirror, zoom: wallZoom, label: 'Tlakem těla hledejte citlivé místo', hold: 700, move: 1200, pose: lower, arrows: upDown },
  { mirror, zoom: wallZoom, label: 'Na citlivém místě vydržte – celkem 1 min na stranu', hold: 2500, move: 0, pose: pressing, arrows: intoWall },
];

// Doorway stretch: the forearms stay on the frame while the chest moves forward past it.
const post = 90;
const feet: [Point, Point] = [{ x: 112, y: 121 }, { x: 91, y: 121 }];
const inDoor = (hip: Point, torso: number, upperArm: number, reachOut: number): Pose =>
  feetAt({ ...stand, hip, torso, neck: torso, upperArm, forearm: -90, stretch: { upperArm: reachOut } }, -1, ...feet);
const atFrame = inDoor({ x: 101, y: 67 }, -90, 168, 0.66);
const leaning = inDoor({ x: 106, y: 68 }, -87, 175, 1.04);

// Band pulls from the front: arms reaching at the viewer are drawn foreshortened, then spread to the sides.
// Upper arm and forearm keep the same angle, so the elbows never look like they bend on the way.
const facing: Pose = {
  hip: { x: 100, y: 67 }, torso: -90, neck: -90, face: 0, spread: 11, hipSpread: 7,
  upperArm: 100, forearm: 100, farUpperArm: 80, farForearm: 80,
  thigh: 95, shin: 93, foot: 125, farThigh: 85, farShin: 87, farFoot: 55,
  stretch: { upperArm: 0.15, farUpperArm: 0.15, forearm: 0.25, farForearm: 0.25, foot: 0.5, farFoot: 0.5 },
};
const pulled = (upperArm: number, forearm: number): Pose => ({
  ...facing,
  upperArm, forearm, farUpperArm: 180 - upperArm, farForearm: 180 - forearm,
  stretch: { foot: 0.5, farFoot: 0.5 },
});
const behind: Pose = {
  ...facing, spread: -11, hipSpread: -7,
  upperArm: 15, forearm: -5, farUpperArm: 165, farForearm: 185,
  thigh: 85, shin: 87, foot: 90, farThigh: 95, farShin: 93, farFoot: 90,
  stretch: { foot: 0.2, farFoot: 0.2 },
};
const apart: Point[][] = [
  [{ x: 70, y: 48 }, { x: 52, y: 48 }],
  [{ x: 130, y: 48 }, { x: 148, y: 48 }],
];
const bladesIn: Point[][] = [
  [{ x: 128, y: 52 }, { x: 110, y: 44 }],
  [{ x: 72, y: 52 }, { x: 90, y: 44 }],
];

const band = { ...floor, props: ['band'] } satisfies Partial<ExerciseAnimation>;

const bandPullAparts: Frames = [
  { label: 'Z boku: guma v natažených rukou před tělem', hold: 1900, move: 0, pose: { ...stand, upperArm: 0, forearm: 0 } },
  { view: 'front', label: 'Zepředu: guma před tělem, dlaně vzhůru', hold: 1100, move: 1400, pose: facing },
  { view: 'front', label: 'S výdechem ruce do stran, guma k hrudníku', hold: 1200, move: 1600, pose: pulled(172, 172), arrows: apart },
  { view: 'front', label: 'Zepředu: guma před tělem, dlaně vzhůru', hold: 1000, move: 0, pose: facing },
];

export const standing: Animations = {
  b1: {
    ...floor,
    wallX: 85,
    ball: { radius: 3.5, kind: 'tennis' },
    frames: [
      ...trapezius(false, 'Zády ke stěně, tenisák pod horní částí pravého ramene'),
      ...trapezius(true, 'Druhá strana: tenisák pod horní částí levého ramene'),
    ],
  },
  b7: { ...band, sides: true, frames: bandPullAparts },
  'b2-3': {
    ...floor,
    postX: post,
    frames: [
      { label: 'Předloktí na zárubni, jedna noha o krok vpřed', hold: 1000, move: 1700, pose: atFrame },
      { label: 'Lehce vpřed, hrudník se otevře – 30–45 s', hold: 4000, move: 1700, pose: leaning, arrows: [[{ x: 124, y: 42 }, { x: 140, y: 42 }]] },
    ],
  },
  'b2-4': {
    ...band,
    sides: true,
    frames: [
      { view: 'front', label: 'Guma před hrudníkem', hold: 800, move: 1400, pose: facing },
      { view: 'front', label: 'S výdechem ruce do stran, lokty lehce pokrčené', hold: 1300, move: 0, pose: pulled(164, 187), arrows: apart },
      { view: 'back', label: 'Zezadu: lopatky k sobě', hold: 0, move: 800, pose: { ...behind, blades: 8 }, passing: true },
      { view: 'back', label: 'Zezadu: lopatky k sobě', hold: 1500, move: 0, pose: { ...behind, blades: 4 }, arrows: bladesIn },
      { view: 'front', label: 'S nádechem pomalu zpět', hold: 0, move: 1000, pose: pulled(164, 187), passing: true },
      { view: 'front', label: 'S nádechem pomalu zpět', hold: 700, move: 1000, pose: blend(pulled(164, 187), facing, 0.5) },
    ],
  },
};
