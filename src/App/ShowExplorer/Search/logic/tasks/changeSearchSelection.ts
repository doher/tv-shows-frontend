import type { SearchSelection, SuccessfulSearch } from "../../types";
import type { SearchDependencies } from "../searchDependencies";
import {
  getCurrentSearch,
  getSelectableResults,
} from "../stores/searchSelectors";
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
  const nextGenre = "genre" in selection ? selection.genre : selectedGenre;
  const nextPage = "page" in selection ? selection.page : 1;
  const current = getCurrentSearch(store);
  const pending = current?.status === "pending" ? current.request : null;
  const isPendingSelection =
    pending?.genre === nextGenre && pending.page === nextPage;

  if (isPendingSelection) {
    return;
  }

  const isDisplayedSelection = nextGenre === selectedGenre && nextPage === page;

  if (isDisplayedSelection) {
    requests.cancel();
    store.setSearch(displayed);

    return;
  }

  const request = {
    query: displayed.request.query,
    genre: nextGenre,
    page: nextPage,
  };
  void searchShows(dependencies, request, displayed.token);
};
