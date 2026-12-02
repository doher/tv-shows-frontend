import { useEffect } from "react";

import type { FavoritesSession } from "./favoritesSession";
import { refreshFavorites } from "./tasks/refreshFavorites";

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
