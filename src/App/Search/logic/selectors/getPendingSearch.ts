import type { PendingSearch, SearchState } from "../../types";

export const getPendingSearch = (
  search: SearchState,
  query: string,
): PendingSearch | null => {
  if (search.status !== "pending") {
    return null;
  }

  return search.request.query === query.trim() ? search : null;
};
