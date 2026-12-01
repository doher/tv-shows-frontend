import { action } from "mobx";

import type { Show } from "~/api/types";

import type { FavoritesSession } from "../../favoritesSession";
import { getConfirmedFavoriteIds } from "../../getConfirmedFavoriteIds";
import { getFavoriteStatus } from "../../getFavoriteStatus";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { saveFavorite } from "./saveFavorite";

export const toggleFavorite = action(
  async (
    session: FavoritesSession,
    show: Show,
  ): Promise<FavoriteChangeResult> => {
    const { confirmed, changes } = session.store;
    const confirmedIds = getConfirmedFavoriteIds(confirmed);
    const isFavorite = getFavoriteStatus(show, confirmedIds, changes);
    const nextFavorite = isFavorite ? null : { ...show, isFavorite: true };

    return saveFavorite(session, show.id, nextFavorite);
  },
);
