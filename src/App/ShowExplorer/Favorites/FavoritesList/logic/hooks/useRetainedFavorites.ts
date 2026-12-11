import { useCallback, useMemo, useState } from "react";

import type { Show } from "~/libs/http";
import { createStoreAction, useStoreValue } from "~/libs/state";

import type { FavoritesModel } from "../../../../types";
import {
  createRetainedFavoritesStore,
  type RetainedFavoritesStore,
} from "../../stores/retainedFavoritesStore";
import {
  getVisibleFavorites,
  type VisibleFavorites,
} from "../getVisibleFavorites";

export interface RetainedFavorites extends VisibleFavorites {
  toggleFavorite: (show: Show) => void;
}

const retainAndToggleFavorite = createStoreAction(
  (
    store: RetainedFavoritesStore,
    show: Show,
    onToggle: FavoritesModel["onToggle"],
  ): void => {
    const current = store.shows;
    if (current.get(show.id) !== show) {
      const nextShows = new Map(current).set(show.id, show);
      store.setShows(nextShows);
    }

    void onToggle(show);
  },
);

export const useRetainedFavorites = (
  favorites: readonly Show[] | null,
  onToggle: FavoritesModel["onToggle"],
): RetainedFavorites => {
  const [store] = useState(createRetainedFavoritesStore);
  const getRetained = useCallback(() => store.shows, [store]);
  const retained = useStoreValue(getRetained);

  const toggleFavorite = useCallback(
    (show: Show): void => retainAndToggleFavorite(store, show, onToggle),
    [store, onToggle],
  );

  const { visibleShows, canRestore } = useMemo(
    () => getVisibleFavorites(favorites, retained),
    [favorites, retained],
  );

  return { visibleShows, canRestore, toggleFavorite };
};
