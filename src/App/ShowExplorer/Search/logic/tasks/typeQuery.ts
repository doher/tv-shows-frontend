import { getPendingSearch } from "../getPendingSearch";
import type { SearchScope } from "../searchScope";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const typeQuery = (
  scope: SearchScope,
  value: string,
  token: string | undefined,
): void => {
  const { store, requests } = scope;
  const previousQuery = store.query.trim();
  const query = value.trim();

  if (!query) {
    resetSearch(scope, value);

    return;
  }

  store.setQuery(value);

  if (query === previousQuery) {
    return;
  }

  const { search } = store;
  const pending = getPendingSearch(search, query);

  if (pending) {
    void searchShows(scope, pending.request, token);

    return;
  }

  const isCurrentQuery =
    search.status !== "idle" && search.request.query === query;

  if (isCurrentQuery) {
    requests.cancel();

    return;
  }

  requests.schedule(() => {
    void searchShows(scope, { query, genre: null, page: 1 }, token);
  });
};
