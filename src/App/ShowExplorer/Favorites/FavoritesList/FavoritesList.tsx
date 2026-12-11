import { memo, type RefObject } from "react";

import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { ShowGrid } from "../../components/ShowGrid/ShowGrid";
import type { FavoritesModel } from "../../types";
import { FavoritesLoadStatus } from "./FavoritesLoadStatus/FavoritesLoadStatus";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesList.module.css";

interface FavoritesListProps {
  model: Pick<
    FavoritesModel,
    "getList" | "isFavorite" | "onToggle" | "refresh"
  >;
  closeButton: RefObject<HTMLButtonElement | null>;
}

export const FavoritesList = memo(
  ({ model, closeButton }: FavoritesListProps) => {
    const {
      shows,
      canRestore,
      loadStatus,
      onRetry,
      favoriteControls,
      cardRef,
    } = usePresenter(model, closeButton);

    return (
      <div className={styles.body}>
        {loadStatus !== "ready" && (
          <FavoritesLoadStatus loadStatus={loadStatus} onRetry={onRetry} />
        )}
        {shows && shows.length > 0 && (
          <ShowGrid
            label="Избранные сериалы"
            shows={shows}
            favoriteControls={favoriteControls}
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
  },
);
