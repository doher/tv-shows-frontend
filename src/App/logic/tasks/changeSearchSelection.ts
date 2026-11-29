import type { SuccessfulSearch } from "~/App/types/search";
import type { SearchOutcome } from "~/api/types";
import { getDisplayedSearch } from "../search/getDisplayedSearch";
import { getPendingSearch } from "../search/getPendingSearch";
import { getSelectableResults } from "../search/getSelectableResults";
import { searchRequests } from "../search/searchRequests";
import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

type Selection = { genre: string | null } | { page: number };

export const changeSearchSelection = (
  selection: Selection,
  displayed: SuccessfulSearch,
): Promise<SearchOutcome | null> | undefined => {
  const { search, query } = searchStore;
  const current = getDisplayedSearch(search, query);
  if (displayed !== getSelectableResults(current, query)) {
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

  return searchShows({
    query: displayed.request.query,
    genre: nextGenre,
    page: nextPage,
  });
};
