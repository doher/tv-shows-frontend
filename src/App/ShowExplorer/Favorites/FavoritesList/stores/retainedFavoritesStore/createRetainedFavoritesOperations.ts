import type { Show } from "~/libs/http";
import { createStore } from "~/libs/state";

import { retainShow } from "./actions/retainShow";
import { RetainedFavoritesStore } from "./retainedFavoritesStore";
import { getRetainedShows } from "./selectors/getRetainedShows";

interface RetainedFavoritesOperations {
  readonly getRetainedShows: () => ReadonlyMap<number, Show>;
  readonly retainShow: (show: Show) => void;
}

export const createRetainedFavoritesOperations =
  (): RetainedFavoritesOperations => {
    const store = createStore(new RetainedFavoritesStore(), "reference");

    return {
      getRetainedShows: getRetainedShows.bind(null, store),
      retainShow: retainShow.bind(null, store),
    };
  };
