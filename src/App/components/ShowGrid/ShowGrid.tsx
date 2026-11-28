import type { RefCallback } from "react";
import type { FavoriteActions } from "~/App/types/favorites";
import type { Show } from "~/App/types/show";
import { ShowCard } from "./ShowCard/ShowCard";
import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  favoriteActions: FavoriteActions;
  cardRef?: RefCallback<HTMLLIElement>;
}

export const ShowGrid = ({
  label,
  shows,
  favoriteActions,
  cardRef,
}: ShowGridProps) => (
  <ul className={styles.grid} aria-label={label}>
    {shows.map((show) => (
      <ShowCard
        key={show.id}
        ref={cardRef}
        show={show}
        favoriteActions={favoriteActions}
      />
    ))}
  </ul>
);
