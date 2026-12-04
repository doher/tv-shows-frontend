import { action, runInAction } from "mobx";

import { getFavoriteShows } from "~/libs/http";

import type { FavoriteState } from "../../types";
import type { FavoritesSession } from "../favoritesSession";

export const refreshFavorites = action(
  async (session: FavoritesSession): Promise<void> => {
    const { store, listRequest, token } = session;
    if (listRequest.pending) {
      return;
    }

    const signal = listRequest.start();
    if (store.confirmed.status === "error") {
      store.setConfirmed({ status: "loading" });
    }

    const result = await getFavoriteShows(signal, token);
    if (!listRequest.finish(signal)) {
      return;
    }

    if (result.status === "sessionExpired") {
      session.expire();

      return;
    }

    runInAction(() => {
      if (result.status === "success") {
        store.setConfirmed({ status: "ready", shows: result.value });

        return;
      }

      const { confirmed } = store;
      const stateAfterRefreshFailure: FavoriteState =
        confirmed.status === "ready"
          ? { ...confirmed, refreshFailed: true }
          : { status: "error" };
      store.setConfirmed(stateAfterRefreshFailure);
    });
  },
);
