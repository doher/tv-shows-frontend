import { apiService } from "~/api";
import type { SearchRequest } from "~/api/types";
import { getDisplayedSearch } from "../search/getDisplayedSearch";
import { searchRequests } from "../search/searchRequests";
import { searchStore } from "../stores/searchStore";

export const searchShows = async (request: SearchRequest) => {
  const { query, search } = searchStore;
  if (request.query !== query.trim()) {
    return null;
  }

  const signal = searchRequests.start();
  searchStore.setSearch({
    status: "pending",
    request,
    previous: getDisplayedSearch(search, query),
  });

  const result = await apiService.getSearchPage(request, signal);
  if (signal.aborted) {
    return null;
  }

  searchStore.setSearch({ ...result, request });
  return result;
};
