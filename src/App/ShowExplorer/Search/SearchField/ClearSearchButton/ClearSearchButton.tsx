import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./ClearSearchButton.module.css";

interface ClearSearchButtonProps {
  onClick: () => void;
}

export const ClearSearchButton = memo(({ onClick }: ClearSearchButtonProps) => (
  <Button
    className={styles.button}
    aria-label="Очистить поиск"
    onClick={onClick}
  >
    <span aria-hidden="true">×</span>
  </Button>
));
