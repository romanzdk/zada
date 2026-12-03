import { onAllFours } from './poses/allFours';
import { lyingDown } from './poses/lying';
import { seated } from './poses/seated';
import type { Animations } from './poses/shared';
import { standing } from './poses/standing';

export type { ExerciseAnimation, Prop } from './poses/shared';

export const exerciseAnimations: Animations = { ...seated, ...onAllFours, ...lyingDown, ...standing };
