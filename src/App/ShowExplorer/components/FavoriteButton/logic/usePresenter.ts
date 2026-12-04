import { computed } from "mobx";
import { useCallback, useMemo } from "react";

import type { Show } from "~/libs/http";

import type { FavoriteControls } from "../../../types";

interface FavoriteButtonPresenter {
  pressed: boolean;
  handleToggle: () => void;
}

export const usePresenter = (
  show: Show,
  isFavorite: FavoriteControls["isFavorite"],
  onToggle: FavoriteControls["onToggle"],
): FavoriteButtonPresenter => {
  const favoriteStatus = useMemo(
    () => computed(() => isFavorite(show)),
    [isFavorite, show],
  );
  const handleToggle = useCallback((): void => {
    onToggle(show);
  }, [onToggle, show]);

  return { pressed: favoriteStatus.get(), handleToggle };
};
