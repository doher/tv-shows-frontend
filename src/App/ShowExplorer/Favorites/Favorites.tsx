import { Observer } from "mobx-react-lite";

import { Toast } from "~/ui-kit/Toast/Toast";

import type { FavoritesModel } from "../types";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

import styles from "./Favorites.module.css";

interface FavoritesProps {
  model: FavoritesModel;
}

export const Favorites = ({ model }: FavoritesProps) => {
  const { isOpen, panelId, trigger, drawer, open, close } = usePresenter(model);

  return (
    <div className={styles.root}>
      <FavoritesTrigger
        ref={trigger}
        model={model}
        isOpen={isOpen}
        panelId={panelId}
        onOpen={open}
      />
      <Observer>
        {() => <Toast notice={isOpen ? null : model.notice} />}
      </Observer>
      <FavoritesDrawer
        ref={drawer}
        model={model}
        panelId={panelId}
        onClose={close}
      />
    </div>
  );
};
