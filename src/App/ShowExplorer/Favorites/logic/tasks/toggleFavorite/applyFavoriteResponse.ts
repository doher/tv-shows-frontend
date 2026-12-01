import type { FavoriteUpdate, Show } from "~/api/types";

import { getFavoriteShowsWithChanges } from "../../getFavoriteShowsWithChanges";
import type { FavoritesStore } from "../../stores/favoritesStore";

interface FavoriteResponse {
  id: number;
  shouldFavorite: boolean;
  confirmedAtSend: readonly Show[] | null;
  update: FavoriteUpdate | null;
}

export type FavoriteChangeResult = "added" | "removed" | "failed" | null;

export const applyFavoriteResponse = (
  store: FavoritesStore,
  { id, shouldFavorite, confirmedAtSend, update }: FavoriteResponse,
): FavoriteChangeResult | "superseded" => {
  const { confirmed, changes } = store;
  const canReplaceList =
    confirmed.status !== "ready" || confirmed.shows === confirmedAtSend;
  if (update && canReplaceList) {
    store.setConfirmed({ status: "ready", shows: update.shows });
  } else if (update && confirmed.status === "ready") {
    const saved = update.shows.find((show) => show.id === id) ?? null;
    const mergedShows = getFavoriteShowsWithChanges(confirmed.shows, [
      [id, saved],
    ]);
    store.setConfirmed({ ...confirmed, shows: mergedShows });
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
};
