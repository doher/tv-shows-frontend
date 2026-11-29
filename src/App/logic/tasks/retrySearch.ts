import type { SearchOutcome } from "~/App/types/search";
import { searchStore } from "../stores/searchStore";
import { searchShows } from "./searchShows";

export const retrySearch = (): Promise<SearchOutcome | null> | undefined => {
  const current = searchStore.search;
  if (current.status !== "error") {
    return;
  }

  return searchShows(current.request);
};
