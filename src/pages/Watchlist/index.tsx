import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { BsBookmarkX } from "react-icons/bs";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  selectWatchlistItems,
  removeFromWatchlist,
  WatchlistItem,
} from "@/store/watchlistSlice";
import { useToast } from "@/context/toastContext";
import Image from "@/common/Image";

type FilterType = "all" | "movie" | "tv";
type SortType = "newest" | "oldest" | "title-asc" | "title-desc";

const filterOptions: { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "tv", label: "TV Shows" },
];

const sortOptions: { value: SortType; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
];

const Watchlist = () => {
  const items = useAppSelector(selectWatchlistItems);
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("newest");

  const handleRemove = (id: number, category: "movie" | "tv") => {
    dispatch(removeFromWatchlist({ id, category }));
    showToast("Removed from Watchlist", "removed");
  };

  const filteredAndSortedItems = useMemo(() => {
    let result = [...items];

    // Apply filter
    if (filter !== "all") {
      result = result.filter((item) => item.category === filter);
    }

    // Apply sort
    result.sort((a: WatchlistItem, b: WatchlistItem) => {
      switch (sort) {
        case "newest":
          return b.addedAt - a.addedAt;
        case "oldest":
          return a.addedAt - b.addedAt;
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return result;
  }, [items, filter, sort]);

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <BsBookmarkX className="text-6xl text-gray-400 dark:text-gray-600 mb-4" />
        <h2 className="text-2xl font-bold dark:text-white text-gray-800 mb-2">
          Your Watchlist is Empty
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
          Start adding movies and TV shows to keep track of what you want to watch.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
        >
          Browse Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold dark:text-white text-gray-800">
          My Watchlist
        </h1>
        <span className="text-gray-500 dark:text-gray-400">
          {filteredAndSortedItems.length} of {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        {/* Filter Buttons */}
        <div className="flex gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === option.value
                  ? "bg-primary text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortType)}
          className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Empty state for filtered results */}
      {filteredAndSortedItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No {filter === "movie" ? "movies" : "TV shows"} in your watchlist.
          </p>
          <button
            onClick={() => setFilter("all")}
            className="mt-4 text-primary hover:underline"
          >
            Show all items
          </button>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredAndSortedItems.map((item) => (
          <div key={`${item.category}-${item.id}`} className="group">
            <div className="relative">
              <Link
                to={`/${item.category}/${item.id}`}
                className="block rounded-lg overflow-hidden"
              >
                <Image
                  width={170}
                  height={250}
                  src={`https://image.tmdb.org/t/p/w500/${item.posterPath}`}
                  alt={item.title}
                  className="w-full h-auto object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                  effect="zoomIn"
                />
              </Link>

              <button
                onClick={() => handleRemove(item.id, item.category)}
                className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                title="Remove from Watchlist"
              >
                <BsBookmarkX />
              </button>

              <span className="absolute bottom-2 left-2 px-2 py-1 text-xs font-medium bg-black/70 text-white rounded capitalize">
                {item.category === "tv" ? "TV Show" : "Movie"}
              </span>
            </div>

            <h4 className="mt-2 text-sm font-medium dark:text-gray-300 text-gray-700 line-clamp-2">
              {item.title}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
