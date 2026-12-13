import { type RefCallback, type RefObject, useCallback } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";
import type { FavoriteState } from "~/ShowExplorer/types";
import { useFavorites } from "~/ShowExplorer/useFavorites";

import { useRemovedCardFocus } from "./hooks/useRemovedCardFocus";
import { useRetainedFavorites } from "./hooks/useRetainedFavorites";

interface FavoritesListPresenter {
  loadStatus: FavoriteState["status"];
  shows: readonly Show[] | null;
  canRestore: boolean;
  onRetry: () => void;
  toggleFavorite: (show: Show) => void;
  cardRef: RefCallback<HTMLLIElement>;
}

export const usePresenter = (
  closeButton: RefObject<HTMLButtonElement | null>,
): FavoritesListPresenter => {
  const { getList, onToggle, refresh } = useFavorites();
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
