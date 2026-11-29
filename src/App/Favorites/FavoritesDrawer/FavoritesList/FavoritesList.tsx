import type { RefCallback } from "react";
import { ShowGrid } from "~/App/components/ShowGrid/ShowGrid";
import type { FavoriteActions } from "~/App/types/favorites";
import type { Show } from "~/App/types/show";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";
import styles from "./FavoritesList.module.css";
import {
  FavoritesLoadStatus,
  type FavoritesLoadStatusProps,
} from "./FavoritesLoadStatus/FavoritesLoadStatus";

export interface FavoritesListProps extends FavoritesLoadStatusProps {
  shows: readonly Show[] | null;
  canRestore: boolean;
  favoriteActions: FavoriteActions;
  cardRef: RefCallback<HTMLLIElement>;
}

export const FavoritesList = ({
  shows,
  canRestore,
  favoriteActions,
  cardRef,
  ...loadStatusProps
}: FavoritesListProps) => (
  <div className={styles.body}>
    <FavoritesLoadStatus {...loadStatusProps} />
    {shows && shows.length > 0 && (
      <ShowGrid
        label="Избранные сериалы"
        shows={shows}
        favoriteActions={favoriteActions}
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
