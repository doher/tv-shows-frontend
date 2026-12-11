import { type RefCallback, type RefObject, useCallback, useMemo } from "react";

import type { Show } from "~/libs/http";
import { useStoreValue } from "~/libs/state";

import type {
  FavoriteControls,
  FavoriteState,
  FavoritesModel,
} from "../../../types";
import { useRemovedCardFocus } from "./hooks/useRemovedCardFocus";
import { useRetainedFavorites } from "./hooks/useRetainedFavorites";

interface FavoritesListPresenter {
  loadStatus: FavoriteState["status"];
  shows: readonly Show[] | null;
  canRestore: boolean;
  onRetry: () => void;
  favoriteControls: FavoriteControls;
  cardRef: RefCallback<HTMLLIElement>;
}

export const usePresenter = (
  model: Pick<
    FavoritesModel,
    "getList" | "isFavorite" | "onToggle" | "refresh"
  >,
  closeButton: RefObject<HTMLButtonElement | null>,
): FavoritesListPresenter => {
  const { getList, isFavorite, onToggle, refresh } = model;
  const list = useStoreValue(getList);
  const favorites = list.status === "ready" ? list.shows : null;
  const { visibleShows, canRestore, toggleFavorite } = useRetainedFavorites(
    favorites,
    onToggle,
  );
  const { cardRef } = useRemovedCardFocus(closeButton);
  const favoriteControls = useMemo(
    () => ({ isFavorite, onToggle: toggleFavorite }),
    [isFavorite, toggleFavorite],
  );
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
    favoriteControls,
    cardRef,
  };
};
