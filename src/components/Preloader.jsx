export default function Preloader({ progress, done }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-700 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-display text-5xl tracking-[0.3em]">NOCTE</p>
      <div className="mt-8 h-px w-56 overflow-hidden bg-bone/15">
        <div
          className="h-full bg-gold transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-xs tabular-nums tracking-[0.25em] text-bone/60">Loading {progress}%</p>
    </div>
  );
}
