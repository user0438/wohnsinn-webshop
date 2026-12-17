import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    const existingItem = state.items.find((item) => item.id === action.item.id);

    if (existingItem) {
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.item.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
    }

    return {
      ...state,
      items: [...state.items, { ...action.item, quantity: 1 }],
    };
  }

  if (action.type === 'REMOVE_ITEM') {
    const existingItem = state.items.find((item) => item.id === action.id);
    if (!existingItem) return state;

    if (existingItem.quantity === 1) {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };
    }

    return {
      ...state,
      items: state.items.map((item) =>
        item.id === action.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ),
    };
  }

  if (action.type === 'CLEAR_CART') {
    return { ...state, items: [] };
  }

  return state;
}

export function CartContextProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, { items: [] });

  const value = {
    items: cart.items,
    addItem: (item) => dispatch({ type: 'ADD_ITEM', item }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', id }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Provider und Hook gehören fachlich zusammen und bleiben deshalb in einer Datei.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart muss innerhalb von CartContextProvider verwendet werden.');
  }
  return context;
}
