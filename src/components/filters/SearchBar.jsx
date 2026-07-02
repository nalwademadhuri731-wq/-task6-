import { useRef, useEffect } from 'react';
import useDebounce from '../../hooks/useDebounce';
import './SearchBar.css';

/**
 * SearchBar — debounced search input with clear button
 * @param {string} value - Current search query
 * @param {Function} onChange - Callback when query changes
 */
const SearchBar = ({ value, onChange }) => {
  const inputRef = useRef(null);
  const debouncedValue = useDebounce(value, 300);

  // Focus shortcut: press '/' to focus search
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="search-bar">
      <span className="search-bar__icon">🔍</span>
      <input
        ref={inputRef}
        type="text"
        className="search-bar__input"
        placeholder="Search products... (Press '/' to focus)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
        id="product-search"
      />
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
