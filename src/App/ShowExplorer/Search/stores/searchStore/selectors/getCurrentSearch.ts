import type { SearchState } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";
import { getNormalizedQuery } from "./getNormalizedQuery";

export const getCurrentSearch = (
  store: SearchStore,
): Exclude<SearchState, { status: "idle" }> | null => {
  const search = store.search;

  if (
    search.status === "idle" ||
    search.request.query !== getNormalizedQuery(store)
  ) {
    return null;
  }

  return search;
};
