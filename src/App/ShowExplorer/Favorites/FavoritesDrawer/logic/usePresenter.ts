import { type RefObject, useId, useRef } from "react";

import type { FavoritesDrawerProps } from "../FavoritesDrawer";
import { useDrawerDialog } from "./hooks/useDrawerDialog";

interface FavoritesDrawerPresenter {
  dialog: RefObject<HTMLDialogElement | null>;
  titleId: string;
  handleClose: () => void;
  closeButton: RefObject<HTMLButtonElement | null>;
  contentKey: number | null;
}

export const usePresenter = ({
  ref,
  onClose,
}: Pick<FavoritesDrawerProps, "ref" | "onClose">): FavoritesDrawerPresenter => {
  const titleId = useId();
  const closeButton = useRef<HTMLButtonElement>(null);
  const { dialog, handleClose, contentKey } = useDrawerDialog(ref, onClose);

  return { dialog, titleId, handleClose, closeButton, contentKey };
};
