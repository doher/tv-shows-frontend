import { useCallback } from "react";

import type { SearchFieldProps } from "../SearchField/SearchField";
import type { SearchResultsProps } from "../SearchResults/SearchResults";
import { getDisplayedSearch } from "./getDisplayedSearch";
import { getPendingSearch } from "./getPendingSearch";
import { getSelectableResults } from "./getSelectableResults";
import { searchStore } from "./stores/searchStore";
import { changeSearchSelection } from "./tasks/changeSearchSelection";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";
import { useSyncSearchUrl } from "./useSyncSearchUrl/useSyncSearchUrl";

interface SearchPresenter {
  searchField: SearchFieldProps;
  searchResults: Omit<SearchResultsProps, "renderShows">;
}

export const usePresenter = (token: string | undefined): SearchPresenter => {
  useSyncSearchUrl(token);

  const { query, search } = searchStore;
  const isBusy = getPendingSearch(search, query) !== null;
  const displayed = getDisplayedSearch(search, query, token);
  const selectable = getSelectableResults(displayed, query);
  const onQueryChange = useCallback(
    (value: string): void => typeQuery(value, token),
    [token],
  );
  const onRetry = useCallback((): void => retrySearch(token), [token]);
  const onSelectGenre = useCallback(
    (genre: string | null): void =>
      changeSearchSelection({ genre }, selectable, token),
    [selectable, token],
  );
  const onSelectPage = useCallback(
    (page: number): void => changeSearchSelection({ page }, selectable, token),
    [selectable, token],
  );

  return {
    searchField: {
      query,
      isBusy,
      onQueryChange,
    },
    searchResults: {
      displayed,
      requestStatus: search.status,
      isBusy,
      onRetry,
      onSelectGenre: selectable ? onSelectGenre : undefined,
      onSelectPage: selectable ? onSelectPage : undefined,
    },
  };
};
