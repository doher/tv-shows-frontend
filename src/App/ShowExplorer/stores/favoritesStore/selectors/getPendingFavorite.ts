import type { Show } from "~/libs/http";

import type { FavoritesStore } from "../favoritesStore";

export interface PendingFavorite {
  readonly id: number;
  readonly shouldFavorite: boolean;
  readonly confirmedAtSend: readonly Show[] | null;
}

export const getPendingFavorite = (
  store: FavoritesStore,
  id: number,
): PendingFavorite | null => {
  const pending = store.changes.get(id);

  if (pending === undefined) {
    return null;
  }

  const { confirmed } = store;

  return {
    id,
    shouldFavorite: pending !== null,
    confirmedAtSend: confirmed.status === "ready" ? confirmed.shows : null,
  };
};
