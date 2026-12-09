'use client';

import { useEffect } from 'react';

export default function AnchorBehavior() {
  useEffect(() => {
    function updateHeaderState() {
      document.documentElement.classList.toggle('has-scrolled', window.scrollY > 24);
    }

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

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    document.addEventListener('click', handleAnchorClick);
    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      document.removeEventListener('click', handleAnchorClick);
      document.documentElement.classList.remove('has-scrolled');
    };
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>('.scroll-reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => target.classList.add('is-revealed'));
      return;
    }

    document.documentElement.classList.add('supports-scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    function observeRevealTargets(root: ParentNode) {
      root.querySelectorAll<HTMLElement>('.scroll-reveal:not(.is-revealed)').forEach((target) => {
        observer.observe(target);
      });
    }

    observeRevealTargets(document);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches('.scroll-reveal:not(.is-revealed)')) {
              observer.observe(node);
            }
            observeRevealTargets(node);
          }
        });
      });
    });
    mutationObserver.observe(document.getElementById('cardapio') ?? document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      document.documentElement.classList.remove('supports-scroll-reveal');
    };
  }, []);

  return null;
}