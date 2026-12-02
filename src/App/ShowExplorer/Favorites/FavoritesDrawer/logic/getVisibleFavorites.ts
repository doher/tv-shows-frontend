import type { Show } from "~/api/types";

export interface VisibleFavorites {
  visibleShows: readonly Show[] | null;
  canRestore: boolean;
}

export const getVisibleFavorites = (
  favorites: readonly Show[] | null,
  retained: ReadonlyMap<number, Show> | null,
): VisibleFavorites => {
  if (retained === null || favorites === null) {
    return { visibleShows: null, canRestore: false };
  }

  if (retained.size === 0) {
    return { visibleShows: favorites, canRestore: false };
  }

  const removedShows = new Map(retained);
  for (const show of favorites) {
    removedShows.delete(show.id);
  }

  if (removedShows.size === 0) {
    return { visibleShows: favorites, canRestore: false };
  }

  const visibleShows = [...favorites, ...removedShows.values()].sort(
    (first, second) => first.id - second.id,
  );

  return { visibleShows, canRestore: true };
};
