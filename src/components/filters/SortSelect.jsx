import './SortSelect.css';

/**
 * SortSelect — styled dropdown for product sorting
 * @param {string} value - Current sort option
 * @param {Function} onChange - Callback when sort changes
 */
const SORT_OPTIONS = [
  { value: 'default', label: '✨ Default' },
  { value: 'price-asc', label: '💲 Price: Low to High' },
  { value: 'price-desc', label: '💰 Price: High to Low' },
  { value: 'rating', label: '⭐ Top Rated' },
  { value: 'name', label: '🔤 Name: A–Z' },
];

const SortSelect = ({ value, onChange }) => {
  return (
    <div className="sort-select">
      <label htmlFor="sort-products" className="sort-select__label">
        Sort by
      </label>
      <div className="sort-select__wrapper">
        <select
          id="sort-products"
          className="sort-select__select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="sort-select__arrow">▾</span>
      </div>
    </div>
  );
};

export default SortSelect;
