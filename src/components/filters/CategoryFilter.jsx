import { titleCase } from '../../utils/helpers';
import './CategoryFilter.css';

/**
 * CategoryFilter — horizontal scrollable pill buttons for category selection
 * @param {string[]} categories - List of category strings
 * @param {string} selected - Currently selected category
 * @param {Function} onChange - Callback when category changes
 */
const CategoryFilter = ({ categories, selected, onChange }) => {
  const emojis = {
    all: '🌐',
    "electronics": '📱',
    "jewelery": '💍',
    "men's clothing": '👔',
    "women's clothing": '👗',
  };

  return (
    <div className="category-filter">
      <div className="category-filter__pills">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-filter__pill ${selected === cat ? 'category-filter__pill--active' : ''}`}
            onClick={() => onChange(cat)}
            aria-pressed={selected === cat}
          >
            <span>{emojis[cat] || '🏷️'}</span>
            <span>{cat === 'all' ? 'All Products' : titleCase(cat)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
