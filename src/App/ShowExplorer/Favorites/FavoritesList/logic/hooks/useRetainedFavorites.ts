import { useCallback, useMemo, useState } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";
import type { FavoritesModel } from "~/ShowExplorer/types";

import { createRetainedFavoritesOperations } from "../../stores/retainedFavoritesStore";
import { retainAndToggleFavorite } from "../tasks/retainAndToggleFavorite";
import {
  getVisibleFavorites,
  type VisibleFavorites,
} from "../utils/getVisibleFavorites";

export interface RetainedFavorites extends VisibleFavorites {
  toggleFavorite: (show: Show) => void;
}

export const useRetainedFavorites = (
  favorites: readonly Show[] | null,
  onToggle: FavoritesModel["onToggle"],
): RetainedFavorites => {
  const [{ getRetainedShows, retainShow }] = useState(
    createRetainedFavoritesOperations,
  );
  const retained = useStoreValue(getRetainedShows);

  const toggleFavorite = useCallback(
    (show: Show): void => retainAndToggleFavorite(show, retainShow, onToggle),
    [retainShow, onToggle],
  );

  const { visibleShows, canRestore } = useMemo(
    () => getVisibleFavorites(favorites, retained),
    [favorites, retained],
  );

  return { visibleShows, canRestore, toggleFavorite };
};
