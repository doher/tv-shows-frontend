import { createStoreSelector } from "~/libs/state";
import type { FavoriteState } from "~/ShowExplorer/types";

import type { FavoritesStore } from "../favoritesStore";
import { applyFavoriteChanges } from "../utils/applyFavoriteChanges";

type FavoriteListInputs = Pick<FavoritesStore, "confirmed" | "changes">;

export const createFavoriteListSelector = (
  store: FavoritesStore,
): (() => FavoriteState) =>
  createStoreSelector(
    (): FavoriteListInputs => ({
      confirmed: store.confirmed,
      changes: store.changes,
    }),
    ({ confirmed, changes }) => applyFavoriteChanges(confirmed, changes),
    (previous, next) =>
      previous.confirmed === next.confirmed &&
      previous.changes === next.changes,
  );
