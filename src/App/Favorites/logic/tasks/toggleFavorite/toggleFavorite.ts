import { action } from "mobx";
import type { Show } from "~/api/types";
import { getConfirmedFavoriteIds } from "../../selectors/getConfirmedFavoriteIds";
import { getFavoriteStatus } from "../../selectors/getFavoriteStatus";
import { favoritesStore } from "../../stores/favoritesStore";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { saveFavorite } from "./saveFavorite";

export const toggleFavorite = action(
  async (show: Show): Promise<FavoriteChangeResult> => {
    const { confirmed, changes } = favoritesStore;
    const confirmedIds = getConfirmedFavoriteIds(confirmed);
    const isFavorite = getFavoriteStatus(show, confirmedIds, changes);
    const nextFavorite = isFavorite ? null : { ...show, isFavorite: true };

    return saveFavorite(show.id, nextFavorite);
  },
);
