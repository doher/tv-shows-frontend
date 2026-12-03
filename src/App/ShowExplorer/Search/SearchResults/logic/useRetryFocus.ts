import { type RefObject, useCallback, useLayoutEffect, useRef } from "react";

import type { SearchState } from "../../types";

interface RetryFocus {
  heading: RefObject<HTMLHeadingElement | null>;
  retryButton: RefObject<HTMLButtonElement | null>;
  retry: () => void;
}

export const useRetryFocus = (
  status: SearchState["status"],
  onRetry: () => void,
): RetryFocus => {
  const heading = useRef<HTMLHeadingElement>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const waitingForRetry = useRef(false);

  useLayoutEffect(() => {
    if (status === "pending") {
      return;
    }

    const shouldRestore =
      waitingForRetry.current &&
      status === "error" &&
      document.activeElement === heading.current;
    waitingForRetry.current = false;

    if (shouldRestore) {
      retryButton.current?.focus();
    }
  }, [status]);

  const retry = useCallback((): void => {
    waitingForRetry.current = document.activeElement === retryButton.current;

    if (waitingForRetry.current) {
      heading.current?.focus({ preventScroll: true });
    }

    onRetry();
  }, [onRetry]);

  return { heading, retryButton, retry };
};
