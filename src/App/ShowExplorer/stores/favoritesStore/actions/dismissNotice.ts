import { createStoreAction } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoritesStore } from "../favoritesStore";

export const dismissNotice = createStoreAction(
  (store: FavoritesStore, notice: ToastMessage): void => {
    if (store.notice === notice) {
      store.setNotice(null);
    }
  },
);
