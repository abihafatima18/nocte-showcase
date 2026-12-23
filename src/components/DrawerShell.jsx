import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import SpecsDrawer from './SpecsDrawer.jsx';
import MockBag from './MockBag.jsx';

/**
 * One slide-over shared by the specs panel and the mock bag. It keeps the last
 * open panel mounted while it slides out, so the content doesn't vanish mid-animation.
 */
export default function DrawerShell() {
  const { state, dispatch } = useStore();
  const [shown, setShown] = useState(null);
  const open = Boolean(state.drawer);

  useEffect(() => {
    if (state.drawer) setShown(state.drawer);
  }, [state.drawer]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') dispatch({ type: 'closeDrawer' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dispatch]);

  const close = () => dispatch({ type: 'closeDrawer' });

  return (
    <>
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label={shown === 'bag' ? 'Mock bag' : 'Product specifications'}
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-bone/10 bg-[#121010] p-8 transition-transform duration-500 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={close}
          className="self-end text-xs uppercase tracking-[0.25em] text-bone/60 transition hover:text-gold"
        >
          Close
        </button>
        {shown === 'bag' && <MockBag />}
        {shown === 'specs' && <SpecsDrawer />}
      </aside>
    </>
  );
}
