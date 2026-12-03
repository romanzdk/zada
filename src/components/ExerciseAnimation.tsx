import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { Play } from 'lucide-react';
import { LENGTHS, poseAt, skeleton, type Point, type Pose } from '@/animations/figure';
import { exerciseAnimations, type ExerciseAnimation as Spec } from '@/animations/exerciseAnimations';

const COLORS = {
  near: 'hsl(142 35% 45%)',
  far: 'hsl(142 28% 62%)',
  skin: 'hsl(25 70% 80%)',
  farSkin: 'hsl(25 45% 74%)',
  pants: 'hsl(215 25% 42%)',
  farPants: 'hsl(215 18% 61%)',
  shoe: 'hsl(210 15% 30%)',
  prop: 'hsl(45 12% 78%)',
  mat: 'hsl(200 45% 80%)',
  floor: 'hsl(45 15% 85%)',
};

const Bone = ({ from, to, width, color }: { from: Point; to: Point; width: number; color: string }) => (
  <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={width} strokeLinecap="round" />
);

const Props = ({ spec }: { spec: Spec }) => (
  <g fill={COLORS.prop}>
    {spec.props.includes('mat') && <rect x={10} y={spec.floorY} width={180} height={4} rx={2} fill={COLORS.mat} />}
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

const Drawing = ({ spec, pose, name }: { spec: Spec; pose: Pose; name: string }) => {
  const s = skeleton(pose);
  return (
    <svg viewBox="0 0 200 130" className="w-full max-w-xs mx-auto block" role="img" aria-label={name}>
      <line x1={0} y1={spec.floorY + 0.5} x2={200} y2={spec.floorY + 0.5} stroke={COLORS.floor} strokeWidth={1} />
      <Props spec={spec} />
      <g transform={`translate(${spec.farOffset.x} ${spec.farOffset.y})`}>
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
  );
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const subscribeToMotionPreference = (onChange: () => void) => {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};

const useReducedMotion = () =>
  useSyncExternalStore(subscribeToMotionPreference, () => window.matchMedia?.(REDUCED_MOTION).matches ?? false);

const useInView = (ref: RefObject<Element>) => {
  const [inView, setInView] = useState(typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || !ref.current) return;
    const observer = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
};

const useAnimation = (spec: Spec, running: boolean) => {
  const elapsed = useRef(0);
  const [current, setCurrent] = useState(() => poseAt(spec.frames, 0));
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      elapsed.current += now - last;
      last = now;
      const next = poseAt(spec.frames, elapsed.current);
      // Returning the previous object during a hold lets React skip the re-render.
      setCurrent((prev) => (prev.pose === next.pose && prev.label === next.label ? prev : next));
      frame = requestAnimationFrame(tick);
    };
    let frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spec, running]);
  return current;
};

const FIGURE_CLASS = 'mt-3 rounded-lg bg-muted/50 px-2 pt-2 pb-3';
const CAPTION_CLASS = 'text-xs text-center text-muted-foreground mt-1';

const StillPositions = ({ spec }: { spec: Spec }) => (
  <figure className={`${FIGURE_CLASS} space-y-3`}>
    {[...new Set(spec.frames)].map((frame) => (
      <div key={frame.label}>
        <Drawing spec={spec} pose={frame.pose} name={frame.label} />
        <p aria-hidden="true" className={CAPTION_CLASS}>
          {frame.label}
        </p>
      </div>
    ))}
  </figure>
);

const MovingFigure = ({ spec }: { spec: Spec }) => {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const inView = useInView(ref);
  const { pose, label } = useAnimation(spec, inView && !paused);
  const labels = [...new Set(spec.frames.map((frame) => frame.label))];

  return (
    <figure ref={ref} className={`${FIGURE_CLASS} relative`}>
      <Drawing spec={spec} pose={pose} name={labels.join(' → ')} />
      {/* All captions share one grid cell so the tallest one reserves the height and the text below never jumps. */}
      <figcaption aria-hidden="true" className={`${CAPTION_CLASS} grid`}>
        {labels.map((text) => (
          <span key={text} className={`[grid-area:1/1] ${text === label ? '' : 'invisible'}`}>
            {text}
          </span>
        ))}
      </figcaption>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Spustit animaci' : 'Pozastavit animaci'}
        className="absolute inset-0 flex items-start justify-end rounded-lg p-2"
      >
        {paused && <Play aria-hidden="true" className="w-4 h-4 text-muted-foreground" />}
      </button>
    </figure>
  );
};

const ExerciseAnimation = ({ exerciseId }: { exerciseId: string }) => {
  const spec = exerciseAnimations[exerciseId];
  const reduced = useReducedMotion();
  if (!spec) return null;
  return reduced ? <StillPositions spec={spec} /> : <MovingFigure key={exerciseId} spec={spec} />;
};

export default ExerciseAnimation;
