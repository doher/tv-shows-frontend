import type { RefObject } from "react";
import type { SearchPage } from "~/App/types/search";
import type { PaginationProps } from "../Pagination/Pagination";
import type { SearchFeedbackProps } from "../SearchFeedback/SearchFeedback";
import type { SearchResultsProps } from "../SearchResults";
import { getSearchFeedback } from "./getSearchFeedback";
import { useRetryFocus } from "./useRetryFocus";

interface SearchResultsPresenter {
  heading: RefObject<HTMLHeadingElement | null>;
  matches: SearchPage | null;
  pagination: PaginationProps | null;
  feedback: SearchFeedbackProps | null;
}

export const usePresenter = ({
  displayed,
  requestStatus,
  isBusy,
  onRetry,
  onSelectPage,
}: Pick<
  SearchResultsProps,
  "displayed" | "requestStatus" | "isBusy" | "onRetry" | "onSelectPage"
>): SearchResultsPresenter | null => {
  const { heading, retryButton, retry } = useRetryFocus(requestStatus, onRetry);

  if (!displayed) {
    return null;
  }

  const results = displayed.status === "success" ? displayed.results : null;
  const matches = results && results.resultRange.total > 0 ? results : null;
  const handleRetry = isBusy ? undefined : retry;
  const feedback = getSearchFeedback(displayed, retryButton, handleRetry);
  const pagination = results
    ? { page: results.page, pageCount: results.pageCount, onSelectPage }
    : null;

  return {
    heading,
    matches,
    pagination,
    feedback,
  };
};
