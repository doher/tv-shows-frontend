import { computed, observable } from "mobx";

import type { CompletedSearch, SearchModel } from "../types";
import { getDisplayedSearch } from "./getDisplayedSearch";
import { getPendingSearch } from "./getPendingSearch";
import { getSelectableResults } from "./getSelectableResults";
import type { SearchScope } from "./searchScope";
import { changeSearchSelection } from "./tasks/changeSearchSelection";
import { retrySearch } from "./tasks/retrySearch";
import { typeQuery } from "./tasks/typeQuery";

export const createSearchModel = (
  scope: SearchScope,
  token: string | undefined,
): SearchModel => {
  const { store } = scope;
  const query = computed(() => store.query.trim());

  return observable(
    {
      get query() {
        return store.query;
      },
      get isBusy() {
        return getPendingSearch(store.search, query.get()) !== null;
      },
      get status() {
        return store.search.status;
      },
      get displayed(): CompletedSearch | null {
        return getDisplayedSearch(store.search, query.get(), token);
      },
      get select(): SearchModel["select"] {
        const shown = getSelectableResults(this.displayed, query.get());
        if (!shown) {
          return undefined;
        }

        return (selection) =>
          changeSearchSelection(scope, selection, shown, token);
      },
      changeQuery: (value: string) => typeQuery(scope, value, token),
      retry: () => retrySearch(scope, token),
    },
    {},
    { deep: false },
  );
};
