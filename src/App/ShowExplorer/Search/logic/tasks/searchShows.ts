import { apiService } from "~/api";
import type { SearchRequest } from "~/api/types";

import { getDisplayedSearch } from "../getDisplayedSearch";
import type { SearchScope } from "../searchScope";

export const searchShows = async (
  scope: SearchScope,
  request: SearchRequest,
  token: string | undefined,
): Promise<void> => {
  const { store, requests } = scope;
  const { query, search } = store;
  if (request.query !== query.trim()) {
    return;
  }

  const signal = requests.start();
  store.setSearch({
    status: "pending",
    request,
    previous: getDisplayedSearch(search, query, token),
  });

  const result = await apiService.getSearchPage(request, signal, token);
  if (signal.aborted) {
    return;
  }

  store.setSearch({ ...result, request, token });
};
