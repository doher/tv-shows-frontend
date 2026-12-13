import type { SearchRequest } from "~/libs/http";
import { createStore, createStoreSelector } from "~/libs/state";

import type {
  CompletedSearch,
  SearchState,
  SuccessfulSearch,
} from "../../types";
import { applySearchSession } from "./actions/applySearchSession";
import { resetSearch } from "./actions/resetSearch";
import { setQuery } from "./actions/setQuery";
import { setSearchResult } from "./actions/setSearchResult";
import { startSearch } from "./actions/startSearch";
import { SearchStore } from "./searchStore";
import { createDisplayedSearchSelector } from "./selectors/createDisplayedSearchSelector";
import { getCurrentSearch } from "./selectors/getCurrentSearch";
import { getNormalizedQuery } from "./selectors/getNormalizedQuery";
import { getQuery } from "./selectors/getQuery";
import { getSearchRequest } from "./selectors/getSearchRequest";
import { getSelectableResults } from "./selectors/getSelectableResults";

export interface SearchOperations {
  readonly getQuery: () => string;
  readonly getNormalizedQuery: () => string;
  readonly getSearchRequest: () => SearchRequest;
  readonly getCurrentSearch: () => Exclude<
    SearchState,
    { status: "idle" }
  > | null;
  readonly getSelectableResults: (
    token: string | undefined,
  ) => SuccessfulSearch | null;
  readonly createDisplayedSearchSelector: (
    token: string | undefined,
  ) => () => CompletedSearch | null;
  readonly setQuery: (query: string) => void;
  readonly resetSearch: (query: string) => void;
  readonly startSearch: (
    request: SearchRequest,
    token: string | undefined,
  ) => void;
  readonly setSearchResult: (result: CompletedSearch) => void;
  readonly applySearchSession: (token: string | undefined) => void;
}

export const createSearchOperations = (): SearchOperations => {
  const store = createStore(new SearchStore(), "reference");

  return {
    getQuery: getQuery.bind(null, store),
    getNormalizedQuery: getNormalizedQuery.bind(null, store),
    getSearchRequest: createStoreSelector(() => store.search, getSearchRequest),
    getCurrentSearch: getCurrentSearch.bind(null, store),
    getSelectableResults: getSelectableResults.bind(null, store),
    createDisplayedSearchSelector: createDisplayedSearchSelector.bind(
      null,
      store,
    ),
    setQuery: setQuery.bind(null, store),
    resetSearch: resetSearch.bind(null, store),
    startSearch: startSearch.bind(null, store),
    setSearchResult: setSearchResult.bind(null, store),
    applySearchSession: applySearchSession.bind(null, store),
  };
};
