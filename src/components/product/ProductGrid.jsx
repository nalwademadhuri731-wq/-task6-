import ProductCard from './ProductCard';
import Spinner from '../common/Spinner';
import './ProductGrid.css';

/**
 * ProductGrid — responsive grid of ProductCards
 * @param {Array} products - Product list
 * @param {boolean} loading - Loading state
 * @param {string} error - Error message
 * @param {Function} onReset - Reset filters callback
 */
const ProductGrid = ({ products = [], loading = false, error = null, onReset }) => {
  if (loading) {
    return (
      <div className="product-grid__loading">
        <Spinner size="lg" text="Loading products..." fullPage />
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-grid__error empty-state">
        <div className="empty-state-icon">⚠️</div>
        <h3>Failed to load products</h3>
        <p>{error}</p>
        <button className="btn btn--primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-grid__empty empty-state">
        <div className="empty-state-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your search or filter to find what you're looking for.</p>
        {onReset && (
          <button className="btn btn--primary" onClick={onReset}>
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="product-grid stagger-children">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
