import type { Show } from "~/api/types";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoriteActions } from "../types";

export type FavoriteState =
  | { status: "loading" }
  | { status: "error" }
  | {
      status: "ready";
      shows: readonly Show[];
      refreshFailed?: true;
    };

export interface FavoritesData {
  list: FavoriteState;
  favoriteActions: FavoriteActions;
  notice: ToastMessage | null;
  refresh: () => void;
}
