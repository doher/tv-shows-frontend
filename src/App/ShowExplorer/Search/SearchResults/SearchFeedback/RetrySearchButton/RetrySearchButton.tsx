import type { Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./RetrySearchButton.module.css";

export interface RetrySearchButtonProps {
  retryButton: Ref<HTMLButtonElement>;
  onRetry?: () => void;
}

export const RetrySearchButton = ({
  retryButton,
  onRetry,
}: RetrySearchButtonProps) => (
  <Button
    className={styles.button}
    ref={retryButton}
    onClick={onRetry}
    aria-disabled={!onRetry}
  >
    Повторить поиск
  </Button>
);
