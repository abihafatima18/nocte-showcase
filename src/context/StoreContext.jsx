import { createContext, useContext, useMemo, useReducer } from 'react';
import { VARIANTS } from '../data/product.js';

// Front-end only: the bag and variant live in React state. Nothing is sent anywhere.
const initialState = {
  variantId: VARIANTS[0].id,
  bag: [], // [{ id, qty }]
  drawer: null, // null | 'specs' | 'bag'
};

function reducer(state, action) {
  switch (action.type) {
    case 'setVariant':
      return { ...state, variantId: action.id };

    case 'addToBag': {
      const id = action.id ?? state.variantId;
      const exists = state.bag.some((line) => line.id === id);
      const bag = exists
        ? state.bag.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line))
        : [...state.bag, { id, qty: 1 }];
      return { ...state, bag };
    }

    case 'changeQty':
      return {
        ...state,
        bag: state.bag
          .map((line) => (line.id === action.id ? { ...line, qty: line.qty + action.delta } : line))
          .filter((line) => line.qty > 0),
      };

    case 'openDrawer':
      return { ...state, drawer: action.name };

    case 'closeDrawer':
      return { ...state, drawer: null };

    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside <StoreProvider>');
  return context;
}
