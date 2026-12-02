import { useCallback, useState } from "react";

import type { Show } from "~/api/types";

import type { FavoritesData } from "../../types";
import {
  getVisibleFavorites,
  type VisibleFavorites,
} from "./getVisibleFavorites";

interface RetainedFavorites extends VisibleFavorites {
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

  const toggleFavorite = useCallback(
    (show: Show) => {
      setRetained((current) => {
        // Карточка с пустой звездой уже отображается из этой коллекции.
        if (current === null || current.get(show.id) === show) {
          return current;
        }

        return new Map(current).set(show.id, show);
      });

      onToggle(show);
    },
    [onToggle],
  );

  const { visibleShows, canRestore } = getVisibleFavorites(
    favorites,
    retained,
    isFavorite,
  );

  return { visibleShows, canRestore, toggleFavorite, onOpen, onAfterClose };
};
