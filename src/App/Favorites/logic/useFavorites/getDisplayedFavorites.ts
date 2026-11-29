import type { Show } from "~/api/types";
import type { FavoriteState } from "../../types";
import { getFavoriteShowsWithChanges } from "../selectors/getFavoriteShowsWithChanges";

export const getDisplayedFavorites = (
  confirmed: FavoriteState,
  changes: ReadonlyMap<number, Show | null>,
): FavoriteState => {
  if (confirmed.status !== "ready" || changes.size === 0) {
    return confirmed;
  }

  const shows = getFavoriteShowsWithChanges(confirmed.shows, changes);

  return { ...confirmed, shows };
};
