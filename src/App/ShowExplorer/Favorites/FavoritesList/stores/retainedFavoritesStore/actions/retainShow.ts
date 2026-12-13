import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { RetainedFavoritesStore } from "../retainedFavoritesStore";

export const retainShow = createStoreAction(
  (store: RetainedFavoritesStore, show: Show): void => {
    const current = store.shows;
    if (current.get(show.id) !== show) {
      const nextShows = new Map(current).set(show.id, show);
      store.setShows(nextShows);
    }
  },
);
