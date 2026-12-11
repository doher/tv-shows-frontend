import type { SearchDependencies } from "../searchDependencies";
import { getDisplayedSearch } from "../selectors/getDisplayedSearch";
import {
  getCurrentSearch,
  getNormalizedQuery,
} from "../selectors/searchSelectors";
import { searchShows } from "./searchShows";

export const changeSearchSession = (
  dependencies: SearchDependencies,
  token: string | undefined,
): void => {
  const { store, requests } = dependencies;
  requests.cancel();
  const query = getNormalizedQuery(store);
  const currentSearch = getCurrentSearch(store);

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

  const displayed = getDisplayedSearch(store, token);

  if (displayed) {
    store.setSearch(displayed);
  }
};
