import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import styles from "./FavoriteButton.module.css";

export interface FavoriteButtonProps {
  name: string;
  isFavorite: boolean;
  onToggle: () => void;
}

export const FavoriteButton = ({
  name,
  isFavorite,
  onToggle,
}: FavoriteButtonProps) => (
  <Button
    className={styles.button}
    aria-label={`Избранное: ${name}`}
    aria-pressed={isFavorite}
    onClick={onToggle}
  >
    <StarIcon variant={isFavorite ? "filled" : "outlined"} />
  </Button>
);
