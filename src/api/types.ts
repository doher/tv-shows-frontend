export const HTTP_UNAUTHORIZED = 401;

export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; status?: number };

export type Session = {
  email: string;
  token: string;
};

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

export interface FavoriteList {
  shows: Show[];
}

export interface FavoriteUpdate extends FavoriteList {
  changed: boolean;
}
