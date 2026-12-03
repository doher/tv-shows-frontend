import { useMemo, useState } from "react";

import type { ShowExplorerProps } from "../ShowExplorer";
import type { FavoritesModel } from "../types";
import { createFavoritesModel } from "./createFavoritesModel";
import { FavoritesSession } from "./favoritesSession";
import { useFavoriteNoticeTimeout } from "./useFavoriteNoticeTimeout";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

interface ShowExplorerPresenter {
  favorites: FavoritesModel | null;
}

export const usePresenter = (
  token: string | undefined,
  onSessionExpired: ShowExplorerProps["onSessionExpired"],
): ShowExplorerPresenter => {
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

  return { favorites };
};
