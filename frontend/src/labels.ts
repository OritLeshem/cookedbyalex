import type { MenuKind } from './data';

/**
 * Alex and her clients call it weekly cooking; "meal prep" is only the
 * category name used to group the menus.
 */
export const KIND_LABEL: Record<MenuKind, string> = {
  'Meal prep': 'Weekly cooking',
  'Private dinner': 'Private dinner',
  Event: 'Event',
  Brunch: 'Brunch',
};
