import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * Footer — site-wide footer with links and branding
 */
const Footer = () => {
  const year = new Date().getFullYear();

  const footerLinks = {
    Shop: [
      { to: '/', label: 'All Products' },
      { to: '/wishlist', label: 'Wishlist' },
      { to: '/cart', label: 'Cart' },
    ],
    Company: [
      { to: '/about', label: 'About Us' },
      { to: '/contact', label: 'Contact' },
    ],
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            🛍️ <span>Shop<span className="gradient-text">Verse</span></span>
          </Link>
          <p className="footer__tagline">
            Discover amazing products from around the world. Quality, style, and
            value — all in one place.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Twitter" className="footer__social-link">🐦</a>
            <a href="#" aria-label="Instagram" className="footer__social-link">📸</a>
            <a href="#" aria-label="Facebook" className="footer__social-link">👥</a>
            <a href="#" aria-label="GitHub" className="footer__social-link">🐙</a>
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([section, links]) => (
          <div key={section} className="footer__col">
            <h4 className="footer__col-title">{section}</h4>
            <ul className="footer__col-links">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div className="footer__col footer__newsletter">
          <h4 className="footer__col-title">Stay Updated</h4>
          <p className="footer__newsletter-text">
            Get the latest deals and new arrivals in your inbox.
          </p>
          <form
            className="footer__newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="footer__newsletter-input"
              aria-label="Email address"
            />
            <button type="submit" className="footer__newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} ShopVerse. All rights reserved.</p>
          <p>Built with ❤️ using React + Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
