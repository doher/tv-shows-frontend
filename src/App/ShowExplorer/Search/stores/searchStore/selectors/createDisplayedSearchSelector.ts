import { createStoreSelector } from "~/libs/state";
import type { CompletedSearch } from "~/ShowExplorer/Search/types";

import type { SearchStore } from "../searchStore";
import { getSearchForSession } from "./getSearchForSession";
import { getVisibleSearch } from "./getVisibleSearch";

export const createDisplayedSearchSelector = (
  store: SearchStore,
  token: string | undefined,
): (() => CompletedSearch | null) =>
  createStoreSelector(
    () => getVisibleSearch(store),
    (shown) => getSearchForSession(shown, token),
  );
