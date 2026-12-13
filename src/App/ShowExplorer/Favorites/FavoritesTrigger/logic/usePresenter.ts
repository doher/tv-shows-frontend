import { useFavoritesCount } from "./hooks/useFavoritesCount";

interface FavoritesTriggerPresenter {
  count: number | null;
}

export const usePresenter = (): FavoritesTriggerPresenter => {
  const count = useFavoritesCount();

  return { count };
};
