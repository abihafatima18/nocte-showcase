import { useRef } from 'react';
import { useReveal } from '../../hooks/useReveal.js';
import { REVIEWS } from '../../data/landing.js';

export default function Reviews() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="reviews"
      ref={ref}
      className="scroll-mt-24 border-t border-bone/10 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Reviews</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              What people say after the first night.
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/40">Sample reviews for this demo</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              data-reveal
              className="flex flex-col rounded-2xl border border-bone/10 bg-white/[0.03] p-6 md:p-8"
            >
              <p className="text-gold tracking-[0.2em]" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
                <span className="text-bone/25">{'★'.repeat(5 - review.rating)}</span>
              </p>
              <blockquote className="mt-5 flex-1 leading-relaxed text-bone/75">“{review.quote}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-medium">{review.name}</span>
                <span className="text-bone/50"> · {review.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
