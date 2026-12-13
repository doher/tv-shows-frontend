import { type RefObject, useCallback, useId, useRef, useState } from "react";

import { useFavorites } from "~/ShowExplorer/useFavorites";

import type { FavoritesDrawerHandle } from "../FavoritesDrawer/types";

interface FavoritesPresenter {
  isOpen: boolean;
  panelId: string;
  trigger: RefObject<HTMLButtonElement | null>;
  drawer: RefObject<FavoritesDrawerHandle | null>;
  open: () => void;
  close: () => void;
}

export const usePresenter = (): FavoritesPresenter => {
  const { refresh } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<FavoritesDrawerHandle>(null);
  const panelId = useId();

  const open = useCallback((): void => {
    drawer.current?.open();
    setIsOpen(true);
    void refresh();
  }, [refresh]);

  const close = useCallback((): void => {
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  return { isOpen, panelId, trigger, drawer, open, close };
};
