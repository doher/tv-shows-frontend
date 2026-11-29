import type { FavoriteState } from "../../types";

export const getConfirmedFavoriteIds = (
  confirmed: FavoriteState,
): ReadonlySet<number> | undefined => {
  if (confirmed.status !== "ready") {
    return undefined;
  }

  return new Set(confirmed.shows.map((show) => show.id));
};
