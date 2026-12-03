import { runInAction } from "mobx";

import type { SearchScope } from "../searchScope";

export const resetSearch = (
  { store, requests }: SearchScope,
  query = "",
): void => {
  requests.cancel();
  runInAction(() => {
    store.setQuery(query);
    store.setSearch({ status: "idle" });
  });
};
