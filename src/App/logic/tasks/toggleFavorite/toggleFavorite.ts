import { action } from "mobx";
import type { Show } from "~/api/types";
import { getFavoriteStatus } from "../../favorites/getFavoriteStatus";
import { favoritesStore } from "../../stores/favoritesStore";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { saveFavorite } from "./saveFavorite";

export const toggleFavorite = action(
  async (show: Show): Promise<FavoriteChangeResult> => {
    const { confirmedIds, changes } = favoritesStore;
    const isFavorite = getFavoriteStatus(show, confirmedIds, changes);
    const nextFavorite = isFavorite ? null : { ...show, isFavorite: true };

    return saveFavorite(show.id, nextFavorite);
  },
);
