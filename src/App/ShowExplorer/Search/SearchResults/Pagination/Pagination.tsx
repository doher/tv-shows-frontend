import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";

import { usePresenter } from "./logic/usePresenter";
import { PageNumbers } from "./PageNumbers/PageNumbers";

import styles from "./Pagination.module.css";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onSelectPage?: (page: number) => void;
}

export const Pagination = memo(
  ({ page, pageCount, onSelectPage }: PaginationProps) => {
    const {
      currentPageButton,
      pageNumbers,
      onPageClick,
      handleArrowBlur,
      hasPagination,
      canGoBack,
      canGoForward,
      handleArrowClick,
    } = usePresenter({ page, pageCount, onSelectPage });

    if (!hasPagination) {
      return null;
    }

    return (
      <nav className={styles.pages} aria-label="Страницы результатов">
        <Button
          aria-label="Назад"
          aria-disabled={!onSelectPage || undefined}
          disabled={!canGoBack}
          value={page - 1}
          onBlur={handleArrowBlur}
          onClick={handleArrowClick}
        >
          ‹
        </Button>
        <PageNumbers
          page={page}
          pageNumbers={pageNumbers}
          currentPageButton={currentPageButton}
          onPageClick={onPageClick}
        />
        <Button
          aria-label="Вперёд"
          aria-disabled={!onSelectPage || undefined}
          disabled={!canGoForward}
          value={page + 1}
          onBlur={handleArrowBlur}
          onClick={handleArrowClick}
        >
          ›
        </Button>
      </nav>
    );
  },
);
