import { useId, useRef, useState } from "react";
import type { ToastMessage } from "~/ui-kit/Toast/types";
import type { FavoriteActions } from "../../types";
import type { FavoritesProps } from "../Favorites";
import type { FavoritesDrawerProps } from "../FavoritesDrawer/FavoritesDrawer";
import type { FavoritesDrawerHandle } from "../FavoritesDrawer/types";
import type { FavoritesTriggerProps } from "../FavoritesTrigger/FavoritesTrigger";
import { useFavorites } from "./useFavorites/useFavorites";

interface FavoritesPresenter {
  favoriteActions: FavoriteActions;
  trigger: FavoritesTriggerProps;
  drawer: FavoritesDrawerProps;
  notice: ToastMessage | null;
}

export const usePresenter = (
  session: Pick<FavoritesProps, "token" | "onSessionExpired">,
): FavoritesPresenter => {
  const favorites = useFavorites(session);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<FavoritesDrawerHandle>(null);
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    drawer.current?.open();
    setIsOpen(true);
    favorites.refresh();
  };

  const close = () => {
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const count =
    favorites.list.status === "ready" ? favorites.list.shows.length : null;

  return {
    favoriteActions: favorites.favoriteActions,
    trigger: { ref: trigger, count, isOpen, panelId, onOpen: open },
    drawer: { ...favorites, ref: drawer, panelId, onClose: close },
    notice: isOpen ? null : favorites.notice,
  };
};
