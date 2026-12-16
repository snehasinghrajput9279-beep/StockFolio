# StockFolio

A web app for building a personal basket of Indian stocks: pick companies, split an investment across them, review the allocation and confirm. Includes market overview, per-stock charts, a watchlist and a demo account area.

> All prices, charts and balances are sample data. No real orders are placed and no money moves.

## Features

- **Landing page.** Dark green hero with a glowing path, an animated walk-through of the basket flow, a sector section with floating cards and scroll-revealed text, and an inline assistant that answers questions about sectors, companies, allocation and SIPs from the app’s sample data.
- **Demo sign-in.** Any name, email and password works; the session is kept in `localStorage`.
- **Basket builder.** A four-step flow (select, allocate, review, confirm) with equal or custom splits and validation (total must be 100%, minimum ₹100 per stock).
- **Markets.** Index snapshot, sortable company list with "Show more", sector filters and search.
- **Stock details.** Line and candlestick charts across six time ranges, watchlist, demo buy, SIP and sell flows.
- **Account.** Add money (INR and USD), trade balance, activity history with CSV export, UPI ID, bank accounts with AutoPay, family members, referral link, help centre and profile editing.
- **Consistent visual language.** Every page opens with the same dark green band and glowing edge as the landing hero, with pill-shaped buttons and light content cards below.
- **Responsive.** Desktop header navigation, mobile bottom navigation and bottom-sheet dialogs.

## Tech stack

- [React 19](https://react.dev) with [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) for URL-based routing
- CSS Modules with a shared design-token layer
- [Lucide](https://lucide.dev) icons
- [Oxlint](https://oxc.rs) for linting

## Getting started

```bash
npm install
npm run dev
```

| Script            | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the development server     |
| `npm run build`   | Create a production build        |
| `npm run preview` | Serve the production build       |
| `npm run lint`    | Lint the source with Oxlint      |

## Project structure

```
src/
├── app/                 # App root, providers and route table
├── assets/              # Static images (profile avatar)
├── components/
│   ├── brand/           # Logo
│   ├── layout/          # App shell, header, bottom nav, auth guard
│   ├── stock/           # Stock-specific UI: rows, chart, price change, index strip
│   └── ui/              # Generic primitives: Button, Card, Modal, TextField, ...
├── context/             # Providers for auth, basket, account and toasts
├── data/                # Sample stock, index and demo-user data
├── hooks/               # useAuth, useBasket, useAccount, useToast, usePersistentState
├── lib/                 # Pure helpers: formatting, allocation maths, chart data, routes
├── pages/               # One folder per route; page-only components live alongside
│   ├── Basket/          # Select → Allocate → Review → Confirmation, plus overview
│   ├── Profile/panels/  # One component per account action
│   └── ...
└── styles/              # Design tokens and base element styles
```

### Conventions

- **Styling.** Every component owns a co-located `*.module.css`. Colours, spacing, radii and type sizes come only from `styles/tokens.css`, so the palette stays consistent across pages.
- **State.** Global state lives in React context providers and is persisted through `usePersistentState`, which namespaces keys under `investorai:` in `localStorage`.
- **Logic.** Calculations such as allocation splitting and validation are pure functions in `lib/`, kept separate from the UI.

## Routes

| Path                   | Page                         |
| ---------------------- | ---------------------------- |
| `/`                    | Landing page                 |
| `/login`               | Demo sign-in                 |
| `/home`                | Dashboard                    |
| `/explore`             | Search and collections       |
| `/stocks`              | Market, watchlist, basket    |
| `/stocks/:symbol`      | Stock details                |
| `/basket`              | Basket overview              |
| `/basket/select`       | Step 1: choose stocks        |
| `/basket/allocate`     | Step 2: set allocation       |
| `/basket/review`       | Step 3: review               |
| `/basket/confirmation` | Step 4: confirmation         |
| `/profile`             | Account and settings         |

All routes except `/` and `/login` require sign-in.

## Deployment

The app is a static single-page application. `vercel.json` rewrites every path to `index.html` so deep links work on Vercel; other hosts need an equivalent SPA fallback.
# Stockfolio
Build Your Own investment Basket, explore stocks and discover smarter ways to manage your portfolio - all in one place.
