import { runInAction } from "mobx";

import { apiService } from "~/api";

import type { FavoritesSession } from "../../favoritesSession";
import { refreshFavorites } from "../refreshFavorites";
import {
  applyFavoriteResponse,
  type FavoriteChangeResult,
} from "./applyFavoriteResponse";

export const writeLatestFavorite = async (
  session: FavoritesSession,
  id: number,
): Promise<FavoriteChangeResult> => {
  const { store, listRequest, token } = session;
  const { changes, confirmed } = store;
  const shouldFavorite = changes.get(id) !== null;
  const confirmedAtSend = confirmed.status === "ready" ? confirmed.shows : null;
  const response = await apiService.setFavorite(id, shouldFavorite, token);

  if (session.handleUnauthorized(response)) {
    return null;
  }

  const update = response.ok ? response.data : null;
  const shouldRefresh = listRequest.pending || update === null;
  listRequest.cancel();

  const result = runInAction(() =>
    applyFavoriteResponse(store, {
      id,
      shouldFavorite,
      confirmedAtSend,
      update,
    }),
  );

  if (shouldRefresh) {
    void refreshFavorites(session);
  }

  if (result === "superseded") {
    return writeLatestFavorite(session, id);
  }

  return result;
};
