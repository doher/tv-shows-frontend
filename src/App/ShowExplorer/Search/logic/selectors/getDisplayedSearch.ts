import type { SearchStore } from "../../stores/searchStore";
import type { CompletedSearch } from "../../types";
import { getLastResult, getNormalizedQuery } from "./searchSelectors";

export const getVisibleSearch = (
  store: SearchStore,
): CompletedSearch | null => {
  const completed = getLastResult(store);

  if (!completed) {
    return null;
  }

  const hasCards =
    completed.status === "success" && completed.results.shows.length > 0;
  const shouldDisplaySearch =
    hasCards || completed.request.query === getNormalizedQuery(store);

  return shouldDisplaySearch ? completed : null;
};

export const getSearchForSession = (
  completed: CompletedSearch | null,
  token: string | undefined,
): CompletedSearch | null => {
  if (!completed || completed.token === token) {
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

export const getDisplayedSearch = (
  store: SearchStore,
  token: string | undefined,
): CompletedSearch | null =>
  getSearchForSession(getVisibleSearch(store), token);
