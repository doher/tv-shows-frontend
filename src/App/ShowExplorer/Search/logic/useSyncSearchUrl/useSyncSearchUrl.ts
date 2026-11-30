import { autorun } from "mobx";
import { useLayoutEffect } from "react";
import { searchStore } from "../stores/searchStore";
import { resetSearch } from "../tasks/resetSearch";
import { searchShows } from "../tasks/searchShows";
import { getSearchUrlRequest } from "./getSearchUrlRequest";
import { readSearchUrl } from "./readSearchUrl";
import { replaceSearchUrl } from "./replaceSearchUrl";

export const useSyncSearchUrl = (token: string | undefined): void => {
  useLayoutEffect(() => {
    const initial = readSearchUrl();

    if (initial.query) {
      searchStore.setQuery(initial.query);
      void searchShows(initial, token);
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
  }, [token]);
};
