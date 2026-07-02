import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import { formatCurrency } from '../utils/helpers';
import './CartPage.css';

/**
 * CartPage — full cart page with items list and order summary
 */
const CartPage = () => {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const orderTotal = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-enter">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Start shopping and add some amazing products to your cart!</p>
            <Link to="/" className="btn btn--primary btn--lg">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <div className="cart-page__header">
          <h1 className="cart-page__title">
            Shopping Cart <span className="gradient-text">({cartCount} items)</span>
          </h1>
          <button
            className="cart-page__clear"
            onClick={() => {
              if (window.confirm('Clear all items from cart?')) clearCart();
            }}
          >
            🗑️ Clear Cart
          </button>
        </div>

        <div className="cart-page__layout">
          {/* Items */}
          <div className="cart-page__items glass-card">
            <div className="cart-page__items-header">
              <span>Product</span>
              <span>Price</span>
            </div>
            <div className="cart-page__items-list">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary glass-card animate-fadeInUp">
            <h2 className="cart-summary__title">Order Summary</h2>

            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Subtotal ({cartCount} items)</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'cart-summary__free' : ''}>
                  {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="cart-summary__shipping-note">
                  Add {formatCurrency(50 - cartTotal)} more for free shipping!
                </p>
              )}
              <div className="cart-summary__row">
                <span>Tax (8%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="cart-summary__divider" />
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span className="gradient-text">{formatCurrency(orderTotal)}</span>
              </div>
            </div>

            <button
              className="btn btn--primary btn--lg btn--full"
              onClick={() => alert('🚀 Checkout integration coming soon!')}
            >
              Proceed to Checkout →
            </button>

            <Link to="/" className="cart-summary__continue">
              ← Continue Shopping
            </Link>

            <div className="cart-summary__trust">
              <span>🔒 Secure Payment</span>
              <span>🛡️ Buyer Protection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
