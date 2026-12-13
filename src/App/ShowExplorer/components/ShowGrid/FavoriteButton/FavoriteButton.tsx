import { memo } from "react";

import type { Show } from "~/libs/http";
import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoriteButton.module.css";

export interface FavoriteButtonProps {
  show: Show;
  onToggle: (show: Show) => void;
}

export const FavoriteButton = memo(
  ({ show, onToggle }: FavoriteButtonProps) => {
    const { pressed, handleToggle } = usePresenter(show, onToggle);

    return (
      <Button
        className={styles.button}
        aria-label={`Избранное: ${show.name}`}
        aria-pressed={pressed}
        onClick={handleToggle}
      >
        <StarIcon variant={pressed ? "filled" : "outlined"} />
      </Button>
    );
  },
);
