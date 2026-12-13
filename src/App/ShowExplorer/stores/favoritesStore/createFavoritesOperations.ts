import type { FavoriteUpdate, Show } from "~/libs/http";
import { createStore } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoriteState } from "../../types";
import { applyFavoriteResponse } from "./actions/applyFavoriteResponse";
import { applyRefreshResult } from "./actions/applyRefreshResult";
import { dismissNotice } from "./actions/dismissNotice";
import { queueFavoriteChange } from "./actions/queueFavoriteChange";
import { showNotice } from "./actions/showNotice";
import { startRefresh } from "./actions/startRefresh";
import { FavoritesStore } from "./favoritesStore";
import { createFavoriteListSelector } from "./selectors/createFavoriteListSelector";
import { createIsFavoriteSelector } from "./selectors/createIsFavoriteSelector";
import { getNotice } from "./selectors/getNotice";
import {
  getPendingFavorite,
  type PendingFavorite,
} from "./selectors/getPendingFavorite";

interface FavoritesOperations {
  readonly getList: () => FavoriteState;
  readonly isFavorite: (show: Show) => boolean;
  readonly getNotice: () => ToastMessage | null;
  readonly getPendingFavorite: (id: number) => PendingFavorite | null;
  readonly startRefresh: () => void;
  readonly applyRefreshResult: (shows: readonly Show[] | null) => void;
  readonly queueFavoriteChange: (show: Show) => boolean;
  readonly applyFavoriteResponse: (
    pending: PendingFavorite,
    update: FavoriteUpdate | null,
  ) => "settled" | "superseded";
  readonly showNotice: (notice: ToastMessage) => void;
  readonly dismissNotice: (notice: ToastMessage) => void;
}

export const createFavoritesOperations = (): FavoritesOperations => {
  const store = createStore(new FavoritesStore(), "reference");
  const isFavorite = createIsFavoriteSelector(store);

  return {
    getList: createFavoriteListSelector(store),
    isFavorite,
    getNotice: getNotice.bind(null, store),
    getPendingFavorite: getPendingFavorite.bind(null, store),
    startRefresh: startRefresh.bind(null, store),
    applyRefreshResult: applyRefreshResult.bind(null, store),
    queueFavoriteChange: queueFavoriteChange.bind(null, store, isFavorite),
    applyFavoriteResponse: applyFavoriteResponse.bind(null, store),
    showNotice: showNotice.bind(null, store),
    dismissNotice: dismissNotice.bind(null, store),
  };
};
