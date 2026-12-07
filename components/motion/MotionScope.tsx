'use client';

import { useLayoutEffect } from 'react';
import { teardownMotion } from '@/lib/motion/registry';

/**
 * Rendered first inside app/template.tsx, which remounts on every route change. Its layout-effect cleanup runs
 * during React's commit, right BEFORE the old page's DOM is removed. That is the moment to undo DOM changes made by
 * motion (ScrollTrigger pin-spacer wrappers, SplitText wrappers). Doing it later, in MotionBoot's pathname effect,
 * leaves React trying to remove a pinned <section> whose parent is now a pin-spacer → "removeChild … not a child".
 */
export function MotionScope() {
  useLayoutEffect(() => () => teardownMotion(), []);
  return null;
}
