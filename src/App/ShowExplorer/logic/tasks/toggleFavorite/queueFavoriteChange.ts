import type { Show } from "~/libs/http";

import type { FavoritesSession } from "../../utils/favoritesSession";
import type { FavoriteChangeResult } from "./applyFavoriteResponse";
import { writeLatestFavorite } from "./writeLatestFavorite";

export const queueFavoriteChange = (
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
