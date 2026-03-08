# 🎬 CineSearch

A **production-grade** movie discovery app built with React 19, Vite, Tailwind CSS v4, TMDB API, and Appwrite — featuring full search, genre filtering, movie detail pages, trending tracking, and a smooth dark/light theme toggle.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Smart Search** | Debounced live search across thousands of movies via TMDB |
| 🎭 **Genre Filter** | Horizontal scrollable pills to filter by any movie genre |
| 🔥 **Trending Movies** | Powered by Appwrite — tracks most-searched films in real time |
| 🎥 **Movie Detail Page** | Backdrop, poster, tagline, runtime, genres, overview, budget/revenue, YouTube trailer, top cast |
| 💀 **Skeleton Loaders** | 8 animated shimmer placeholder cards during loading |
| 📄 **Pagination** | "Load More" button to append more results |
| 🌙☀️ **Dark / Light Theme** | Persisted toggle — reads OS preference on first visit |
| 🔔 **Toast Notifications** | Non-blocking error feedback via `react-hot-toast` |
| 🛣️ **React Router v6** | `/`, `/movie/:id`, and custom 404 page |
| ♿ **Accessible** | ARIA labels, roles, keyboard navigation, semantic HTML |
| 📱 **Responsive** | 1-to-4 column grid, mobile-first design |

---

## 🗂️ Project Structure

```
src/
├── services/
│   ├── tmdb.service.js        # TMDB API calls (fetchMovies, fetchMovieDetails, etc.)
│   └── appwrite.service.js    # Appwrite trending tracking
├── hooks/
│   ├── useMovies.js           # Movie fetching + debounce + genre + pagination
│   └── useTrending.js         # Trending movies from Appwrite
├── context/
│   ├── MovieContext.jsx       # Global search term + genre state
│   └── ThemeContext.jsx       # Dark/light theme with localStorage persistence
├── pages/
│   ├── Home.jsx               # Hero + trending + genre filter + movie grid
│   ├── MovieDetail.jsx        # Full movie info page
│   └── NotFound.jsx           # 404 page
├── components/
│   ├── Navbar.jsx             # Sticky navbar with logo + theme toggle
│   ├── Search.jsx             # Search input with clear (✕) button
│   ├── MovieCard.jsx          # Card with hover overlay + router link
│   ├── SkeletonCard.jsx       # Animated shimmer loading placeholder
│   ├── GenreFilter.jsx        # Pill buttons from TMDB genres API
│   ├── ErrorMessage.jsx       # Error state with retry button
│   └── Spinner.jsx            # Full-page spinner for route loading
├── App.jsx                    # Router shell + Toaster
└── main.jsx                   # App entry with all providers
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [TMDB API key](https://www.themoviedb.org/settings/api)
- An [Appwrite](https://appwrite.io/) project with a database and collection

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/cinesearch.git
cd cinesearch

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Fill in your keys in .env

# 4. Start the dev server
npm run dev
```

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_TMDB_READ_TOKEN=your_tmdb_read_access_token

VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
```

### Appwrite Collection Schema

Your Appwrite collection needs these attributes:

| Attribute | Type | Required |
|---|---|---|
| `searchTerms` | String | ✅ |
| `count` | Integer | ✅ |
| `movie_id` | Integer | ✅ |
| `poster_url` | String | ✅ |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework |
| [Vite](https://vite.dev/) | 7 | Build tool + dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first styling |
| [React Router](https://reactrouter.com/) | 6 | Client-side routing |
| [Appwrite](https://appwrite.io/) | 23 | Backend-as-a-service (trending) |
| [TMDB API](https://developer.themoviedb.org/) | v3 | Movie data + images |
| [react-hot-toast](https://react-hot-toast.com/) | — | Toast notifications |
| [react-use](https://github.com/streamich/react-use) | — | `useDebounce` hook |

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at `http://localhost:5173` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🌙 Theme System

The app supports **dark** (default) and **light** themes:

- Reads the user's OS preference (`prefers-color-scheme`) on first visit
- Persisted to `localStorage` as `cinesearch-theme`
- Toggle visible in the top-right navbar
- Implemented via CSS custom properties on `[data-theme]` attribute — zero JavaScript flicker

---

## 🌐 Deployment

This app is a standard Vite SPA. Deploy to any static host:

**Netlify** — connect your repo, set build command to `npm run build`, publish dir to `dist`

**Vercel** — auto-detects Vite, works out of the box

> ⚠️ For React Router to work on Netlify, add a `public/_redirects` file:
> ```
> /*  /index.html  200
> ```

---

## 📄 License

MIT © 2026 CineSearch
