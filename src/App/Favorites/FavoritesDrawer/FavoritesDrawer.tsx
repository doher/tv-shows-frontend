import type { Ref } from "react";
import { Toast } from "~/ui-kit/Toast/Toast";
import type { FavoritesProps } from "../Favorites";
import styles from "./FavoritesDrawer.module.css";
import { FavoritesHeader } from "./FavoritesHeader/FavoritesHeader";
import { FavoritesList } from "./FavoritesList/FavoritesList";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesDrawerHandle } from "./types";

export interface FavoritesDrawerProps extends FavoritesProps {
  ref: Ref<FavoritesDrawerHandle>;
  panelId: string;
  onClose: () => void;
}

export const FavoritesDrawer = ({
  panelId,
  notice,
  list,
  favoriteActions,
  refresh,
  ref,
  onClose,
}: FavoritesDrawerProps) => {
  const {
    dialog,
    titleId,
    handleClose,
    closeButton,
    list: favoritesList,
  } = usePresenter({ list, favoriteActions, refresh, ref, onClose });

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
      <FavoritesList {...favoritesList} />
      <Toast notice={notice} />
    </dialog>
  );
};
