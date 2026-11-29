import type { Show } from "~/api/types";
import type { FavoritesProps } from "../../Favorites/Favorites";
import { favoritesStore } from "../stores/favoritesStore";
import { refreshFavorites } from "../tasks/refreshFavorites";
import { toggleFavorite } from "../tasks/toggleFavorite/toggleFavorite";
import { applyFavoriteChanges } from "./applyFavoriteChanges";
import { getFavoriteStatus } from "./getFavoriteStatus";
import { useFavoriteNotice } from "./useFavoriteNotice";
import { useFavoritesRefresh } from "./useFavoritesRefresh";

export const useFavorites = (): FavoritesProps => {
  useFavoritesRefresh();
  const { notice, showNotice } = useFavoriteNotice();

  const onToggle = async (show: Show) => {
    const change = await toggleFavorite(show);
    if (change === null) {
      return;
    }

    if (change === "failed") {
      showNotice(
        "error",
        `Не удалось изменить избранное для «${show.name}». Попробуйте ещё раз.`,
      );
      return;
    }

    const action =
      change === "added" ? "добавлен в избранное" : "удалён из избранного";
    showNotice("success", `«${show.name}» ${action}.`);
  };

  let list = favoritesStore.confirmed;
  const confirmedIds = favoritesStore.confirmedIds;
  const changes = favoritesStore.changes;
  if (list.status === "ready" && changes.size > 0) {
    const shows = applyFavoriteChanges(list.shows, changes);
    list = { ...list, shows };
  }

  return {
    list,
    notice,
    refresh: refreshFavorites,
    favoriteActions: {
      isFavorite: (show) => getFavoriteStatus(show, confirmedIds, changes),
      onToggle,
    },
  };
};
