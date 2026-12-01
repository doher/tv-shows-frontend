import type { Ref } from "react";

import type { Show } from "~/api/types";

import {
  FavoriteButton,
  type FavoriteButtonProps,
} from "./FavoriteButton/FavoriteButton";
import { usePresenter } from "./logic/usePresenter";
import { ShowCardInfo } from "./ShowCardInfo/ShowCardInfo";
import { ShowCardPoster } from "./ShowCardPoster/ShowCardPoster";
import { ShowCardRating } from "./ShowCardRating/ShowCardRating";

import styles from "./ShowCard.module.css";

export interface ShowCardProps {
  ref?: Ref<HTMLLIElement>;
  show: Show;
  favorite: Omit<FavoriteButtonProps, "name"> | null;
}

export const ShowCard = ({ ref, show, favorite }: ShowCardProps) => {
  const { metadata } = usePresenter(show);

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
      {favorite && <FavoriteButton name={show.name} {...favorite} />}
    </li>
  );
};
