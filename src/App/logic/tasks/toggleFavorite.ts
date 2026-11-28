import { action } from "mobx";
import { getFavoriteStatus } from "~/App/logic/favorites/getFavoriteStatus";
import { saveFavorite } from "~/App/logic/favorites/saveFavorite";
import { favoritesStore } from "~/App/logic/stores/favoritesStore";
import type { Show } from "~/App/types/show";

export const toggleFavorite = action(async (show: Show) => {
  const { confirmedIds, changes } = favoritesStore;
  const isFavorite = getFavoriteStatus(show, confirmedIds, changes);
  const nextFavorite = isFavorite ? null : { ...show, isFavorite: true };
  return saveFavorite(show.id, nextFavorite);
});
