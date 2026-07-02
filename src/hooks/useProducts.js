import { useState, useEffect, useCallback } from 'react';
import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
} from '../services/api';
import { sortProducts, filterBySearch, filterByPrice } from '../utils/helpers';

/**
 * Custom hook to manage products, categories, filtering, and sorting
 * @returns {Object} products state and filter controls
 */
const useProducts = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('default');

  // Load initial products and categories
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [products, cats] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setAllProducts(products);
        setCategories(['all', ...cats]);
      } catch (err) {
        setError(err.message || 'Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Handle category change — fetch from API or use cached all products
  const handleCategoryChange = useCallback(
    async (category) => {
      setSelectedCategory(category);
      if (category === 'all') {
        // Already have all products in state
        return;
      }
      try {
        setLoading(true);
        const products = await fetchProductsByCategory(category);
        setAllProducts(products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // When category changes back to 'all', reload all
  useEffect(() => {
    if (selectedCategory === 'all') {
      fetchProducts().then(setAllProducts).catch(console.error);
    }
  }, [selectedCategory]);

  // Compute filtered and sorted products
  const filteredProducts = (() => {
    let result = allProducts;
    result = filterBySearch(result, searchQuery);
    result = filterByPrice(result, priceRange.min, priceRange.max);
    result = sortProducts(result, sortBy);
    return result;
  })();

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange({ min: 0, max: 1000 });
    setSortBy('default');
  }, []);

  return {
    products: filteredProducts,
    allProducts,
    categories,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory: handleCategoryChange,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    resetFilters,
  };
};

export default useProducts;
