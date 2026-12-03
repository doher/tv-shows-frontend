import { type RefObject, useId } from "react";

import type { SearchPage } from "~/api/types";

import type { SearchResultsProps } from "../SearchResults";
import { getSearchFeedback } from "./getSearchFeedback";
import { useRetryFocus } from "./useRetryFocus";

interface SearchResultsPresenter {
  titleId: string;
  rangeLabel: string | null;
  isBusy: boolean;
  heading: RefObject<HTMLHeadingElement | null>;
  matches: SearchPage | null;
  select: SearchResultsProps["model"]["select"];
  retryButton: RefObject<HTMLButtonElement | null>;
  onRetry?: () => void;
  feedback: ReturnType<typeof getSearchFeedback>;
}

export const usePresenter = (
  model: SearchResultsProps["model"],
): SearchResultsPresenter | null => {
  const { displayed, status, isBusy, retry: retrySearch } = model;
  const titleId = useId();
  const { heading, retryButton, retry } = useRetryFocus(status, retrySearch);

  if (!displayed) {
    return null;
  }

  const results = displayed.status === "success" ? displayed.results : null;
  const matches = results && results.resultRange.total > 0 ? results : null;
  const range = matches?.resultRange;
  const rangeLabel = range
    ? `${range.first}–${range.last} из ${range.total}`
    : null;
  const feedback = getSearchFeedback(displayed);

  return {
    titleId,
    rangeLabel,
    isBusy,
    heading,
    retryButton,
    onRetry: isBusy ? undefined : retry,
    matches,
    select: matches ? model.select : undefined,
    feedback,
  };
};
