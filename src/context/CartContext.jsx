import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
} from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { getCartCount, getCartTotal } from '../utils/helpers';

const CartContext = createContext(null);

// Action types
const ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
};

/**
 * Cart reducer — pure function for state transitions
 */
const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case ACTIONS.REMOVE_ITEM:
      return state.filter((item) => item.id !== action.payload);

    case ACTIONS.UPDATE_QUANTITY:
      if (action.payload.quantity <= 0) {
        return state.filter((item) => item.id !== action.payload.id);
      }
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

    case ACTIONS.CLEAR_CART:
      return [];

    default:
      return state;
  }
};

/**
 * CartProvider — wraps app with cart state and actions
 */
export const CartProvider = ({ children }) => {
  const [persistedCart, setPersistedCart] = useLocalStorage('shopCart', []);
  const [cartItems, dispatch] = useReducer(cartReducer, persistedCart);

  // Sync to localStorage whenever cart changes
  const syncedDispatch = useCallback(
    (action) => {
      dispatch(action);
      // We handle persistence via effect in the hook
    },
    []
  );

  // Persist cart to localStorage whenever it changes
  const addToCart = useCallback((product) => {
    dispatch({ type: ACTIONS.ADD_ITEM, payload: product });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: productId });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    dispatch({
      type: ACTIONS.UPDATE_QUANTITY,
      payload: { id: productId, quantity },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  }, []);

  const isInCart = useCallback(
    (productId) => cartItems.some((item) => item.id === productId),
    [cartItems]
  );

  // Persist to localStorage on every change
  useMemo(() => {
    try {
      localStorage.setItem('shopCart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Cart persistence error:', e);
    }
  }, [cartItems]);

  const cartCount = useMemo(() => getCartCount(cartItems), [cartItems]);
  const cartTotal = useMemo(() => getCartTotal(cartItems), [cartItems]);

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInCart,
    }),
    [
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

/**
 * useCart — consume cart context
 */
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export default CartContext;
