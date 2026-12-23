import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap.js';

/**
 * Starts Lenis smooth scrolling and keeps it in sync with GSAP's ticker
 * so ScrollTrigger updates on the same frame as the eased scroll position.
 */
export function useLenis(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    // `anchors` lets in-page links such as #services scroll with the same easing.
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
    const onScroll = () => ScrollTrigger.update();
    const tick = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled]);
}
