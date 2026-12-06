/**
 * The real Harnexlab mark (supplied by the owner, 2026-12-07): an orange tapered wedge (left) and a black
 * inverted triangle (right). One source of truth: the SVG logo, the favicon and the hero WebGL SDF all read this.
 * Coordinates are in the artwork's own 1600-unit space.
 */
export const MARK_ORANGE_PATH =
  'M175 112 L1141 1024 L890 1460 A100 100 0 0 1 708 1460 L15 240 A110 110 0 0 1 175 112 Z';
export const MARK_BLACK_PATH = 'M603 83 L1500 83 A100 100 0 0 1 1590 235 L1177 958 Z';
/** Visible artwork box: x 0…1600, y 83…1515 */
export const MARK_BOX = { x: 0, y: 80, w: 1600, h: 1440 } as const;
export const MARK_CENTER = { x: 800, y: 799 } as const;
export const MARK_HEIGHT = 1432; // y 83…1515
export const BRAND_ORANGE = '#FF4F00';
export const BRAND_BLACK = '#0B0B0B';
