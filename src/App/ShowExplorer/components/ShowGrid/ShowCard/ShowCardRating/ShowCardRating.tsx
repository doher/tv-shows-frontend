import { memo } from "react";

import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import styles from "./ShowCardRating.module.css";

const RATING_DECIMAL_PLACES = 1;

interface ShowCardRatingProps {
  value: number | null;
}

export const ShowCardRating = memo(({ value }: ShowCardRatingProps) => {
  if (value === null) {
    return null;
  }

  const rating = value.toFixed(RATING_DECIMAL_PLACES);

  return (
    <span className={styles.rating}>
      <StarIcon variant="filled-amber" />
      <span className={styles.visuallyHidden}>Рейтинг </span>
      {rating}
      <span className={styles.visuallyHidden}> из 10</span>
    </span>
  );
});
