import type { ReactNode } from "react";

import type { Show } from "~/api/types";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import type { FavoriteState } from "../../../types";
import { FavoritesLoadStatus } from "./FavoritesLoadStatus/FavoritesLoadStatus";

import styles from "./FavoritesList.module.css";

export interface FavoritesListProps {
  loadStatus: FavoriteState["status"];
  onRetry: () => void;
  shows: readonly Show[] | null;
  canRestore: boolean;
  children: (shows: readonly Show[]) => ReactNode;
}

export const FavoritesList = ({
  shows,
  canRestore,
  loadStatus,
  onRetry,
  children,
}: FavoritesListProps) => (
  <div className={styles.body}>
    {loadStatus !== "ready" && (
      <FavoritesLoadStatus loadStatus={loadStatus} onRetry={onRetry} />
    )}
    {shows && shows.length > 0 && children(shows)}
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
