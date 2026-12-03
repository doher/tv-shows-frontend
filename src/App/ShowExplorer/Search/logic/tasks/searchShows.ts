import { apiService } from "~/api";
import type { SearchRequest } from "~/api/types";

import type { SearchDependencies } from "../searchDependencies";
import { getDisplayedSearch } from "../stores/getDisplayedSearch";
import { getNormalizedQuery } from "../stores/searchSelectors";

export const searchShows = async (
  { store, requests }: SearchDependencies,
  request: SearchRequest,
  token: string | undefined,
): Promise<void> => {
  if (request.query !== getNormalizedQuery(store)) {
    return;
  }

  const signal = requests.start();
  store.setSearch({
    status: "pending",
    request,
    previous: getDisplayedSearch(store, token),
  });

  const result = await apiService.getSearchPage(request, signal, token);

  if (signal.aborted) {
    return;
  }

  store.setSearch({ ...result, request, token });
};
