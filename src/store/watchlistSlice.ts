import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface WatchlistItem {
  id: number;
  title: string;
  posterPath: string;
  category: "movie" | "tv";
  addedAt: number;
}

interface WatchlistState {
  items: WatchlistItem[];
}

const MAX_ITEMS = 50;
const STORAGE_KEY = "tmovies_watchlist";

// Load from localStorage
const loadFromStorage = (): WatchlistItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load watchlist from localStorage:", error);
  }
  return [];
};

// Save to localStorage
const saveToStorage = (items: WatchlistItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Failed to save watchlist to localStorage:", error);
  }
};

const initialState: WatchlistState = {
  items: loadFromStorage(),
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist: (
      state,
      action: PayloadAction<Omit<WatchlistItem, "addedAt">>
    ) => {
      // Check if already in watchlist
      const exists = state.items.some((item) =>
        item.id === action.payload.id && item.category === action.payload.category
      );

      if (exists) {
        return;
      }

      // Check max limit
      if (state.items.length >= MAX_ITEMS) {
        return;
      }

      const newItem: WatchlistItem = {
        ...action.payload,
        addedAt: Date.now(),
      };

      state.items.unshift(newItem);
      saveToStorage(state.items);
    },

    removeFromWatchlist: (
      state,
      action: PayloadAction<{ id: number; category: "movie" | "tv" }>
    ) => {
      state.items = state.items.filter(
        (item) =>
          !(item.id === action.payload.id && item.category === action.payload.category)
      );
      saveToStorage(state.items);
    },

    clearWatchlist: (state) => {
      state.items = [];
      saveToStorage(state.items);
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, clearWatchlist } =
  watchlistSlice.actions;

// Selectors
export const selectWatchlistItems = (state: { watchlist: WatchlistState }) =>
  state.watchlist.items;

export const selectIsInWatchlist = (
  state: { watchlist: WatchlistState },
  id: number,
  category: "movie" | "tv"
) => state.watchlist.items.some((item) => item.id === id && item.category === category);

export const selectWatchlistCount = (state: { watchlist: WatchlistState }) =>
  state.watchlist.items.length;

export default watchlistSlice.reducer;
