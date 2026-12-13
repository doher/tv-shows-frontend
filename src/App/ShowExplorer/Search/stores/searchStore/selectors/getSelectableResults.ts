import type { SuccessfulSearch } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";
import { getLastResult } from "./getLastResult";
import { getNormalizedQuery } from "./getNormalizedQuery";

export const getSelectableResults = (
  store: SearchStore,
  token: string | undefined,
): SuccessfulSearch | null => {
  const result = getLastResult(store);

  if (result?.status !== "success" || result.token !== token) {
    return null;
  }

  return result.request.query === getNormalizedQuery(store) ? result : null;
};
