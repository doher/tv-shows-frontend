import { computed, makeObservable } from "mobx";

import type { Show } from "~/api/types";

import type { FavoritesModel } from "../types";
import { applyFavoriteChanges } from "./applyFavoriteChanges";
import type { FavoritesSession } from "./favoritesSession";
import { refreshFavorites } from "./tasks/refreshFavorites";
import { toggleFavorite } from "./tasks/toggleFavorite/toggleFavorite";

export const createFavoritesModel = (
  session: FavoritesSession,
): FavoritesModel => {
  const { store } = session;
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

  const model: FavoritesModel = {
    get list() {
      return applyFavoriteChanges(store.confirmed, store.changes);
    },
    get count() {
      const list = this.list;

      return list.status === "ready" ? list.shows.length : null;
    },
    get notice() {
      return store.notice;
    },
    isFavorite: (show) => session.isFavorite(show),
    onToggle,
    refresh: () => refreshFavorites(session),
  };

  return makeObservable(model, { list: computed, count: computed });
};
