# 🛍️ ShopVerse — Full Stack E-Commerce Product Catalog

> A production-ready, full-featured e-commerce product catalog built with **React 18 + Vite 5**, featuring a stunning dark/light UI, complete shopping experience, and GitHub Pages deployment.

![ShopVerse Preview](https://via.placeholder.com/1200x600/7c3aed/ffffff?text=ShopVerse+E-Commerce+Catalog)

## ✨ Features

### 🛒 Shopping Experience
- **Product Catalog** — Browse 20+ products from Fake Store API
- **Category Filter** — Electronics, Jewelry, Men's/Women's Clothing
- **Price Range Filter** — Dual slider for min/max price
- **Search** — Real-time debounced search with keyboard shortcut (`/`)
- **Sorting** — By price (asc/desc), rating, or name
- **Product Detail** — Full page with zoomable image
- **Shopping Cart** — Quantity control, subtotal, order summary
- **Wishlist** — Save favorites, add all to cart at once
- **LocalStorage Persistence** — Cart and wishlist survive page refresh

### 🎨 Design & UX
- **Dark/Light Theme** — Respects system preference, toggleable
- **Glassmorphism UI** — Modern, premium card design
- **Micro-animations** — Smooth transitions everywhere
- **Responsive** — Mobile-first, works on all screen sizes
- **Loading States** — Animated spinner + skeleton hints
- **Error Boundary** — Graceful error handling

### ⚡ Performance
- **Code Splitting** — Each page loaded on-demand via `React.lazy`
- **Image Lazy Loading** — `loading="lazy"` on all product images
- **API Caching** — In-memory cache prevents duplicate requests
- **Memoization** — `React.memo`, `useMemo`, `useCallback` throughout
- **Optimized Build** — Minified, tree-shaken production bundle

### 📄 Pages
| Page | Route | Description |
|------|-------|-------------|
| Home | `/#/` | Product grid with all filters |
| Product Detail | `/#/product/:id` | Full product view |
| Cart | `/#/cart` | Shopping cart with summary |
| Wishlist | `/#/wishlist` | Saved products |
| About | `/#/about` | Company info, team, values |
| Contact | `/#/contact` | Contact form + FAQ |
| 404 | `/#/*` | Custom not found page |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ 
- **npm** v9+

### Installation & Development

```bash
# Clone or navigate to the project
cd task6

# Install dependencies
npm install

# Start development server (opens at http://localhost:5173)
npm run dev
```

### Production Build

```bash
npm run build
# Output: dist/ directory

# Preview production build locally
npm run preview
```

---

## 🌐 GitHub Pages Deployment

### One-time Setup

1. **Create a GitHub repository** and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/task6.git
   git push -u origin main
   ```

2. **Enable GitHub Pages** in your repo settings:
   - Go to Settings → Pages
   - Source: `gh-pages` branch

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. Your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/task6/
   ```

> ⚠️ **Important**: The `base` in `vite.config.js` is set to `/task6/`. If your repo name is different, update it to match.

### Automatic Deployment (GitHub Actions)

Every push to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── common/          # Button, Spinner, ErrorBoundary
│   ├── filters/         # SearchBar, CategoryFilter, PriceFilter, SortSelect
│   ├── layout/          # Navbar, Footer
│   └── product/         # ProductCard, ProductGrid, StarRating
├── context/             # ThemeContext, CartContext, WishlistContext
├── hooks/               # useLocalStorage, useDebounce, useProducts
├── pages/               # HomePage, ProductDetailPage, CartPage, etc.
├── router/              # AppRouter (HashRouter)
├── services/            # api.js (Fake Store API)
├── styles/              # index.css, animations.css
└── utils/               # helpers.js
```

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.3+ | UI Library |
| Vite | 8.x | Build Tool |
| React Router DOM | 7.x | Routing (HashRouter) |
| Fake Store API | — | Product Data |
| gh-pages | 6.x | GitHub Pages Deployment |

## 🔑 Key Design Decisions

- **HashRouter** instead of BrowserRouter — Required for GitHub Pages (no server config needed)
- **Context API + useReducer** — Scalable state management without Redux
- **In-memory API cache** — Prevents duplicate network calls
- **CSS Custom Properties** — Clean theming without a CSS-in-JS library

---

## 📝 License

MIT License — free to use and modify.

---

Built with ❤️ using React + Vite
