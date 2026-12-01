import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";

import { PageHeader } from "../../components/PageHeader/PageHeader";
import type { FavoriteActions } from "../types";
import { usePresenter } from "./logic/usePresenter";
import { SearchField } from "./SearchField/SearchField";
import { SearchResults } from "./SearchResults/SearchResults";

import styles from "./Search.module.css";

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
        <PageHeader actions={children}>
          <SearchField {...searchField} />
        </PageHeader>
        <SearchResults {...searchResults} favoriteActions={favoriteActions} />
      </div>
    );
  },
);
