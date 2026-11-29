import type { SearchOutcome } from "~/api/types";
import { searchRequests } from "../searchRequests";
import { getPendingSearch } from "../selectors/getPendingSearch";
import { searchStore } from "../stores/searchStore";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const typeQuery = (
  value: string,
): Promise<SearchOutcome | null> | undefined => {
  const previousQuery = searchStore.query.trim();
  const query = value.trim();

  if (!query) {
    resetSearch(value);
    return;
  }

  searchStore.setQuery(value);

  if (query === previousQuery) {
    return;
  }

  const { search } = searchStore;
  const pending = getPendingSearch(search, query);

  if (pending) {
    return searchShows(pending.request);
  }

  const isCurrentQuery =
    search.status !== "idle" && search.request.query === query;

  if (isCurrentQuery) {
    searchRequests.cancel();
    return;
  }

  searchRequests.schedule(() => {
    void searchShows({ query, genre: null, page: 1 });
  });
};
