import type { SearchRequest } from "~/api/types";

import type { SearchDependencies } from "../searchDependencies";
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

  dependencies.store.setQuery(request.query);
  void searchShows(dependencies, request, token);
};
