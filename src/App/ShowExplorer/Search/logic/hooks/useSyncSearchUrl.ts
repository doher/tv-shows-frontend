import { useLayoutEffect } from "react";

import type { SearchRequest } from "~/libs/http";
import { watchStoreValue } from "~/libs/state";

import type { SearchStore } from "../../stores/searchStore";
import type { SearchState } from "../../types";
import { writeSearchUrl } from "../searchUrl/writeSearchUrl";

const getSearchUrlRequest = (search: SearchState): SearchRequest => {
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

export const useSyncSearchUrl = (store: SearchStore): void => {
  useLayoutEffect(
    () =>
      watchStoreValue(
        () => store.search,
        (search) => writeSearchUrl(getSearchUrlRequest(search)),
      ),
    [store],
  );
};
