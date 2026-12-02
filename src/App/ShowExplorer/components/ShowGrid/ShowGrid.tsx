import { memo, type RefCallback } from "react";

import type { Show } from "~/api/types";

import { ShowCard, type ShowCardProps } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  isFavorite?: ShowCardProps["isFavorite"];
  onToggle?: ShowCardProps["onToggle"];
  cardRef?: RefCallback<HTMLLIElement>;
}

export const ShowGrid = memo(function ShowGrid({
  label,
  shows,
  isFavorite,
  onToggle,
  cardRef,
}: ShowGridProps) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {shows.map((show) => (
        <ShowCard
          key={show.id}
          ref={cardRef}
          show={show}
          isFavorite={isFavorite}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
});
