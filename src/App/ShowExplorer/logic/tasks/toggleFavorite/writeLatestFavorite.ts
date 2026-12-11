import { setFavorite } from "~/libs/http";

import type { FavoritesSession } from "../../utils/favoritesSession";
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
    session.clearSession(token);

    return null;
  }

  const update = saveResult.status === "success" ? saveResult.value : null;
  const didCancelListRequest = listRequest.cancel();

  const result = applyFavoriteResponse(store, {
    id,
    shouldFavorite,
    confirmedAtSend,
    update,
  });

  if (didCancelListRequest || update === null) {
    void refreshFavorites(session);
  }

  if (result === "superseded") {
    return writeLatestFavorite(session, id);
  }

  return result;
};
