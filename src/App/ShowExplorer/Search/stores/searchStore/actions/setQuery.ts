import { createStoreAction } from "~/libs/state";

import type { SearchStore } from "../searchStore";

export const setQuery = createStoreAction(
  (store: SearchStore, query: string): void => {
    store.setQuery(query);
  },
);
