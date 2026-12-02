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

export interface FavoritesModel {
  readonly list: FavoriteState;
  readonly count: number | null;
  readonly notice: ToastMessage | null;
  isFavorite: (show: Show) => boolean;
  onToggle: (show: Show) => Promise<void>;
  refresh: () => Promise<void>;
}
