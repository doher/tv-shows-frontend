import { createStoreSelector } from "~/libs/state";

import type { SearchModel } from "../../types";
import { changeSearchSelection } from "../tasks/changeSearchSelection";
import { retrySearch } from "../tasks/retrySearch";
import { typeQuery } from "../tasks/typeQuery";
import type { SearchDependencies } from "./searchDependencies";

export const createSearchModel = (
  dependencies: SearchDependencies,
  token: string | undefined,
): SearchModel => {
  const { search } = dependencies;

  return {
    getQuery: search.getQuery,
    isBusy: () => search.getCurrentSearch()?.status === "pending",
    getDisplayed: search.createDisplayedSearchSelector(token),
    getSelectHandler: createStoreSelector(
      () => search.getSelectableResults(token),
      (shown) =>
        shown
          ? (selection) => changeSearchSelection(dependencies, selection, shown)
          : undefined,
    ),
    changeQuery: (value) => typeQuery(dependencies, value, token),
    retry: () => retrySearch(dependencies, token),
  };
};
