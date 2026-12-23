import { useRef } from 'react';
import { useReveal } from '../../hooks/useReveal.js';
import { SERVICES } from '../../data/landing.js';

export default function Services() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="services"
      ref={ref}
      className="scroll-mt-24 border-t border-bone/10 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Services</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Extras that make it personal.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article
              key={service.title}
              data-reveal
              className="rounded-2xl border border-bone/10 bg-white/[0.03] p-6 transition hover:border-gold/50 md:p-8"
            >
              <p className="font-display text-3xl text-gold">0{index + 1}</p>
              <h3 className="mt-6 text-xl font-medium">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-bone/65">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
