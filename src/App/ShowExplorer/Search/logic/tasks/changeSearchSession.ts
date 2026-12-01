import { getDisplayedSearch } from "../getDisplayedSearch";
import { searchRequests } from "../searchRequests";
import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

export const changeSearchSession = (token: string | undefined): void => {
  searchRequests.cancel();
  const { search, query } = searchStore;
  const currentQuery = query.trim();
  if (!currentQuery) {
    return;
  }

  const hasUnsentQuery =
    search.status === "idle" || search.request.query !== currentQuery;
  if (hasUnsentQuery) {
    void searchShows({ query: currentQuery, genre: null, page: 1 }, token);

    return;
  }

  if (search.status === "pending" || token !== undefined) {
    void searchShows(search.request, token);

    return;
  }

  const displayed = getDisplayedSearch(search, currentQuery, token);
  if (displayed) {
    searchStore.setSearch(displayed);
  }
};
