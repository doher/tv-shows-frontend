import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoritesStore } from "../favoritesStore";

export const getNotice = (store: FavoritesStore): ToastMessage | null =>
  store.notice;
