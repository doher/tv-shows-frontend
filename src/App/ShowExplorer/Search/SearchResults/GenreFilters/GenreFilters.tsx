import { memo, type ReactElement } from "react";

import { GenreChip } from "./GenreChip/GenreChip";
import { usePresenter } from "./logic/usePresenter";

import styles from "./GenreFilters.module.css";

export interface GenreFiltersProps {
  genres: readonly string[];
  selectedGenre: string | null;
  onSelectGenre?: (genre: string | null) => void;
}

export const GenreFilters = memo(
  ({
    genres,
    selectedGenre,
    onSelectGenre,
  }: GenreFiltersProps): ReactElement | null => {
    const { selectGenre } = usePresenter(onSelectGenre);

    if (genres.length === 0) {
      return null;
    }

    return (
      <fieldset className={styles.filters} aria-label="Жанры">
        <GenreChip
          genre={null}
          isSelected={selectedGenre === null}
          onClick={selectGenre}
        />
        {genres.map((genre) => (
          <GenreChip
            key={genre}
            genre={genre}
            isSelected={genre === selectedGenre}
            onClick={selectGenre}
          />
        ))}
      </fieldset>
    );
  },
);
