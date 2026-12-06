// Compares computed styles of DS specimen elements (design/04-Design-System/components/*.html)
// against the React components on /styleguide. Needs `next start -p 3100` with STYLEGUIDE=1 build.
import { chromium } from '@playwright/test';
import path from 'node:path';
const DS = path.resolve('../design/04-Design-System/components');
const PROPS = ['font-family','font-size','font-weight','line-height','letter-spacing','color','background-color','border-top-width','border-top-color','border-top-style','border-radius','padding-top','padding-right','padding-bottom','padding-left','min-height','min-width','box-shadow','backdrop-filter','text-decoration-line','display','gap','aspect-ratio','text-transform'];
// [name, ds file, ds selector, app selector]
const PAIRS = [
  ['btn--primary','button','.btn--primary:not(.is-hover):not(.is-active):not(.is-focus):not(.is-disabled):not([disabled])','#button .btn--primary:not(.is-hover):not(.is-active):not(.is-focus):not([disabled])'],
  ['btn--glass','button','.btn--glass:not(.is-hover):not(.is-focus):not(.is-disabled):not([disabled])','#button .btn--glass:not(.is-hover):not(.is-focus):not([disabled])'],
  ['btn--ghost','button','.btn--ghost:not(.is-hover):not(.is-focus):not(.is-disabled):not([disabled])','#button .btn--ghost:not(.is-hover):not([disabled])'],
  ['btn--sm','button','.btn--sm','#button .btn--sm'],
  ['btn--lg','button','.btn--lg','#button .btn--lg'],
  ['chip','filter-chip','.chip:not(.is-active):not(.is-hover):not(.is-focus):not([disabled]):not([aria-pressed="true"])','#filter-chip .row .chip[aria-pressed="false"]:not(.is-hover):not(.is-focus)'],
  ['chip active','filter-chip','.chip[aria-pressed="true"], .chip.is-active:not(.is-hover)','#filter-chip .row .chip[aria-pressed="true"]'],
  ['trust-bar','badge-chip','.trust-bar','#badge-and-chips .trust-bar'],
  ['trust-chip','badge-chip','.trust-chip','#badge-and-chips .trust-chip'],
  ['skill-tag','badge-chip','.skill-tag:not(.skill-tag--link)','#badge-and-chips .skill-tags .skill-tag'],
  ['badge','badge-chip','.badge:not(.is-hover)','#badge-and-chips a.badge:not(.is-hover)'],
  ['faq summary','faq-accordion','.faq summary','#faq .faq summary'],
  ['faq answer','faq-accordion','.faq__answer','#faq .faq__answer'],
  ['stat__value','stats-figure','.stat:not(.stat--measured) .stat__value','#stats .stat:not(.stat--measured) .stat__value'],
  ['stat__label','stats-figure','.stat__label','#stats .stat__label'],
  ['input','form-inputs','.input:not(.is-focus):not(:disabled)','#forms #sg-default'],
  ['textarea','form-inputs','.textarea:not(.is-hover)','#forms #sg-hover'],
  ['select','form-inputs','.select:not(:disabled)','#forms #sg-industry'],
  ['submit','form-inputs','.submit:not(.is-hover):not(:disabled)','#forms .submit:not(.is-hover):not(.is-focus):not(:disabled)'],
  ['chip-group label','form-inputs','.chip-group label:not(.is-checked):not(.is-focus-sim)','#forms .chip-group label'],
  ['card-member','glass-card','.card-member:not(.is-hover)','#glass-cards .card-member:not(.is-hover)'],
  ['card-member__name','glass-card','.card-member__name','#glass-cards .card-member__name'],
  ['card-project__title','glass-card','.card-project__title','#glass-cards .card-project__title'],
  ['card-info','glass-card','.card-info','#glass-cards .card-info'],
  ['breadcrumb a','breadcrumb','.breadcrumb a:not(.is-hover)','#breadcrumb .breadcrumb a'],
  ['modal-trigger','video-modal','.modal-trigger:not(.is-hover):not(.is-focus):not(:disabled)','#video-modal .modal-trigger:not(:disabled)'],
  ['site-header','header','.site-header:not(.site-header--compact):not(.site-header--opaque)','#header .site-header:not(.site-header--compact):not(.site-header--opaque)'],
  ['nav a','header','.nav a:not(.is-hover):not(.is-focus):not([aria-current])','#header .nav a:not([aria-current])'],
  ['header-cta','header','.header-cta:not(.is-hover):not(.is-focus)','#header .header-cta--bar'],
  ['logo','header','.logo','#header .logo'],
  ['site-footer','footer','.site-footer','#footer .site-footer'],
  ['footer-col a','footer','.footer-col a:not(.is-hover)','#footer .footer-col a'],
  ['footer-legal','footer','.footer-legal','#footer .footer-legal'],
];
const get = (page, sel) => page.evaluate(([sel, props]) => {
  const el = document.querySelector(sel); if (!el) return null;
  const cs = getComputedStyle(el); const o = {}; for (const p of props) o[p] = cs.getPropertyValue(p);
  return o;
}, [sel, PROPS]);
const b = await chromium.launch();
let bad = 0, miss = 0;
for (const w of [1440, 390]) {
  const app = await b.newPage({ viewport: { width: w, height: 900 } });
  await app.goto('http://localhost:3100/styleguide'); await app.waitForLoadState('networkidle');
  for (const [name, file, dsSel, appSel] of PAIRS) {
    const ds = await b.newPage({ viewport: { width: w, height: 900 } });
    await ds.goto('file://' + path.join(DS, file + '.html')); 
    const [a, c] = [await get(ds, dsSel), await get(app, appSel)];
    await ds.close();
    if (!a || !c) { miss++; console.log(`?? ${w} ${name}: ${!a ? 'ds' : 'app'} selector not found`); continue; }
    const diffs = PROPS.filter((p) => {
      if (a[p] === c[p]) return false;
      if (p === 'border-top-style' && a['border-top-width'] === '0px' && c['border-top-width'] === '0px') return false; // Tailwind preflight: 0 solid
      if (p === 'min-width' && /px$/.test(a[p]) && /px$/.test(c[p]) && Math.abs(parseFloat(a[p]) - parseFloat(c[p])) < 3) return false; // 4ch with the real webfont

      if (p === 'font-family') return !(a[p].includes('Space Grotesk') === c[p].includes('Space Grotesk') && a[p].includes('Inter') === c[p].includes('Inter'));
      return true;
    });
    if (diffs.length) { bad++; console.log(`DIFF ${w} ${name}: ` + diffs.map((p) => `${p}: ds=${a[p]} app=${c[p]}`).join(' | ')); }
  }
}
console.log(`\n${PAIRS.length * 2 - bad - miss} of ${PAIRS.length * 2} element/width pairs identical, ${bad} differ, ${miss} not found`);
await b.close();
