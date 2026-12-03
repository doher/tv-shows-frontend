import { memo } from "react";

import { usePresenter } from "./logic/usePresenter";

import styles from "./ShowCardPoster.module.css";

interface ShowCardPosterProps {
  posterUrl?: string;
}

export const ShowCardPoster = memo(({ posterUrl }: ShowCardPosterProps) => {
  const { poster, handlePosterError } = usePresenter(posterUrl);

  return poster ? (
    <img
      className={styles.poster}
      src={poster}
      alt=""
      onError={handlePosterError}
    />
  ) : (
    <span className={styles.sun} aria-hidden="true" />
  );
});
