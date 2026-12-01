import { Button } from "~/ui-kit/Button/Button";

import { usePresenter } from "./logic/usePresenter";
import { PageNumbers } from "./PageNumbers/PageNumbers";

import styles from "./Pagination.module.css";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onSelectPage?: (page: number) => void;
}

export const Pagination = ({
  page,
  pageCount,
  onSelectPage,
}: PaginationProps) => {
  const {
    currentPageButton,
    handleArrowBlur,
    hasPagination,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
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
        onBlur={handleArrowBlur}
        onClick={goBack}
      >
        ‹
      </Button>
      <PageNumbers
        page={page}
        pageCount={pageCount}
        currentPageButton={currentPageButton}
        onSelectPage={onSelectPage}
      />
      <Button
        aria-label="Вперёд"
        aria-disabled={!onSelectPage || undefined}
        disabled={!canGoForward}
        onBlur={handleArrowBlur}
        onClick={goForward}
      >
        ›
      </Button>
    </nav>
  );
};
