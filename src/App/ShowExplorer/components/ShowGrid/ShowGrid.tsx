import { memo, type RefCallback, useMemo } from "react";

import type { Show } from "~/libs/http";

import type { FavoriteControls } from "../../types";
import { FavoriteButton } from "./FavoriteButton/FavoriteButton";
import { usePresenter } from "./logic/usePresenter";
import { ShowCard } from "./ShowCard/ShowCard";

import styles from "./ShowGrid.module.css";

interface ShowGridProps {
  label: string;
  shows: readonly Show[];
  cardRef?: RefCallback<HTMLLIElement>;
  favoriteControls: FavoriteControls | null;
}

export const ShowGrid = memo(
  ({ label, shows, cardRef, favoriteControls }: ShowGridProps) => {
    const { variant } = usePresenter();

    const cards = useMemo(
      () =>
        shows.map((show) => (
          <li key={show.id} ref={cardRef} className={styles.item}>
            <ShowCard show={show} variant={variant} />
            {favoriteControls && (
              <FavoriteButton
                show={show}
                isFavorite={favoriteControls.isFavorite}
                onToggle={favoriteControls.onToggle}
              />
            )}
          </li>
        )),
      [shows, variant, cardRef, favoriteControls],
    );

    return (
      <ul className={styles.grid} aria-label={label}>
        {cards}
      </ul>
    );
  },
);
