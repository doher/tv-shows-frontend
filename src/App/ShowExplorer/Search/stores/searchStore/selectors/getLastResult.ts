import type { CompletedSearch } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";

export const getLastResult = (store: SearchStore): CompletedSearch | null => {
  const search = store.search;

  if (search.status === "idle") {
    return null;
  }

  return search.status === "pending" ? search.previous : search;
};
