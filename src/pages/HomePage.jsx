import { useMemo } from 'react';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';
import ProductGrid from '../components/product/ProductGrid';
import SearchBar from '../components/filters/SearchBar';
import CategoryFilter from '../components/filters/CategoryFilter';
import PriceFilter from '../components/filters/PriceFilter';
import SortSelect from '../components/filters/SortSelect';
import './HomePage.css';

/**
 * HomePage — main product listing page with all filters
 */
const HomePage = () => {
  const {
    products,
    categories,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    resetFilters,
  } = useProducts();

  // Debounce search for display
  const debouncedSearch = useDebounce(searchQuery, 300);

  const hasActiveFilters =
    searchQuery ||
    selectedCategory !== 'all' ||
    priceRange.min > 0 ||
    priceRange.max < 1000 ||
    sortBy !== 'default';

  return (
    <div className="home-page page-enter">
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero__bg-glow hero__bg-glow--1" />
        <div className="hero__bg-glow hero__bg-glow--2" />
        <div className="container hero__content">
          <div className="hero__badge animate-fadeInDown">
            <span>🛍️</span>
            <span>Discover Amazing Products</span>
          </div>
          <h1 className="hero__title animate-fadeInUp">
            Shop Everything <br />
            <span className="gradient-text animate-gradientShift">
              You Love
            </span>
          </h1>
          <p className="hero__subtitle animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Explore thousands of products across electronics, fashion, jewelry,
            and more — all at unbeatable prices.
          </p>
          {/* Stats */}
          <div className="hero__stats animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            {[
              { value: '20+', label: 'Products' },
              { value: '4', label: 'Categories' },
              { value: '100%', label: 'Secure' },
              { value: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="hero__stat">
                <span className="hero__stat-value gradient-text">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section section">
        <div className="container">
          {/* Filter bar */}
          <div className="filter-bar glass-card">
            <div className="filter-bar__top">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <SortSelect value={sortBy} onChange={setSortBy} />
            </div>
            <div className="filter-bar__middle">
              <CategoryFilter
                categories={categories}
                selected={selectedCategory}
                onChange={setSelectedCategory}
              />
            </div>
            <div className="filter-bar__bottom">
              <PriceFilter
                value={priceRange}
                onChange={setPriceRange}
                maxPrice={1000}
              />
              {hasActiveFilters && (
                <button
                  className="filter-bar__reset"
                  onClick={resetFilters}
                >
                  ✕ Clear All
                </button>
              )}
            </div>
          </div>

          {/* Results header */}
          {!loading && !error && (
            <div className="results-header">
              <p className="results-count">
                {products.length > 0
                  ? `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`
                  : 'No products found'}
                {debouncedSearch && (
                  <span className="results-query"> for "{debouncedSearch}"</span>
                )}
              </p>
            </div>
          )}

          {/* Product grid */}
          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onReset={resetFilters}
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
