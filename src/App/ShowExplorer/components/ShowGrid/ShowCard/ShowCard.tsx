import { memo } from "react";

import type { FeatureFlags } from "~/libs/featureFlags";
import type { Show } from "~/libs/http";

import { usePresenter } from "./logic/usePresenter";
import { ShowCardInfo } from "./ShowCardInfo/ShowCardInfo";
import { ShowCardPoster } from "./ShowCardPoster/ShowCardPoster";
import { ShowCardRating } from "./ShowCardRating/ShowCardRating";

import styles from "./ShowCard.module.css";

export type ShowCardVariant = FeatureFlags["cardVariant"];

interface ShowCardProps {
  show: Show;
}

export const ShowCard = memo(({ show }: ShowCardProps) => {
  const { metadata, variant } = usePresenter(show.premiered, show.genres);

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
