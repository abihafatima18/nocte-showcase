import { useEffect, useRef, useState } from 'react';

/**
 * Reports 0-100 loading progress. Half comes from web fonts, half from the
 * 3D scene's first rendered frames. The preloader also holds for a minimum
 * time so it never flashes by.
 */
export function usePreloader({ sceneReady, minDuration = 1200 }) {
  const [fontsReady, setFontsReady] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [progress, setProgress] = useState(0);
  // Kept in a ref so the easing carries on from where it is when the target changes.
  const valueRef = useRef(0);

  useEffect(() => {
    let alive = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => alive && setFontsReady(true));
    } else {
      setFontsReady(true);
    }
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setMinElapsed(true), minDuration);
    return () => clearTimeout(timer);
  }, [minDuration]);

  const target = (fontsReady ? 50 : 0) + (sceneReady ? 50 : 0);

  // Ease the displayed number toward the target; stop once it arrives.
  useEffect(() => {
    let raf = 0;
    const step = () => {
      const current = valueRef.current;
      const next = Math.abs(target - current) < 0.5 ? target : current + (target - current) * 0.1;
      valueRef.current = next;
      setProgress(Math.round(next));
      if (next !== target) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return { progress, ready: progress >= 100 && minElapsed };
}
