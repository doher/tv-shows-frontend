import { useCallback } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";

import type { FavoriteControls } from "../../../../types";

interface FavoriteButtonPresenter {
  pressed: boolean;
  handleToggle: () => void;
}

export const usePresenter = (
  show: Show,
  isFavorite: FavoriteControls["isFavorite"],
  onToggle: FavoriteControls["onToggle"],
): FavoriteButtonPresenter => {
  const getPressed = useCallback(() => isFavorite(show), [isFavorite, show]);
  const pressed = useStoreValue(getPressed);
  const handleToggle = useCallback((): void => {
    onToggle(show);
  }, [onToggle, show]);

  return { pressed, handleToggle };
};
