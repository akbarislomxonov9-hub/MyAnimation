import type { AnimLayout, AnimNode } from './animTypes';

export type UiverseCategory =
  | 'buttons'
  | 'checkboxes'
  | 'switches'
  | 'cards'
  | 'loaders'
  | 'inputs'
  | 'radios'
  | 'forms'
  | 'patterns'
  | 'tooltips';

export interface UiverseCategoryMeta {
  id: UiverseCategory;
  label: string;
  title: string;
  description: string;
}

export const UIVERSE_CATEGORIES: UiverseCategoryMeta[] = [
  {
    id: 'buttons',
    label: 'Buttons',
    title: 'Animated Buttons',
    description: 'Neumorphic, glitch, 3D push, gradient beam, magnetic & brutalist action buttons.',
  },
  {
    id: 'checkboxes',
    label: 'Checkboxes',
    title: 'Interactive Checkboxes',
    description: 'Bounce ticks, heart pops, star bursts, neon locks & sliding strike checkboxes.',
  },
  {
    id: 'switches',
    label: 'Toggle switches',
    title: 'Day/Night & Mechanical Switches',
    description: 'Sun-to-moon sky toggles, 3D rockers, cyber sliders & iOS spring pills.',
  },
  {
    id: 'cards',
    label: 'Cards',
    title: '3D & Rotating Border Cards',
    description: 'Conic aura borders, 3D flips, glassmorphism profiles & holographic cards.',
  },
  {
    id: 'loaders',
    label: 'Loaders',
    title: 'Kinetic Loaders & Spinners',
    description: '3D orbital atoms, Newton cradles, DNA helices, isometric cubes & radar sweeps.',
  },
  {
    id: 'inputs',
    label: 'Inputs',
    title: 'Animated Inputs & Search',
    description: 'Floating labels, cyber focus beams, terminal prompts & expanding search bars.',
  },
  {
    id: 'radios',
    label: 'Radio buttons',
    title: 'Styled Radio Selectors',
    description: 'Sliding segmented pills, plan cards, neon dot rings & 3D tactile radio groups.',
  },
  {
    id: 'forms',
    label: 'Forms',
    title: 'Interactive Forms',
    description: 'Glass login cards, cyber auth terminals, newsletter bars & rating feedback forms.',
  },
  {
    id: 'patterns',
    label: 'Patterns',
    title: 'Pure CSS Patterns',
    description: 'Isometric cubes, synthwave grids, honeycombs, blueprints & optical checkers.',
  },
  {
    id: 'tooltips',
    label: 'Tooltips',
    title: 'Hover Tooltips & Popovers',
    description: 'Spring speech bubbles, social reveal badges, copy tips & glass info popovers.',
  },
];

export interface RawUiverseSpec {
  title: string;
  category: UiverseCategory;
  author: string;
  darkStage: boolean;
  trigger: string;
  layout?: AnimLayout;
  node: AnimNode;
  css: (c: string, k: string) => string;
}

export interface UiverseElementItem {
  id: string;
  num: number;
  title: string;
  category: UiverseCategory;
  author: string;
  darkStage: boolean;
  trigger: string;
  layout: AnimLayout;
  node: AnimNode;
  html: string;
  css: string;
}
