import type { SuccessfulSearch } from "../../types";
import { getDisplayedSearch } from "../getDisplayedSearch";
import { getPendingSearch } from "../getPendingSearch";
import { getSelectableResults } from "../getSelectableResults";
import { searchRequests } from "../searchRequests";
import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

type Selection = { genre: string | null } | { page: number };

export const changeSearchSelection = (
  selection: Selection,
  displayed: SuccessfulSearch | null,
  token: string | undefined,
): void => {
  const { search, query } = searchStore;
  const current = getDisplayedSearch(search, query, token);
  const canChangeSelection =
    displayed !== null && displayed === getSelectableResults(current, query);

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
    searchRequests.cancel();
    searchStore.setSearch(displayed);

    return;
  }

  const request = {
    query: displayed.request.query,
    genre: nextGenre,
    page: nextPage,
  };
  void searchShows(request, token);
};
