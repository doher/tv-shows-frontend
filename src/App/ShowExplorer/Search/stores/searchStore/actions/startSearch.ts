import type { SearchRequest } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import type { SearchStore } from "../searchStore";
import { getSearchForSession } from "../selectors/getSearchForSession";
import { getVisibleSearch } from "../selectors/getVisibleSearch";

export const startSearch = createStoreAction(
  (
    store: SearchStore,
    request: SearchRequest,
    token: string | undefined,
  ): void => {
    const previous = getSearchForSession(getVisibleSearch(store), token);
    store.setSearch({ status: "pending", request, previous });
  },
);
