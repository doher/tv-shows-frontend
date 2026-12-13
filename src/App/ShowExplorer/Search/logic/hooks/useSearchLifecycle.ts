import { useLayoutEffect, useRef, useState } from "react";

import type { SearchRequest } from "~/libs/http";

import { createSearchOperations } from "../../stores/searchStore";
import { changeSearchSession } from "../tasks/changeSearchSession";
import { restoreSearch } from "../tasks/restoreSearch";
import type { SearchDependencies } from "../utils/searchDependencies";
import { SearchRequests } from "../utils/searchRequests";

export const useSearchLifecycle = (
  readInitialRequest: () => SearchRequest,
  token: string | undefined,
): SearchDependencies => {
  const [dependencies] = useState(() => ({
    search: createSearchOperations(),
    requests: new SearchRequests(),
  }));
  const previousToken = useRef(token);

  useLayoutEffect(() => {
    const initial = readInitialRequest();
    restoreSearch(dependencies, initial, previousToken.current);

    return () => dependencies.requests.cancel();
  }, [dependencies, readInitialRequest]);

  useLayoutEffect(() => {
    if (previousToken.current !== token) {
      previousToken.current = token;
      changeSearchSession(dependencies, token);
    }
  }, [dependencies, token]);

  return dependencies;
};
