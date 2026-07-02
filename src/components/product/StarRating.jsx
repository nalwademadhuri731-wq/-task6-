import { getStarArray } from '../../utils/helpers';
import './StarRating.css';

/**
 * StarRating — renders stars for product ratings
 * @param {number} rating - Rating value (0–5)
 * @param {number} count - Review count
 * @param {boolean} showCount - Whether to show review count
 * @param {string} size - 'sm' | 'md' | 'lg'
 */
const StarRating = ({ rating = 0, count = 0, showCount = true, size = 'sm' }) => {
  const stars = getStarArray(rating);

  return (
    <div className={`star-rating star-rating--${size}`} aria-label={`Rating: ${rating} out of 5`}>
      <div className="star-rating__stars">
        {stars.map((type, i) => (
          <span key={i} className={`star star--${type}`}>
            {type === 'full' ? '★' : type === 'half' ? '⯨' : '☆'}
          </span>
        ))}
      </div>
      {showCount && count > 0 && (
        <span className="star-rating__count">({count.toLocaleString()})</span>
      )}
    </div>
  );
};

export default StarRating;
