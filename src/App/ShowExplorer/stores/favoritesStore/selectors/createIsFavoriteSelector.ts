import type { Show } from "~/libs/http";
import { createStoreSelector } from "~/libs/state";

import type { FavoritesStore } from "../favoritesStore";

export const createIsFavoriteSelector = (
  store: FavoritesStore,
): ((show: Show) => boolean) => {
  const getConfirmedIds = createStoreSelector(
    () => store.confirmed,
    (confirmed): ReadonlySet<number> | undefined => {
      if (confirmed.status !== "ready") {
        return undefined;
      }

      return new Set(confirmed.shows.map((show) => show.id));
    },
  );

  return (show) => {
    const pending = store.changes.get(show.id);

    if (pending !== undefined) {
      return pending !== null;
    }

    return getConfirmedIds()?.has(show.id) ?? show.isFavorite;
  };
};
