const PREMIERE_YEAR_LENGTH = 4;
const MAX_VISIBLE_GENRES = 2;

interface ShowMetadataInput {
  premiered: string | null;
  genres: readonly string[];
}

export const formatShowMetadata = ({
  premiered,
  genres,
}: ShowMetadataInput): string => {
  const year = premiered?.slice(0, PREMIERE_YEAR_LENGTH);
  const visibleGenres = genres.slice(0, MAX_VISIBLE_GENRES).join(" / ");

  return [year, visibleGenres].filter(Boolean).join(" · ");
};
