import { useStore } from '../context/StoreContext.jsx';
import { VARIANTS } from '../data/product.js';

export default function VariantSelector() {
  const { state, dispatch } = useStore();

  return (
    <fieldset>
      <legend className="mb-3 text-xs uppercase tracking-[0.25em] text-bone/60">Finish</legend>
      <div role="radiogroup" aria-label="Choose a finish" className="flex flex-wrap gap-3">
        {VARIANTS.map((variant) => {
          const active = variant.id === state.variantId;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => dispatch({ type: 'setVariant', id: variant.id })}
              className={`flex items-center gap-3 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                active ? 'border-gold text-gold' : 'border-bone/20 hover:border-bone/50'
              }`}
            >
              <span
                className="h-4 w-4 rounded-full border border-bone/30"
                style={{ background: variant.swatch }}
                aria-hidden="true"
              />
              {variant.name}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
