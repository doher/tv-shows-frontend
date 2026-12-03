import {
  type FocusEvent,
  type RefObject,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";

import { shouldRestoreFocus } from "./shouldRestoreFocus";

interface PaginationFocus {
  currentPageButton: RefObject<HTMLButtonElement | null>;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
  rememberArrowFocus: (button: HTMLButtonElement, nextPage: number) => void;
}

export const usePaginationFocus = (
  page: number,
  pageCount: number,
): PaginationFocus => {
  const currentPageButton = useRef<HTMLButtonElement>(null);
  const focusAfterPageChange = useRef<{
    page: number;
    arrow: HTMLButtonElement;
  } | null>(null);

  useLayoutEffect(() => {
    const request = focusAfterPageChange.current;
    focusAfterPageChange.current = null;

    const shouldIgnoreFocusRequest = pageCount <= 1 || request?.page !== page;

    if (shouldIgnoreFocusRequest) {
      return;
    }

    if (shouldRestoreFocus(request.arrow)) {
      currentPageButton.current?.focus();
    }
  }, [page, pageCount]);

  const handleArrowBlur = useCallback(
    (event: FocusEvent<HTMLButtonElement>): void => {
      if (!event.currentTarget.disabled) {
        focusAfterPageChange.current = null;
      }
    },
    [],
  );

  const rememberArrowFocus = useCallback(
    (button: HTMLButtonElement, nextPage: number): void => {
      const isArrowFocused = button === button.ownerDocument.activeElement;

      focusAfterPageChange.current = isArrowFocused
        ? { page: nextPage, arrow: button }
        : null;
    },
    [],
  );

  return { currentPageButton, handleArrowBlur, rememberArrowFocus };
};
