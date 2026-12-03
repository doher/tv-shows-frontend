import {
  type RefObject,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
} from "react";

interface SearchResultsPresenter {
  titleId: string;
  heading: RefObject<HTMLHeadingElement | null>;
  retryButton: RefObject<HTMLButtonElement | null>;
  onRetry?: () => void;
}

export const usePresenter = (
  isBusy: boolean,
  retrySearch: () => void,
): SearchResultsPresenter => {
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

  return { titleId, heading, retryButton, onRetry: isBusy ? undefined : retry };
};
