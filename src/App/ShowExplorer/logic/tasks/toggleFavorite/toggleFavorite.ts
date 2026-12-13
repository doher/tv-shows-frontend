import type { Show } from "~/libs/http";

import type { FavoritesSession } from "../../utils/favoritesSession";
import { writeLatestFavorite } from "./writeLatestFavorite";

export type FavoriteChangeResult = "added" | "removed" | "failed" | null;

export const toggleFavorite = async (
  session: FavoritesSession,
  show: Show,
): Promise<FavoriteChangeResult> => {
  const shouldSave = session.favorites.queueFavoriteChange(show);
  if (!shouldSave) {
    return null;
  }

  return writeLatestFavorite(session, show.id);
};
