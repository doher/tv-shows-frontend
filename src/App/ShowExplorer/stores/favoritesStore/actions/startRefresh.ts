import { createStoreAction } from "~/libs/state";

import type { FavoritesStore } from "../favoritesStore";

export const startRefresh = createStoreAction((store: FavoritesStore): void => {
  if (store.confirmed.status === "error") {
    store.setConfirmed({ status: "loading" });
  }
});
