import type { RefObject } from "react";
import { getDisplayedSearch } from "~/App/logic/search/getDisplayedSearch";
import { getPendingSearch } from "~/App/logic/search/getPendingSearch";
import { searchStore } from "~/App/logic/stores/searchStore";
import type { CompletedSearch } from "~/App/types/search";
import type { SearchFeedbackProps } from "../SearchFeedback/SearchFeedback";
import { getSearchFeedback } from "./getSearchFeedback";
import { getSelectableResults } from "./getSelectableResults";
import { changeSearchSelection } from "./tasks/changeSearchSelection";
import { retrySearch } from "./tasks/retrySearch";
import { useRetryFocus } from "./useRetryFocus";

interface SearchResultsPresenter {
  search: CompletedSearch | null;
  heading: RefObject<HTMLHeadingElement | null>;
  isBusy: boolean;
  selectGenre?: (genre: string | null) => void;
  selectPage?: (page: number) => void;
  feedback: SearchFeedbackProps | null;
}

export const usePresenter = (): SearchResultsPresenter => {
  const { search, query } = searchStore;
  const displayed = getDisplayedSearch(search, query);
  const isBusy = getPendingSearch(search, query) !== null;
  const { heading, retryButton, retry } = useRetryFocus(
    search.status,
    retrySearch,
  );
  const onRetry = isBusy ? undefined : retry;
  const feedback = getSearchFeedback(displayed, retryButton, onRetry);
  const selectable = getSelectableResults(search, query);
  const selectGenre = selectable
    ? (genre: string | null) => changeSearchSelection({ genre }, selectable)
    : undefined;
  const selectPage = selectable
    ? (page: number) => changeSearchSelection({ page }, selectable)
    : undefined;

  return {
    search: displayed,
    heading,
    isBusy,
    selectGenre,
    selectPage,
    feedback,
  };
};
