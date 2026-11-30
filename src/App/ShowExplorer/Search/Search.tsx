import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";
import type { FavoriteActions } from "../types";
import { usePresenter } from "./logic/usePresenter";
import styles from "./Search.module.css";
import { SearchHeader } from "./SearchHeader/SearchHeader";
import { SearchResults } from "./SearchResults/SearchResults";

export interface SearchProps {
  token?: string;
  favoriteActions?: FavoriteActions;
  children: ReactNode;
}

export const Search = observer(
  ({ token, favoriteActions, children }: SearchProps) => {
    const { searchField, searchResults } = usePresenter(token);

    return (
      <div className={styles.root}>
        <SearchHeader searchField={searchField}>{children}</SearchHeader>
        <SearchResults {...searchResults} favoriteActions={favoriteActions} />
      </div>
    );
  },
);
