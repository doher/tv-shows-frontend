import type { SearchFieldProps } from "../SearchHeader/SearchField/SearchField";
import type { SearchResultsProps } from "../SearchResults/SearchResults";
import { getSearchSelectionActions } from "./getSearchSelectionActions";
import { getDisplayedSearch } from "./selectors/getDisplayedSearch";
import { getPendingSearch } from "./selectors/getPendingSearch";
import { getSelectableResults } from "./selectors/getSelectableResults";
import { searchStore } from "./stores/searchStore";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";
import { useSyncSearchUrl } from "./useSyncSearchUrl/useSyncSearchUrl";

interface SearchPresenter {
  searchField: SearchFieldProps;
  searchResults: Omit<SearchResultsProps, "favoriteActions">;
}

export const usePresenter = (): SearchPresenter => {
  useSyncSearchUrl();

  const { query, search } = searchStore;
  const isBusy = getPendingSearch(search, query) !== null;
  const displayed = getDisplayedSearch(search, query);
  const selectable = getSelectableResults(displayed, query);
  const selectionActions = getSearchSelectionActions(selectable);

  return {
    searchField: { query, isBusy, onQueryChange: typeQuery },
    searchResults: {
      displayed,
      requestStatus: search.status,
      isBusy,
      onRetry: retrySearch,
      ...selectionActions,
    },
  };
};
