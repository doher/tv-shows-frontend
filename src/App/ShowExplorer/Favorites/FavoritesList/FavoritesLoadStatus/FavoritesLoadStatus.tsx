import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import styles from "./FavoritesLoadStatus.module.css";

interface FavoritesLoadStatusProps {
  loadStatus: "loading" | "error";
  onRetry: () => void;
}

export const FavoritesLoadStatus = memo(
  ({ loadStatus, onRetry }: FavoritesLoadStatusProps) => {
    if (loadStatus === "loading") {
      return (
        <FeedbackMessage role="status">Загружаем избранное…</FeedbackMessage>
      );
    }

    return (
      <div className={styles.error}>
        <FeedbackMessage role="alert">
          Не удалось загрузить избранное.
        </FeedbackMessage>
        <Button className="kadr-button-compact" onClick={onRetry}>
          Повторить
        </Button>
      </div>
    );
  },
);
