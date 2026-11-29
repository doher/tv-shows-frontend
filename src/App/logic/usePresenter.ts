import type { FavoritesProps } from "../Favorites/Favorites";
import type { SearchFieldProps } from "../SearchHeader/SearchField/SearchField";
import type { SearchResultsProps } from "../SearchResults/SearchResults";
import { useFavorites } from "./favorites/useFavorites";
import { getDisplayedSearch } from "./search/getDisplayedSearch";
import { getPendingSearch } from "./search/getPendingSearch";
import { getSelectableResults } from "./search/getSelectableResults";
import { useSyncSearchUrl } from "./search/url/useSyncSearchUrl";
import { searchStore } from "./stores/searchStore";
import { changeSearchSelection } from "./tasks/changeSearchSelection";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";

interface AppPresenter {
  favorites: FavoritesProps;
  searchField: SearchFieldProps;
  searchResults: SearchResultsProps;
}

export const usePresenter = (): AppPresenter => {
  useSyncSearchUrl();
  const favorites = useFavorites();
  const { query, search } = searchStore;
  const isBusy = getPendingSearch(search, query) !== null;
  const displayed = getDisplayedSearch(search, query);
  const selectable = getSelectableResults(displayed, query);

  const onSelectGenre = selectable
    ? (genre: string | null) => changeSearchSelection({ genre }, selectable)
    : undefined;
  const onSelectPage = selectable
    ? (page: number) => changeSearchSelection({ page }, selectable)
    : undefined;

  return {
    favorites,
    searchField: {
      query,
      isBusy,
      onQueryChange: typeQuery,
    },
    searchResults: {
      displayed,
      requestStatus: search.status,
      isBusy,
      onRetry: retrySearch,
      onSelectGenre,
      onSelectPage,
      favoriteActions: favorites.favoriteActions,
    },
  };
};
