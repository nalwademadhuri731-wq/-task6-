import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import AppRouter from './router/AppRouter';

/**
 * App — root component that wraps all providers
 * Provider order: Theme → Cart → Wishlist → Router
 */
const App = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <AppRouter />
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
