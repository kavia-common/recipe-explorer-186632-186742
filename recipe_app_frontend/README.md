# Recipe Explorer Frontend (Vue 3 + Vite)

A modern, responsive frontend to browse, search, view details, and bookmark recipes. Implements the Ocean Professional theme with blue and amber accents.

## Features
- Browse recipes in a responsive grid
- Search by text and ingredients (comma-separated)
- View recipe details with hero image, ingredients, steps, and tags
- Bookmark recipes (persists to localStorage)
- Loading skeletons and graceful error boundaries
- Accessible with alt text, aria labels, and focus styles
- Optional backend integration via environment variable

## Routes
- `/` Home: search and grid of recipes
- `/recipe/:id` Recipe details
- `/bookmarks` Bookmarked recipes

## Service Integration
The app uses a simple service layer:
- When `VITE_API_BASE` is defined, recipes are fetched from:
  - `${VITE_API_BASE}/recipes` (supports `?q=&ingredients=` query params)
  - `${VITE_API_BASE}/recipes/:id`
- When not defined, the app uses a built-in mock dataset (10-15 recipes).

Note: Do not hardcode server URLs; configure via environment variables.

## Environment Variables
Create a `.env` file in `recipe_app_frontend/` with:
```
VITE_API_BASE=https://your-api.example.com
```
If omitted, the app will continue to work using mock data.

Other variables available in this container:
- VITE_BACKEND_URL, VITE_FRONTEND_URL, VITE_WS_URL, VITE_NODE_ENV, VITE_ENABLE_SOURCE_MAPS, VITE_PORT, VITE_TRUST_PROXY, VITE_LOG_LEVEL, VITE_HEALTHCHECK_PATH, VITE_FEATURE_FLAGS, VITE_EXPERIMENTS_ENABLED

## Development
```sh
npm install
npm run dev
```

## Build
```sh
npm run build
```

## Tests
```sh
npm run test:unit
```

## Styling
Theme variables are defined in `src/assets/theme.css`. Adjust colors, radii, and shadows to customize the Ocean Professional theme.
