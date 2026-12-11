import { useEffect } from "react";

import { refreshFavorites } from "../tasks/refreshFavorites";
import type { FavoritesSession } from "../utils/favoritesSession";

export const useFavoritesRefresh = (session: FavoritesSession | null): void => {
  useEffect(() => {
    if (!session) {
      return;
    }

    const refreshWhenVisible = (): void => {
      if (document.visibilityState === "visible") {
        void refreshFavorites(session);
      }
    };

    void refreshFavorites(session);
    addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      session.listRequest.cancel();
    };
  }, [session]);
};
