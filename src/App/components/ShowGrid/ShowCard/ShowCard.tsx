import type { Ref } from "react";
import type { FavoriteActions } from "~/App/types/favorites";
import type { Show } from "~/App/types/show";
import { FavoriteButton } from "./FavoriteButton/FavoriteButton";
import { usePresenter } from "./logic/usePresenter";
import styles from "./ShowCard.module.css";
import { ShowCardInfo } from "./ShowCardInfo/ShowCardInfo";
import { ShowCardPoster } from "./ShowCardPoster/ShowCardPoster";
import { ShowCardRating } from "./ShowCardRating/ShowCardRating";

export interface ShowCardProps {
  ref?: Ref<HTMLLIElement>;
  show: Show;
  favoriteActions: FavoriteActions;
}

export const ShowCard = ({ ref, show, favoriteActions }: ShowCardProps) => {
  const { metadata, isFavorite, toggleFavorite } = usePresenter(
    show,
    favoriteActions,
  );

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
      <FavoriteButton
        name={show.name}
        isFavorite={isFavorite}
        onToggle={toggleFavorite}
      />
    </li>
  );
};
