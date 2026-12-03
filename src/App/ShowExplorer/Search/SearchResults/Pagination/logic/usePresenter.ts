import {
  type FocusEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";

import type { PaginationProps } from "../Pagination";

interface PaginationPresenter {
  currentPageButton: RefObject<HTMLButtonElement | null>;
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
}

export const usePresenter = (
  page: number,
  pageCount: number,
  select: PaginationProps["select"],
): PaginationPresenter => {
  const currentPageButton = useRef<HTMLButtonElement>(null);
  const focusAfterPageChange = useRef<{
    page: number;
    button: HTMLButtonElement;
  } | null>(null);

  useLayoutEffect(() => {
    const request = focusAfterPageChange.current;
    focusAfterPageChange.current = null;

    const shouldIgnoreFocusRequest = pageCount <= 1 || request?.page !== page;
    if (shouldIgnoreFocusRequest) {
      return;
    }

    const { button } = request;
    const { activeElement, body } = button.ownerDocument;
    const shouldRestoreFocus =
      button.disabled && (activeElement === button || activeElement === body);

    if (shouldRestoreFocus) {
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

  const handlePageClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      const button = event.currentTarget;
      const nextPage = Number(button.value);
      focusAfterPageChange.current =
        button === button.ownerDocument.activeElement
          ? { page: nextPage, button }
          : null;
      select?.({ page: nextPage });
    },
    [select],
  );

  return {
    currentPageButton,
    onPageClick: select ? handlePageClick : undefined,
    handleArrowBlur,
  };
};
