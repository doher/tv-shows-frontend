import { autorun } from "mobx";
import { useLayoutEffect, useRef } from "react";

import type { SearchScope } from "../searchScope";
import { changeSearchSession } from "../tasks/changeSearchSession";
import { resetSearch } from "../tasks/resetSearch";
import { searchShows } from "../tasks/searchShows";
import { getSearchUrlRequest } from "./getSearchUrlRequest";
import { readSearchUrl } from "./readSearchUrl";
import { replaceSearchUrl } from "./replaceSearchUrl";

export const useSyncSearchUrl = (
  scope: SearchScope,
  token: string | undefined,
): void => {
  const previousToken = useRef(token);

  useLayoutEffect(() => {
    const initial = readSearchUrl();

    if (initial.query) {
      scope.store.setQuery(initial.query);
      void searchShows(scope, initial, previousToken.current);
    } else {
      resetSearch(scope);
    }

    const stopSync = autorun(() => {
      replaceSearchUrl(getSearchUrlRequest(scope.store.search));
    });

    return () => {
      stopSync();
      resetSearch(scope);
    };
  }, [scope]);

  useLayoutEffect(() => {
    if (previousToken.current !== token) {
      previousToken.current = token;
      changeSearchSession(scope, token);
    }
  }, [scope, token]);
};
