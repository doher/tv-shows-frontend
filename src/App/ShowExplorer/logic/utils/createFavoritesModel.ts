import type { Show } from "~/libs/http";

import type { FavoritesModel } from "../../types";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { toggleFavorite } from "../tasks/toggleFavorite";
import { createFavoriteListSelector } from "./createFavoriteListSelector";
import type { FavoritesSession } from "./favoritesSession";
import { getFavoriteChangeNotice } from "./getFavoriteChangeNotice";

export const createFavoritesModel = (
  session: FavoritesSession,
): FavoritesModel => {
  const { store } = session;
  const getList = createFavoriteListSelector(store);

  const onToggle = async (show: Show): Promise<void> => {
    const change = await toggleFavorite(session, show);
    const notice = getFavoriteChangeNotice(change, show.name);

    if (notice !== null) {
      session.showNotice(notice.kind, notice.message);
    }
  };

  return {
    getList,
    getCount: () => {
      const list = getList();

      return list.status === "ready" ? list.shows.length : null;
    },
    getNotice: () => store.notice,
    isFavorite: (show) => session.isFavorite(show),
    onToggle,
    refresh: () => refreshFavorites(session),
  };
};
