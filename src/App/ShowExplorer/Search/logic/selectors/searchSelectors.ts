import type { SearchStore } from "../../stores/searchStore";
import type {
  CompletedSearch,
  SearchState,
  SuccessfulSearch,
} from "../../types";

export const getNormalizedQuery = (store: SearchStore): string =>
  store.query.trim();

export const getCurrentSearch = (
  store: SearchStore,
): Exclude<SearchState, { status: "idle" }> | null => {
  const search = store.search;

  if (
    search.status === "idle" ||
    search.request.query !== getNormalizedQuery(store)
  ) {
    return null;
  }

  return search;
};

export const getLastResult = (store: SearchStore): CompletedSearch | null => {
  const search = store.search;

  if (search.status === "idle") {
    return null;
  }

  return search.status === "pending" ? search.previous : search;
};

export const getSelectableResults = (
  store: SearchStore,
  token: string | undefined,
): SuccessfulSearch | null => {
  const result = getLastResult(store);

  if (result?.status !== "success" || result.token !== token) {
    return null;
  }

  return result.request.query === getNormalizedQuery(store) ? result : null;
};
