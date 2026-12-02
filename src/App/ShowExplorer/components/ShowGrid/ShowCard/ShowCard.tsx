import { observer } from "mobx-react-lite";
import type { Ref } from "react";

import type { Show } from "~/api/types";

import { FavoriteButton } from "./FavoriteButton/FavoriteButton";
import { usePresenter } from "./logic/usePresenter";
import { ShowCardInfo } from "./ShowCardInfo/ShowCardInfo";
import { ShowCardPoster } from "./ShowCardPoster/ShowCardPoster";
import { ShowCardRating } from "./ShowCardRating/ShowCardRating";

import styles from "./ShowCard.module.css";

export interface ShowCardProps {
  ref?: Ref<HTMLLIElement>;
  show: Show;
  isFavorite?: (show: Show) => boolean;
  onToggle?: (show: Show) => void;
}

export const ShowCard = observer(function ShowCard({
  ref,
  show,
  isFavorite,
  onToggle,
}: ShowCardProps) {
  const { metadata, favoriteStatus, handleToggle } = usePresenter({
    show,
    isFavorite,
    onToggle,
  });

  return (
    <li className={styles.root} ref={ref}>
      <a
        className={styles.card}
        href={show.url}
        target="_blank"
        rel="noreferrer"
      >
        <div className={styles.art}>
          <ShowCardPoster posterUrl={show.image?.medium} />
          <ShowCardRating value={show.rating.average} />
        </div>
        <ShowCardInfo name={show.name} metadata={metadata} />
      </a>
      {favoriteStatus !== undefined && (
        <FavoriteButton
          name={show.name}
          isFavorite={favoriteStatus}
          onToggle={handleToggle}
        />
      )}
    </li>
  );
});
