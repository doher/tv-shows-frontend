import { getSearchPage, type SearchRequest } from "~/libs/http";

import type { SearchDependencies } from "../searchDependencies";
import { getDisplayedSearch } from "../selectors/getDisplayedSearch";
import { getNormalizedQuery } from "../selectors/searchSelectors";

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

  const result = await getSearchPage(request, signal, token);

  if (signal.aborted) {
    return;
  }

  store.setSearch({ ...result, request, token });
};
