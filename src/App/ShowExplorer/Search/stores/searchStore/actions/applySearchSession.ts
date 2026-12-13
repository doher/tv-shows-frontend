import { createStoreAction } from "~/libs/state";

import type { SearchStore } from "../searchStore";
import { getSearchForSession } from "../selectors/getSearchForSession";
import { getVisibleSearch } from "../selectors/getVisibleSearch";

export const applySearchSession = createStoreAction(
  (store: SearchStore, token: string | undefined): void => {
    const displayed = getSearchForSession(getVisibleSearch(store), token);

    if (displayed) {
      store.setSearch(displayed);
    }
  },
);
