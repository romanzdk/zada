import { act, fireEvent, render, screen } from '@testing-library/react';
import { exerciseAnimations } from '@/animations/exerciseAnimations';
import ExerciseAnimation from './ExerciseAnimation';

const START = 'Vzpřímený sed, pohled na horizont';
const END = 'Brada vodorovně dozadu – výdrž 2–3 s';

const caption = () => document.querySelector('figcaption span:not(.invisible)')?.textContent;
const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

const setReducedMotion = (matches: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches, addEventListener: () => {}, removeEventListener: () => {} }));

describe('ExerciseAnimation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    setReducedMotion(false);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('renders nothing for an exercise without an animation', () => {
    const { container } = render(<ExerciseAnimation exerciseId="nope" name="x" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('gives the drawing one stable name that describes the whole movement', () => {
    render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    expect(screen.getByRole('img', { name: `${START} → ${END}` })).toBeInTheDocument();
    advance(3000);
    expect(screen.getByRole('img', { name: `${START} → ${END}` })).toBeInTheDocument();
  });

  it('pauses on tap and resumes from the same place', () => {
    render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    advance(500);
    expect(caption()).toBe(START);
    fireEvent.click(screen.getByRole('button', { name: 'Pozastavit animaci: Zásuvka' }));
    advance(10_000);
    expect(caption()).toBe(START);
    fireEvent.click(screen.getByRole('button', { name: 'Spustit animaci: Zásuvka' }));
    advance(1600);
    expect(caption()).toBe(END);
  });

  it('hints that a tap pauses, and that another one plays', () => {
    render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    const button = screen.getByRole('button');
    expect(button.querySelector('.lucide-pause')).toBeInTheDocument();
    fireEvent.click(button);
    expect(button.querySelector('.lucide-pause')).not.toBeInTheDocument();
    expect(button.querySelector('.lucide-play')).toBeInTheDocument();
  });

  it.each([
    [900 + 300, START, 0],
    [900 + 800, END, 2100],
  ])('draws the position named in the caption when paused at %i ms', (pausedAt, label, sameAs) => {
    const drawing = () => document.querySelector('svg[role="img"]')!.innerHTML;
    const reference = render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    advance(sameAs);
    const expected = drawing();
    reference.unmount();
    render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    advance(pausedAt);
    fireEvent.click(screen.getByRole('button'));
    expect(caption()).toBe(label);
    expect(drawing()).toBe(expected);
  });

  it('does not run while scrolled out of view', () => {
    let report: (...visible: boolean[]) => void = () => {};
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          report = (...visible) => callback(visible.map((isIntersecting) => ({ isIntersecting })));
        }
        observe() {}
        disconnect() {}
      },
    );
    render(<ExerciseAnimation exerciseId="k2" name="Zásuvka" />);
    advance(3000);
    expect(caption()).toBe(START);
    act(() => report(false, true));
    advance(2100);
    expect(caption()).toBe(END);
  });

  it.each(Object.keys(exerciseAnimations))('%s can be shown as still positions', (id) => {
    setReducedMotion(true);
    render(<ExerciseAnimation exerciseId={id} name="x" />);
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(2);
  });

  it.each([
    ['a2', 'Jemně přenést váhu vpřed – 30 s'],
    ['b4', 'S nádechem horní paži obloukem za sebe, pohled za rukou'],
  ])('%s shows both sides when motion is reduced, even under the same caption', (id, label) => {
    setReducedMotion(true);
    render(<ExerciseAnimation exerciseId={id} name="x" />);
    expect(screen.getAllByRole('img', { name: label })).toHaveLength(2);
  });

  it('shows every distinct position at once when motion is reduced', () => {
    setReducedMotion(true);
    render(<ExerciseAnimation exerciseId="a3" name="Bird-Dog" />);
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('aria-label'))).toEqual([
      'Vzpor klečmo, záda rovná jako stůl',
      'Výdech: pravá ruka a levá noha do dálky',
      'Výdech: levá ruka a pravá noha do dálky',
    ]);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
