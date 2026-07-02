import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatCurrency, truncate } from '../utils/helpers';
import StarRating from '../components/product/StarRating';
import './WishlistPage.css';

/**
 * WishlistPage — saved/favorited products
 */
const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page page-enter">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🤍</div>
            <h2>Your wishlist is empty</h2>
            <p>Browse products and click the heart icon to save your favorites.</p>
            <Link to="/" className="btn btn--primary btn--lg">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page page-enter">
      <div className="container">
        {/* Header */}
        <div className="wishlist-header">
          <div>
            <h1 className="wishlist-header__title">
              My Wishlist{' '}
              <span className="gradient-text">({wishlistItems.length})</span>
            </h1>
            <p className="wishlist-header__sub">Your saved products</p>
          </div>
          <div className="wishlist-header__actions">
            <button
              className="btn btn--primary"
              onClick={() => {
                wishlistItems.forEach((item) => {
                  if (!isInCart(item.id)) addToCart(item);
                });
              }}
            >
              🛒 Add All to Cart
            </button>
            <button
              className="wishlist-clear-btn"
              onClick={() => {
                if (window.confirm('Clear your wishlist?')) clearWishlist();
              }}
            >
              🗑️ Clear All
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="wishlist-grid stagger-children">
          {wishlistItems.map((product) => {
            const inCart = isInCart(product.id);
            return (
              <article key={product.id} className="wishlist-card animate-fadeInUp glass-card hover-lift">
                <button
                  className="wishlist-card__remove"
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label="Remove from wishlist"
                >
                  ✕
                </button>

                <Link to={`/product/${product.id}`} className="wishlist-card__link">
                  <div className="wishlist-card__image-wrap">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="wishlist-card__image"
                      loading="lazy"
                    />
                  </div>
                  <div className="wishlist-card__body">
                    <p className="wishlist-card__title">{truncate(product.title, 60)}</p>
                    <StarRating rating={product.rating.rate} count={product.rating.count} />
                    <p className="wishlist-card__price">{formatCurrency(product.price)}</p>
                  </div>
                </Link>

                <button
                  className={`btn ${inCart ? 'btn--secondary' : 'btn--primary'} btn--sm btn--full`}
                  onClick={() => !inCart && addToCart(product)}
                >
                  {inCart ? '✓ In Cart' : '🛒 Add to Cart'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
