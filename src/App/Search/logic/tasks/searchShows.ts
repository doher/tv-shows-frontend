import { apiService } from "~/api";
import type { SearchOutcome, SearchRequest } from "~/api/types";
import { searchRequests } from "../searchRequests";
import { getDisplayedSearch } from "../selectors/getDisplayedSearch";
import { searchStore } from "../stores/searchStore";

export const searchShows = async (
  request: SearchRequest,
): Promise<SearchOutcome | null> => {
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
