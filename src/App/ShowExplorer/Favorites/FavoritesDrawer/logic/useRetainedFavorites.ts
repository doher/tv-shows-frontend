import { useState } from "react";
import type { Show } from "~/api/types";
import type { FavoritesData } from "../../types";

interface RetainedFavorites {
  visibleShows: readonly Show[] | null;
  canRestore: boolean;
  toggleFavorite: (show: Show) => void;
  onOpen: () => void;
  onAfterClose: () => void;
}

export const useRetainedFavorites = (
  favorites: readonly Show[] | null,
  { isFavorite, onToggle }: FavoritesData["favoriteActions"],
): RetainedFavorites => {
  const [retained, setRetained] = useState<ReadonlyMap<number, Show> | null>(
    null,
  );
  const onOpen = () => setRetained(new Map());
  const onAfterClose = () => setRetained(null);

  const toggleFavorite = (show: Show) => {
    if (isFavorite(show)) {
      setRetained((current) => new Map(current).set(show.id, show));
    }

    onToggle(show);
  };

  const removedShows = retained
    ? [...retained.values()].filter((show) => !isFavorite(show))
    : [];
  const canRestore = removedShows.length > 0;

  let visibleShows = retained === null ? null : favorites;
  if (visibleShows && canRestore) {
    visibleShows = [...visibleShows, ...removedShows].sort(
      (first, second) => first.id - second.id,
    );
  }

  return { visibleShows, canRestore, toggleFavorite, onOpen, onAfterClose };
};
