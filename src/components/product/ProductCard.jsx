import { useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import StarRating from './StarRating';
import { formatCurrency, truncate, titleCase } from '../../utils/helpers';
import './ProductCard.css';

/**
 * ProductCard — individual product card with cart/wishlist actions
 * Memoized to prevent unnecessary re-renders when parent re-renders
 * @param {Object} product - Product data from Fake Store API
 */
const ProductCard = memo(({ product }) => {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [imgError, setImgError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="product-card hover-lift animate-fadeInUp">
      <Link to={`/product/${product.id}`} className="product-card__link">
        {/* Image */}
        <div className="product-card__image-wrap">
          <img
            src={imgError ? 'https://via.placeholder.com/300x300?text=No+Image' : product.image}
            alt={product.title}
            className="product-card__image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          {/* Wishlist button overlay */}
          <button
            className={`product-card__wishlist ${inWishlist ? 'product-card__wishlist--active' : ''}`}
            onClick={handleWishlist}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {inWishlist ? '❤️' : '🤍'}
          </button>
          {/* Category tag */}
          <span className="product-card__category">
            {titleCase(product.category)}
          </span>
        </div>

        {/* Info */}
        <div className="product-card__body">
          <h3 className="product-card__title" title={product.title}>
            {truncate(product.title, 55)}
          </h3>

          <div className="product-card__meta">
            <StarRating rating={product.rating.rate} count={product.rating.count} />
          </div>

          <div className="product-card__footer">
            <span className="product-card__price">
              {formatCurrency(product.price)}
            </span>
            <button
              className={`product-card__cart-btn ${inCart ? 'product-card__cart-btn--in-cart' : ''} ${addedFeedback ? 'product-card__cart-btn--feedback' : ''}`}
              onClick={handleAddToCart}
              aria-label={inCart ? 'Already in cart' : 'Add to cart'}
            >
              {addedFeedback ? '✓' : inCart ? '🛒' : '+'}
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
