import type { SearchDependencies } from "../searchDependencies";
import { getCurrentSearch } from "../selectors/searchSelectors";
import { searchShows } from "./searchShows";

export const retrySearch = (
  dependencies: SearchDependencies,
  token: string | undefined,
): void => {
  const current = getCurrentSearch(dependencies.store);

  if (current?.status !== "error" || current.token !== token) {
    return;
  }

  void searchShows(dependencies, current.request, token);
};
