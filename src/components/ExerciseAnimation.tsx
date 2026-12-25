import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { Pause, Play } from 'lucide-react';
import { poseAt, settle, type Keyframe } from '@/animations/figure';
import { exerciseAnimations, type ExerciseAnimation as Spec } from '@/animations/exerciseAnimations';
import FigureDrawing from '@/components/FigureDrawing';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const subscribeToMotionPreference = (onChange: () => void) => {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};

const useReducedMotion = () =>
  useSyncExternalStore(subscribeToMotionPreference, () => window.matchMedia?.(REDUCED_MOTION).matches ?? false);

const useInView = (ref: RefObject<Element | null>) => {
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
      setCurrent((prev) => (prev.pose === next.pose && prev.index === next.index ? prev : next));
      frame = requestAnimationFrame(tick);
    };
    let frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spec, running]);
  const settleOnCaption = () => {
    elapsed.current = settle(spec.frames, elapsed.current);
    setCurrent(poseAt(spec.frames, elapsed.current));
  };
  return { ...current, settleOnCaption };
};

const FIGURE_CLASS = 'mt-3 rounded-lg bg-muted/50 px-2 pt-2 pb-3';
const CAPTION_CLASS = 'text-xs text-center text-muted-foreground mt-1';

const uniqueLabels = (spec: Spec) => [...new Set(spec.frames.map((frame) => frame.label))];

const stillKey = (frame: Keyframe) => `${frame.mirror ? 'mirrored ' : ''}${frame.label}`;

// One position per caption and side, preferably a held one; a caption of a continuous movement has only waypoints.
const stillFrames = (spec: Spec) =>
  [...new Set(spec.frames.map(stillKey))].map((key) => {
    const named = spec.frames.filter((f) => stillKey(f) === key);
    return named.find((f) => f.hold > 0) ?? named[0];
  });

const StillPositions = ({ spec }: { spec: Spec }) => (
  <figure className={`${FIGURE_CLASS} space-y-3`}>
    {stillFrames(spec).map((frame) => (
      <div key={stillKey(frame)}>
        <FigureDrawing spec={spec} frame={frame} pose={frame.pose} name={frame.label} />
        <p aria-hidden="true" className={CAPTION_CLASS}>
          {frame.label}
        </p>
      </div>
    ))}
  </figure>
);

const MovingFigure = ({ spec, name }: { spec: Spec; name: string }) => {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const inView = useInView(ref);
  const { pose, label, index, settleOnCaption } = useAnimation(spec, inView && !paused);
  const labels = uniqueLabels(spec);
  const Icon = paused ? Play : Pause;
  const toggle = () => {
    if (!paused) settleOnCaption();
    setPaused(!paused);
  };

  return (
    <figure ref={ref} className={`${FIGURE_CLASS} relative`}>
      <FigureDrawing spec={spec} frame={spec.frames[index]} pose={pose} name={labels.join(' → ')} />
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
        onClick={toggle}
        aria-label={`${paused ? 'Spustit' : 'Pozastavit'} animaci: ${name}`}
        className="absolute inset-0 flex items-start justify-end rounded-lg p-2"
      >
        <span className="rounded-full bg-card/90 p-1.5 shadow-sm">
          <Icon aria-hidden="true" className="w-3.5 h-3.5 text-muted-foreground" />
        </span>
      </button>
    </figure>
  );
};

const ExerciseAnimation = ({ exerciseId, name }: { exerciseId: string; name: string }) => {
  const spec = exerciseAnimations[exerciseId];
  const reduced = useReducedMotion();
  if (!spec) return null;
  return reduced ? <StillPositions spec={spec} /> : <MovingFigure key={exerciseId} spec={spec} name={name} />;
};

export default ExerciseAnimation;
