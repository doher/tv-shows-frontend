import type { SearchDependencies } from "../searchDependencies";
import {
  getCurrentSearch,
  getNormalizedQuery,
} from "../selectors/searchSelectors";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const typeQuery = (
  dependencies: SearchDependencies,
  value: string,
  token: string | undefined,
): void => {
  const { store, requests } = dependencies;
  const previousQuery = getNormalizedQuery(store);
  const query = value.trim();

  if (!query) {
    resetSearch(dependencies, value);

    return;
  }

  store.setQuery(value);

  if (query === previousQuery) {
    return;
  }

  const current = getCurrentSearch(store);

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
