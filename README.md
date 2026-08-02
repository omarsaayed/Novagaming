# 🎮 Nova Gaming

A modern, fully responsive digital game store built with React. Browse games, filter by genre/platform/price/rating, search in real time, and manage a shopping cart — all backed by a clean, scalable architecture.

---

## ✨ Features

- 🏠 **Home page** with a featured games slider, popular games carousel, dynamic category grid, and trust badges
- 🔍 **Live search** in the navbar with instant results and thumbnails
- 🗂️ **Browse page** with sidebar filters (genre, platform, price range, minimum rating) synced to the URL, plus progressive "Load More" pagination
- 🏷️ **Category pages** — dynamic routes that filter games by genre
- 🕹️ **Product details page** with tabs (About / Specifications), sticky purchase card, and "You may also like" recommendations
- 🛒 **Persistent shopping cart** (quantity controls, remove items, live totals) accessible from anywhere in the app
- 🔐 **Login / Signup pages** with full client-side validation (required fields, email pattern, password length, password confirmation match) and toast feedback
- 💀 **Skeleton loading states** instead of blank screens or spinners
- 📱 **Fully responsive** — distinct, purpose-built layouts for mobile and desktop (not just scaled-down versions)
- 🌙 **Dark theme by default** using DaisyUI's `night` theme, applied consistently across every component

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 + Vite |
| Routing | React Router (`react-router-dom`) |
| Data Fetching & Caching | TanStack Query (`@tanstack/react-query`) |
| Styling | Tailwind CSS + DaisyUI |
| Cart State | `react-use-cart` |
| Forms & Validation | `react-hook-form` |
| Notifications | `react-hot-toast` |
| Carousel | Swiper |
| Icons | `lucide-react`, `react-icons` |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Router setup + global Providers (Query, Cart)
├── main.jsx                 # React entry point
├── index.css                # Tailwind + DaisyUI theme configuration
│
├── layout/
│   └── mainLayout.jsx        # Persistent Navbar + Footer wrapper
│
├── components/
│   ├── Navbar.jsx             # Search, cart preview, mobile menu
│   ├── Footer.jsx
│   ├── FiltersPanel.jsx       # Reusable filters (desktop sidebar + mobile modal)
│   ├── Home/
│   │   ├── Hero.jsx
│   │   ├── WhyNova.jsx
│   │   ├── PopularGames.jsx
│   │   ├── Categories.jsx
│   │   └── GameCard.jsx       # Shared game card used across the app
│   └── skeleton/
│       └── cardSkeleton.jsx
│
├── pages/
│   ├── homePage.jsx
│   ├── BrowsePage.jsx
│   ├── categoryPage.jsx
│   ├── ProductDetailsPage.jsx
│   ├── LoginPage.jsx
│   └── Signuppage.jsx
│
├── Cart/
│   └── ALLCart.jsx            # Cart page
│
├── Data/
│   └── getAllData.js          # Fetches games + attaches mock pricing
│
└── hooks/
    └── useAllData.js          # TanStack Query hook wrapping getAllData
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm installed

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/nova-gaming.git
cd nova-gaming

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```


### Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## 🧠 How Data Flows

```
public/js/games.json
        │
        ▼
Data/getAllData.js   →  fetches the JSON + calculates a deterministic mock price
        │
        ▼
hooks/useAllData.js  →  wraps the fetch in TanStack Query (cached, deduped)
        │
        ▼
Any component calls useAllData() → { data, isLoading, isError }
```

All game data is fetched once and cached, so navigating between pages doesn't trigger unnecessary re-fetches.

---



---


## 👤 Author

**OMAR 
SAYED** — Frontend Developer
- LinkedIn: [https://www.linkedin.com/in/omar-sayed-ibrahim/]


---
