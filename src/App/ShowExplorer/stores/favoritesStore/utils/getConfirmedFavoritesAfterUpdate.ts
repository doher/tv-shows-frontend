import type { Show } from "~/libs/http";
import type { FavoriteState } from "~/ShowExplorer/types";

import { applyFavoriteChanges } from "./applyFavoriteChanges";

export const getConfirmedFavoritesAfterUpdate = (
  confirmed: FavoriteState,
  confirmedAtSend: readonly Show[] | null,
  updatedShows: readonly Show[],
  showId: number,
): FavoriteState => {
  if (confirmed.status !== "ready" || confirmed.shows === confirmedAtSend) {
    return { status: "ready", shows: updatedShows };
  }

  const savedShow = updatedShows.find((show) => show.id === showId) ?? null;

  return applyFavoriteChanges(confirmed, new Map([[showId, savedShow]]));
};
