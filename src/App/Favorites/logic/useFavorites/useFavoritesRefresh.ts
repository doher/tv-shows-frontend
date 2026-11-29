import { useEffect } from "react";
import { favoritesRequests } from "../favoritesRequests";
import { refreshFavorites } from "../tasks/refreshFavorites";

export const useFavoritesRefresh = (): void => {
  useEffect(() => {
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") {
        void refreshFavorites();
      }
    };

    void refreshFavorites();
    addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      favoritesRequests.cancel();
    };
  }, []);
};
