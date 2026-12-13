import type { FavoriteUpdate } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesStore } from "../favoritesStore";
import type { PendingFavorite } from "../selectors/getPendingFavorite";
import { getConfirmedFavoritesAfterUpdate } from "../utils/getConfirmedFavoritesAfterUpdate";

export const applyFavoriteResponse = createStoreAction(
  (
    store: FavoritesStore,
    { id, shouldFavorite, confirmedAtSend }: PendingFavorite,
    update: FavoriteUpdate | null,
  ): "settled" | "superseded" => {
    const { confirmed, changes } = store;
    if (update) {
      const nextConfirmed = getConfirmedFavoritesAfterUpdate(
        confirmed,
        confirmedAtSend,
        update.shows,
        id,
      );
      store.setConfirmed(nextConfirmed);
    }

    const latestFavorite = changes.get(id) !== null;

    if (latestFavorite !== shouldFavorite) {
      return "superseded";
    }

    const remaining = new Map(changes);
    remaining.delete(id);
    store.setChanges(remaining);

    return "settled";
  },
);
