import { useCallback, useMemo, useState } from "react";

import type { Show } from "~/api/types";

import type { FavoritesModel } from "../../../types";
import {
  getVisibleFavorites,
  type VisibleFavorites,
} from "./getVisibleFavorites";

export interface RetainedFavorites extends VisibleFavorites {
  toggleFavorite: (show: Show) => void;
  onOpen: () => void;
  onAfterClose: () => void;
}

export const useRetainedFavorites = (
  favorites: readonly Show[] | null,
  onToggle: FavoritesModel["onToggle"],
): RetainedFavorites => {
  const [retained, setRetained] = useState<ReadonlyMap<number, Show> | null>(
    null,
  );
  const onOpen = (): void => setRetained(new Map());
  const onAfterClose = (): void => setRetained(null);

  const toggleFavorite = useCallback(
    (show: Show): void => {
      setRetained((current) => {
        if (current === null || current.get(show.id) === show) {
          return current;
        }

        return new Map(current).set(show.id, show);
      });

      void onToggle(show);
    },
    [onToggle],
  );

  const { visibleShows, canRestore } = useMemo(
    () => getVisibleFavorites(favorites, retained),
    [favorites, retained],
  );

  return { visibleShows, canRestore, toggleFavorite, onOpen, onAfterClose };
};
