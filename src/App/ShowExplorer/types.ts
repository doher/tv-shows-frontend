import type { Show } from "~/libs/http";
import type { ToastMessage } from "~/ui-kit/Toast/types";

export type ClearSession = (token: string) => void;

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
  readonly getList: () => FavoriteState;
  readonly getCount: () => number | null;
  readonly getNotice: () => ToastMessage | null;
  onToggle: (show: Show) => Promise<void>;
  refresh: () => Promise<void>;
}
