import {
  type FocusEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
} from "react";

import type { PaginationProps } from "../Pagination";
import { usePaginationFocus } from "./usePaginationFocus";

interface PaginationPresenter {
  currentPageButton: RefObject<HTMLButtonElement | null>;
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
  handleArrowClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const usePresenter = (
  page: number,
  pageCount: number,
  select: PaginationProps["select"],
): PaginationPresenter => {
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
    currentPageButton,
    onPageClick: select ? handlePageClick : undefined,
    handleArrowBlur,
    handleArrowClick,
  };
};
