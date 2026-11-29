import type { SearchResultsProps } from "../SearchResults/SearchResults";
import type { SuccessfulSearch } from "../types";
import { changeSearchSelection } from "./tasks/changeSearchSelection";

type SearchSelectionActions = Pick<
  SearchResultsProps,
  "onSelectGenre" | "onSelectPage"
>;

export const getSearchSelectionActions = (
  selectable: SuccessfulSearch | null,
): SearchSelectionActions => {
  if (!selectable) {
    return {};
  }

  return {
    onSelectGenre: (genre) => changeSearchSelection({ genre }, selectable),
    onSelectPage: (page) => changeSearchSelection({ page }, selectable),
  };
};
