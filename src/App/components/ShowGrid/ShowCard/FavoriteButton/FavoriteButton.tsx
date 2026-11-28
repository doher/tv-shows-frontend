import { Button } from "~/ui-kit/Button/Button";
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
    <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>
  </Button>
);
