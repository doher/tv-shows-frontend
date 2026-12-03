import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";

import type { SearchSelection } from "../../types";
import { usePresenter } from "./logic/usePresenter";
import { PageNumbers } from "./PageNumbers/PageNumbers";

import styles from "./Pagination.module.css";

export interface PaginationProps {
  page: number;
  pageCount: number;
  select?: (selection: SearchSelection) => void;
}

export const Pagination = memo(
  ({ page, pageCount, select }: PaginationProps) => {
    const {
      currentPageButton,
      onPageClick,
      handleArrowBlur,
      handleArrowClick,
    } = usePresenter(page, pageCount, select);

    if (pageCount <= 1) {
      return null;
    }

    return (
      <nav className={styles.pages} aria-label="Страницы результатов">
        <Button
          aria-label="Назад"
          aria-disabled={!onPageClick || undefined}
          disabled={page <= 1}
          value={page - 1}
          onBlur={handleArrowBlur}
          onClick={handleArrowClick}
        >
          ‹
        </Button>
        <PageNumbers
          page={page}
          pageCount={pageCount}
          currentPageButton={currentPageButton}
          onPageClick={onPageClick}
        />
        <Button
          aria-label="Вперёд"
          aria-disabled={!onPageClick || undefined}
          disabled={page >= pageCount}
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
