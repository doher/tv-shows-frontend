import type { FavoriteActions, FavoriteState } from "~/App/types/favorites";
import { Toast } from "~/ui-kit/Toast/Toast";
import type { ToastMessage } from "~/ui-kit/Toast/types";
import styles from "./Favorites.module.css";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

export interface FavoritesProps {
  list: FavoriteState;
  favoriteActions: FavoriteActions;
  notice: ToastMessage | null;
  refresh: () => void;
}

export const Favorites = ({
  list,
  favoriteActions,
  notice,
  refresh,
}: FavoritesProps) => {
  const { trigger, drawer, panelId, isOpen, open, close } =
    usePresenter(refresh);
  const count = list.status === "ready" ? list.shows.length : null;

  return (
    <div className={styles.root}>
      <FavoritesTrigger
        ref={trigger}
        count={count}
        isOpen={isOpen}
        panelId={panelId}
        onOpen={open}
      />
      <Toast notice={isOpen ? null : notice} />
      <FavoritesDrawer
        ref={drawer}
        panelId={panelId}
        onClose={close}
        list={list}
        favoriteActions={favoriteActions}
        notice={notice}
        refresh={refresh}
      />
    </div>
  );
};
