import type { Show } from "~/api/types";

import type { FavoritesSession } from "../../favoritesSession";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { writeLatestFavorite } from "./writeLatestFavorite";

export const saveFavorite = (
  session: FavoritesSession,
  id: number,
  selection: Show | null,
): Promise<FavoriteChangeResult> | null => {
  const changes = new Map(session.store.changes);
  const isSaving = changes.has(id);
  changes.set(id, selection);
  session.store.setChanges(changes);

  if (isSaving) {
    return null;
  }

  return writeLatestFavorite(session, id);
};
