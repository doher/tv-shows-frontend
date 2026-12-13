import { useCallback } from "react";

import { useStoreValue } from "~/libs/state";
import { useFavorites } from "~/ShowExplorer/useFavorites";
import type { ToastMessage } from "~/ui-kit/Toast/types";

export const useFavoritesNotice = (active: boolean): ToastMessage | null => {
  const { getNotice } = useFavorites();
  const read = useCallback(
    () => (active ? getNotice() : null),
    [active, getNotice],
  );

  return useStoreValue(read);
};
