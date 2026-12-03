import { useLayoutEffect, useRef, useState } from "react";

import type { SearchRequest } from "~/api/types";

import type { SearchDependencies } from "./searchDependencies";
import { SearchRequests } from "./searchRequests";
import { SearchStore } from "./stores/searchStore";
import { changeSearchSession } from "./tasks/changeSearchSession";
import { resetSearch } from "./tasks/resetSearch";
import { searchShows } from "./tasks/searchShows";

export const useSearchLifecycle = (
  readInitialRequest: () => SearchRequest,
  token: string | undefined,
): SearchDependencies => {
  const [dependencies] = useState(() => ({
    store: new SearchStore(),
    requests: new SearchRequests(),
  }));
  const previousToken = useRef(token);

  useLayoutEffect(() => {
    const initial = readInitialRequest();

    if (initial.query) {
      dependencies.store.setQuery(initial.query);
      void searchShows(dependencies, initial, previousToken.current);
    } else {
      resetSearch(dependencies);
    }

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
