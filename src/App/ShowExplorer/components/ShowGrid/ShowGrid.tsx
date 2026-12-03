import { memo, type ReactNode, type RefCallback, useMemo } from "react";

import type { Show } from "~/api/types";

import { ShowCard } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  cardRef?: RefCallback<HTMLLIElement>;
  renderAction?: (show: Show) => ReactNode;
}

export const ShowGrid = memo(
  ({ label, shows, cardRef, renderAction }: ShowGridProps) => {
    const cards = useMemo(
      () =>
        shows.map((show) => (
          <li key={show.id} ref={cardRef} className={styles.item}>
            <ShowCard show={show} />
            {renderAction?.(show)}
          </li>
        )),
      [shows, cardRef, renderAction],
    );

    return (
      <ul className={styles.grid} aria-label={label}>
        {cards}
      </ul>
    );
  },
);
