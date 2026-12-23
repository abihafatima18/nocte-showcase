const PANEL_CLASSES =
  'pointer-events-none absolute inset-x-6 bottom-12 md:inset-x-auto md:bottom-auto md:left-[8vw] md:top-1/2 md:w-[36vw] md:-translate-y-1/2 will-change-[opacity,transform]';

export default function Hero({ step, panelRef }) {
  return (
    <div ref={panelRef} className={PANEL_CLASSES}>
      <p className="text-xs uppercase tracking-[0.35em] text-gold">{step.eyebrow}</p>
      <h1 className="mt-4 font-display text-[clamp(4rem,12vw,9rem)] leading-[0.9] tracking-[0.12em]">
        NOCTE
      </h1>
      <h2 className="mt-6 font-display text-2xl italic md:text-4xl">{step.title}</h2>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/70">{step.body}</p>
      <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-bone/60">
        <span>Scroll to explore</span>
        <span className="scroll-cue h-px w-12 bg-gold" aria-hidden="true" />
      </div>
    </div>
  );
}
