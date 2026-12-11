import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoriteChangeResult } from "../tasks/toggleFavorite";

export const getFavoriteChangeNotice = (
  change: FavoriteChangeResult,
  showName: string,
): Pick<ToastMessage, "kind" | "message"> | null => {
  switch (change) {
    case "added":
      return {
        kind: "success",
        message: `«${showName}» добавлен в избранное.`,
      };
    case "removed":
      return {
        kind: "success",
        message: `«${showName}» удалён из избранного.`,
      };
    case "failed":
      return {
        kind: "error",
        message: `Не удалось изменить избранное для «${showName}». Попробуйте ещё раз.`,
      };
    case null:
      return null;
  }
};
