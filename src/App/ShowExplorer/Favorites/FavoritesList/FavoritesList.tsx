import { observer } from "mobx-react-lite";
import { type RefObject, useCallback } from "react";

import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { FavoriteButton } from "../../components/FavoriteButton/FavoriteButton";
import {
  ShowGrid,
  type ShowGridProps,
} from "../../components/ShowGrid/ShowGrid";
import type { FavoritesModel } from "../../types";
import { FavoritesLoadStatus } from "./FavoritesLoadStatus/FavoritesLoadStatus";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesList.module.css";

interface FavoritesListProps {
  model: Pick<FavoritesModel, "list" | "isFavorite" | "onToggle" | "refresh">;
  getCardVariant: ShowGridProps["getCardVariant"];
  closeButton: RefObject<HTMLButtonElement | null>;
}

export const FavoritesList = observer(
  ({ model, getCardVariant, closeButton }: FavoritesListProps) => {
    const { shows, canRestore, loadStatus, onRetry, toggleFavorite, cardRef } =
      usePresenter(model, closeButton);
    const { isFavorite } = model;
    const renderAction = useCallback<
      NonNullable<ShowGridProps["renderAction"]>
    >(
      (show) => (
        <FavoriteButton
          show={show}
          isFavorite={isFavorite}
          onToggle={toggleFavorite}
        />
      ),
      [isFavorite, toggleFavorite],
    );

    return (
      <div className={styles.body}>
        {loadStatus !== "ready" && (
          <FavoritesLoadStatus loadStatus={loadStatus} onRetry={onRetry} />
        )}
        {shows && shows.length > 0 && (
          <ShowGrid
            label="Избранные сериалы"
            shows={shows}
            getCardVariant={getCardVariant}
            renderAction={renderAction}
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
