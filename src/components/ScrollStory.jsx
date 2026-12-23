import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '../lib/gsap.js';
import { useStore } from '../context/StoreContext.jsx';
import { STEPS, getVariant } from '../data/product.js';
import { smoothstep, clamp } from '../utils/math.js';
import ProductScene from './three/ProductScene.jsx';
import Hero from './Hero.jsx';
import FeaturePanel from './FeaturePanel.jsx';
import FinalShowcase from './FinalShowcase.jsx';

const PANEL_COUNT = STEPS.length;

/**
 * One tall track (N x 100vh) holds a sticky stage. Scroll progress drives the 3D scene
 * and cross-fades the copy panels, each of which owns 1/N of the track.
 */
export default function ScrollStory({ onSceneReady }) {
  const { state } = useStore();
  const variant = getVariant(state.variantId);

  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const panelRefs = useRef([]);
  const [inView, setInView] = useState(true);

  // Each panel gets an opacity from its distance to its centre. Full opacity inside
  // ±0.06 of the centre, fading to zero by ±0.14. The first and last panels stay
  // fully visible past the ends of the track.
  const applyPanels = (p) => {
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      const centre = (i + 0.5) / PANEL_COUNT;
      let distance = Math.abs(p - centre);
      if (i === 0 && p < centre) distance = 0;
      if (i === PANEL_COUNT - 1 && p > centre) distance = 0;

      const t = clamp((distance - 0.06) / 0.08, 0, 1);
      const opacity = 1 - smoothstep(t);

      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translateY(${((1 - opacity) * 24).toFixed(1)}px)`;
      el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    });
  };

  useGSAP(
    () => {
      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progressRef.current = self.progress;
          applyPanels(self.progress);
        },
      });
      applyPanels(trigger.progress);
      return () => trigger.kill();
    },
    { scope: trackRef },
  );

  // Pause the WebGL loop while the track is off-screen, which saves battery on phones.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  const setPanel = (index) => (el) => {
    panelRefs.current[index] = el;
  };

  return (
    <section ref={trackRef} className="relative" style={{ height: `${PANEL_COUNT * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ProductScene
          progressRef={progressRef}
          variant={variant}
          onReady={onSceneReady}
          frameloop={inView ? 'always' : 'never'}
        />

        <Hero step={STEPS[0]} panelRef={setPanel(0)} />
        <FeaturePanel step={STEPS[1]} panelRef={setPanel(1)} />
        <FeaturePanel step={STEPS[2]} panelRef={setPanel(2)} />
        <FinalShowcase step={STEPS[3]} panelRef={setPanel(3)} />
      </div>
    </section>
  );
}
