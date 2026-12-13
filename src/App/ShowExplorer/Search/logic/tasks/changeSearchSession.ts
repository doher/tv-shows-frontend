import type { SearchDependencies } from "../utils/searchDependencies";
import { searchShows } from "./searchShows";

export const changeSearchSession = (
  dependencies: SearchDependencies,
  token: string | undefined,
): void => {
  const { search, requests } = dependencies;
  requests.cancel();
  const query = search.getNormalizedQuery();
  const currentSearch = search.getCurrentSearch();

  if (!query) {
    return;
  }

  const needsFreshResults =
    !currentSearch || currentSearch.status === "pending" || token !== undefined;

  if (needsFreshResults) {
    const request = currentSearch?.request ?? { query, genre: null, page: 1 };
    void searchShows(dependencies, request, token);

    return;
  }

  search.applySearchSession(token);
};
