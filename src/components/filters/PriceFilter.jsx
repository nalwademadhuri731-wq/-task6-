import { useState } from 'react';
import { formatCurrency } from '../../utils/helpers';
import './PriceFilter.css';

/**
 * PriceFilter — dual range slider for min/max price
 * @param {Object} value - { min, max }
 * @param {Function} onChange - Callback with { min, max }
 * @param {number} maxPrice - Maximum possible price
 */
const PriceFilter = ({ value, onChange, maxPrice = 1000 }) => {
  const [localMin, setLocalMin] = useState(value.min);
  const [localMax, setLocalMax] = useState(value.max);

  const handleMinChange = (e) => {
    const min = Math.min(Number(e.target.value), localMax - 1);
    setLocalMin(min);
    onChange({ min, max: localMax });
  };

  const handleMaxChange = (e) => {
    const max = Math.max(Number(e.target.value), localMin + 1);
    setLocalMax(max);
    onChange({ min: localMin, max });
  };

  const minPercent = (localMin / maxPrice) * 100;
  const maxPercent = (localMax / maxPrice) * 100;

  return (
    <div className="price-filter">
      <div className="price-filter__header">
        <span className="price-filter__label">Price Range</span>
        <span className="price-filter__values">
          {formatCurrency(localMin)} — {formatCurrency(localMax)}
        </span>
      </div>

      <div className="price-filter__track-wrap">
        <div
          className="price-filter__track-fill"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />
        <input
          type="range"
          min={0}
          max={maxPrice}
          value={localMin}
          onChange={handleMinChange}
          className="price-filter__slider price-filter__slider--min"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={0}
          max={maxPrice}
          value={localMax}
          onChange={handleMaxChange}
          className="price-filter__slider price-filter__slider--max"
          aria-label="Maximum price"
        />
      </div>

      <div className="price-filter__bounds">
        <span>${0}</span>
        <span>${maxPrice}</span>
      </div>
    </div>
  );
};

export default PriceFilter;
