import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";

import { PageHeader } from "../../components/PageHeader/PageHeader";
import { usePresenter } from "./logic/usePresenter";
import { SearchField } from "./SearchField/SearchField";
import {
  SearchResults,
  type SearchResultsProps,
} from "./SearchResults/SearchResults";

import styles from "./Search.module.css";

export interface SearchProps {
  token?: string;
  renderShows: SearchResultsProps["renderShows"];
  children: ReactNode;
}

export const Search = observer(
  ({ token, renderShows, children }: SearchProps) => {
    const { searchField, searchResults } = usePresenter(token);

    return (
      <div className={styles.root}>
        <PageHeader actions={children}>
          <SearchField {...searchField} />
        </PageHeader>
        <SearchResults {...searchResults} renderShows={renderShows} />
      </div>
    );
  },
);
