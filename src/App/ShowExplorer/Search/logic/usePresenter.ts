import { useMemo } from "react";

import { useStoreValue } from "~/libs/state";
import { getSessionToken } from "~/stores/sessionStore";

import type { SearchModel } from "../types";
import { useSearchLifecycle } from "./hooks/useSearchLifecycle";
import { useSyncSearchUrl } from "./hooks/useSyncSearchUrl";
import { readSearchUrl } from "./searchUrl/readSearchUrl";
import { createSearchModel } from "./utils/createSearchModel";

export const usePresenter = (): SearchModel => {
  const token = useStoreValue(getSessionToken);
  const dependencies = useSearchLifecycle(readSearchUrl, token);
  useSyncSearchUrl(dependencies.search.getSearchRequest);

  return useMemo(
    () => createSearchModel(dependencies, token),
    [dependencies, token],
  );
};
