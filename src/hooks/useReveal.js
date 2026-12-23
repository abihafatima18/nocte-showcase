import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/gsap.js';

/**
 * Fades in each element marked `data-reveal` inside `scope` as it scrolls into view.
 * Every element gets its own ScrollTrigger, so cards appear as they reach the screen.
 * Skipped when the visitor prefers reduced motion.
 */
export function useReveal(scope) {
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const items = gsap.utils.toArray(scope.current.querySelectorAll('[data-reveal]'));
      items.forEach((element, index) => {
        gsap.from(element, {
          opacity: 0,
          y: 36,
          duration: 0.9,
          ease: 'power3.out',
          delay: (index % 3) * 0.12,
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope },
  );
}
