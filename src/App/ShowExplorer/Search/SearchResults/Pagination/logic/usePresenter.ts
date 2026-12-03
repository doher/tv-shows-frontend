import {
  type FocusEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
  useMemo,
} from "react";

import type { PaginationProps } from "../Pagination";
import { usePaginationFocus } from "./usePaginationFocus";

interface PaginationPresenter {
  currentPageButton: RefObject<HTMLButtonElement | null>;
  pageNumbers: readonly number[];
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
  hasPagination: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  handleArrowClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const usePresenter = ({
  page,
  pageCount,
  onSelectPage,
}: PaginationProps): PaginationPresenter => {
  const { currentPageButton, handleArrowBlur, rememberArrowFocus } =
    usePaginationFocus(page, pageCount);

  const pageNumbers = useMemo(
    () => Array.from({ length: pageCount }, (_, index) => index + 1),
    [pageCount],
  );
  const handlePageClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      const nextPage = Number(event.currentTarget.value);
      onSelectPage?.(nextPage);
    },
    [onSelectPage],
  );

  const handleArrowClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      if (!onSelectPage) {
        return;
      }

      const arrow = event.currentTarget;
      const nextPage = Number(arrow.value);
      rememberArrowFocus(arrow, nextPage);
      onSelectPage(nextPage);
    },
    [onSelectPage, rememberArrowFocus],
  );

  return {
    currentPageButton,
    pageNumbers,
    onPageClick: onSelectPage ? handlePageClick : undefined,
    handleArrowBlur,
    hasPagination: pageCount > 1,
    canGoBack: page > 1,
    canGoForward: page < pageCount,
    handleArrowClick,
  };
};
