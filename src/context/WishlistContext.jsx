import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
} from 'react';

const WishlistContext = createContext(null);

const ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  CLEAR: 'CLEAR',
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD:
      if (state.find((item) => item.id === action.payload.id)) return state;
      return [...state, action.payload];
    case ACTIONS.REMOVE:
      return state.filter((item) => item.id !== action.payload);
    case ACTIONS.CLEAR:
      return [];
    default:
      return state;
  }
};

/**
 * WishlistProvider
 */
export const WishlistProvider = ({ children }) => {
  const getInitialWishlist = () => {
    try {
      const saved = localStorage.getItem('shopWishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const [wishlistItems, dispatch] = useReducer(
    wishlistReducer,
    [],
    getInitialWishlist
  );

  // Persist on change
  useMemo(() => {
    try {
      localStorage.setItem('shopWishlist', JSON.stringify(wishlistItems));
    } catch (e) {
      console.error('Wishlist persistence error:', e);
    }
  }, [wishlistItems]);

  const addToWishlist = useCallback((product) => {
    dispatch({ type: ACTIONS.ADD, payload: product });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    dispatch({ type: ACTIONS.REMOVE, payload: productId });
  }, []);

  const clearWishlist = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => item.id === productId),
    [wishlistItems]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    },
    [isInWishlist, addToWishlist, removeFromWishlist]
  );

  const value = useMemo(
    () => ({
      wishlistItems,
      wishlistCount: wishlistItems.length,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isInWishlist,
      toggleWishlist,
    }),
    [
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isInWishlist,
      toggleWishlist,
    ]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

/**
 * useWishlist — consume wishlist context
 */
export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};

export default WishlistContext;
