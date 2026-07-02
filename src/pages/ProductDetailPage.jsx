import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import StarRating from '../components/product/StarRating';
import Spinner from '../components/common/Spinner';
import { formatCurrency, titleCase } from '../utils/helpers';
import './ProductDetailPage.css';

/**
 * ProductDetailPage — full product view with cart and wishlist actions
 */
const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, updateQuantity, cartItems } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [imgZoomed, setImgZoomed] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const inCart = product ? isInCart(product.id) : false;
  const inWishlist = product ? isInWishlist(product.id) : false;

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product.');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  if (loading) return <Spinner size="lg" text="Loading product..." fullPage />;

  if (error) {
    return (
      <div className="detail-error empty-state">
        <div className="empty-state-icon">⚠️</div>
        <h2>Product not found</h2>
        <p>{error}</p>
        <Link to="/" className="btn btn--primary">Back to Shop</Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="detail-page page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="detail-breadcrumb" aria-label="breadcrumb">
          <Link to="/" className="detail-breadcrumb__link">Home</Link>
          <span className="detail-breadcrumb__sep">›</span>
          <Link to="/" className="detail-breadcrumb__link">
            {titleCase(product.category)}
          </Link>
          <span className="detail-breadcrumb__sep">›</span>
          <span className="detail-breadcrumb__current">{product.title.slice(0, 40)}…</span>
        </nav>

        <div className="detail-grid">
          {/* Image Panel */}
          <div className="detail-image-panel">
            <div
              className={`detail-image-wrap ${imgZoomed ? 'detail-image-wrap--zoomed' : ''}`}
              onClick={() => setImgZoomed((v) => !v)}
              title="Click to zoom"
            >
              <img
                src={product.image}
                alt={product.title}
                className="detail-image"
                loading="eager"
              />
              <span className="detail-image-zoom-hint">
                {imgZoomed ? '🔍 Click to shrink' : '🔍 Click to zoom'}
              </span>
            </div>
          </div>

          {/* Info Panel */}
          <div className="detail-info animate-fadeInUp">
            {/* Category */}
            <span className="detail-category">{titleCase(product.category)}</span>

            {/* Title */}
            <h1 className="detail-title">{product.title}</h1>

            {/* Rating */}
            <div className="detail-rating">
              <StarRating
                rating={product.rating.rate}
                count={product.rating.count}
                size="md"
              />
              <span className="detail-rating-text">
                {product.rating.rate} out of 5
              </span>
            </div>

            {/* Price */}
            <div className="detail-price-row">
              <span className="detail-price">{formatCurrency(product.price)}</span>
              <span className="detail-shipping">Free shipping</span>
            </div>

            {/* Description */}
            <div className="detail-description">
              <h3 className="detail-description__title">About this product</h3>
              <p>{product.description}</p>
            </div>

            {/* Quantity */}
            <div className="detail-quantity">
              <label className="detail-quantity__label">Quantity:</label>
              <div className="detail-quantity__controls">
                <button
                  className="detail-qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease"
                >
                  −
                </button>
                <span className="detail-qty-value">{quantity}</span>
                <button
                  className="detail-qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="detail-actions">
              <button
                className={`btn btn--primary btn--lg detail-cart-btn ${addedSuccess ? 'detail-cart-btn--success' : ''}`}
                onClick={handleAddToCart}
                style={{ flex: 1 }}
              >
                {addedSuccess
                  ? '✓ Added to Cart!'
                  : inCart
                  ? '🛒 In Cart — Add Again'
                  : '🛒 Add to Cart'}
              </button>
              <button
                className={`detail-wishlist-btn ${inWishlist ? 'detail-wishlist-btn--active' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {inWishlist ? '❤️' : '🤍'}
              </button>
            </div>

            {inCart && (
              <Link to="/cart" className="btn btn--outline btn--md" style={{ marginTop: '0.5rem', width: '100%', textAlign: 'center' }}>
                View Cart →
              </Link>
            )}

            {/* Trust badges */}
            <div className="detail-trust">
              {['🔒 Secure Checkout', '🔄 Easy Returns', '🚚 Free Delivery', '⭐ Top Quality'].map((badge) => (
                <span key={badge} className="detail-trust__badge">{badge}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Back button */}
        <div className="detail-back">
          <button className="btn btn--ghost" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
