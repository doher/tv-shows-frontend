import { Observer, observer } from "mobx-react-lite";
import type { Ref } from "react";

import { Toast } from "~/ui-kit/Toast/Toast";

import { ShowGrid } from "../../components/ShowGrid/ShowGrid";
import type { FavoritesModel } from "../../types";
import { FavoritesHeader } from "./FavoritesHeader/FavoritesHeader";
import { FavoritesList } from "./FavoritesList/FavoritesList";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesDrawerHandle } from "./types";

import styles from "./FavoritesDrawer.module.css";

export interface FavoritesDrawerProps {
  model: FavoritesModel;
  ref: Ref<FavoritesDrawerHandle>;
  panelId: string;
  onClose: () => void;
}

export const FavoritesDrawer = observer(
  ({ panelId, model, ref, onClose }: FavoritesDrawerProps) => {
    const {
      dialog,
      titleId,
      handleClose,
      closeButton,
      cardRef,
      toggleFavorite,
      list: favoritesList,
    } = usePresenter({ model, ref, onClose });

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
              isFavorite={model.isFavorite}
              onToggle={toggleFavorite}
              cardRef={cardRef}
            />
          )}
        </FavoritesList>
        <Observer>{() => <Toast notice={model.notice} />}</Observer>
      </dialog>
    );
  },
);
