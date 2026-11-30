import type { SearchFieldProps } from "../SearchHeader/SearchField/SearchField";
import type { SearchResultsProps } from "../SearchResults/SearchResults";
import { getDisplayedSearch } from "./getDisplayedSearch";
import { getPendingSearch } from "./getPendingSearch";
import { getSearchSelectionActions } from "./getSearchSelectionActions";
import { getSelectableResults } from "./getSelectableResults";
import { searchStore } from "./stores/searchStore";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";
import { useSyncSearchUrl } from "./useSyncSearchUrl/useSyncSearchUrl";

interface SearchPresenter {
  searchField: SearchFieldProps;
  searchResults: Omit<SearchResultsProps, "favoriteActions">;
}

export const usePresenter = (token: string | undefined): SearchPresenter => {
  useSyncSearchUrl(token);

  const { query, search } = searchStore;
  const isBusy = getPendingSearch(search, query) !== null;
  const displayed = getDisplayedSearch(search, query, token);
  const selectable = getSelectableResults(displayed, query);
  const selectionActions = getSearchSelectionActions(selectable, token);

  return {
    searchField: {
      query,
      isBusy,
      onQueryChange: (value) => typeQuery(value, token),
    },
    searchResults: {
      displayed,
      requestStatus: search.status,
      isBusy,
      onRetry: () => retrySearch(token),
      ...selectionActions,
    },
  };
};
