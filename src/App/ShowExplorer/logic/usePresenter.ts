import { type ReactNode, useCallback, useMemo, useState } from "react";

import type { ShowGridProps } from "../components/ShowGrid/ShowGrid";
import type { SearchProps } from "../Search/Search";
import type { ShowExplorerProps } from "../ShowExplorer";
import type { FavoritesModel } from "../types";
import { createFavoritesModel } from "./createFavoritesModel";
import { FavoritesSession } from "./favoritesSession";
import { useFavoriteNoticeTimeout } from "./useFavoriteNoticeTimeout";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

interface ShowExplorerPresenter {
  favorites: FavoritesModel | null;
  renderShows: SearchProps["renderShows"];
}

export const usePresenter = (
  session: ShowExplorerProps["session"],
  renderGrid: (props: ShowGridProps) => ReactNode,
): ShowExplorerPresenter => {
  const [active, setActive] = useState<FavoritesSession | null>(null);

  if (active?.token !== session?.token) {
    const next = session
      ? new FavoritesSession(session.token, session.onSessionExpired)
      : null;
    setActive(next);
  }

  useFavoritesRefresh(active);
  useFavoriteNoticeTimeout(active);
  const favorites = useMemo(
    () => active && createFavoritesModel(active),
    [active],
  );
  const renderShows = useCallback<SearchProps["renderShows"]>(
    (shows) =>
      renderGrid({
        label: "Найденные сериалы",
        shows,
        isFavorite: favorites?.isFavorite,
        onToggle: favorites?.onToggle,
      }),
    [renderGrid, favorites],
  );

  return { favorites, renderShows };
};
