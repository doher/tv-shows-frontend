import { runInAction } from "mobx";

import type { SearchDependencies } from "../searchDependencies";

export const resetSearch = (
  { store, requests }: SearchDependencies,
  query = "",
): void => {
  requests.cancel();
  runInAction(() => {
    store.setQuery(query);
    store.setSearch({ status: "idle" });
  });
};
