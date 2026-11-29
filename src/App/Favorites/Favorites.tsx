import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";
import { Toast } from "~/ui-kit/Toast/Toast";
import styles from "./Favorites.module.css";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";
import type { FavoriteActions } from "./types";

interface FavoritesContent {
  favoriteActions: FavoriteActions;
  panel: ReactNode;
}

export interface FavoritesProps {
  children: (content: FavoritesContent) => ReactNode;
}

export const Favorites = observer(({ children }: FavoritesProps) => {
  const { favoriteActions, trigger, drawer, notice } = usePresenter();
  const panel = (
    <div className={styles.root}>
      <FavoritesTrigger {...trigger} />
      <Toast notice={notice} />
      <FavoritesDrawer {...drawer} />
    </div>
  );

  return children({ favoriteActions, panel });
});
