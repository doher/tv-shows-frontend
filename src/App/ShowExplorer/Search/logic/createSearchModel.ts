import { createStoreSelector } from "~/libs/state";

import type { SearchModel } from "../types";
import type { SearchDependencies } from "./searchDependencies";
import {
  getSearchForSession,
  getVisibleSearch,
} from "./stores/getDisplayedSearch";
import {
  getCurrentSearch,
  getSelectableResults,
} from "./stores/searchSelectors";
import { changeSearchSelection } from "./tasks/changeSearchSelection";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";

export const createSearchModel = (
  dependencies: SearchDependencies,
  token: string | undefined,
): SearchModel => {
  const { store } = dependencies;

  return {
    getQuery: () => store.query,
    isBusy: () => getCurrentSearch(store)?.status === "pending",
    getDisplayed: createStoreSelector(
      () => getVisibleSearch(store),
      (shown) => getSearchForSession(shown, token),
    ),
    getSelectHandler: createStoreSelector(
      () => getSelectableResults(store, token),
      (shown) =>
        shown
          ? (selection) => changeSearchSelection(dependencies, selection, shown)
          : undefined,
    ),
    changeQuery: (value) => typeQuery(dependencies, value, token),
    retry: () => retrySearch(dependencies, token),
  };
};
