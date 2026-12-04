import type { Show } from "~/libs/http";
import { createStoreSelector } from "~/libs/state";

import type { FavoritesModel } from "../types";
import { applyFavoriteChanges } from "./applyFavoriteChanges";
import type { FavoritesSession } from "./favoritesSession";
import { refreshFavorites } from "./tasks/refreshFavorites";
import { toggleFavorite } from "./tasks/toggleFavorite/toggleFavorite";

export const createFavoritesModel = (
  session: FavoritesSession,
): FavoritesModel => {
  const { store } = session;
  const getList = createStoreSelector(
    () => ({ confirmed: store.confirmed, changes: store.changes }),
    ({ confirmed, changes }) => applyFavoriteChanges(confirmed, changes),
    (previous, next) =>
      previous.confirmed === next.confirmed &&
      previous.changes === next.changes,
  );
  const onToggle = async (show: Show): Promise<void> => {
    const change = await toggleFavorite(session, show);
    switch (change) {
      case "added":
        session.showNotice("success", `«${show.name}» добавлен в избранное.`);
        break;
      case "removed":
        session.showNotice("success", `«${show.name}» удалён из избранного.`);
        break;
      case "failed":
        session.showNotice(
          "error",
          `Не удалось изменить избранное для «${show.name}». Попробуйте ещё раз.`,
        );
        break;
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
