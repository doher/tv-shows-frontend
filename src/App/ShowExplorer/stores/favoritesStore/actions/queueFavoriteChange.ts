import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { FavoritesStore } from "../favoritesStore";

export const queueFavoriteChange = createStoreAction(
  (
    store: FavoritesStore,
    isFavorite: (show: Show) => boolean,
    show: Show,
  ): boolean => {
    const selection = isFavorite(show) ? null : { ...show, isFavorite: true };
    const changes = new Map(store.changes);
    const isSaving = changes.has(show.id);
    changes.set(show.id, selection);
    store.setChanges(changes);

    return !isSaving;
  },
);
