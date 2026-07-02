import { Link } from 'react-router-dom';
import './NotFoundPage.css';

/**
 * NotFoundPage — 404 error page with animated illustration
 */
const NotFoundPage = () => {
  return (
    <div className="not-found page-enter">
      <div className="not-found__glow not-found__glow--1" />
      <div className="not-found__glow not-found__glow--2" />

      <div className="container not-found__content">
        {/* Animated 404 */}
        <div className="not-found__number animate-fadeInDown">
          <span className="not-found__4 gradient-text">4</span>
          <span className="not-found__emoji animate-float">🔍</span>
          <span className="not-found__4 gradient-text">4</span>
        </div>

        <h1 className="not-found__title animate-fadeInUp">Page Not Found</h1>
        <p className="not-found__desc animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          Oops! The page you're looking for seems to have wandered off. Don't
          worry, let's get you back on track.
        </p>

        <div className="not-found__actions animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <Link to="/" className="btn btn--primary btn--lg">
            🏠 Back to Home
          </Link>
          <Link to="/contact" className="btn btn--secondary btn--lg">
            📬 Contact Support
          </Link>
        </div>

        {/* Suggestions */}
        <div className="not-found__suggestions animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <p className="not-found__suggestions-title">You might be looking for:</p>
          <div className="not-found__links">
            {[
              { to: '/', label: '🛍️ All Products' },
              { to: '/cart', label: '🛒 My Cart' },
              { to: '/wishlist', label: '🤍 Wishlist' },
              { to: '/about', label: 'ℹ️ About Us' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="not-found__link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
