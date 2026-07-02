import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/helpers';
import './CartDrawer.css';

/**
 * CartItem — single row inside the cart drawer
 */
const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item animate-fadeInUp">
      <div className="cart-item__image-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="cart-item__image"
          loading="lazy"
        />
      </div>
      <div className="cart-item__info">
        <p className="cart-item__title">{item.title}</p>
        <p className="cart-item__price">{formatCurrency(item.price)}</p>
        <div className="cart-item__controls">
          <button
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="cart-item__qty">{item.quantity}</span>
          <button
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
          <button
            className="cart-item__remove"
            onClick={() => removeFromCart(item.id)}
            aria-label="Remove from cart"
          >
            🗑️
          </button>
        </div>
      </div>
      <span className="cart-item__subtotal">
        {formatCurrency(item.price * item.quantity)}
      </span>
    </div>
  );
};

export default CartItem;
