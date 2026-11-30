import type { Show } from "~/api/types";

export interface FavoriteActions {
  isFavorite: (show: Show) => boolean;
  onToggle: (show: Show) => void;
}
