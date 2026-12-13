import { useCallback } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";
import { useFavorites } from "~/ShowExplorer/useFavorites";

export const useIsFavorite = (show: Show): boolean => {
  const { isFavorite } = useFavorites();
  const read = useCallback(() => isFavorite(show), [isFavorite, show]);

  return useStoreValue(read);
};
