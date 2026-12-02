import { type RefCallback, type RefObject, useId, useMemo } from "react";

import type { FavoritesDrawerProps } from "../FavoritesDrawer";
import type { FavoritesListProps } from "../FavoritesList/FavoritesList";
import { useDrawerDialog } from "./useDrawerDialog";
import { useRemovedCardFocus } from "./useRemovedCardFocus";
import { useRetainedFavorites } from "./useRetainedFavorites";

interface FavoritesDrawerPresenter {
  dialog: RefObject<HTMLDialogElement | null>;
  titleId: string;
  handleClose: () => void;
  closeButton: RefObject<HTMLButtonElement | null>;
  list: Omit<FavoritesListProps, "children">;
  favoriteActions: FavoritesDrawerProps["favoriteActions"];
  cardRef: RefCallback<HTMLLIElement>;
}

export const usePresenter = ({
  list,
  favoriteActions,
  refresh,
  ref,
  onClose,
}: Omit<
  FavoritesDrawerProps,
  "panelId" | "notice"
>): FavoritesDrawerPresenter => {
  const titleId = useId();
  const favorites = list.status === "ready" ? list.shows : null;
  const { onOpen, visibleShows, onAfterClose, canRestore, toggleFavorite } =
    useRetainedFavorites(favorites, favoriteActions);
  const { dialog, handleClose } = useDrawerDialog({
    ref,
    onOpen,
    onAfterClose,
    onClose,
  });
  const { closeButton, cardRef } = useRemovedCardFocus();
  const refreshFailed = list.status === "ready" && list.refreshFailed;

  const onRetry = () => {
    closeButton.current?.focus();
    refresh();
  };
  const { isFavorite } = favoriteActions;
  const actions = useMemo(
    () => ({ isFavorite, onToggle: toggleFavorite }),
    [isFavorite, toggleFavorite],
  );

  return {
    dialog,
    titleId,
    handleClose,
    closeButton,
    favoriteActions: actions,
    cardRef,
    list: {
      loadStatus: refreshFailed ? "error" : list.status,
      shows: visibleShows,
      canRestore,
      onRetry,
    },
  };
};
