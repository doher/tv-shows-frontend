import { autorun } from "mobx";
import { useLayoutEffect } from "react";

import type { SearchRequest } from "~/libs/http";

import type { SearchState } from "../../types";
import type { SearchStore } from "../stores/searchStore";
import { writeSearchUrl } from "./writeSearchUrl";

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
  useLayoutEffect(() => {
    return autorun(() => {
      const request = getSearchUrlRequest(store.search);
      writeSearchUrl(request);
    });
  }, [store]);
};
