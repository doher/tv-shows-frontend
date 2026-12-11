import type { FavoriteUpdate, Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesStore } from "../../../stores/favoritesStore";
import { getConfirmedFavoritesAfterUpdate } from "../../utils/getConfirmedFavoritesAfterUpdate";

interface FavoriteResponse {
  id: number;
  shouldFavorite: boolean;
  confirmedAtSend: readonly Show[] | null;
  update: FavoriteUpdate | null;
}

export type FavoriteChangeResult = "added" | "removed" | "failed" | null;

export const applyFavoriteResponse = createStoreAction(
  (
    store: FavoritesStore,
    { id, shouldFavorite, confirmedAtSend, update }: FavoriteResponse,
  ): FavoriteChangeResult | "superseded" => {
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

    if (!update) {
      return "failed";
    }

    if (!update.changed) {
      return null;
    }

    return shouldFavorite ? "added" : "removed";
  },
);
