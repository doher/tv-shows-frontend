import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";
import type { FavoriteActions } from "~/App/Favorites/types";
import { usePresenter } from "./logic/usePresenter";
import styles from "./Search.module.css";
import { SearchHeader } from "./SearchHeader/SearchHeader";
import { SearchResults } from "./SearchResults/SearchResults";

export interface SearchProps {
  favoriteActions: FavoriteActions;
  children: ReactNode;
}

export const Search = observer(({ favoriteActions, children }: SearchProps) => {
  const { searchField, searchResults } = usePresenter();

  return (
    <div className={styles.root}>
      <SearchHeader searchField={searchField}>{children}</SearchHeader>
      <SearchResults {...searchResults} favoriteActions={favoriteActions} />
    </div>
  );
});
