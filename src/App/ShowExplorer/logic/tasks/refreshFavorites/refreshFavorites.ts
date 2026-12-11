import { getFavoriteShows } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesSession } from "../../utils/favoritesSession";
import { applyRefreshResult } from "./applyRefreshResult";

export const refreshFavorites = createStoreAction(
  async (session: FavoritesSession): Promise<void> => {
    const { store, listRequest, token } = session;
    const signal = listRequest.startIfIdle();

    if (signal === null) {
      return;
    }

    if (store.confirmed.status === "error") {
      store.setConfirmed({ status: "loading" });
    }

    const result = await getFavoriteShows(signal, token);
    if (!listRequest.finish(signal)) {
      return;
    }

    if (result.status === "sessionExpired") {
      session.clearSession(token);

      return;
    }

    const shows = result.status === "success" ? result.value : null;
    applyRefreshResult(store, shows);
  },
);
