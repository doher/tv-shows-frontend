import { observer } from "mobx-react-lite";

import type { Show } from "~/libs/http";
import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import type { FavoriteControls } from "../../types";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoriteButton.module.css";

interface FavoriteButtonProps extends FavoriteControls {
  show: Show;
}

export const FavoriteButton = observer(
  ({ show, isFavorite, onToggle }: FavoriteButtonProps) => {
    const { pressed, handleToggle } = usePresenter(show, isFavorite, onToggle);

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
