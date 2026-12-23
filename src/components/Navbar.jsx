import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const { state, dispatch } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = state.bag.reduce((total, line) => total + line.qty, 0);
  const bagLabel = `Open bag, ${count} item${count === 1 ? '' : 's'}`;

  const closeMenu = () => setMenuOpen(false);
  const openSpecs = () => {
    closeMenu();
    dispatch({ type: 'openDrawer', name: 'specs' });
  };
  const openBag = () => {
    closeMenu();
    dispatch({ type: 'openDrawer', name: 'bag' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/95 px-6 py-4 md:px-10">
      <div className="flex items-center justify-between">
        <a href="#top" onClick={closeMenu} className="font-display text-2xl tracking-[0.35em]">
          NOCTE
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-xs uppercase tracking-[0.2em] lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-gold">
              {link.label}
            </a>
          ))}
          <button type="button" onClick={openSpecs} className="transition hover:text-gold">
            Specs
          </button>
          <button
            type="button"
            onClick={openBag}
            aria-label={bagLabel}
            className="rounded-full border border-bone/30 px-4 py-2 transition hover:border-gold hover:text-gold"
          >
            Bag ({count})
          </button>
        </nav>

        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] lg:hidden">
          <button
            type="button"
            onClick={openBag}
            aria-label={bagLabel}
            className="rounded-full border border-bone/30 px-4 py-2 transition hover:border-gold hover:text-gold"
          >
            Bag ({count})
          </button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full border border-bone/30 px-4 py-2 transition hover:border-gold hover:text-gold"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="mt-4 flex flex-col gap-4 border-t border-bone/10 pt-4 text-sm uppercase tracking-[0.2em] lg:hidden"
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className="transition hover:text-gold">
              {link.label}
            </a>
          ))}
          <button type="button" onClick={openSpecs} className="text-left transition hover:text-gold">
            Specs
          </button>
        </nav>
      )}
    </header>
  );
}
