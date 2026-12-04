import { memo, useCallback } from "react";

import type { Show } from "~/libs/http";

import { Account, type AccountProps } from "./Account/Account";
import { FavoriteButton } from "./components/FavoriteButton/FavoriteButton";
import { ShowGrid } from "./components/ShowGrid/ShowGrid";
import { Favorites } from "./Favorites/Favorites";
import { usePresenter } from "./logic/usePresenter";
import { Search, type SearchProps } from "./Search/Search";

import styles from "./ShowExplorer.module.css";

export interface ShowExplorerProps extends AccountProps {
  onSessionExpired: (token: string) => void;
}

export const ShowExplorer = memo(
  ({ session, onLogout, onSessionExpired }: ShowExplorerProps) => {
    const token = session?.token;
    const { favorites, getCardVariant } = usePresenter(token, onSessionExpired);
    const renderFavoriteButton = useCallback(
      (show: Show) =>
        favorites && (
          <FavoriteButton
            show={show}
            isFavorite={favorites.isFavorite}
            onToggle={favorites.onToggle}
          />
        ),
      [favorites],
    );
    const renderShows = useCallback<SearchProps["renderShows"]>(
      (shows) => (
        <ShowGrid
          label="Найденные сериалы"
          shows={shows}
          getCardVariant={getCardVariant}
          renderAction={renderFavoriteButton}
        />
      ),
      [getCardVariant, renderFavoriteButton],
    );

    return (
      <Search token={token} renderShows={renderShows}>
        <div className={styles.actions}>
          <Account session={session} onLogout={onLogout} />
          {favorites && (
            <Favorites
              key={token}
              model={favorites}
              getCardVariant={getCardVariant}
            />
          )}
        </div>
      </Search>
    );
  },
);
