import type { Show } from "~/libs/http";
import { createStoreAction } from "~/libs/state";
import type { FavoritesModel } from "~/ShowExplorer/types";

export const retainAndToggleFavorite = createStoreAction(
  (
    show: Show,
    retainShow: (show: Show) => void,
    onToggle: FavoritesModel["onToggle"],
  ): void => {
    retainShow(show);
    void onToggle(show);
  },
);
