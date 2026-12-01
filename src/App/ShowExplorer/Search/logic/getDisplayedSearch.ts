import type { CompletedSearch, SearchState } from "../types";

export const getDisplayedSearch = (
  search: SearchState,
  query: string,
  token: string | undefined,
): CompletedSearch | null => {
  const completed = search.status === "pending" ? search.previous : search;

  if (!completed || completed.status === "idle") {
    return null;
  }

  const hasCards =
    completed.status === "success" && completed.results.shows.length > 0;
  const shouldDisplaySearch =
    hasCards || completed.request.query === query.trim();

  if (!shouldDisplaySearch) {
    return null;
  }

  if (completed.token === token) {
    return completed;
  }

  if (completed.status === "error") {
    return { ...completed, token };
  }

  const shows = completed.results.shows.map((show) =>
    show.isFavorite ? { ...show, isFavorite: false } : show,
  );

  return { ...completed, token, results: { ...completed.results, shows } };
};
