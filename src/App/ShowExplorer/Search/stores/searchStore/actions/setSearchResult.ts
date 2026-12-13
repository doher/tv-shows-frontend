import { createStoreAction } from "~/libs/state";
import type { CompletedSearch } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";

export const setSearchResult = createStoreAction(
  (store: SearchStore, result: CompletedSearch): void => {
    store.setSearch(result);
  },
);
