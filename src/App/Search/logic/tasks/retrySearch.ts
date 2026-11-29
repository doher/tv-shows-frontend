import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

export const retrySearch = (): Promise<void> | undefined => {
  const current = searchStore.search;
  if (current.status !== "error") {
    return;
  }

  return searchShows(current.request);
};
