import { type RefObject, useId, useRef, useState } from "react";
import type { FavoritesDrawerHandle } from "../FavoritesDrawer/types";

interface FavoritesPresenter {
  trigger: RefObject<HTMLButtonElement | null>;
  drawer: RefObject<FavoritesDrawerHandle | null>;
  panelId: string;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const usePresenter = (refresh: () => void): FavoritesPresenter => {
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<FavoritesDrawerHandle>(null);
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    drawer.current?.open();
    setIsOpen(true);
    refresh();
  };

  const close = () => {
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  return { trigger, drawer, panelId, isOpen, open, close };
};
