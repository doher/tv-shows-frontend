import { useCallback } from "react";

import type { Show } from "~/libs/http";

import type { FavoriteButtonProps } from "../FavoriteButton";
import { useIsFavorite } from "./hooks/useIsFavorite";

interface FavoriteButtonPresenter {
  pressed: boolean;
  handleToggle: () => void;
}

export const usePresenter = (
  show: Show,
  onToggle: FavoriteButtonProps["onToggle"],
): FavoriteButtonPresenter => {
  const pressed = useIsFavorite(show);
  const handleToggle = useCallback((): void => {
    onToggle(show);
  }, [onToggle, show]);

  return { pressed, handleToggle };
};
