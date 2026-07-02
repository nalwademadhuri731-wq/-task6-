import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './Navbar.css';

/**
 * Navbar — sticky top navigation with theme toggle, cart & wishlist badges
 */
const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track scroll for navbar background effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-icon">🛍️</span>
            <span className="navbar__logo-text">
              Shop<span className="gradient-text">Verse</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`navbar__link ${isActive(link.to) ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Theme toggle */}
            <button
              className="navbar__icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="navbar__icon-btn navbar__badge-wrap"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <span>🤍</span>
              {wishlistCount > 0 && (
                <span className="navbar__badge animate-bounceIn">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="navbar__icon-btn navbar__badge-wrap"
              aria-label={`Cart (${cartCount} items)`}
            >
              <span>🛒</span>
              {cartCount > 0 && (
                <span className="navbar__badge navbar__badge--primary animate-bounceIn">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="navbar__mobile animate-fadeInDown">
            <ul className="navbar__mobile-links">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`navbar__mobile-link ${isActive(link.to) ? 'navbar__mobile-link--active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/wishlist"
                  className="navbar__mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  🤍 Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="navbar__mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  🛒 Cart {cartCount > 0 && `(${cartCount})`}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Overlay for mobile menu */}
      {mobileOpen && (
        <div
          className="overlay"
          onClick={() => setMobileOpen(false)}
          style={{ zIndex: 150 }}
        />
      )}
    </>
  );
};

export default Navbar;
