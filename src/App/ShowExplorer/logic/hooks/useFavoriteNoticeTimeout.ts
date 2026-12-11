import { useEffect } from "react";

import { createStoreAction, watchStoreValue } from "~/libs/state";

import type { FavoritesSession } from "../utils/favoritesSession";

const TOAST_DURATION_MS = 5000;

export const useFavoriteNoticeTimeout = (
  session: FavoritesSession | null,
): void => {
  useEffect(() => {
    if (!session) {
      return;
    }

    const { store } = session;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = watchStoreValue(
      () => store.notice,
      (notice) => {
        clearTimeout(timer);

        if (!notice) {
          return;
        }

        const dismiss = createStoreAction((): void => {
          if (store.notice === notice) {
            store.setNotice(null);
          }
        });
        timer = setTimeout(dismiss, TOAST_DURATION_MS);
      },
    );

    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [session]);
};
