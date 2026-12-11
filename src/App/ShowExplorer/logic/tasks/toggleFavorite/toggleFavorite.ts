import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesSession } from "../../utils/favoritesSession";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { queueFavoriteChange } from "./queueFavoriteChange";

export type { FavoriteChangeResult };

export const toggleFavorite = createStoreAction(
  async (
    session: FavoritesSession,
    show: Show,
  ): Promise<FavoriteChangeResult> => {
    const nextFavorite = session.isFavorite(show)
      ? null
      : { ...show, isFavorite: true };

    return queueFavoriteChange(session, show.id, nextFavorite);
  },
);
