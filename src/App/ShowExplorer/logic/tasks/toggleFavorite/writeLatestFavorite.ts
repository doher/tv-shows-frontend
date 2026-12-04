import { runInAction } from "mobx";

import { setFavorite } from "~/libs/http";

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
  const saveResult = await setFavorite(id, shouldFavorite, token);

  if (saveResult.status === "sessionExpired") {
    session.expire();

    return null;
  }

  const update = saveResult.status === "success" ? saveResult.value : null;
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
