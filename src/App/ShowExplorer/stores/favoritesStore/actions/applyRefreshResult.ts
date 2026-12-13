import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";
import type { FavoriteState } from "~/ShowExplorer/types";

import type { FavoritesStore } from "../favoritesStore";

export const applyRefreshResult = createStoreAction(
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
