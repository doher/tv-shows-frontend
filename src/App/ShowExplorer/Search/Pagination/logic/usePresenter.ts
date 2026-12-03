import {
  type FocusEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
} from "react";

import type { PaginationProps } from "../Pagination";
import { usePaginationFocus } from "./usePaginationFocus";

interface PaginationPresenter {
  page: number;
  pageCount: number;
  currentPageButton: RefObject<HTMLButtonElement | null>;
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
  hasPagination: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  handleArrowClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const usePresenter = ({
  displayed,
  select,
}: PaginationProps["model"]): PaginationPresenter => {
  const results = displayed?.status === "success" ? displayed.results : null;
  const page = results?.page ?? 1;
  const pageCount = results?.pageCount ?? 0;
  const { currentPageButton, handleArrowBlur, rememberArrowFocus } =
    usePaginationFocus(page, pageCount);

  const handlePageClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      const nextPage = Number(event.currentTarget.value);
      select?.({ page: nextPage });
    },
    [select],
  );

  const handleArrowClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      if (!select) {
        return;
      }

      const arrow = event.currentTarget;
      const nextPage = Number(arrow.value);
      rememberArrowFocus(arrow, nextPage);
      select({ page: nextPage });
    },
    [select, rememberArrowFocus],
  );

  return {
    page,
    pageCount,
    currentPageButton,
    onPageClick: select ? handlePageClick : undefined,
    handleArrowBlur,
    hasPagination: pageCount > 1,
    canGoBack: page > 1,
    canGoForward: page < pageCount,
    handleArrowClick,
  };
};
