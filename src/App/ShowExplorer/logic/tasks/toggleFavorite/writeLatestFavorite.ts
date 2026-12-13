import { setFavorite } from "~/libs/http";

import type { FavoritesSession } from "../../utils/favoritesSession";
import { refreshFavorites } from "../refreshFavorites";
import type { FavoriteChangeResult } from "./toggleFavorite";

export const writeLatestFavorite = async (
  session: FavoritesSession,
  id: number,
): Promise<FavoriteChangeResult> => {
  const { favorites, listRequest, token } = session;
  const pending = favorites.getPendingFavorite(id);
  if (!pending) {
    return null;
  }

  const saveResult = await setFavorite(id, pending.shouldFavorite, token);

  if (saveResult.status === "sessionExpired") {
    session.clearSession(token);

    return null;
  }

  const update = saveResult.status === "success" ? saveResult.value : null;
  const didCancelListRequest = listRequest.cancel();

  const result = favorites.applyFavoriteResponse(pending, update);

  if (didCancelListRequest || update === null) {
    void refreshFavorites(session);
  }

  if (result === "superseded") {
    return writeLatestFavorite(session, id);
  }

  if (!update) {
    return "failed";
  }

  if (!update.changed) {
    return null;
  }

  return pending.shouldFavorite ? "added" : "removed";
};
