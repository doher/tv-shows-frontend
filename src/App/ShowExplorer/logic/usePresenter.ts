import { useMemo } from "react";

import { useStoreValue } from "~/libs/state";
import { getSessionToken } from "~/stores/sessionStore";

import type { ClearSession, FavoritesModel } from "../types";
import { useFavoriteNoticeTimeout } from "./hooks/useFavoriteNoticeTimeout";
import { useFavoritesRefresh } from "./hooks/useFavoritesRefresh";
import { useFavoritesSession } from "./hooks/useFavoritesSession";
import { useFeatureFlags } from "./hooks/useFeatureFlags";
import { createFavoritesModel } from "./utils/createFavoritesModel";

interface ShowExplorerPresenter {
  favorites: FavoritesModel | null;
  favoritesKey: string | undefined;
}

export const usePresenter = (
  clearSession: ClearSession,
): ShowExplorerPresenter => {
  const token = useStoreValue(getSessionToken);
  const favoritesSession = useFavoritesSession(token, clearSession);

  useFeatureFlags();
  useFavoritesRefresh(favoritesSession);
  useFavoriteNoticeTimeout(favoritesSession);

  const favorites = useMemo(
    () => favoritesSession && createFavoritesModel(favoritesSession),
    [favoritesSession],
  );

  return { favorites, favoritesKey: token };
};
