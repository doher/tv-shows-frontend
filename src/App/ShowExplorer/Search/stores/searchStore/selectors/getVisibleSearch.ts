import type { CompletedSearch } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";
import { getLastResult } from "./getLastResult";
import { getNormalizedQuery } from "./getNormalizedQuery";

export const getVisibleSearch = (
  store: SearchStore,
): CompletedSearch | null => {
  const completed = getLastResult(store);

  if (!completed) {
    return null;
  }

  const hasCards =
    completed.status === "success" && completed.results.shows.length > 0;
  const shouldDisplaySearch =
    hasCards || completed.request.query === getNormalizedQuery(store);

  return shouldDisplaySearch ? completed : null;
};
