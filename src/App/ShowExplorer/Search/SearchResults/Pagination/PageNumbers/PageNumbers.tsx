import { type MouseEvent, memo, type Ref, useMemo } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./PageNumbers.module.css";

interface PageNumbersProps {
  page: number;
  pageCount: number;
  currentPageButton: Ref<HTMLButtonElement>;
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const PageNumbers = memo(
  ({ page, pageCount, currentPageButton, onPageClick }: PageNumbersProps) =>
    useMemo(
      () =>
        Array.from({ length: pageCount }, (_, index) => {
          const number = index + 1;
          const isCurrent = number === page;

          return (
            <Button
              key={number}
              className={styles.number}
              ref={isCurrent ? currentPageButton : undefined}
              aria-label={`Страница ${number}`}
              aria-disabled={!onPageClick || undefined}
              aria-current={isCurrent ? "page" : undefined}
              value={number}
              onClick={onPageClick}
            >
              {number}
            </Button>
          );
        }),
      [page, pageCount, currentPageButton, onPageClick],
    ),
);
