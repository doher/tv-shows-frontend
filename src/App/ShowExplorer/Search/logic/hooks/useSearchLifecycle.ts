import { useLayoutEffect, useRef, useState } from "react";

import type { SearchRequest } from "~/libs/http";

import { createSearchStore } from "../../stores/searchStore";
import type { SearchDependencies } from "../searchDependencies";
import { SearchRequests } from "../searchRequests";
import { changeSearchSession } from "../tasks/changeSearchSession";
import { restoreSearch } from "../tasks/restoreSearch";

export const useSearchLifecycle = (
  readInitialRequest: () => SearchRequest,
  token: string | undefined,
): SearchDependencies => {
  const [dependencies] = useState(() => ({
    store: createSearchStore(),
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
