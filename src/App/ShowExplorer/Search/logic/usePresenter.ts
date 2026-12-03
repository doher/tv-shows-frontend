import { useMemo } from "react";

import type { SearchModel } from "../types";
import { createSearchModel } from "./createSearchModel";
import { readSearchUrl } from "./searchUrl/readSearchUrl";
import { useSyncSearchUrl } from "./searchUrl/useSyncSearchUrl";
import { useSearchLifecycle } from "./useSearchLifecycle";

export const usePresenter = (token: string | undefined): SearchModel => {
  const dependencies = useSearchLifecycle(readSearchUrl, token);
  useSyncSearchUrl(dependencies.store);

  return useMemo(
    () => createSearchModel(dependencies, token),
    [dependencies, token],
  );
};
