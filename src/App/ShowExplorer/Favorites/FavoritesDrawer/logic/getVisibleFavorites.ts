import type { Show } from "~/api/types";

import type { FavoritesData } from "../../types";

export interface VisibleFavorites {
  visibleShows: readonly Show[] | null;
  canRestore: boolean;
}

export const getVisibleFavorites = (
  favorites: readonly Show[] | null,
  retained: ReadonlyMap<number, Show> | null,
  isFavorite: FavoritesData["favoriteActions"]["isFavorite"],
): VisibleFavorites => {
  if (retained === null) {
    return { visibleShows: null, canRestore: false };
  }

  const removedShows = [...retained.values()].filter(
    (show) => !isFavorite(show),
  );
  const canRestore = removedShows.length > 0;

  if (!favorites || !canRestore) {
    return { visibleShows: favorites, canRestore };
  }

  const visibleShows = [...favorites, ...removedShows].sort(
    (first, second) => first.id - second.id,
  );

  return { visibleShows, canRestore };
};
