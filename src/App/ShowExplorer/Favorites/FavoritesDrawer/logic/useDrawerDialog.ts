import {
  type RefObject,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";

import type { FavoritesDrawerProps } from "../FavoritesDrawer";

const SCROLLBAR_WIDTH = "--favorites-scrollbar-width";

interface DrawerDialogOptions
  extends Pick<FavoritesDrawerProps, "ref" | "onClose"> {
  onOpen: () => void;
  onAfterClose: () => void;
}

interface DrawerDialog {
  dialog: RefObject<HTMLDialogElement | null>;
  handleClose: () => void;
}

export const useDrawerDialog = ({
  ref,
  onOpen,
  onAfterClose,
  onClose,
}: DrawerDialogOptions): DrawerDialog => {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const panel = dialog.current;

    return () => {
      if (panel?.open) {
        panel.close();
      }

      document.documentElement.style.removeProperty(SCROLLBAR_WIDTH);
    };
  }, []);

  const open = () => {
    onOpen();

    const root = document.documentElement;
    const scrollbarWidth = innerWidth - root.clientWidth;
    root.style.setProperty(SCROLLBAR_WIDTH, `${scrollbarWidth}px`);
    dialog.current?.showModal();
  };

  useImperativeHandle(ref, () => ({ open }));

  const handleClose = async () => {
    const panel = dialog.current;

    if (!panel || panel.open) {
      return;
    }

    document.documentElement.style.removeProperty(SCROLLBAR_WIDTH);
    onClose();
    await Promise.allSettled(
      panel.getAnimations().map((animation) => animation.finished),
    );

    if (!panel.open && panel.isConnected) {
      onAfterClose();
    }
  };

  return { dialog, handleClose };
};
