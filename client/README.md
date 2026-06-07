# SPRY Grocery

## Project Overview

**SPRY Grocery** is a modern React-based grocery storefront built with Vite, TypeScript, and Tailwind CSS. It presents an interactive product catalog, fast responsive shopping experience, cart and favorites state management, and a polished homepage designed for organic grocery shoppers.

## Problem Statement

Many grocery storefronts struggle with slow image delivery, poor mobile responsiveness, weak state persistence, and limited product discovery tools. SPRY Grocery solves this by providing a responsive frontend experience with product filtering, fast image loading, and client-side cart/favorites persistence.

## Key Features and Functionalities

- Homepage hero section with full-width responsive imagery
- Category browsing and product catalog with filters
- Cart management with quantity updates and subtotal calculation
- Favorites wishlist panel with persistent storage
- Product detail page with related product recommendations
- Responsive product grid and mobile-friendly filter modal
- Custom `ResponsiveImage` component for network-aware image loading
- Virtualized related products grid for smoother rendering
- Global toast notifications via `react-hot-toast`

---

## Tech Stack

| Layer            | Technology                       | Purpose                                           |
| ---------------- | -------------------------------- | ------------------------------------------------- |
| Framework        | React 19                         | Component-driven UI and reactive client rendering |
| Bundler          | Vite                             | Fast development server and production build      |
| Language         | TypeScript                       | Static typing and safer codebase                  |
| Styling          | Tailwind CSS                     | Utility-driven responsive styling                 |
| Routing          | React Router DOM                 | Client-side route management                      |
| Icons            | Lucide React, react-simple-icons | Consistent UI iconography                         |
| State Management | React Context API                | Global cart and favorites state                   |
| Notifications    | react-hot-toast                  | Lightweight toast notifications                   |
| Maps             | Leaflet / React Leaflet          | Included for future location-based features       |

### Why Each Technology Was Chosen

- **React**: Fast component-based rendering with a large ecosystem.
- **Vite**: Super-fast development startup and optimized builds.
- **TypeScript**: Prevents runtime bugs and improves maintainability.
- **Tailwind CSS**: Fast UI styling with consistent design tokens.
- **React Router DOM**: Flexible nested routing and route guards.
- **React Context API**: Simple global state without introducing Redux.
- **react-hot-toast**: Lightweight user notifications.

### Benefits and Trade-offs

- **Benefits**:
  - Rapid UI iteration using Tailwind.
  - Strong developer experience with Vite and TypeScript.
  - Clean state sharing via context providers.
  - Responsive image handling improves perceived performance.
- **Trade-offs**:
  - No backend service is included; data is currently mocked.
  - Context is sufficient for this app size, but larger apps may need Redux or Zustand.
  - `leaflet` is included as a dependency but is not yet enabled in the current UI.

---

## Dependencies Analysis

### Runtime Dependencies

- `react` / `react-dom`: Core frontend library and DOM renderer.
- `react-router-dom`: Route definitions, nested routing, and navigation.
- `tailwindcss`: CSS utility framework used across the UI.
- `@tailwindcss/vite`: Tailwind integration plugin for Vite.
- `react-hot-toast`: In-app notification system.
- `lucide-react`: SVG icon set used across navigation, buttons, and badges.
- `@icons-pack/react-simple-icons`: Social icon set used in the footer.
- `leaflet` / `react-leaflet`: Included for planned interactive map features.

### Dev Dependencies

- `vite`: Build tool and dev server.
- `@vitejs/plugin-react`: Enables React support in Vite.
- `typescript`: Strict typing and compile-time checking.
- `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`: Linting and code quality enforcement.
- `typescript-eslint`: TypeScript linting support.
- `@types/react`, `@types/react-dom`, `@types/node`, `@types/leaflet`: TypeScript type definitions.
- `globals`: Global environment definitions.

### Package Purpose and Usage

- `react`, `react-dom`: Build the UI and render it inside the browser.
- `react-router-dom`: Define route structure in `src/App.tsx` and handle route navigation.
- `tailwindcss`: Manage styling rules in `src/index.css` and utility classes throughout JSX.
- `@tailwindcss/vite`: Enables Tailwind CSS processing in Vite builds.
- `react-hot-toast`: Used in `src/App.tsx` for global toast notifications.
- `lucide-react`: Used for icons in `Navbar`, `ProductCard`, `Footer`, `ProductPage`, and other pages.
- `@icons-pack/react-simple-icons`: Social icons in `src/components/Footer.tsx`.
- `leaflet`, `react-leaflet`: Not actively used in the UI, but included for future delivery or location mapping.
- `vite`: Runs development server and builds production assets.
- `@vitejs/plugin-react`: Provides React refresh and JSX support.
- `typescript`: Enables strong typing and compile-time validations.
- `eslint` and supporting plugins: Keep code consistent and catch errors early.
- `@types/*`: Provide type information for TypeScript compilation.

---

## Project Architecture

### High-Level Architecture Overview

- **Frontend-only Vite app** in `client/`
- **React Router** handles navigation
- **Context Providers** manage global shopping state
- **Mock data** is stored in `src/assets/assets.ts`
- **ResponsiveImage** improves image delivery and lazy loading
- **VirtualizedGrid** supports large product collections gracefully

### Frontend Architecture

- `main.tsx`: Application entry point.
- `App.tsx`: Route container with `Toaster` and route definitions.
- `AppLayout.tsx`: Shared layout wrapper for all protected/main pages.
- `components/`: UI components, page layout pieces, and reusable widgets.
- `pages/`: Route-level screens and page composition.
- `context/`: Global state providers for cart and favorites.
- `assets/`: Static asset definitions and mock data.
- `types/`: Shared TypeScript model definitions.

### Backend Architecture

This repository does not include a backend service. It is a frontend prototype built around mock data. The current architecture is ready to integrate with REST or GraphQL APIs.

### State Management Architecture

- `CartContext` provides cart items, quantity updates, remove/add actions, and cart visibility state.
- `FavoritesContext` provides favorite item management and favorites sidebar visibility.
- Local storage persistence is implemented inside both providers.

### Routing Architecture

The routing flow is defined in `src/App.tsx`:

- `/login` → `Login` page
- `/` → `AppLayout` wrapper with:
  - `/` → `Home`
  - `/products` → `Products`
  - `/products/:id` → `ProductPage`
  - `/search` → `SearchResult`
  - `/orders` → `MyOrders` via `ProtectedRoute`

### Context Provider Architecture

- `src/context/CartContext.tsx` wraps the app and exposes cart actions.
- `src/context/FavoritesContext.tsx` wraps the app and exposes favorites actions.
- Both providers are mounted in `src/main.tsx`.

### Component Hierarchy

```
main.tsx
└── App.tsx
    ├── /login -> Login
    └── / -> AppLayout
        ├── Banner
        ├── Navbar
        ├── Footer
        ├── CartSidebar
        ├── FavoritesSidebar
        └── Outlet
           ├── Home
           │   ├── Hero
           │   ├── Features
           │   ├── HomeCategories
           │   ├── PopularProducts
           │   ├── AppPromoBanner
           │   └── Newsletter
           ├── Products
           │   ├── FilterPanel
           │   ├── ProductCard
           │   └── Loading
           ├── ProductPage
           │   ├── DummyReviewsSection
           │   ├── VirtualizedGrid
           │   └── ProductCard
           ├── SearchResult
           └── MyOrders
```

---

## Folder Structure

```
client/
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/
    │   ├── assets.ts
    │   └── DummyReviewsSection.tsx
    ├── components/
    │   ├── Banner.tsx
    │   ├── CartSidebar.tsx
    │   ├── FavoritesSidebar.tsx
    │   ├── FilterPanel.tsx
    │   ├── Footer.tsx
    │   ├── Loading.tsx
    │   ├── Navbar.tsx
    │   ├── ProductCard.tsx
    │   ├── ProtectedRoute.tsx
    │   ├── ResponsiveImage.tsx
    │   ├── VirtualizedGrid.tsx
    │   └── Home/
    │       ├── AppPromoBanner.tsx
    │       ├── Features.tsx
    │       ├── Hero.tsx
    │       ├── HomeCategories.tsx
    │       ├── Newsletter.tsx
    │       └── PopularProduct.tsx
    ├── context/
    │   ├── CartContext.tsx
    │   └── FavoritesContext.tsx
    ├── pages/
    │   ├── AppLayout.tsx
    │   ├── Home.tsx
    │   ├── Login.tsx
    │   ├── MyOrders.tsx
    │   ├── ProductPage.tsx
    │   ├── Products.tsx
    │   └── SearchResult.tsx
    └── types/
        └── index.ts
```

### Folder Responsibilities

- `client/`: Root frontend app container.
- `src/`: Application source code.
- `assets/`: Static product and category data plus reusable asset constants.
- `components/`: Reusable UI blocks and layout controls.
- `components/Home/`: Homepage-specific sections.
- `context/`: Shared state providers for cart and favorites.
- `pages/`: Route entry points and page-level composition.
- `types/`: Shared TypeScript models for products, cart items, and orders.

### Why This Project Structure Was Chosen

- Clear separation of pages, UI components, and global providers.
- Easier feature growth in a component-based React app.
- Scalable layout for adding backend API integration and new page routes.
- Promotes reuse and consistent styling across the app.

---

## System Design

### End-to-End Application Flow

1. User opens the app.
2. React Router renders either `Login` or `AppLayout`.
3. `AppLayout` injects shared navigation and overlays.
4. Page components read mock product data and UI state.
5. Cart and favorites are stored in React Context and persisted to `localStorage`.
6. `ResponsiveImage` manages image load strategy per network conditions.

### Data Flow

- Data originates from `src/assets/assets.ts`.
- `Products.tsx` and `ProductPage.tsx` read `dummyProducts`.
- Filters are applied in the page component before rendering the grid.
- `CartContext` and `FavoritesContext` update state and persist it.

### Request-Response Lifecycle

- Current app uses client-side logic without external API requests.
- Route changes are handled in the browser by React Router.
- The app is prepared to replace mock data with API calls in the future.

### Authentication Flow

- `Login.tsx` provides a UI and form.
- Logged-in state is currently mocked.
- `ProtectedRoute` exists as the route guard placeholder for `/orders`.
- In production, `ProtectedRoute` should validate auth state before rendering.

### Component Communication Flow

- Parent pages pass props down to child components.
- `Navbar` and `Footer` are global layout components within `AppLayout`.
- `ProductCard` receives product props and emits cart/favorite actions through context.

### State Flow Across the Application

```
CartContext
├─ items
├─ addToCart/removeFromCart
├─ updateQuantity
└─ isCartOpen

FavoritesContext
├─ items
├─ toggleFavorite/removeFavorite
└─ isFavoritesOpen
```

### Context Provider Flow

```
main.tsx
  └─ CartProvider
      └─ FavoritesProvider
          └─ App
```

### Request Lifecycle

```
User action -> Component event -> Context action or route navigation
  ├─ product selection -> ProductPage render
  ├─ add to cart -> CartContext update -> CartSidebar refresh
  └─ toggle favorite -> FavoritesContext update -> FavoritesSidebar refresh
```

---

## Performance Optimizations

### Implemented Optimizations

- **Lazy image loading** via the custom `ResponsiveImage` component.
- **Priority preload** for hero images when `priority={true}`.
- **Responsive image fallback** for slow network detection.
- **Skeleton shimmer placeholder** while images load.
- **Virtualized related product list** in `VirtualizedGrid`.
- **Local storage caching** for cart and favorites state.
- **Code-splitting readiness** via Vite and route-level page components.
- **TypeScript compile-time checks** reduce runtime errors.

### Examples

- **Lazy state initialization**: `CartContext` and `FavoritesContext` initialize from `localStorage`.
- **Context optimization**: Context exposes minimal derived state to avoid unnecessary rerenders.
- **Bundle optimization**: Vite tree-shakes unused module exports automatically.
- **Image optimization**: `ResponsiveImage` detects slow networks and uses low-quality fallback when needed.

---

## Installation & Setup

### Prerequisites

- Node.js 20 or later
- npm 10 or later

### Clone repository

```bash
git clone <repo-url>
cd spryGrocery/client
```

### Install dependencies

```bash
npm install
```

### Environment variables setup

- Optional env var: `VITE_CURRENCY_SYMBOL`
- Create a `.env` file if you want to override the currency symbol.

### Development setup

```bash
npm run dev
```

### Production build process

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

---

## NPM Scripts

| Script            | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start development server with HMR              |
| `npm run build`   | Run TypeScript build and Vite production build |
| `npm run lint`    | Lint source files with ESLint                  |
| `npm run preview` | Serve production build locally                 |

---

## Security Considerations

### Authentication and authorization

- `ProtectedRoute` scaffolds protected pages.
- Authentication is currently mocked and requires secure implementation.

### Protected routes

- `/orders` is wrapped by `ProtectedRoute`.
- A production implementation should guard routes with real auth state.

### API security

- No backend exists in this repository.
- Future APIs should validate payloads, authenticate requests, and protect endpoints.

### Input validation

- Forms use HTML-level validation.
- Additional validation belongs on the server side.

### Environment variables handling

- Use `.env` files excluded from git for sensitive configuration.
- Vite environment variables must be prefixed with `VITE_`.

---

## Scalability & Future Improvements

### Current scalability considerations

- Component-based structure supports new pages and features.
- Global context supports current cart and favorites workflows.
- Vite supports incremental builds and optimized production output.

### Potential improvements

- Replace mock data with backend API integration.
- Add secure authentication and user sessions.
- Implement server-side pagination and search.
- Add unit / integration tests.
- Introduce a more advanced state store for larger data needs.

### Recommended production enhancements

- Add HTTPS/CORS and API security controls.
- Use CDN and image optimization tooling.
- Implement analytics, monitoring, and performance budgets.
- Add feature flags and rollout controls.

---

## Engineering Decisions

### Why these major decisions were made

- **Frontend-first prototyping** enables fast UX validation before backend integration.
- **React + TypeScript** delivers maintainable UI code with runtime safety.
- **Tailwind CSS** provides a consistent, scalable styling foundation.
- **Context API** avoids unnecessary complexity for this app size.
- **ResponsiveImage component** gives control over lazy loading and network-aware image handling.

### Alternatives considered

- Redux or Zustand for state, but Context is adequate for the current domain.
- CSS modules or styled-components, but Tailwind provides tighter design consistency.
- Backend-first approach, but current focus is frontend experience and architecture.

---

## Notes

- This repository is currently a frontend prototype.
- Some pages like `SearchResult` and `MyOrders` are scaffolded and can be extended.
- `leaflet` and `react-leaflet` are installed for future mapping features.

---

## Getting Started

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL displayed in your terminal.
