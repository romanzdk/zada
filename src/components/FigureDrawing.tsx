import { LENGTHS, step, withDefaults, skeleton, type Keyframe, type Limbs, type Point, type Pose, type Skeleton } from '@/animations/figure';
import type { ExerciseAnimation as Spec } from '@/animations/exerciseAnimations';

const COLORS = {
  near: 'hsl(142 35% 45%)',
  far: 'hsl(142 28% 62%)',
  blade: 'hsl(142 38% 33%)',
  skin: 'hsl(25 70% 80%)',
  farSkin: 'hsl(25 45% 74%)',
  hair: 'hsl(25 35% 42%)',
  face: 'hsl(25 40% 55%)',
  pants: 'hsl(215 25% 42%)',
  farPants: 'hsl(215 18% 61%)',
  shoe: 'hsl(210 15% 30%)',
  prop: 'hsl(45 12% 78%)',
  mat: 'hsl(200 45% 80%)',
  floor: 'hsl(45 15% 85%)',
  wall: 'hsl(45 14% 82%)',
  wood: 'hsl(30 35% 68%)',
  towel: 'hsl(200 40% 66%)',
  band: 'hsl(350 65% 55%)',
  tennis: 'hsl(70 70% 52%)',
  overball: 'hsl(340 55% 68%)',
  arrow: 'hsl(22 85% 48%)',
  marker: 'hsl(210 10% 45%)',
};

const WIDTH = 200;
const HEIGHT = 130;

const Bone = ({ from, to, width, color }: { from: Point; to: Point; width: number; color: string }) => (
  <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={width} strokeLinecap="round" />
);

const Leg = ({ limbs, pants }: { limbs: Limbs; pants: string }) => (
  <>
    <Bone from={limbs.hip} to={limbs.knee} width={9} color={pants} />
    <Bone from={limbs.knee} to={limbs.ankle} width={8} color={pants} />
    <Bone from={limbs.ankle} to={limbs.toe} width={5} color={COLORS.shoe} />
  </>
);

const Arm = ({ limbs, sleeve, skin }: { limbs: Limbs; sleeve: string; skin: string }) => (
  <>
    <Bone from={limbs.shoulder} to={limbs.elbow} width={7} color={sleeve} />
    <Bone from={limbs.elbow} to={limbs.wrist} width={6} color={skin} />
  </>
);

const Ball = ({ spec, at }: { spec: Spec; at?: Point }) =>
  spec.ball && at ? <circle cx={at.x} cy={at.y} r={spec.ball.radius} fill={COLORS[spec.ball.kind]} /> : null;

const Chair = ({ view, floorY }: { view: Keyframe['view']; floorY: number }) => {
  const seat = view ? { x: 76, width: 48 } : { x: 60, width: 46 };
  return (
    <g fill={COLORS.prop}>
      <rect x={seat.x} y={97} width={seat.width} height={5} rx={2} />
      {!view && <rect x={60} y={58} width={5} height={42} rx={2} />}
      {view === 'front' && <rect x={83} y={58} width={34} height={22} rx={3} />}
      {view === 'front' && [84, 113].map((x) => <rect key={x} x={x} y={60} width={3} height={40} />)}
      <rect x={seat.x + 3} y={100} width={4} height={floorY - 100} />
      <rect x={seat.x + seat.width - 7} y={100} width={4} height={floorY - 100} />
    </g>
  );
};

const Scenery = ({ spec, view, s }: { spec: Spec; view: Keyframe['view']; s: Skeleton }) => {
  if (view === 'top') return <rect x={8} y={6} width={184} height={118} rx={6} fill={COLORS.mat} opacity={0.55} />;
  return (
    <>
      <line x1={0} y1={spec.floorY + 0.5} x2={WIDTH} y2={spec.floorY + 0.5} stroke={COLORS.floor} strokeWidth={1} />
      {spec.wallX !== undefined && <rect x={spec.wallX - 8} y={0} width={8} height={spec.floorY} fill={COLORS.wall} />}
      {spec.postX !== undefined && <rect x={spec.postX - 3.5} y={0} width={7} height={spec.floorY} fill={COLORS.wood} />}
      {spec.props.includes('mat') && <rect x={10} y={spec.floorY} width={180} height={4} rx={2} fill={COLORS.mat} />}
      {spec.props.includes('kneePad') && <rect x={s.far.knee.x + spec.farOffset.x - 9} y={spec.floorY - 2} width={18} height={4} rx={2} fill={COLORS.towel} />}
      {spec.props.includes('chair') && <Chair view={view} floorY={spec.floorY} />}
    </>
  );
};

const Band = ({ from, to }: { from: Point; to: Point }) => <Bone from={from} to={to} width={2.2} color={COLORS.band} />;

// One side faces the viewer; the other one is drawn lighter and slightly offset behind it.
const Profile = ({ spec, pose, s }: { spec: Spec; pose: Pose; s: Skeleton }) => {
  const { torso, bend } = withDefaults(pose);
  const middle = { x: (s.hip.x + s.shoulder.x) / 2, y: (s.hip.y + s.shoulder.y) / 2 };
  const control = step(middle, torso - 90, bend);
  const farWrist = { x: s.far.wrist.x + spec.farOffset.x, y: s.far.wrist.y + spec.farOffset.y };
  const nape = { x: s.head.x - 9.5, y: s.head.y + 3 };
  return (
    <>
      <g transform={`translate(${spec.farOffset.x} ${spec.farOffset.y})`}>
        <Leg limbs={s.far} pants={COLORS.farPants} />
        <Arm limbs={s.far} sleeve={COLORS.far} skin={COLORS.farSkin} />
      </g>
      <Ball spec={spec} at={pose.ball} />
      <Bone from={s.shoulder} to={s.head} width={6} color={COLORS.skin} />
      <path d={`M${s.hip.x} ${s.hip.y} Q${control.x} ${control.y} ${s.shoulder.x} ${s.shoulder.y}`} fill="none" stroke={COLORS.near} strokeWidth={15} strokeLinecap="round" />
      <circle cx={s.head.x} cy={s.head.y} r={LENGTHS.headRadius} fill={COLORS.skin} />
      <circle cx={s.eye.x} cy={s.eye.y} r={1.3} fill={COLORS.shoe} />
      {spec.props.includes('towel') && (
        <path
          d={`M${nape.x} ${nape.y - 5} L${nape.x} ${nape.y + 5} L${s.near.wrist.x} ${s.near.wrist.y}`}
          fill="none" stroke={COLORS.towel} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
        />
      )}
      <Leg limbs={s.near} pants={COLORS.pants} />
      <Arm limbs={s.near} sleeve={COLORS.near} skin={COLORS.skin} />
      {spec.props.includes('band') && <Band from={s.near.wrist} to={farWrist} />}
    </>
  );
};

// Front, back and top views: both sides in the same colours.
const BothSides = ({ spec, frame, pose, s }: { spec: Spec; frame: Keyframe; pose: Pose; s: Skeleton }) => {
  const { neck, torso, turn, shrug, blades } = withDefaults(pose);
  const back = frame.view === 'back';
  const onHead = (across: number, up: number) => step(step(s.head, neck - 90, across), neck, up);
  const arm = (limbs: Limbs, sign: 1 | -1) => (
    <>
      <Arm limbs={limbs} sleeve={COLORS.near} skin={COLORS.skin} />
      <circle cx={limbs.wrist.x} cy={limbs.wrist.y} r={3.6} fill={COLORS.skin} />
      {spec.props.includes('thumbs') && <Bone from={limbs.wrist} to={step(limbs.wrist, torso - sign * 90, 6.5)} width={2.6} color={COLORS.face} />}
    </>
  );
  const corners = [s.near.shoulder, s.far.shoulder, s.far.hip, s.near.hip].map((p) => `${p.x},${p.y}`).join(' ');
  const bandLine = spec.props.includes('band') && <Band from={s.near.wrist} to={s.far.wrist} />;
  // Seen from above, raised knees are closer to the viewer than the trunk.
  const inFront = frame.view === 'top' || frame.legsInFront;
  const legs = (
    <>
      <Leg limbs={s.far} pants={COLORS.pants} />
      <Leg limbs={s.near} pants={COLORS.pants} />
      {spec.props.includes('kneeCaps') &&
        [s.near, s.far].map((l, i) => <circle key={i} cx={l.knee.x} cy={l.knee.y} r={5.4} fill={COLORS.farPants} />)}
    </>
  );
  return (
    <>
      {!inFront && legs}
      {frame.behind === 'near' && arm(s.near, 1)}
      {frame.behind === 'far' && arm(s.far, -1)}
      {back && bandLine}
      <Bone from={s.shoulder} to={s.head} width={6} color={COLORS.skin} />
      <polygon points={corners} fill={COLORS.near} stroke={COLORS.near} strokeWidth={8} strokeLinejoin="round" />
      {back &&
        [1, -1].map((sign) => {
          const at = step(step(s.shoulder, torso, shrug - 10), torso - 90, sign * blades);
          return <ellipse key={sign} cx={at.x} cy={at.y} rx={3.4} ry={7} transform={`rotate(${sign * 14} ${at.x} ${at.y})`} fill={COLORS.blade} />;
        })}
      {inFront && legs}
      {frame.behind !== 'near' && arm(s.near, 1)}
      {frame.behind !== 'far' && arm(s.far, -1)}
      {back &&
        spec.props.includes('band') &&
        [s.near.wrist, s.far.wrist].map((at, i) => <circle key={i} cx={at.x} cy={at.y} r={4.6} fill="none" stroke={COLORS.band} strokeWidth={2.2} />)}
      <circle cx={s.head.x} cy={s.head.y} r={LENGTHS.headRadius} fill={back ? COLORS.hair : COLORS.skin} />
      {!back && (
        <>
          {[1, -1].map((sign) => {
            const eye = onHead(turn * 4.5 + sign * 3.2, 1.5);
            return <circle key={sign} cx={eye.x} cy={eye.y} r={1.3} fill={COLORS.shoe} />;
          })}
          <Bone from={onHead(turn * 7.5, -1)} to={onHead(turn * 8.8, -3)} width={2} color={COLORS.face} />
        </>
      )}
      <Ball spec={spec} at={pose.ball} />
      {!back && bandLine}
    </>
  );
};

const Arrow = ({ points }: { points: Point[] }) => {
  const tip = points[points.length - 1];
  const before = points[points.length - 2];
  const angle = (Math.atan2(tip.y - before.y, tip.x - before.x) * 180) / Math.PI;
  const wing = (turn: number) => step(tip, angle + turn, 5);
  return (
    <g fill="none" stroke={COLORS.arrow} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polyline points={points.map((p) => `${p.x},${p.y}`).join(' ')} />
      <polyline points={[wing(145), tip, wing(-145)].map((p) => `${p.x},${p.y}`).join(' ')} />
    </g>
  );
};

const SideMarks = ({ view, box }: { view: Keyframe['view']; box: number[] }) => {
  const [x, y, width, height] = box;
  const size = width / 18;
  const left = { x: x + size, y: y + height / 2 };
  const right = { x: x + width - size, y: y + height / 2 };
  const [rightSide, leftSide] =
    view === 'front' ? [left, right]
    : view === 'back' ? [right, left]
    : [{ x: x + width / 2, y: y + height - size * 0.5 }, { x: x + width / 2, y: y + size * 1.3 }];
  return (
    <g fontSize={size} fontWeight={600} textAnchor="middle" fill={COLORS.marker} aria-hidden="true">
      <text x={rightSide.x} y={rightSide.y}>P</text>
      <text x={leftSide.x} y={leftSide.y}>L</text>
    </g>
  );
};

const FigureDrawing = ({ spec, frame, pose, name }: { spec: Spec; frame: Keyframe; pose: Pose; name: string }) => {
  const s = skeleton(pose);
  const box = (frame.zoom ?? `0 0 ${WIDTH} ${HEIGHT}`).split(' ').map(Number);
  if (frame.mirror) box[0] = WIDTH - box[0] - box[2];
  const bothSides = !!pose.spread;
  return (
    <svg viewBox={box.join(' ')} className="w-full max-w-xs mx-auto block aspect-[20/13]" role="img" aria-label={name}>
      <g transform={frame.mirror ? `translate(${WIDTH} 0) scale(-1 1)` : undefined}>
        <Scenery spec={spec} view={frame.view} s={s} />
        {bothSides ? <BothSides spec={spec} frame={frame} pose={pose} s={s} /> : <Profile spec={spec} pose={pose} s={s} />}
        {frame.arrows?.map((points, i) => <Arrow key={i} points={points} />)}
      </g>
      {spec.sides && bothSides && <SideMarks view={frame.view} box={box} />}
    </svg>
  );
};

export default FigureDrawing;
