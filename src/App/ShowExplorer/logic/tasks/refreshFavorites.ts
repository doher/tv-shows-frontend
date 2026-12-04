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

    const response = await getFavoriteShows(signal, token);
    if (!listRequest.finish(signal)) {
      return;
    }

    if (session.handleUnauthorized(response)) {
      return;
    }

    runInAction(() => {
      if (response.ok) {
        store.setConfirmed({ status: "ready", shows: response.data.shows });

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
