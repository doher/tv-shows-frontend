import { useStoreValue } from "~/libs/state";

import type { FavoritesModel } from "../../../types";

interface FavoritesTriggerPresenter {
  count: number | null;
}

export const usePresenter = (
  getCount: FavoritesModel["getCount"],
): FavoritesTriggerPresenter => {
  const count = useStoreValue(getCount);

  return { count };
};
