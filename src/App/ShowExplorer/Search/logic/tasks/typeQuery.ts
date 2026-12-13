import type { SearchDependencies } from "../utils/searchDependencies";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const typeQuery = (
  dependencies: SearchDependencies,
  value: string,
  token: string | undefined,
): void => {
  const { search, requests } = dependencies;
  const previousQuery = search.getNormalizedQuery();
  const query = value.trim();

  if (!query) {
    resetSearch(dependencies, value);

    return;
  }

  search.setQuery(value);

  if (query === previousQuery) {
    return;
  }

  const current = search.getCurrentSearch();

  if (current?.status === "pending") {
    void searchShows(dependencies, current.request, token);

    return;
  }

  if (current) {
    requests.cancel();

    return;
  }

  requests.schedule(() => {
    void searchShows(dependencies, { query, genre: null, page: 1 }, token);
  });
};
