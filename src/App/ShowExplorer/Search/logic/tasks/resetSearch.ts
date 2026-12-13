import type { SearchDependencies } from "../utils/searchDependencies";

export const resetSearch = (
  { search, requests }: SearchDependencies,
  query: string = "",
): void => {
  requests.cancel();
  search.resetSearch(query);
};
