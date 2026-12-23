import { useStore } from '../context/StoreContext.jsx';
import { formatPrice, getVariant } from '../data/product.js';
import VariantSelector from './VariantSelector.jsx';

export default function FinalShowcase({ step, panelRef }) {
  const { state, dispatch } = useStore();
  const variant = getVariant(state.variantId);

  const addToBag = () => {
    dispatch({ type: 'addToBag' });
    dispatch({ type: 'openDrawer', name: 'bag' });
  };

  return (
    <div
      ref={panelRef}
      className="pointer-events-none absolute inset-x-6 bottom-8 md:inset-x-auto md:bottom-auto md:left-[8vw] md:top-1/2 md:w-[36vw] md:-translate-y-1/2 will-change-[opacity,transform]"
    >
      <p className="text-xs uppercase tracking-[0.35em] text-gold">{step.eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{step.title}</h2>
      <p className="mt-5 hidden max-w-md text-base leading-relaxed text-bone/70 md:block">{step.body}</p>

      <div className="mt-8">
        <VariantSelector />
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-bone/50">{variant.name}</p>
          <p className="font-display text-4xl tabular-nums">{formatPrice(variant.price)}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => dispatch({ type: 'openDrawer', name: 'specs' })}
            className="rounded-full border border-bone/30 px-5 py-3 text-xs uppercase tracking-[0.2em] transition hover:border-gold hover:text-gold"
          >
            Specs
          </button>
          <button
            type="button"
            onClick={addToBag}
            className="rounded-full bg-bone px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold"
          >
            Add to bag
          </button>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-bone/40">Demo only. No payment is taken.</p>
    </div>
  );
}
