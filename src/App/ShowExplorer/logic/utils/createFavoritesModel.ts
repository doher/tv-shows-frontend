import type { Show } from "~/libs/http";

import type { FavoritesModel } from "../../types";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { toggleFavorite } from "../tasks/toggleFavorite";
import type { FavoritesSession } from "./favoritesSession";
import { getFavoriteChangeNotice } from "./getFavoriteChangeNotice";

export const createFavoritesModel = (
  session: FavoritesSession,
): FavoritesModel => {
  const { getList, getNotice, isFavorite } = session.favorites;

  const onToggle = async (show: Show): Promise<void> => {
    const change = await toggleFavorite(session, show);
    const notice = getFavoriteChangeNotice(change, show.name);

    if (notice !== null) {
      session.showNotice(notice.kind, notice.message);
    }
  };

  return {
    getList,
    getNotice,
    isFavorite,
    onToggle,
    refresh: () => refreshFavorites(session),
  };
};
