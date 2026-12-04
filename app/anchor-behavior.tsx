'use client';

import { useEffect } from 'react';

export default function AnchorBehavior() {
  useEffect(() => {
    function handleAnchorClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute('href');
      const target = hash ? document.getElementById(hash.slice(1)) : null;

      if (!link || !hash || hash === '#' || !target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      window.history.pushState(null, '', hash);
    }

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return null;
}