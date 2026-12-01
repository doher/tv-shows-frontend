import { GenreChip } from "./GenreChip/GenreChip";

import styles from "./GenreFilters.module.css";

export interface GenreFiltersProps {
  genres: string[];
  selectedGenre: string | null;
  onSelectGenre?: (genre: string | null) => void;
}

export const GenreFilters = ({
  genres,
  selectedGenre,
  onSelectGenre,
}: GenreFiltersProps) => {
  if (genres.length === 0) {
    return null;
  }

  return (
    <fieldset className={styles.filters} aria-label="Жанры">
      <GenreChip
        genre={null}
        isSelected={selectedGenre === null}
        onSelect={onSelectGenre ? () => onSelectGenre(null) : undefined}
      />
      {genres.map((genre) => (
        <GenreChip
          key={genre}
          genre={genre}
          isSelected={genre === selectedGenre}
          onSelect={onSelectGenre ? () => onSelectGenre(genre) : undefined}
        />
      ))}
    </fieldset>
  );
};
