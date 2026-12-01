import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";

import { Toast } from "~/ui-kit/Toast/Toast";

import type { FavoriteActions } from "../types";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

import styles from "./Favorites.module.css";

interface FavoritesContent {
  favoriteActions?: FavoriteActions;
  panel: ReactNode;
}

export interface FavoritesProps {
  session: {
    token: string;
    onSessionExpired: () => void;
  } | null;
  children: (content: FavoritesContent) => ReactNode;
}

export const Favorites = observer(({ session, children }: FavoritesProps) => {
  const favorites = usePresenter(session);

  if (!favorites) {
    return children({ panel: null });
  }

  const { favoriteActions, trigger, drawer, notice } = favorites;
  const panel = (
    <div key={session?.token} className={styles.root}>
      <FavoritesTrigger {...trigger} />
      <Toast notice={notice} />
      <FavoritesDrawer {...drawer} />
    </div>
  );

  return children({ favoriteActions, panel });
});
