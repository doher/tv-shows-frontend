import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

export const retrySearch = (token: string | undefined): void => {
  const current = searchStore.search;
  if (current.status !== "error") {
    return;
  }

  void searchShows(current.request, token);
};
