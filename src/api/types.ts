export const HTTP_UNAUTHORIZED = 401;

export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; status?: number };

export type Session = {
  readonly email: string;
  readonly token: string;
};

export type Show = {
  readonly id: number;
  readonly isFavorite: boolean;
  readonly name: string;
  readonly url: string;
  readonly genres: readonly string[];
  readonly premiered: string | null;
  readonly image: { readonly medium: string } | null;
  readonly rating: { readonly average: number | null };
};

export type SearchRequest = {
  readonly query: string;
  readonly genre: string | null;
  readonly page: number;
};

export type ResultRange = {
  readonly first: number;
  readonly last: number;
  readonly total: number;
};

export type SearchPage = {
  readonly shows: readonly Show[];
  readonly genres: readonly string[];
  readonly selectedGenre: string | null;
  readonly page: number;
  readonly pageCount: number;
  readonly resultRange: ResultRange;
};

export type SearchErrorReason = "rateLimited" | "requestFailed";

export type SearchOutcome =
  | { readonly status: "success"; readonly results: SearchPage }
  | { readonly status: "error"; readonly errorReason: SearchErrorReason };

export interface FavoriteList {
  readonly shows: readonly Show[];
}

export interface FavoriteUpdate extends FavoriteList {
  changed: boolean;
}
