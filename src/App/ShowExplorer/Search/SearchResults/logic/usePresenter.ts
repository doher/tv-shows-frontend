import {
  type RefObject,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
} from "react";

import type { SearchOutcome } from "~/libs/http";
import { useStoreValue } from "~/libs/state";

import type { SearchSelection } from "../../types";
import type { SearchResultsProps } from "../SearchResults";

interface SearchResultsPresenter {
  displayed: SearchOutcome | null;
  isBusy: boolean;
  select?: (selection: SearchSelection) => void;
  titleId: string;
  heading: RefObject<HTMLHeadingElement | null>;
  retryButton: RefObject<HTMLButtonElement | null>;
  onRetry?: () => void;
}

export const usePresenter = ({
  getDisplayed,
  isBusy: getBusy,
  getSelectHandler,
  retry: retrySearch,
}: SearchResultsProps["model"]): SearchResultsPresenter => {
  const displayed = useStoreValue(getDisplayed);
  const isBusy = useStoreValue(getBusy);
  const select = useStoreValue(getSelectHandler);
  const titleId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const restoreRetryFocus = useRef(false);

  useLayoutEffect(() => {
    if (isBusy || !restoreRetryFocus.current) {
      return;
    }

    restoreRetryFocus.current = false;
    if (document.activeElement === heading.current) {
      retryButton.current?.focus();
    }
  }, [isBusy]);

  const retry = useCallback((): void => {
    restoreRetryFocus.current = document.activeElement === retryButton.current;
    if (restoreRetryFocus.current) {
      heading.current?.focus({ preventScroll: true });
    }

    retrySearch();
  }, [retrySearch]);

  return {
    displayed,
    isBusy,
    select,
    titleId,
    heading,
    retryButton,
    onRetry: isBusy ? undefined : retry,
  };
};
