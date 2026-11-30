import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";
import { Toast } from "~/ui-kit/Toast/Toast";
import type { FavoriteActions } from "../types";
import styles from "./Favorites.module.css";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

interface FavoritesContent {
  favoriteActions: FavoriteActions;
  panel: ReactNode;
}

export interface FavoritesProps {
  token: string;
  onSessionExpired: () => void;
  children: (content: FavoritesContent) => ReactNode;
}

export const Favorites = observer(
  ({ children, ...session }: FavoritesProps) => {
    const { favoriteActions, trigger, drawer, notice } = usePresenter(session);
    const panel = (
      <div className={styles.root}>
        <FavoritesTrigger {...trigger} />
        <Toast notice={notice} />
        <FavoritesDrawer {...drawer} />
      </div>
    );

    return children({ favoriteActions, panel });
  },
);
