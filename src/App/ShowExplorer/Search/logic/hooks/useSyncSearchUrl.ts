import { useLayoutEffect } from "react";

import type { SearchRequest } from "~/libs/http";
import { watchStoreValue } from "~/libs/state";

import { writeSearchUrl } from "../searchUrl/writeSearchUrl";

export const useSyncSearchUrl = (
  getSearchRequest: () => SearchRequest,
): void => {
  useLayoutEffect(
    () => watchStoreValue(getSearchRequest, writeSearchUrl),
    [getSearchRequest],
  );
};
