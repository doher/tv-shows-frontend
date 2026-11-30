import type { Show } from "~/api/types";

export const getFavoriteStatus = (
  show: Show,
  confirmedIds: ReadonlySet<number> | undefined,
  changes: ReadonlyMap<number, Show | null>,
): boolean => {
  const pending = changes.get(show.id);
  if (pending !== undefined) {
    return pending !== null;
  }

  return confirmedIds?.has(show.id) ?? show.isFavorite;
};
