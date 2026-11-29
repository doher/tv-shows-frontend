import type { CompletedSearch, SearchState } from "../../types";

export const getDisplayedSearch = (
  search: SearchState,
  query: string,
): CompletedSearch | null => {
  const completed = search.status === "pending" ? search.previous : search;
  if (!completed || completed.status === "idle") {
    return null;
  }

  const hasCards =
    completed.status === "success" && completed.results.shows.length > 0;
  const shouldDisplaySearch =
    hasCards || completed.request.query === query.trim();

  return shouldDisplaySearch ? completed : null;
};
