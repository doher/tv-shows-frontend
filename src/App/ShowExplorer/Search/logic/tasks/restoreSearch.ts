import type { SearchRequest } from "~/libs/http";

import type { SearchDependencies } from "../utils/searchDependencies";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const restoreSearch = (
  dependencies: SearchDependencies,
  request: SearchRequest,
  token: string | undefined,
): void => {
  if (!request.query) {
    resetSearch(dependencies);

    return;
  }

  dependencies.search.setQuery(request.query);
  void searchShows(dependencies, request, token);
};
