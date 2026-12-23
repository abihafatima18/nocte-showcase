import { useStore } from '../context/StoreContext.jsx';
import { formatPrice, getVariant } from '../data/product.js';

export default function MockBag() {
  const { state, dispatch } = useStore();

  const lines = state.bag.map((line) => ({ ...line, variant: getVariant(line.id) }));
  const subtotal = lines.reduce((sum, line) => sum + line.variant.price * line.qty, 0);

  return (
    <div className="mt-6 flex flex-1 flex-col">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Your bag</p>

      {lines.length === 0 ? (
        <p className="mt-8 text-sm leading-relaxed text-bone/60">
          Your bag is empty. Choose a finish and add it from the showcase.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-bone/10">
          {lines.map((line) => (
            <li key={line.id} className="flex items-center justify-between gap-4 py-5">
              <div>
                <p className="font-display text-2xl">{line.variant.name}</p>
                <p className="text-sm text-bone/50">{formatPrice(line.variant.price)} each</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Remove one ${line.variant.name}`}
                  onClick={() => dispatch({ type: 'changeQty', id: line.id, delta: -1 })}
                  className="h-8 w-8 rounded-full border border-bone/30 transition hover:border-gold"
                >
                  −
                </button>
                <span className="w-6 text-center tabular-nums">{line.qty}</span>
                <button
                  type="button"
                  aria-label={`Add one ${line.variant.name}`}
                  onClick={() => dispatch({ type: 'changeQty', id: line.id, delta: 1 })}
                  className="h-8 w-8 rounded-full border border-bone/30 transition hover:border-gold"
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto space-y-4">
        <div className="flex justify-between border-t border-bone/10 pt-5 text-sm">
          <span className="text-bone/60">Subtotal</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-full border border-bone/20 px-6 py-4 text-xs uppercase tracking-[0.2em] text-bone/40"
        >
          Checkout unavailable in demo
        </button>
      </div>
    </div>
  );
}
