// Categories live in projects/_categories.json, so they can be edited beside the projects.
import list from '../../projects/_categories.json';

export const categories: Record<string, string> = list;

export const statuses = {
  tested: 'Tested',
  prototype: 'Prototype',
  'in-progress': 'In progress',
} as const;

export const difficulties = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
} as const;

export type Status = keyof typeof statuses;
export type Difficulty = keyof typeof difficulties;
