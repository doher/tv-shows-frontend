import type { SearchSelection, SuccessfulSearch } from "../../types";
import type { SearchDependencies } from "../utils/searchDependencies";
import { searchShows } from "./searchShows";

export const changeSearchSelection = (
  dependencies: SearchDependencies,
  selection: SearchSelection,
  displayed: SuccessfulSearch,
): void => {
  const { search, requests } = dependencies;

  if (displayed !== search.getSelectableResults(displayed.token)) {
    return;
  }

  const { selectedGenre, page } = displayed.results;
  const request = {
    genre: selectedGenre,
    page: 1,
    ...selection,
    query: displayed.request.query,
  };

  const current = search.getCurrentSearch();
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
    search.setSearchResult(displayed);

    return;
  }

  void searchShows(dependencies, request, displayed.token);
};
