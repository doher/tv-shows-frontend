import { memo, type ReactElement, useMemo } from "react";

import type { SearchSelection } from "../../types";
import { GenreChip } from "./GenreChip/GenreChip";
import { usePresenter } from "./logic/usePresenter";

import styles from "./GenreFilters.module.css";

export interface GenreFiltersProps {
  select?: (selection: SearchSelection) => void;
  genres: readonly string[];
  selectedGenre: string | null;
}

export const GenreFilters = memo(
  ({
    select,
    genres,
    selectedGenre,
  }: GenreFiltersProps): ReactElement | null => {
    const { selectGenre } = usePresenter(select);
    const chips = useMemo(
      () =>
        genres.map((genre) => (
          <GenreChip
            key={genre}
            genre={genre}
            isSelected={genre === selectedGenre}
            onClick={selectGenre}
          />
        )),
      [genres, selectedGenre, selectGenre],
    );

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
        {chips}
      </fieldset>
    );
  },
);
