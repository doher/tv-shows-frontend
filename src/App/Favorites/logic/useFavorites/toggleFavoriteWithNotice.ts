import type { Show } from "~/api/types";
import { toggleFavorite } from "../tasks/toggleFavorite/toggleFavorite";
import type { ShowFavoriteNotice } from "./useFavoriteNotice";

export const toggleFavoriteWithNotice = async (
  show: Show,
  showNotice: ShowFavoriteNotice,
): Promise<void> => {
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
