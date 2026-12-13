import { useCallback } from "react";

import { useStoreValue } from "~/libs/state";
import { useFavorites } from "~/ShowExplorer/useFavorites";

export const useFavoritesCount = (): number | null => {
  const { getList } = useFavorites();
  const getCount = useCallback((): number | null => {
    const list = getList();

    return list.status === "ready" ? list.shows.length : null;
  }, [getList]);

  return useStoreValue(getCount);
};
