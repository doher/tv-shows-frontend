import { useState } from "react";
import type { FavoritesProps } from "../../Favorites";
import type { FavoritesData } from "../../types";
import { FavoritesSession } from "../favoritesSession";
import { getConfirmedFavoriteIds } from "../getConfirmedFavoriteIds";
import { getFavoriteStatus } from "../getFavoriteStatus";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { getDisplayedFavorites } from "./getDisplayedFavorites";
import { toggleFavoriteWithNotice } from "./toggleFavoriteWithNotice";
import { useFavoriteNotice } from "./useFavoriteNotice";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

export const useFavorites = ({
  token,
  onSessionExpired,
}: Pick<FavoritesProps, "token" | "onSessionExpired">): FavoritesData => {
  const [session] = useState(
    () => new FavoritesSession(token, onSessionExpired),
  );
  useFavoritesRefresh(session);
  const { notice, showNotice } = useFavoriteNotice();

  const { confirmed, changes } = session.store;
  const confirmedIds = getConfirmedFavoriteIds(confirmed);
  const list = getDisplayedFavorites(confirmed, changes);

  return {
    list,
    notice,
    refresh: () => refreshFavorites(session),
    favoriteActions: {
      isFavorite: (show) => getFavoriteStatus(show, confirmedIds, changes),
      onToggle: (show) => toggleFavoriteWithNotice(session, show, showNotice),
    },
  };
};
