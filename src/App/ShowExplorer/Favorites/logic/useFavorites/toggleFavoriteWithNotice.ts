import type { Show } from "~/api/types";

import type { FavoritesSession } from "../favoritesSession";
import { toggleFavorite } from "../tasks/toggleFavorite/toggleFavorite";
import type { ShowFavoriteNotice } from "./useFavoriteNotice";

export const toggleFavoriteWithNotice = async (
  session: FavoritesSession,
  show: Show,
  showNotice: ShowFavoriteNotice,
): Promise<void> => {
  const change = await toggleFavorite(session, show);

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
