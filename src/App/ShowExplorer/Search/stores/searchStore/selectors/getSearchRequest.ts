import type { SearchRequest } from "~/libs/http";
import type { SearchState } from "~/ShowExplorer/Search/types";

export const getSearchRequest = (search: SearchState): SearchRequest => {
  if (search.status === "idle") {
    return { query: "", genre: null, page: 1 };
  }

  if (search.status !== "success") {
    return search.request;
  }

  return {
    query: search.request.query,
    genre: search.results.selectedGenre,
    page: search.results.page,
  };
};
