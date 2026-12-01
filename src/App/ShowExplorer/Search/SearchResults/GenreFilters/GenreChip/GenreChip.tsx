import { Button } from "~/ui-kit/Button/Button";

import styles from "./GenreChip.module.css";

export interface GenreChipProps {
  genre: string | null;
  isSelected: boolean;
  onSelect?: () => void;
}

export const GenreChip = ({ genre, isSelected, onSelect }: GenreChipProps) => (
  <Button
    className={styles.chip}
    lang={genre === null ? undefined : "en"}
    aria-pressed={isSelected}
    aria-disabled={!onSelect || undefined}
    onClick={onSelect}
  >
    {genre ?? "Все жанры"}
  </Button>
);
