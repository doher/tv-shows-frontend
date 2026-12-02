import { type RefCallback, type RefObject, useCallback, useId } from "react";

import type { FavoritesDrawerProps } from "../FavoritesDrawer";
import type { FavoritesListProps } from "../FavoritesList/FavoritesList";
import { useDrawerDialog } from "./useDrawerDialog";
import { useRemovedCardFocus } from "./useRemovedCardFocus";
import {
  type RetainedFavorites,
  useRetainedFavorites,
} from "./useRetainedFavorites";

interface FavoritesDrawerPresenter {
  dialog: RefObject<HTMLDialogElement | null>;
  titleId: string;
  handleClose: () => void;
  closeButton: RefObject<HTMLButtonElement | null>;
  list: Omit<FavoritesListProps, "children">;
  toggleFavorite: RetainedFavorites["toggleFavorite"];
  cardRef: RefCallback<HTMLLIElement>;
}

export const usePresenter = ({
  model,
  ref,
  onClose,
}: Omit<FavoritesDrawerProps, "panelId">): FavoritesDrawerPresenter => {
  const titleId = useId();
  const { list } = model;
  const favorites = list.status === "ready" ? list.shows : null;
  const { onOpen, visibleShows, onAfterClose, canRestore, toggleFavorite } =
    useRetainedFavorites(favorites, model.onToggle);
  const { dialog, handleClose } = useDrawerDialog({
    ref,
    onOpen,
    onAfterClose,
    onClose,
  });
  const { closeButton, cardRef } = useRemovedCardFocus();
  const refreshFailed = list.status === "ready" && list.refreshFailed;

  const onRetry = useCallback((): void => {
    closeButton.current?.focus();
    void model.refresh();
  }, [closeButton, model]);

  return {
    dialog,
    titleId,
    handleClose,
    closeButton,
    toggleFavorite,
    cardRef,
    list: {
      loadStatus: refreshFailed ? "error" : list.status,
      shows: visibleShows,
      canRestore,
      onRetry,
    },
  };
};
