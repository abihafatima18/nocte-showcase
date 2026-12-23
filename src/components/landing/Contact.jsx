import { useRef, useState } from 'react';
import { useReveal } from '../../hooks/useReveal.js';
import { CONTACT } from '../../data/landing.js';

const EMPTY_FORM = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'mt-2 w-full rounded-xl border border-bone/15 bg-transparent px-4 py-3 text-bone outline-none transition placeholder:text-bone/30 focus:border-gold';

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref);

  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null); // null | 'sent' | 'invalid'

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const valid =
      form.name.trim() !== '' && EMAIL_PATTERN.test(form.email.trim()) && form.message.trim() !== '';
    if (!valid) {
      setStatus('invalid');
      return;
    }
    // Front-end only: nothing is sent anywhere. Wire this to an API or form service when ready.
    setStatus('sent');
    setForm(EMPTY_FORM);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-mt-24 border-t border-bone/10 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Let’s talk fragrance.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-bone/70">
            Questions about finishes, engraving or delivery? Send a message and our concierge team will
            reply within one working day.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-bone/50">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`} className="transition hover:text-gold">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-bone/50">Hours</dt>
              <dd>{CONTACT.hours}</dd>
            </div>
          </dl>
        </div>

        <form data-reveal onSubmit={handleSubmit} noValidate className="space-y-6">
          <div>
            <label htmlFor="contact-name" className="text-xs uppercase tracking-[0.2em] text-bone/60">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={update('name')}
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="text-xs uppercase tracking-[0.2em] text-bone/60">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="text-xs uppercase tracking-[0.2em] text-bone/60">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="How can we help?"
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="submit"
              className="rounded-full bg-bone px-8 py-4 text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold"
            >
              Send message
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <span className="text-gold">Thank you. This is a demo form, so nothing was sent.</span>
              )}
              {status === 'invalid' && (
                <span className="text-red-300">Please add your name, a valid email and a message.</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
