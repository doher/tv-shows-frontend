import { type RefCallback, type RefObject, useCallback } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";

import type { FavoriteState, FavoritesModel } from "../../../types";
import { useRemovedCardFocus } from "./useRemovedCardFocus";
import { useRetainedFavorites } from "./useRetainedFavorites";

interface FavoritesListPresenter {
  loadStatus: FavoriteState["status"];
  shows: readonly Show[] | null;
  canRestore: boolean;
  onRetry: () => void;
  toggleFavorite: (show: Show) => void;
  cardRef: RefCallback<HTMLLIElement>;
}

export const usePresenter = (
  model: Pick<FavoritesModel, "getList" | "onToggle" | "refresh">,
  closeButton: RefObject<HTMLButtonElement | null>,
): FavoritesListPresenter => {
  const { getList, onToggle, refresh } = model;
  const list = useStoreValue(getList);
  const favorites = list.status === "ready" ? list.shows : null;
  const { visibleShows, canRestore, toggleFavorite } = useRetainedFavorites(
    favorites,
    onToggle,
  );
  const { cardRef } = useRemovedCardFocus(closeButton);
  const refreshFailed = list.status === "ready" && list.refreshFailed;

  const onRetry = useCallback((): void => {
    closeButton.current?.focus();
    void refresh();
  }, [closeButton, refresh]);

  return {
    loadStatus: refreshFailed ? "error" : list.status,
    shows: visibleShows,
    canRestore,
    onRetry,
    toggleFavorite,
    cardRef,
  };
};
