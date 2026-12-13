import type { Show } from "~/libs/http";
import type { FavoriteState } from "~/ShowExplorer/types";

export const applyFavoriteChanges = (
  confirmed: FavoriteState,
  changes: ReadonlyMap<number, Show | null>,
): FavoriteState => {
  if (confirmed.status !== "ready" || changes.size === 0) {
    return confirmed;
  }

  const byId = new Map(confirmed.shows.map((show) => [show.id, show]));

  for (const [id, show] of changes) {
    if (show === null) {
      byId.delete(id);
    } else {
      byId.set(id, show);
    }
  }

  const shows = [...byId.values()].sort(
    (first, second) => first.id - second.id,
  );

  return { ...confirmed, shows };
};
