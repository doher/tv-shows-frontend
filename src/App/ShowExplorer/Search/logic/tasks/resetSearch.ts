import { createStoreAction } from "~/libs/state";

import type { SearchDependencies } from "../searchDependencies";

export const resetSearch = createStoreAction(
  ({ store, requests }: SearchDependencies, query: string = ""): void => {
    requests.cancel();
    store.setQuery(query);
    store.setSearch({ status: "idle" });
  },
);
