import { useEffect, useMemo, useState } from 'react';
import { StoreProvider } from './context/StoreContext.jsx';
import { usePreloader } from './hooks/usePreloader.js';
import { useLenis } from './hooks/useLenis.js';
import { ScrollTrigger } from './lib/gsap.js';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import ScrollStory from './components/ScrollStory.jsx';
import DrawerShell from './components/DrawerShell.jsx';

function Experience() {
  const [sceneReady, setSceneReady] = useState(false);
  const { progress, ready } = usePreloader({ sceneReady });
  const [preloaderGone, setPreloaderGone] = useState(false);

  // Respect reduced-motion: keep native scrolling and skip the smoothing layer.
  const reduceMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  useLenis(ready && !reduceMotion);

  // Start at the top with a clean scroll position, and lock scrolling until the scene is ready.
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden';
  }, [ready]);

  useEffect(() => {
    if (!ready) return undefined;
    // Layout settles once web fonts land, so measure the track again.
    ScrollTrigger.refresh();
    const timer = setTimeout(() => setPreloaderGone(true), 800);
    return () => clearTimeout(timer);
  }, [ready]);

  return (
    <>
      {!preloaderGone && <Preloader progress={progress} done={ready} />}
      <Navbar />
      <main>
        <ScrollStory onSceneReady={() => setSceneReady(true)} />
      </main>
      <DrawerShell />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Experience />
    </StoreProvider>
  );
}
