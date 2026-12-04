import { observer } from "mobx-react-lite";
import { type ReactNode, type RefCallback, useMemo } from "react";

import type { Show } from "~/libs/http";

import { ShowCard, type ShowCardVariant } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

export interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  getCardVariant: () => ShowCardVariant;
  cardRef?: RefCallback<HTMLLIElement>;
  renderAction?: (show: Show) => ReactNode;
}

export const ShowGrid = observer(
  ({ label, shows, getCardVariant, cardRef, renderAction }: ShowGridProps) => {
    const variant = getCardVariant();
    const cards = useMemo(
      () =>
        shows.map((show) => (
          <li key={show.id} ref={cardRef} className={styles.item}>
            <ShowCard show={show} variant={variant} />
            {renderAction?.(show)}
          </li>
        )),
      [shows, variant, cardRef, renderAction],
    );

    return (
      <ul className={styles.grid} aria-label={label}>
        {cards}
      </ul>
    );
  },
);
