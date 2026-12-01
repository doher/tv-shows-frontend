import { apiService } from "~/api";
import type { SearchRequest } from "~/api/types";

import { getDisplayedSearch } from "../getDisplayedSearch";
import { searchRequests } from "../searchRequests";
import { searchStore } from "../stores/searchStore";

export const searchShows = async (
  request: SearchRequest,
  token: string | undefined,
): Promise<void> => {
  const { query, search } = searchStore;
  if (request.query !== query.trim()) {
    return;
  }

  const signal = searchRequests.start();
  searchStore.setSearch({
    status: "pending",
    request,
    previous: getDisplayedSearch(search, query, token),
  });

  const result = await apiService.getSearchPage(request, signal, token);
  if (signal.aborted) {
    return;
  }

  searchStore.setSearch({ ...result, request, token });
};
