import { useMemo, useState } from "react";

import type { SearchModel } from "../types";
import { createSearchModel } from "./createSearchModel";
import { SearchScope } from "./searchScope";
import { useSyncSearchUrl } from "./useSyncSearchUrl/useSyncSearchUrl";

export const usePresenter = (token: string | undefined): SearchModel => {
  const [scope] = useState(() => new SearchScope());
  useSyncSearchUrl(scope, token);

  return useMemo(() => createSearchModel(scope, token), [scope, token]);
};
