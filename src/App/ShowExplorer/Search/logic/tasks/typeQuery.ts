import { getPendingSearch } from "../getPendingSearch";
import { searchRequests } from "../searchRequests";
import { searchStore } from "../stores/searchStore";
import { resetSearch } from "./resetSearch";
import { searchShows } from "./searchShows";

export const typeQuery = (value: string, token: string | undefined): void => {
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
    void searchShows(pending.request, token);

    return;
  }

  const isCurrentQuery =
    search.status !== "idle" && search.request.query === query;

  if (isCurrentQuery) {
    searchRequests.cancel();
    return;
  }

  searchRequests.schedule(() => {
    void searchShows({ query, genre: null, page: 1 }, token);
  });
};
