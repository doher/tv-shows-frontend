import { memo, useCallback } from "react";

import type { Show } from "~/libs/http";

import { Account } from "./Account/Account";
import { ShowGrid } from "./components/ShowGrid/ShowGrid";
import { FavoritesContext } from "./contexts/favoritesContext";
import { Favorites } from "./Favorites/Favorites";
import { usePresenter } from "./logic/usePresenter";
import { Search } from "./Search/Search";
import type { ClearSession } from "./types";

import styles from "./ShowExplorer.module.css";

interface ShowExplorerProps {
  clearSession: ClearSession;
}

export const ShowExplorer = memo(({ clearSession }: ShowExplorerProps) => {
  const { favorites, favoritesKey } = usePresenter(clearSession);

  const renderShows = useCallback(
    (shows: readonly Show[]) => (
      <ShowGrid
        label="Найденные сериалы"
        shows={shows}
        onToggleFavorite={favorites?.onToggle}
      />
    ),
    [favorites],
  );

  return (
    <FavoritesContext value={favorites}>
      <Search renderShows={renderShows}>
        <div className={styles.actions}>
          <Account clearSession={clearSession} />
          {favorites && <Favorites key={favoritesKey} />}
        </div>
      </Search>
    </FavoritesContext>
  );
});
