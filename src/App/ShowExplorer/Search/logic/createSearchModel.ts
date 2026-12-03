import { computed, observable } from "mobx";

import type { SearchModel } from "../types";
import type { SearchDependencies } from "./searchDependencies";
import { getDisplayedSearch } from "./stores/getDisplayedSearch";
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
  const selectable = computed(() => getSelectableResults(store, token));

  return observable(
    {
      get query() {
        return store.query;
      },
      get isBusy() {
        return getCurrentSearch(store)?.status === "pending";
      },
      get status() {
        return store.search.status;
      },
      get displayed() {
        return getDisplayedSearch(store, token);
      },
      get select(): SearchModel["select"] {
        const shown = selectable.get();

        if (!shown) {
          return undefined;
        }

        return (selection) =>
          changeSearchSelection(dependencies, selection, shown);
      },
      changeQuery: (value: string) => typeQuery(dependencies, value, token),
      retry: () => retrySearch(dependencies, token),
    },
    {},
    { deep: false },
  );
};
