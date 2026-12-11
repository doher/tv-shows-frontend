import { createStoreSelector } from "~/libs/state";

import type { FavoritesStore } from "../../stores/favoritesStore";
import type { FavoriteState } from "../../types";
import { applyFavoriteChanges } from "./applyFavoriteChanges";

type FavoriteListInputs = Pick<FavoritesStore, "confirmed" | "changes">;

const getVisibleFavorites = ({
  confirmed,
  changes,
}: FavoriteListInputs): FavoriteState =>
  applyFavoriteChanges(confirmed, changes);

const haveSameListInputs = (
  previous: FavoriteListInputs,
  next: FavoriteListInputs,
): boolean =>
  previous.confirmed === next.confirmed && previous.changes === next.changes;

export const createFavoriteListSelector = (
  store: FavoritesStore,
): (() => FavoriteState) => {
  const readListInputs = (): FavoriteListInputs => ({
    confirmed: store.confirmed,
    changes: store.changes,
  });

  return createStoreSelector(
    readListInputs,
    getVisibleFavorites,
    haveSameListInputs,
  );
};
