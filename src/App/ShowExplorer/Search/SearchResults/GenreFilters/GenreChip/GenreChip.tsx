import { type MouseEventHandler, memo, type ReactElement } from "react";

import { Button } from "~/ui-kit/Button/Button";

import styles from "./GenreChip.module.css";

export interface GenreChipProps {
  genre: string | null;
  isSelected: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export const GenreChip = memo(
  ({ genre, isSelected, onClick }: GenreChipProps): ReactElement => (
    <Button
      className={styles.chip}
      value={genre ?? undefined}
      lang={genre === null ? undefined : "en"}
      aria-pressed={isSelected}
      aria-disabled={!onClick || undefined}
      onClick={onClick}
    >
      {genre ?? "Все жанры"}
    </Button>
  ),
);
