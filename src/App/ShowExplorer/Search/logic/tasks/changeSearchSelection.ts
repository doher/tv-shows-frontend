import type { SearchSelection, SuccessfulSearch } from "../../types";
import { getDisplayedSearch } from "../getDisplayedSearch";
import { getPendingSearch } from "../getPendingSearch";
import { getSelectableResults } from "../getSelectableResults";
import type { SearchScope } from "../searchScope";
import { searchShows } from "./searchShows";

export const changeSearchSelection = (
  scope: SearchScope,
  selection: SearchSelection,
  displayed: SuccessfulSearch,
  token: string | undefined,
): void => {
  const { store, requests } = scope;
  const { search, query } = store;
  const current = getDisplayedSearch(search, query, token);
  const canChangeSelection = displayed === getSelectableResults(current, query);

  if (!canChangeSelection) {
    return;
  }

  const { selectedGenre, page } = displayed.results;
  const nextGenre = "genre" in selection ? selection.genre : selectedGenre;
  const nextPage = "page" in selection ? selection.page : 1;
  const pending = getPendingSearch(search, query)?.request;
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
  void searchShows(scope, request, token);
};
