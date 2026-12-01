import { autorun } from "mobx";
import { useLayoutEffect, useRef } from "react";

import { searchStore } from "../stores/searchStore";
import { changeSearchSession } from "../tasks/changeSearchSession";
import { resetSearch } from "../tasks/resetSearch";
import { searchShows } from "../tasks/searchShows";
import { getSearchUrlRequest } from "./getSearchUrlRequest";
import { readSearchUrl } from "./readSearchUrl";
import { replaceSearchUrl } from "./replaceSearchUrl";

export const useSyncSearchUrl = (token: string | undefined): void => {
  const previousToken = useRef(token);

  useLayoutEffect(() => {
    const initial = readSearchUrl();

    if (initial.query) {
      searchStore.setQuery(initial.query);
      void searchShows(initial, previousToken.current);
    } else {
      resetSearch();
    }

    const stopSync = autorun(() => {
      replaceSearchUrl(getSearchUrlRequest(searchStore.search));
    });

    return () => {
      stopSync();
      resetSearch();
    };
  }, []);

  useLayoutEffect(() => {
    if (previousToken.current !== token) {
      previousToken.current = token;
      changeSearchSession(token);
    }
  }, [token]);
};
