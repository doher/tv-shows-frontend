import type { Show } from "~/api/types";
import type { ToastMessage } from "~/ui-kit/Toast/types";

export type FavoriteState =
  | { status: "loading" }
  | { status: "error" }
  | {
      status: "ready";
      shows: readonly Show[];
      refreshFailed?: true;
    };

export interface FavoriteActions {
  isFavorite: (show: Show) => boolean;
  onToggle: (show: Show) => void;
}

export interface FavoritesData {
  list: FavoriteState;
  favoriteActions: FavoriteActions;
  notice: ToastMessage | null;
  refresh: () => void;
}
