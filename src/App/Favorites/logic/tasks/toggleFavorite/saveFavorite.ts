import type { Show } from "~/api/types";
import { favoritesStore } from "../../stores/favoritesStore";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { writeLatestFavorite } from "./writeLatestFavorite";

export const saveFavorite = (
  id: number,
  selection: Show | null,
): Promise<FavoriteChangeResult> | null => {
  const changes = new Map(favoritesStore.changes);
  const isSaving = changes.has(id);
  changes.set(id, selection);
  favoritesStore.setChanges(changes);

  if (isSaving) {
    return null;
  }

  return writeLatestFavorite(id);
};
