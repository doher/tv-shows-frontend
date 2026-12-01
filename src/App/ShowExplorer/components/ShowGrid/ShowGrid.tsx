import type { RefCallback } from "react";

import type { Show } from "~/api/types";

import type { FavoriteActions } from "../../types";
import { usePresenter } from "./logic/usePresenter";
import { ShowCard } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  favoriteActions?: FavoriteActions;
  cardRef?: RefCallback<HTMLLIElement>;
}

export const ShowGrid = ({
  label,
  shows,
  favoriteActions,
  cardRef,
}: ShowGridProps) => {
  const { cards } = usePresenter({ shows, favoriteActions });

  return (
    <ul className={styles.grid} aria-label={label}>
      {cards.map((card) => (
        <ShowCard key={card.show.id} {...card} ref={cardRef} />
      ))}
    </ul>
  );
};
