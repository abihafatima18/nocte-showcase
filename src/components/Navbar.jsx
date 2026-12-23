import { useStore } from '../context/StoreContext.jsx';

export default function Navbar() {
  const { state, dispatch } = useStore();
  const count = state.bag.reduce((total, line) => total + line.qty, 0);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
      <span className="font-display text-2xl tracking-[0.35em]">NOCTE</span>
      <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.2em]">
        <button
          type="button"
          onClick={() => dispatch({ type: 'openDrawer', name: 'specs' })}
          className="hidden transition hover:text-gold sm:block"
        >
          Specs
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'openDrawer', name: 'bag' })}
          aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
          className="rounded-full border border-bone/30 px-4 py-2 transition hover:border-gold hover:text-gold"
        >
          Bag ({count})
        </button>
      </nav>
    </header>
  );
}
