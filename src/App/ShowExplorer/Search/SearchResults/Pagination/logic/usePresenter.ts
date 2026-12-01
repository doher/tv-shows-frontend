import type { FocusEvent, MouseEvent, RefObject } from "react";

import type { PaginationProps } from "../Pagination";
import { usePaginationFocus } from "./usePaginationFocus";

interface PaginationPresenter {
  currentPageButton: RefObject<HTMLButtonElement | null>;
  handleArrowBlur: (event: FocusEvent<HTMLButtonElement>) => void;
  hasPagination: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  goBack: (event: MouseEvent<HTMLButtonElement>) => void;
  goForward: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const usePresenter = ({
  page,
  pageCount,
  onSelectPage,
}: PaginationProps): PaginationPresenter => {
  const { currentPageButton, handleArrowBlur, rememberArrowFocus } =
    usePaginationFocus(page, pageCount);

  const selectAdjacentPage = (button: HTMLButtonElement, nextPage: number) => {
    if (!onSelectPage) {
      return;
    }

    rememberArrowFocus(button, nextPage);
    onSelectPage(nextPage);
  };

  return {
    currentPageButton,
    handleArrowBlur,
    hasPagination: pageCount > 1,
    canGoBack: page > 1,
    canGoForward: page < pageCount,
    goBack(event) {
      selectAdjacentPage(event.currentTarget, page - 1);
    },
    goForward(event) {
      selectAdjacentPage(event.currentTarget, page + 1);
    },
  };
};
