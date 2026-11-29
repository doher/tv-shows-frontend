import type { Show } from "~/api/types";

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
