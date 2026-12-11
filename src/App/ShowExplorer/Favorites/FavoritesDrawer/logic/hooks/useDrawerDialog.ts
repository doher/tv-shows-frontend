import {
  type RefObject,
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { FavoritesDrawerProps } from "../../FavoritesDrawer";

const SCROLLBAR_WIDTH = "--favorites-scrollbar-width";

interface DrawerDialog {
  dialog: RefObject<HTMLDialogElement | null>;
  handleClose: () => void;
  contentKey: number | null;
}

export const useDrawerDialog = (
  ref: FavoritesDrawerProps["ref"],
  onClose: () => void,
): DrawerDialog => {
  const dialog = useRef<HTMLDialogElement>(null);
  const openCount = useRef(0);
  const [contentKey, setContentKey] = useState<number | null>(null);

  useLayoutEffect(() => {
    const panel = dialog.current;

    return () => {
      if (panel?.open) {
        panel.close();
      }

      document.documentElement.style.removeProperty(SCROLLBAR_WIDTH);
    };
  }, []);

  const open = useCallback((): void => {
    openCount.current += 1;
    setContentKey(openCount.current);

    const root = document.documentElement;
    const scrollbarWidth = innerWidth - root.clientWidth;
    root.style.setProperty(SCROLLBAR_WIDTH, `${scrollbarWidth}px`);
    dialog.current?.showModal();
  }, []);

  useImperativeHandle(ref, () => ({ open }), [open]);

  const handleClose = useCallback(async (): Promise<void> => {
    const panel = dialog.current;

    if (!panel || panel.open) {
      return;
    }

    const closedOpening = openCount.current;
    document.documentElement.style.removeProperty(SCROLLBAR_WIDTH);
    onClose();
    await Promise.allSettled(
      panel.getAnimations().map((animation) => animation.finished),
    );

    const finishedClosing =
      panel.isConnected && !panel.open && openCount.current === closedOpening;

    if (finishedClosing) {
      setContentKey(null);
    }
  }, [onClose]);

  return { dialog, handleClose, contentKey };
};
