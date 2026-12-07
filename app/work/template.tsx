/** Sibling routes in this folder (list page ↔ detail pages) share the root template's key, so it would not remount
 *  between them. This nested template remounts per page so motion is undone before the old page is removed. */
export { default } from '../template';
