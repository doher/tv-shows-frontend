import { memo, type RefObject } from "react";

import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { ShowGrid } from "../../components/ShowGrid/ShowGrid";
import { FavoritesLoadStatus } from "./FavoritesLoadStatus/FavoritesLoadStatus";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesList.module.css";

interface FavoritesListProps {
  closeButton: RefObject<HTMLButtonElement | null>;
}

export const FavoritesList = memo(({ closeButton }: FavoritesListProps) => {
  const { shows, canRestore, loadStatus, onRetry, toggleFavorite, cardRef } =
    usePresenter(closeButton);

  return (
    <div className={styles.body}>
      {loadStatus !== "ready" && (
        <FavoritesLoadStatus loadStatus={loadStatus} onRetry={onRetry} />
      )}
      {shows && shows.length > 0 && (
        <ShowGrid
          label="Избранные сериалы"
          shows={shows}
          onToggleFavorite={toggleFavorite}
          cardRef={cardRef}
        />
      )}
      {canRestore && (
        <FeedbackMessage>
          Нажмите на пустую звезду, чтобы вернуть сериал.
        </FeedbackMessage>
      )}
      {shows?.length === 0 && (
        <FeedbackMessage>В избранном пока нет сериалов.</FeedbackMessage>
      )}
    </div>
  );
});
