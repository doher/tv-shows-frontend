import { useCallback, useEffect, useRef } from "react";

import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoritesStore } from "../stores/favoritesStore";

const TOAST_DURATION_MS = 5000;

export type ShowFavoriteNotice = (
  kind: ToastMessage["kind"],
  message: string,
) => void;

interface FavoriteNotice {
  notice: ToastMessage | null;
  showNotice: ShowFavoriteNotice;
}

export const useFavoriteNotice = (
  store: FavoritesStore | null,
): FavoriteNotice => {
  const notice = store?.notice ?? null;
  const lastNoticeId = useRef(0);

  const showNotice = useCallback<ShowFavoriteNotice>(
    (kind, message) => {
      lastNoticeId.current += 1;
      store?.setNotice({ id: lastNoticeId.current, kind, message });
    },
    [store],
  );

  useEffect(() => {
    if (!store || !notice) {
      return;
    }

    const timer = setTimeout(() => {
      if (store.notice === notice) {
        store.setNotice(null);
      }
    }, TOAST_DURATION_MS);

    return () => clearTimeout(timer);
  }, [store, notice]);

  return { notice, showNotice };
};
