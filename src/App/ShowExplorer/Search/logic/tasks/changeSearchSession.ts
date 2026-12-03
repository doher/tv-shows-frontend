import { getDisplayedSearch } from "../getDisplayedSearch";
import type { SearchScope } from "../searchScope";
import { searchShows } from "./searchShows";

export const changeSearchSession = (
  scope: SearchScope,
  token: string | undefined,
): void => {
  const { store, requests } = scope;
  requests.cancel();
  const { search, query } = store;
  const currentQuery = query.trim();
  if (!currentQuery) {
    return;
  }

  const hasUnsentQuery =
    search.status === "idle" || search.request.query !== currentQuery;
  if (hasUnsentQuery) {
    void searchShows(
      scope,
      { query: currentQuery, genre: null, page: 1 },
      token,
    );

    return;
  }

  if (search.status === "pending" || token !== undefined) {
    void searchShows(scope, search.request, token);

    return;
  }

  const displayed = getDisplayedSearch(search, currentQuery, token);
  if (displayed) {
    store.setSearch(displayed);
  }
};
