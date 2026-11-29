import type { FavoritesData } from "../../types";
import { getConfirmedFavoriteIds } from "../selectors/getConfirmedFavoriteIds";
import { getFavoriteStatus } from "../selectors/getFavoriteStatus";
import { favoritesStore } from "../stores/favoritesStore";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { getDisplayedFavorites } from "./getDisplayedFavorites";
import { toggleFavoriteWithNotice } from "./toggleFavoriteWithNotice";
import { useFavoriteNotice } from "./useFavoriteNotice";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

export const useFavorites = (): FavoritesData => {
  useFavoritesRefresh();
  const { notice, showNotice } = useFavoriteNotice();

  const { confirmed, changes } = favoritesStore;
  const confirmedIds = getConfirmedFavoriteIds(confirmed);
  const list = getDisplayedFavorites(confirmed, changes);

  return {
    list,
    notice,
    refresh: refreshFavorites,
    favoriteActions: {
      isFavorite: (show) => getFavoriteStatus(show, confirmedIds, changes),
      onToggle: (show) => toggleFavoriteWithNotice(show, showNotice),
    },
  };
};
