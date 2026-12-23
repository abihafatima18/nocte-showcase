import { useRef } from 'react';
import { useReveal } from '../../hooks/useReveal.js';
import { ABOUT } from '../../data/landing.js';

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="about" ref={ref} className="scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">{ABOUT.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 leading-relaxed text-bone/70">
              {paragraph}
            </p>
          ))}
        </div>

        <dl data-reveal className="grid grid-cols-3 gap-4 border-t border-bone/10 pt-10 md:gap-6">
          {ABOUT.stats.map((stat) => (
            <div key={stat.label}>
              <dd className="whitespace-nowrap font-display text-3xl text-gold md:text-5xl">{stat.value}</dd>
              <dt className="mt-3 text-[11px] uppercase tracking-[0.15em] text-bone/50 md:text-xs md:tracking-[0.2em]">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
