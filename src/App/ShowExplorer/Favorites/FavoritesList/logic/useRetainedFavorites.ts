import { runInAction } from "mobx";
import { useCallback, useMemo, useState } from "react";

import type { Show } from "~/api/types";

import type { FavoritesModel } from "../../../types";
import {
  getVisibleFavorites,
  type VisibleFavorites,
} from "./getVisibleFavorites";
import { RetainedFavoritesStore } from "./stores/retainedFavoritesStore";

export interface RetainedFavorites extends VisibleFavorites {
  toggleFavorite: (show: Show) => void;
}

export const useRetainedFavorites = (
  favorites: readonly Show[] | null,
  onToggle: FavoritesModel["onToggle"],
): RetainedFavorites => {
  const [store] = useState(() => new RetainedFavoritesStore());
  const retained = store.shows;

  const toggleFavorite = useCallback(
    (show: Show): void => {
      runInAction(() => {
        const current = store.shows;

        if (current.get(show.id) !== show) {
          const nextShows = new Map(current).set(show.id, show);
          store.setShows(nextShows);
        }

        void onToggle(show);
      });
    },
    [store, onToggle],
  );

  const { visibleShows, canRestore } = useMemo(
    () => getVisibleFavorites(favorites, retained),
    [favorites, retained],
  );

  return { visibleShows, canRestore, toggleFavorite };
};
