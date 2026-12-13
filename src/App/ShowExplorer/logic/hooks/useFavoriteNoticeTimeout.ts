import { useEffect } from "react";

import { watchStoreValue } from "~/libs/state";

import type { FavoritesSession } from "../utils/favoritesSession";

const TOAST_DURATION_MS = 5000;

export const useFavoriteNoticeTimeout = (
  session: FavoritesSession | null,
): void => {
  useEffect(() => {
    if (!session) {
      return;
    }

    const { getNotice, dismissNotice } = session.favorites;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = watchStoreValue(getNotice, (notice) => {
      clearTimeout(timer);

      if (notice) {
        timer = setTimeout(() => dismissNotice(notice), TOAST_DURATION_MS);
      }
    });

    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [session]);
};
