import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Spinner from '../components/common/Spinner';
import ErrorBoundary from '../components/common/ErrorBoundary';

/**
 * Lazy-loaded page components for code splitting
 * Each page is loaded on-demand, reducing initial bundle size
 */
const HomePage = lazy(() => import('../pages/HomePage'));
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage'));
const CartPage = lazy(() => import('../pages/CartPage'));
const WishlistPage = lazy(() => import('../pages/WishlistPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

/**
 * Page loading fallback
 */
const PageLoader = () => (
  <div style={{ minHeight: '60vh' }}>
    <Spinner size="lg" fullPage text="Loading page..." />
  </div>
);

/**
 * AppRouter — HashRouter for GitHub Pages compatibility
 * All routes work correctly after deployment without server config
 */
const AppRouter = () => {
  return (
    <HashRouter>
      <ErrorBoundary>
        <div className="page-wrapper">
          <Navbar />
          <main className="page-content">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </HashRouter>
  );
};

export default AppRouter;
