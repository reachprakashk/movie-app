import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToWatchlist,
  removeFromWatchlist,
  selectIsInWatchlist,
} from "@/store/watchlistSlice";
import { useToast } from "@/context/toastContext";

interface WatchlistButtonProps {
  id: number;
  title: string;
  posterPath: string;
  category: "movie" | "tv";
  size?: "sm" | "md" | "lg";
}

const WatchlistButton = ({
  id,
  title,
  posterPath,
  category,
  size = "md",
}: WatchlistButtonProps) => {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const isInWatchlist = useAppSelector((state) =>
    selectIsInWatchlist(state, id, category)
  );

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWatchlist) {
      dispatch(removeFromWatchlist({ id, category }));
      showToast(`Removed from Watchlist`, "removed");
    } else {
      dispatch(addToWatchlist({ id, title, posterPath, category }));
      showToast(`Added to Watchlist`, "added");
    }
  };

  const sizeClasses = {
    sm: "p-1.5 text-sm",
    md: "p-2 text-lg",
    lg: "p-3 text-xl",
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-full bg-black/60 hover:bg-black/80 text-white transition-all duration-200 hover:scale-110`}
      title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
    >
      {isInWatchlist ? (
        <BsBookmarkFill className="text-yellow-400" />
      ) : (
        <BsBookmark />
      )}
    </button>
  );
};

export default WatchlistButton;
