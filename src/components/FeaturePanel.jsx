const PANEL_CLASSES =
  'pointer-events-none absolute inset-x-6 bottom-12 md:inset-x-auto md:bottom-auto md:left-[8vw] md:top-1/2 md:w-[34vw] md:-translate-y-1/2 will-change-[opacity,transform]';

export default function FeaturePanel({ step, panelRef }) {
  return (
    <div ref={panelRef} className={PANEL_CLASSES}>
      <p className="text-xs uppercase tracking-[0.35em] text-gold">{step.eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{step.title}</h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-bone/70">{step.body}</p>
      {step.notes && (
        <p className="mt-6 text-xs uppercase tracking-[0.25em] text-bone/50">{step.notes}</p>
      )}
    </div>
  );
}
