import { useFavorites } from "./favorites/useFavorites";
import { getPendingSearch } from "./search/getPendingSearch";
import { useSyncSearchUrl } from "./search/url/useSyncSearchUrl";
import { searchStore } from "./stores/searchStore";
import { typeQuery } from "./tasks/typeQuery";

export const usePresenter = () => {
  useSyncSearchUrl();
  const favorites = useFavorites();
  const { query, search } = searchStore;
  const isBusy = getPendingSearch(search, query) !== null;

  return {
    favorites,
    searchField: {
      query,
      isBusy,
      onQueryChange: typeQuery,
    },
  };
};
