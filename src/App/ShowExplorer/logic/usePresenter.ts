import { useCallback, useMemo, useState } from "react";

import type { ShowGridProps } from "../components/ShowGrid/ShowGrid";
import type { ShowExplorerProps } from "../ShowExplorer";
import type { FavoritesModel } from "../types";
import { createFavoritesModel } from "./createFavoritesModel";
import { FavoritesSession } from "./favoritesSession";
import { useFavoriteNoticeTimeout } from "./useFavoriteNoticeTimeout";
import { useFavoritesRefresh } from "./useFavoritesRefresh";
import { useFeatureFlags } from "./useFeatureFlags";

interface ShowExplorerPresenter {
  favorites: FavoritesModel | null;
  getCardVariant: ShowGridProps["getCardVariant"];
}

export const usePresenter = (
  token: string | undefined,
  onSessionExpired: ShowExplorerProps["onSessionExpired"],
): ShowExplorerPresenter => {
  const flags = useFeatureFlags();
  const getCardVariant = useCallback<ShowGridProps["getCardVariant"]>(
    () => (flags.showCardsV2 ? "poster" : "classic"),
    [flags],
  );
  const [active, setActive] = useState<FavoritesSession | null>(null);

  if (active?.token !== token) {
    const next =
      token !== undefined
        ? new FavoritesSession(token, onSessionExpired)
        : null;
    setActive(next);
  }

  useFavoritesRefresh(active);
  useFavoriteNoticeTimeout(active);
  const favorites = useMemo(
    () => active && createFavoritesModel(active),
    [active],
  );

  return { favorites, getCardVariant };
};
