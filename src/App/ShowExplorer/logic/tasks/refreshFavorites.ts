import { getFavoriteShows } from "~/libs/http";

import type { FavoritesSession } from "../utils/favoritesSession";

export const refreshFavorites = async (
  session: FavoritesSession,
): Promise<void> => {
  const { favorites, listRequest, token } = session;
  const signal = listRequest.startIfIdle();

  if (signal === null) {
    return;
  }

  favorites.startRefresh();

  const result = await getFavoriteShows(signal, token);
  if (!listRequest.finish(signal)) {
    return;
  }

  if (result.status === "sessionExpired") {
    session.clearSession(token);

    return;
  }

  const shows = result.status === "success" ? result.value : null;
  favorites.applyRefreshResult(shows);
};
