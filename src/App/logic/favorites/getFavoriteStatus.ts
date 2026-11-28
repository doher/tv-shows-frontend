import type { Show } from "~/App/types/show";

export const getFavoriteStatus = (
  show: Show,
  confirmedIds: ReadonlySet<number> | undefined,
  changes: ReadonlyMap<number, Show | null>,
) => {
  const pending = changes.get(show.id);
  if (pending !== undefined) {
    return pending !== null;
  }

  return confirmedIds?.has(show.id) ?? show.isFavorite;
};
