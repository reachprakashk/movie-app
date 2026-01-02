# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (runs TypeScript compiler + Vite build)
npm run build

# Preview production build
npm run preview
```

## Environment Setup

Create a `.env` file in the project root:
```
VITE_API_KEY=<your-tmdb-api-key>
VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
```

Optional analytics/ads variables: `VITE_GA_MEASUREMENT_ID`, `VITE_GOOGLE_AD_SLOT`, `VITE_GOOGLE_AD_CLIENT`

## Architecture

**tMovies** is a React 18 + TypeScript movie discovery app using Vite, Tailwind CSS, and the TMDB API.

### State Management

- **Redux Toolkit (RTK Query)**: API data fetching via `src/services/TMDB.ts` - provides `useGetShowsQuery` and `useGetShowQuery` hooks
- **Redux Toolkit (Slices)**: Local state like watchlist via `src/store/watchlistSlice.ts` with localStorage persistence
- **React Context**: UI state (video modal, sidebar) via `src/context/globalContext.tsx`, theming via `themeContext.tsx`, toast notifications via `toastContext.tsx`

### Key Patterns

- **Path aliases**: Use `@/` to import from `src/` (configured in tsconfig.json and vite.config.ts)
- **Lazy loading**: Pages are lazy-loaded in `App.tsx` using `React.lazy()`
- **Framer Motion**: Animations use `LazyMotion` with `domAnimation` features; use `m` instead of `motion` for tree-shaking
- **Typed Redux hooks**: Use `useAppDispatch` and `useAppSelector` from `src/store/hooks.ts`

### Routing Structure

- `/` - Home page with hero carousel and movie sections
- `/movie` - Movies catalog with search
- `/tv` - TV series catalog with search
- `/watchlist` - User's saved items (localStorage)
- `/:category/:id` - Detail page for movie or TV show

### Component Organization

- `src/common/` - Reusable components (MovieCard, Header, SideBar, WatchlistButton, etc.) with barrel export in `index.ts`
- `src/pages/` - Route-level components, each with optional `components/` subfolder
- `src/constants/` - Navigation links, theme options, section configurations
- `src/styles/` - Tailwind class constants for consistent styling
- `src/hooks/` - Custom hooks (e.g., `useMotion` for animation variants)

### TMDB API Integration

RTK Query handles all API calls. The `tmdbApi` in `src/services/TMDB.ts` supports:
- Fetching lists by category/type (popular, top_rated)
- Search queries
- Similar shows
- Single show details with videos and credits

## Development Best Practices

### Testing
- Write tests incrementally as you build features, not at the end
- Test each phase/milestone before moving to the next
- Verify localStorage persistence by refreshing the browser
- Run `npm run build` to catch TypeScript errors before committing

### Commits
- Write descriptive commit messages explaining the "why" not just the "what"
- Keep commits focused on a single logical change
- Reference related issues or feature specs in commit messages

### Code Patterns
- Follow existing component structure: new reusable components go in `src/common/` with their own folder
- Export new common components from `src/common/index.ts` barrel file
- Use existing Tailwind class constants from `src/styles/` for consistency
- Add new routes in `App.tsx` and navigation links in `src/constants/index.ts`
- For new Redux state: create slice in `src/store/`, add to store config, use typed hooks

### Code Quality
- Use TypeScript interfaces for props and state shapes
- Prefer `@/` path aliases over relative imports
- Use `cn()` helper from `src/utils/helper.ts` for conditional Tailwind classes
- Keep components focused; extract sub-components into a `components/` subfolder when they grow
