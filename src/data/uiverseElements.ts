import { nodesToHtml } from './htmlAnimations';
import type { AnimLayout, AnimNode } from './animTypes';
import { UIVERSE_PART_1 } from './uiversePart1';
import { UIVERSE_PART_2 } from './uiversePart2';
import { UIVERSE_EXPANDED_280 } from './uiverseExpanded';
import type { RawUiverseSpec, UiverseElementItem } from './uiverseTypes';

export { UIVERSE_CATEGORIES, type UiverseCategory, type UiverseElementItem } from './uiverseTypes';

const RAW_UIVERSE_ALL: RawUiverseSpec[] = [
  ...UIVERSE_PART_1,
  ...UIVERSE_PART_2,
  ...UIVERSE_EXPANDED_280,
];

const DEFAULT_LAYOUTS: AnimLayout[] = [
  'featured',
  'compact',
  'standard',
  'tall',
  'wide',
  'standard',
  'compact',
  'wide',
];

export const UIVERSE_ELEMENTS: UiverseElementItem[] = RAW_UIVERSE_ALL.map((spec, idx) => {
  const num = idx + 1;
  const id = `UV-${String(num).padStart(3, '0')}`;
  const cls = `uv${String(num).padStart(3, '0')}`;
  const key = `uvkf${String(num).padStart(3, '0')}`;
  const syncedNode: AnimNode = { ...spec.node, className: cls };
  return {
    id,
    num,
    title: spec.title,
    category: spec.category,
    author: spec.author,
    darkStage: spec.darkStage,
    trigger: spec.trigger,
    layout: spec.layout ?? DEFAULT_LAYOUTS[idx % DEFAULT_LAYOUTS.length],
    node: syncedNode,
    html: nodesToHtml(syncedNode),
    css: spec.css(cls, key).trim(),
  };
});

export const ALL_UIVERSE_CSS = UIVERSE_ELEMENTS.map((item) => item.css).join('\n');
