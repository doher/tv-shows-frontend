import type { SearchScope } from "../searchScope";
import { searchShows } from "./searchShows";

export const retrySearch = (
  scope: SearchScope,
  token: string | undefined,
): void => {
  const current = scope.store.search;
  if (current.status !== "error") {
    return;
  }

  void searchShows(scope, current.request, token);
};
