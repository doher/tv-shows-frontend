import { observer } from "mobx-react-lite";

import { Button } from "~/ui-kit/Button/Button";

import type { SearchModel } from "../types";
import { usePresenter } from "./logic/usePresenter";
import { PageNumbers } from "./PageNumbers/PageNumbers";

import styles from "./Pagination.module.css";

export interface PaginationProps {
  model: Pick<SearchModel, "displayed" | "select">;
}

export const Pagination = observer(({ model }: PaginationProps) => {
  const {
    page,
    pageCount,
    currentPageButton,
    onPageClick,
    handleArrowBlur,
    hasPagination,
    canGoBack,
    canGoForward,
    handleArrowClick,
  } = usePresenter(model);

  if (!hasPagination) {
    return null;
  }

  return (
    <nav className={styles.pages} aria-label="Страницы результатов">
      <Button
        aria-label="Назад"
        aria-disabled={!onPageClick || undefined}
        disabled={!canGoBack}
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
        disabled={!canGoForward}
        value={page + 1}
        onBlur={handleArrowBlur}
        onClick={handleArrowClick}
      >
        ›
      </Button>
    </nav>
  );
});
