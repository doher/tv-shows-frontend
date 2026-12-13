import { memo, type RefCallback, useMemo } from "react";

import type { Show } from "~/libs/http";

import { FavoriteButton } from "./FavoriteButton/FavoriteButton";
import { ShowCard } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  cardRef?: RefCallback<HTMLLIElement>;
  onToggleFavorite?: (show: Show) => void;
}

export const ShowGrid = memo(
  ({ label, shows, cardRef, onToggleFavorite }: ShowGridProps) => {
    const cards = useMemo(
      () =>
        shows.map((show) => (
          <li key={show.id} ref={cardRef} className={styles.item}>
            <ShowCard show={show} />
            {onToggleFavorite && (
              <FavoriteButton show={show} onToggle={onToggleFavorite} />
            )}
          </li>
        )),
      [shows, cardRef, onToggleFavorite],
    );

    return (
      <ul className={styles.grid} aria-label={label}>
        {cards}
      </ul>
    );
  },
);
