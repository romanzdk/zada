import { useEffect, useState } from 'react';
import { LENGTHS, poseAt, skeleton, type Point } from '@/animations/figure';
import { exerciseAnimations, type ExerciseAnimation as Spec } from '@/animations/exerciseAnimations';

const COLORS = {
  near: 'hsl(142 35% 45%)',
  far: 'hsl(142 28% 72%)',
  skin: 'hsl(25 70% 80%)',
  farSkin: 'hsl(25 45% 86%)',
  pants: 'hsl(215 25% 42%)',
  farPants: 'hsl(215 18% 70%)',
  shoe: 'hsl(210 15% 30%)',
  prop: 'hsl(45 12% 78%)',
  floor: 'hsl(45 15% 85%)',
};

const Bone = ({ from, to, width, color }: { from: Point; to: Point; width: number; color: string }) => (
  <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={width} strokeLinecap="round" />
);

const Props = ({ spec }: { spec: Spec }) => (
  <g fill={COLORS.prop}>
    {spec.props.includes('mat') && <rect x={10} y={spec.floorY} width={180} height={4} rx={2} fill="hsl(200 45% 80%)" />}
    {spec.props.includes('chair') && (
      <>
        <rect x={60} y={97} width={46} height={5} rx={2} />
        <rect x={60} y={58} width={5} height={42} rx={2} />
        <rect x={63} y={100} width={4} height={spec.floorY - 100} />
        <rect x={99} y={100} width={4} height={spec.floorY - 100} />
      </>
    )}
  </g>
);

const usePrefersReducedMotion = () => {
  const [reduced] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  return reduced;
};

const useTime = (running: boolean) => {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setMs(now - start);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  return ms;
};

const ExerciseAnimation = ({ exerciseId }: { exerciseId: string }) => {
  const spec = exerciseAnimations[exerciseId];
  const reduced = usePrefersReducedMotion();
  const ms = useTime(Boolean(spec) && !reduced);
  if (!spec) return null;

  const { pose, label } = reduced
    ? { pose: spec.frames[1].pose, label: spec.frames[1].label }
    : poseAt(spec.frames, ms);
  const s = skeleton(pose);
  const far = `translate(${spec.farOffset.x} ${spec.farOffset.y})`;

  return (
    <figure className="mt-3 rounded-lg bg-muted/50 px-2 pt-2 pb-3">
      <svg viewBox="0 0 200 130" className="w-full max-w-xs mx-auto block" role="img" aria-label={label}>
        <line x1={0} y1={spec.floorY + 0.5} x2={200} y2={spec.floorY + 0.5} stroke={COLORS.floor} strokeWidth={1} />
        <Props spec={spec} />
        <g transform={far}>
          <Bone from={s.hip} to={s.far.knee} width={9} color={COLORS.farPants} />
          <Bone from={s.far.knee} to={s.far.ankle} width={8} color={COLORS.farPants} />
          <Bone from={s.far.ankle} to={s.far.toe} width={5} color={COLORS.shoe} />
          <Bone from={s.shoulder} to={s.far.elbow} width={7} color={COLORS.far} />
          <Bone from={s.far.elbow} to={s.far.wrist} width={6} color={COLORS.farSkin} />
        </g>
        <Bone from={s.shoulder} to={s.head} width={6} color={COLORS.skin} />
        <Bone from={s.hip} to={s.shoulder} width={15} color={COLORS.near} />
        <circle cx={s.head.x} cy={s.head.y} r={LENGTHS.headRadius} fill={COLORS.skin} />
        <circle cx={s.eye.x} cy={s.eye.y} r={1.3} fill={COLORS.shoe} />
        <Bone from={s.hip} to={s.near.knee} width={9} color={COLORS.pants} />
        <Bone from={s.near.knee} to={s.near.ankle} width={8} color={COLORS.pants} />
        <Bone from={s.near.ankle} to={s.near.toe} width={5} color={COLORS.shoe} />
        <Bone from={s.shoulder} to={s.near.elbow} width={7} color={COLORS.near} />
        <Bone from={s.near.elbow} to={s.near.wrist} width={6} color={COLORS.skin} />
      </svg>
      <figcaption className="text-xs text-center text-muted-foreground mt-1" aria-live="off">
        {label}
      </figcaption>
    </figure>
  );
};

export default ExerciseAnimation;
