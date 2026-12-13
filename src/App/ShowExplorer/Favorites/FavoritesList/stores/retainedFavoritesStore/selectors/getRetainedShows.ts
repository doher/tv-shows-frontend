import type { Show } from "~/libs/http";

import type { RetainedFavoritesStore } from "../retainedFavoritesStore";

export const getRetainedShows = (
  store: RetainedFavoritesStore,
): ReadonlyMap<number, Show> => store.shows;
