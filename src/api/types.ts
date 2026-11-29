export type Show = {
  id: number;
  isFavorite: boolean;
  name: string;
  url: string;
  genres: string[];
  premiered: string | null;
  image: { medium: string } | null;
  rating: { average: number | null };
};

export type SearchRequest = {
  query: string;
  genre: string | null;
  page: number;
};

export type ResultRange = {
  first: number;
  last: number;
  total: number;
};

export type SearchPage = {
  shows: Show[];
  genres: string[];
  selectedGenre: string | null;
  page: number;
  pageCount: number;
  resultRange: ResultRange;
};

export type SearchErrorReason = "rateLimited" | "requestFailed";

export type SearchOutcome =
  | { status: "success"; results: SearchPage }
  | { status: "error"; errorReason: SearchErrorReason };

export type FavoriteUpdate = {
  shows: Show[];
  changed: boolean;
};
