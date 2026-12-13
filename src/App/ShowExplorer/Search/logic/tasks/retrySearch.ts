import type { SearchDependencies } from "../utils/searchDependencies";
import { searchShows } from "./searchShows";

export const retrySearch = (
  dependencies: SearchDependencies,
  token: string | undefined,
): void => {
  const current = dependencies.search.getCurrentSearch();

  if (current?.status !== "error" || current.token !== token) {
    return;
  }

  void searchShows(dependencies, current.request, token);
};
