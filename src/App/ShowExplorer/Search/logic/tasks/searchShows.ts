import { getSearchPage, type SearchRequest } from "~/libs/http";

import type { SearchDependencies } from "../utils/searchDependencies";

export const searchShows = async (
  { search, requests }: SearchDependencies,
  request: SearchRequest,
  token: string | undefined,
): Promise<void> => {
  if (request.query !== search.getNormalizedQuery()) {
    return;
  }

  const signal = requests.start();
  search.startSearch(request, token);

  const result = await getSearchPage(request, signal, token);

  if (signal.aborted) {
    return;
  }

  search.setSearchResult({ ...result, request, token });
};
