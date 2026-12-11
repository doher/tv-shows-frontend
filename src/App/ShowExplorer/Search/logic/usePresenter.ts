import { useMemo } from "react";

import { useStoreValue } from "~/libs/state";
import { getSessionToken } from "~/stores/sessionStore";

import type { SearchModel } from "../types";
import { createSearchModel } from "./createSearchModel";
import { useSearchLifecycle } from "./hooks/useSearchLifecycle";
import { useSyncSearchUrl } from "./hooks/useSyncSearchUrl";
import { readSearchUrl } from "./searchUrl/readSearchUrl";

export const usePresenter = (): SearchModel => {
  const token = useStoreValue(getSessionToken);
  const dependencies = useSearchLifecycle(readSearchUrl, token);
  useSyncSearchUrl(dependencies.store);

  return useMemo(
    () => createSearchModel(dependencies, token),
    [dependencies, token],
  );
};
