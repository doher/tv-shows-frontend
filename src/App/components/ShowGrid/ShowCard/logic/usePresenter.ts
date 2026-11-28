import type { FavoriteActions } from "~/App/types/favorites";
import type { Show } from "~/App/types/show";
import { formatShowMetadata } from "./formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
  isFavorite: boolean;
  toggleFavorite: () => void;
}

export const usePresenter = (
  show: Show,
  favoriteActions: FavoriteActions,
): ShowCardPresenter => {
  const metadata = formatShowMetadata(show);
  const isFavorite = favoriteActions.isFavorite(show);
  const toggleFavorite = () => {
    favoriteActions.onToggle(show);
  };

  return {
    metadata,
    isFavorite,
    toggleFavorite,
  };
};
