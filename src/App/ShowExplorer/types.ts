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

export interface FavoritesModel {
  readonly getList: () => FavoriteState;
  readonly isFavorite: (show: Show) => boolean;
  readonly getNotice: () => ToastMessage | null;
  onToggle: (show: Show) => Promise<void>;
  refresh: () => Promise<void>;
}
