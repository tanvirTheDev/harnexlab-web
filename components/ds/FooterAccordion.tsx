'use client';

import { useEffect } from 'react';

/** Footer columns are <details open> (flat on desktop, JS-off complete). At ≤600px they start collapsed. */
export function FooterAccordion() {
  useEffect(() => {
    const mq = matchMedia('(max-width: 600px)');
    const apply = () => {
      document.querySelectorAll<HTMLDetailsElement>('footer.site-footer .footer-col details').forEach((d) => {
        d.open = !mq.matches;
      });
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);
  return null;
}
