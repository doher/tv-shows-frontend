import type { SearchResultsProps } from "../SearchResults/SearchResults";
import type { SuccessfulSearch } from "../types";
import { changeSearchSelection } from "./tasks/changeSearchSelection";

type SearchSelectionActions = Pick<
  SearchResultsProps,
  "onSelectGenre" | "onSelectPage"
>;

export const getSearchSelectionActions = (
  selectable: SuccessfulSearch | null,
  token: string | undefined,
): SearchSelectionActions => {
  if (!selectable) {
    return {};
  }

  return {
    onSelectGenre: (genre) =>
      changeSearchSelection({ genre }, selectable, token),
    onSelectPage: (page) => changeSearchSelection({ page }, selectable, token),
  };
};
