import { createStoreAction } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoritesStore } from "../favoritesStore";

export const showNotice = createStoreAction(
  (store: FavoritesStore, notice: ToastMessage): void => {
    store.setNotice(notice);
  },
);
