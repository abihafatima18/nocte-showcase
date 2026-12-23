import { useStore } from '../context/StoreContext.jsx';
import { PRODUCT, SPECS, formatPrice, getVariant } from '../data/product.js';

export default function SpecsDrawer() {
  const { state, dispatch } = useStore();
  const variant = getVariant(state.variantId);

  return (
    <div className="mt-6 flex flex-1 flex-col">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Specifications</p>
      <h3 className="mt-3 font-display text-4xl">{PRODUCT.name}</h3>

      <dl className="mt-8 divide-y divide-bone/10">
        {SPECS.map((spec) => (
          <div key={spec.label} className="flex justify-between gap-6 py-4 text-sm">
            <dt className="text-bone/50">{spec.label}</dt>
            <dd className="text-right">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm text-bone/60">
        Finish: {variant.name} · {formatPrice(variant.price)}
      </p>

      <button
        type="button"
        onClick={() => {
          dispatch({ type: 'addToBag' });
          dispatch({ type: 'openDrawer', name: 'bag' });
        }}
        className="mt-auto rounded-full bg-bone px-6 py-4 text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold"
      >
        Add to bag
      </button>
    </div>
  );
}
