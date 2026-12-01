import type { Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./PageNumbers.module.css";

interface PageNumbersProps {
  page: number;
  pageCount: number;
  currentPageButton: Ref<HTMLButtonElement>;
  onSelectPage?: (page: number) => void;
}

export const PageNumbers = ({
  page,
  pageCount,
  currentPageButton,
  onSelectPage,
}: PageNumbersProps) =>
  Array.from({ length: pageCount }, (_, index) => {
    const number = index + 1;
    const isCurrent = number === page;

    return (
      <Button
        key={number}
        className={styles.number}
        ref={isCurrent ? currentPageButton : undefined}
        aria-label={`Страница ${number}`}
        aria-disabled={!onSelectPage || undefined}
        aria-current={isCurrent ? "page" : undefined}
        onClick={onSelectPage ? () => onSelectPage(number) : undefined}
      >
        {number}
      </Button>
    );
  });
