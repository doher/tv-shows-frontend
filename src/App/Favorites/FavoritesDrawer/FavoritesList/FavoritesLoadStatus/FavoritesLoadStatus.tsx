import type { FavoriteState } from "~/App/types/favorites";
import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";
import styles from "./FavoritesLoadStatus.module.css";

export interface FavoritesLoadStatusProps {
  loadStatus: FavoriteState["status"];
  onRetry: () => void;
}

export const FavoritesLoadStatus = ({
  loadStatus,
  onRetry,
}: FavoritesLoadStatusProps) => {
  if (loadStatus === "loading") {
    return (
      <FeedbackMessage role="status">Загружаем избранное…</FeedbackMessage>
    );
  }

  if (loadStatus !== "error") {
    return null;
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
};
