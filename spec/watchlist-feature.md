# Watchlist Feature Specification

## Overview

Add the ability for users to save movies and TV shows to a personal watchlist that persists across browser sessions.

---

## Requirements

### Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1 | User can add a movie/TV show to their watchlist | Must Have |
| FR-2 | User can remove a movie/TV show from their watchlist | Must Have |
| FR-3 | User can view all items in their watchlist on a dedicated page | Must Have |
| FR-4 | Watchlist persists when user closes/reopens browser | Must Have |
| FR-5 | User can see visual indicator if item is already in watchlist | Must Have |
| FR-6 | User can navigate from watchlist item to its detail page | Must Have |

### Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | Watchlist should load instantly (no network delay) |
| NFR-2 | Maximum 100 items in watchlist (prevent storage bloat) |
| NFR-3 | Works offline (no backend dependency) |

---

## User Stories

### Story 1: Add to Watchlist
**As a** user browsing movies
**I want to** click a button to add a movie to my watchlist
**So that** I can remember to watch it later

**Acceptance Criteria:**
- Button visible on movie cards and detail page
- Button shows "Add to Watchlist" or heart/bookmark icon
- Visual feedback when item is added (icon fills in)
- Toast/notification confirms action

### Story 2: Remove from Watchlist
**As a** user
**I want to** remove items from my watchlist
**So that** I can manage what I want to watch

**Acceptance Criteria:**
- Can remove from watchlist page
- Can remove from movie card/detail page (toggle off)
- Visual feedback when removed

### Story 3: View Watchlist
**As a** user
**I want to** see all my saved movies/shows in one place
**So that** I can decide what to watch

**Acceptance Criteria:**
- Accessible from navigation/sidebar
- Shows movie poster, title, and type (movie/TV)
- Can click to go to detail page
- Empty state shown when no items saved

---

## Design Approach

### UI Components to Create/Modify

```
1. WatchlistButton (new)
   - Reusable button component
   - Shows filled/unfilled state
   - Used on: MovieCard, Detail page

2. WatchlistPage (new)
   - Grid of saved items
   - Empty state with call-to-action
   - Route: /watchlist

3. Header/Sidebar (modify)
   - Add navigation link to Watchlist
   - Show badge with item count (optional)
```

### Data Structure

Each watchlist item stores minimal data:

```typescript
interface WatchlistItem {
  id: number;              // TMDB ID
  title: string;           // Movie/show title
  posterPath: string;      // Poster image URL
  category: 'movie' | 'tv'; // Content type
  addedAt: number;         // Timestamp for sorting
}
```

### State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                      User Action                        │
│                  (clicks add/remove)                    │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    Redux Action                         │
│          (addToWatchlist / removeFromWatchlist)         │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    Redux Store                          │
│              (watchlist slice updated)                  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   localStorage                          │
│           (automatically synced via middleware)         │
└─────────────────────────────────────────────────────────┘
```

---

## Tech Stack (Using Existing Tools)

| Layer | Technology | Why |
|-------|------------|-----|
| State Management | **Redux Toolkit** (already installed) | Consistent with existing app architecture |
| Persistence | **localStorage** | Simple, no backend needed, instant |
| UI Components | **React + Tailwind** (already installed) | Matches existing styling |
| Icons | **react-icons** (already installed) | Bookmark/heart icons available |

**No new dependencies required!**

---

## Implementation Phases

### Phase 1: Core State (Testable Checkpoint)
- [ ] Create Redux watchlist slice
- [ ] Add localStorage sync
- [ ] Test: Add/remove items via Redux DevTools

### Phase 2: Watchlist Button (Testable Checkpoint)
- [ ] Create WatchlistButton component
- [ ] Add to MovieCard component
- [ ] Test: Click buttons, verify state updates

### Phase 3: Watchlist Page (Testable Checkpoint)
- [ ] Create WatchlistPage component
- [ ] Add route /watchlist
- [ ] Add navigation link
- [ ] Test: Full flow from browse → add → view watchlist

### Phase 4: Polish (Testable Checkpoint)
- [ ] Add button to Detail page
- [ ] Add toast notifications
- [ ] Add empty state
- [ ] Test: Edge cases, refresh persistence

---

## File Structure (New/Modified)

```
src/
├── store/
│   └── watchlistSlice.ts        (NEW - Redux slice)
│
├── common/
│   └── WatchlistButton/
│       └── index.tsx            (NEW - Reusable button)
│
├── pages/
│   └── Watchlist/
│       └── index.tsx            (NEW - Watchlist page)
│
├── App.tsx                      (MODIFY - Add route)
│
└── common/
    ├── Header/index.tsx         (MODIFY - Add nav link)
    ├── SideBar/index.tsx        (MODIFY - Add nav link)
    └── MovieCard/index.tsx      (MODIFY - Add button)
```

---

## Testing Checklist

After each phase, verify:

- [ ] Add movie → appears in Redux state
- [ ] Remove movie → disappears from Redux state
- [ ] Refresh browser → watchlist still there
- [ ] Add same movie twice → should not duplicate
- [ ] Works for both movies AND TV shows
- [ ] Watchlist page shows correct items
- [ ] Click item → navigates to detail page

---

## Sorting & Filtering (v1.1)

### Filter Options
- **All** (default) - Show all items
- **Movies** - Show only movies
- **TV Shows** - Show only TV series

### Sort Options
- **Newest First** (default) - By date added, descending
- **Oldest First** - By date added, ascending
- **Title A-Z** - Alphabetical
- **Title Z-A** - Reverse alphabetical

### UI Placement
- Filter buttons displayed as pill/chip toggles
- Sort dropdown on the right side of the header

---

## Out of Scope (Future Considerations)

- User accounts / cloud sync
- Multiple watchlists (e.g., "Favorites", "Watch Later")
- Sharing watchlist with others
- Import/export watchlist

---

## Decisions Made

1. **Icon choice:** Bookmark icon
2. **Max items:** 50 item limit
3. **Notification style:** Toast popup
