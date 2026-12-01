import type { Ref } from "react";

import { Toast } from "~/ui-kit/Toast/Toast";

import { ShowGrid } from "../../components/ShowGrid/ShowGrid";
import type { FavoritesData } from "../types";
import { FavoritesHeader } from "./FavoritesHeader/FavoritesHeader";
import { FavoritesList } from "./FavoritesList/FavoritesList";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesDrawerHandle } from "./types";

import styles from "./FavoritesDrawer.module.css";

export interface FavoritesDrawerProps extends FavoritesData {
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
    cardRef,
    favoriteActions: cardActions,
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
      <FavoritesList {...favoritesList}>
        {(shows) => (
          <ShowGrid
            label="Избранные сериалы"
            shows={shows}
            favoriteActions={cardActions}
            cardRef={cardRef}
          />
        )}
      </FavoritesList>
      <Toast notice={notice} />
    </dialog>
  );
};
