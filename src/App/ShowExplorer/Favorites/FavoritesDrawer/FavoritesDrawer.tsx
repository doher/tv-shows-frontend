import { memo, type ReactNode, type Ref, type RefObject } from "react";

import { FavoritesHeader } from "./FavoritesHeader/FavoritesHeader";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesDrawerHandle } from "./types";

import styles from "./FavoritesDrawer.module.css";

export interface FavoritesDrawerProps {
  ref: Ref<FavoritesDrawerHandle>;
  panelId: string;
  onClose: () => void;
  renderContent: (
    contentKey: number | null,
    closeButton: RefObject<HTMLButtonElement | null>,
  ) => ReactNode;
}

export const FavoritesDrawer = memo(
  ({ panelId, ref, onClose, renderContent }: FavoritesDrawerProps) => {
    const { dialog, titleId, handleClose, closeButton, contentKey } =
      usePresenter({ ref, onClose });

    return (
      <dialog
        className={styles.drawer}
        ref={dialog}
        id={panelId}
        aria-labelledby={titleId}
        closedby="any"
        onClose={handleClose}
      >
        <FavoritesHeader titleId={titleId} closeButtonRef={closeButton} />
        {renderContent(contentKey, closeButton)}
      </dialog>
    );
  },
);
