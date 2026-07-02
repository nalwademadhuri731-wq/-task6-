/**
 * API Service Layer — Fake Store API
 * Base URL: https://fakestoreapi.com
 * Handles all API calls with error handling and caching.
 */

const BASE_URL = 'https://fakestoreapi.com';

// Simple in-memory cache to reduce redundant network requests
const cache = new Map();

/**
 * Generic fetch wrapper with caching and error handling
 * @param {string} endpoint - API endpoint path
 * @returns {Promise<any>}
 */
const fetchWithCache = async (endpoint) => {
  const cacheKey = endpoint;

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  cache.set(cacheKey, data);
  return data;
};

/**
 * Fetch all products
 * @param {number} limit - Optional limit on results
 * @returns {Promise<Product[]>}
 */
export const fetchProducts = async (limit = 0) => {
  const endpoint = limit > 0 ? `/products?limit=${limit}` : '/products';
  return fetchWithCache(endpoint);
};

/**
 * Fetch a single product by ID
 * @param {number|string} id
 * @returns {Promise<Product>}
 */
export const fetchProductById = async (id) => {
  return fetchWithCache(`/products/${id}`);
};

/**
 * Fetch all categories
 * @returns {Promise<string[]>}
 */
export const fetchCategories = async () => {
  return fetchWithCache('/products/categories');
};

/**
 * Fetch products by category
 * @param {string} category
 * @returns {Promise<Product[]>}
 */
export const fetchProductsByCategory = async (category) => {
  return fetchWithCache(`/products/category/${encodeURIComponent(category)}`);
};

/**
 * Clear the API cache (useful for testing)
 */
export const clearCache = () => {
  cache.clear();
};
