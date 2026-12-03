import type { Show } from "~/api/types";
import type { ToastMessage } from "~/ui-kit/Toast/types";

export type FavoriteState =
  | { readonly status: "loading" }
  | { readonly status: "error" }
  | {
      readonly status: "ready";
      readonly shows: readonly Show[];
      readonly refreshFailed?: true;
    };

export interface FavoriteControls {
  isFavorite: (show: Show) => boolean;
  onToggle: (show: Show) => void;
}

export interface FavoritesModel extends FavoriteControls {
  readonly list: FavoriteState;
  readonly count: number | null;
  readonly notice: ToastMessage | null;
  onToggle: (show: Show) => Promise<void>;
  refresh: () => Promise<void>;
}
