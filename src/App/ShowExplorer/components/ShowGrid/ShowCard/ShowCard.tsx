import { memo } from "react";

import type { Show } from "~/libs/http";

import { usePresenter } from "./logic/usePresenter";
import { ShowCardInfo } from "./ShowCardInfo/ShowCardInfo";
import { ShowCardPoster } from "./ShowCardPoster/ShowCardPoster";
import { ShowCardRating } from "./ShowCardRating/ShowCardRating";

import styles from "./ShowCard.module.css";

export type ShowCardVariant = "classic" | "poster";

interface ShowCardProps {
  show: Show;
  variant: ShowCardVariant;
}

export const ShowCard = memo(({ show, variant }: ShowCardProps) => {
  const { metadata } = usePresenter(show.premiered, show.genres);

  return (
    <a
      className={styles.card}
      data-variant={variant}
      href={show.url}
      target="_blank"
      rel="noreferrer"
    >
      <div className={styles.art}>
        <ShowCardPoster posterUrl={show.image?.medium} />
        <ShowCardRating value={show.rating.average} />
      </div>
      <ShowCardInfo name={show.name} metadata={metadata} variant={variant} />
    </a>
  );
});
