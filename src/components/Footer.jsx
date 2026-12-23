import { CONTACT } from '../data/landing.js';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl tracking-[0.35em]">NOCTE</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">
            Scent, sculpted in light. Eau de Parfum, 100 ml.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.2em] text-bone/50">Explore</p>
          <ul className="mt-4 space-y-3 text-sm">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/50">Concierge</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-4 block text-sm transition hover:text-gold">
            {CONTACT.email}
          </a>
          <p className="mt-2 text-sm text-bone/60">{CONTACT.hours}</p>
        </div>
      </div>

      <p className="mx-auto mt-14 max-w-6xl border-t border-bone/10 pt-6 text-xs text-bone/40">
        © {new Date().getFullYear()} Nocte. Demo site, not a real store.
      </p>
    </footer>
  );
}
