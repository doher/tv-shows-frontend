import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesSession } from "../../favoritesSession";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { saveFavorite } from "./saveFavorite";

export const toggleFavorite = createStoreAction(
  async (
    session: FavoritesSession,
    show: Show,
  ): Promise<FavoriteChangeResult> => {
    const nextFavorite = session.isFavorite(show)
      ? null
      : { ...show, isFavorite: true };

    return saveFavorite(session, show.id, nextFavorite);
  },
);
