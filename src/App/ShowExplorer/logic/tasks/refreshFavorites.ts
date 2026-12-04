import { getFavoriteShows, type Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoriteState } from "../../types";
import type { FavoritesSession } from "../favoritesSession";
import type { FavoritesStore } from "../stores/favoritesStore";

const applyRefreshResult = createStoreAction(
  (store: FavoritesStore, shows: readonly Show[] | null): void => {
    if (shows !== null) {
      store.setConfirmed({ status: "ready", shows });

      return;
    }

    const { confirmed } = store;
    const stateAfterRefreshFailure: FavoriteState =
      confirmed.status === "ready"
        ? { ...confirmed, refreshFailed: true }
        : { status: "error" };
    store.setConfirmed(stateAfterRefreshFailure);
  },
);

export const refreshFavorites = createStoreAction(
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

    const shows = result.status === "success" ? result.value : null;
    applyRefreshResult(store, shows);
  },
);
