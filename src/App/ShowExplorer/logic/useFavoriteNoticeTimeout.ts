import { action, autorun } from "mobx";
import { useEffect } from "react";

import type { FavoritesSession } from "./favoritesSession";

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
    const stop = autorun(() => {
      const notice = store.notice;
      clearTimeout(timer);

      if (!notice) {
        return;
      }

      const dismiss = action((): void => {
        if (store.notice === notice) {
          store.setNotice(null);
        }
      });
      timer = setTimeout(dismiss, TOAST_DURATION_MS);
    });

    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [session]);
};
