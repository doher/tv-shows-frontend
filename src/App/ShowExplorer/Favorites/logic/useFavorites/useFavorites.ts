import { useCallback, useMemo } from "react";

import type { Show } from "~/api/types";

import type { FavoritesData } from "../../types";
import type { FavoritesSession } from "../favoritesSession";
import { getConfirmedFavoriteIds } from "../getConfirmedFavoriteIds";
import { getFavoriteStatus } from "../getFavoriteStatus";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { getDisplayedFavorites } from "./getDisplayedFavorites";
import { toggleFavoriteWithNotice } from "./toggleFavoriteWithNotice";
import { useFavoriteNotice } from "./useFavoriteNotice";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

export const useFavorites = (
  session: FavoritesSession | null,
): FavoritesData | null => {
  useFavoritesRefresh(session);
  const { notice, showNotice } = useFavoriteNotice(session?.store ?? null);
  const confirmed = session?.store.confirmed;
  const changes = session?.store.changes;

  const onToggle = useCallback(
    (show: Show) => {
      if (!session) {
        return;
      }

      return toggleFavoriteWithNotice(session, show, showNotice);
    },
    [session, showNotice],
  );

  const favorites = useMemo((): Omit<FavoritesData, "notice"> | null => {
    if (!session || !confirmed || !changes) {
      return null;
    }

    const confirmedIds = getConfirmedFavoriteIds(confirmed);

    return {
      list: getDisplayedFavorites(confirmed, changes),
      refresh: () => refreshFavorites(session),
      favoriteActions: {
        isFavorite: (show) => getFavoriteStatus(show, confirmedIds, changes),
        onToggle,
      },
    };
  }, [session, confirmed, changes, onToggle]);

  return favorites && { ...favorites, notice };
};
