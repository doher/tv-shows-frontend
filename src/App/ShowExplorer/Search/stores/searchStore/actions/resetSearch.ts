import { createStoreAction } from "~/libs/state";

import type { SearchStore } from "../searchStore";

export const resetSearch = createStoreAction(
  (store: SearchStore, query: string): void => {
    store.setQuery(query);
    store.setSearch({ status: "idle" });
  },
);
