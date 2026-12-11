import type { SearchSelection, SuccessfulSearch } from "../../types";
import type { SearchDependencies } from "../searchDependencies";
import {
  getCurrentSearch,
  getSelectableResults,
} from "../selectors/searchSelectors";
import { searchShows } from "./searchShows";

export const changeSearchSelection = (
  dependencies: SearchDependencies,
  selection: SearchSelection,
  displayed: SuccessfulSearch,
): void => {
  const { store, requests } = dependencies;

  if (displayed !== getSelectableResults(store, displayed.token)) {
    return;
  }

  const { selectedGenre, page } = displayed.results;
  const request = {
    genre: selectedGenre,
    page: 1,
    ...selection,
    query: displayed.request.query,
  };

  const current = getCurrentSearch(store);
  const pending = current?.status === "pending" ? current.request : null;
  const isPendingSelection =
    pending?.genre === request.genre && pending.page === request.page;

  if (isPendingSelection) {
    return;
  }

  const isDisplayedSelection =
    request.genre === selectedGenre && request.page === page;

  if (isDisplayedSelection) {
    requests.cancel();
    store.setSearch(displayed);

    return;
  }

  void searchShows(dependencies, request, displayed.token);
};
