import { memo, type RefCallback } from "react";

import type { Show } from "~/api/types";

import type { FavoriteActions } from "../../types";
import { ShowCard } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  favoriteActions?: FavoriteActions;
  cardRef?: RefCallback<HTMLLIElement>;
}

export const ShowGrid = memo(function ShowGrid({
  label,
  shows,
  favoriteActions,
  cardRef,
}: ShowGridProps) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {shows.map((show) => (
        <ShowCard
          key={show.id}
          ref={cardRef}
          show={show}
          isFavorite={favoriteActions?.isFavorite(show)}
          onToggle={favoriteActions?.onToggle}
        />
      ))}
    </ul>
  );
});
