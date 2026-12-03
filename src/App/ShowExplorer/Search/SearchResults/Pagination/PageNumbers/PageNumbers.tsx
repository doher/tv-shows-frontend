import type { MouseEvent, Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./PageNumbers.module.css";

interface PageNumbersProps {
  page: number;
  pageNumbers: readonly number[];
  currentPageButton: Ref<HTMLButtonElement>;
  onPageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const PageNumbers = ({
  page,
  pageNumbers,
  currentPageButton,
  onPageClick,
}: PageNumbersProps) =>
  pageNumbers.map((number) => {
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
  });
