/**
 * Utility / Helper Functions
 */

/**
 * Format a number as currency (USD)
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

/**
 * Truncate a string to a given length
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export const truncate = (str, maxLength = 80) => {
  if (!str) return '';
  return str.length <= maxLength ? str : `${str.slice(0, maxLength)}...`;
};

/**
 * Capitalize the first letter of each word
 * @param {string} str
 * @returns {string}
 */
export const titleCase = (str) => {
  if (!str) return '';
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

/**
 * Calculate discount percentage between original and sale price
 * @param {number} original
 * @param {number} sale
 * @returns {number}
 */
export const calcDiscount = (original, sale) => {
  if (!original || !sale) return 0;
  return Math.round(((original - sale) / original) * 100);
};

/**
 * Get total cart item count
 * @param {Array} cartItems
 * @returns {number}
 */
export const getCartCount = (cartItems) => {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
};

/**
 * Get total cart price
 * @param {Array} cartItems
 * @returns {number}
 */
export const getCartTotal = (cartItems) => {
  return cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

/**
 * Debounce a function
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Sort products array
 * @param {Array} products
 * @param {string} sortBy - 'price-asc' | 'price-desc' | 'rating' | 'name'
 * @returns {Array}
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    case 'name':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
};

/**
 * Filter products by search query
 * @param {Array} products
 * @param {string} query
 * @returns {Array}
 */
export const filterBySearch = (products, query) => {
  if (!query) return products;
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};

/**
 * Filter products by price range
 * @param {Array} products
 * @param {number} min
 * @param {number} max
 * @returns {Array}
 */
export const filterByPrice = (products, min, max) => {
  return products.filter((p) => p.price >= min && p.price <= max);
};

/**
 * Generate star array for ratings
 * @param {number} rating
 * @returns {Array} Array of 'full' | 'half' | 'empty'
 */
export const getStarArray = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('full');
    else if (rating >= i - 0.5) stars.push('half');
    else stars.push('empty');
  }
  return stars;
};
