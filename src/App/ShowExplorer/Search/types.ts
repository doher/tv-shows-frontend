import type { SearchOutcome, SearchRequest } from "~/libs/http";

export type CompletedSearch = {
  readonly request: SearchRequest;
  readonly token: string | undefined;
} & SearchOutcome;

export type SuccessfulSearch = Extract<CompletedSearch, { status: "success" }>;

export type SearchSelection = { genre: string | null } | { page: number };

export type PendingSearch = {
  readonly status: "pending";
  readonly request: SearchRequest;
  readonly previous: CompletedSearch | null;
};

export type SearchState =
  | { readonly status: "idle" }
  | PendingSearch
  | CompletedSearch;

export interface SearchModel {
  readonly getQuery: () => string;
  readonly isBusy: () => boolean;
  readonly getDisplayed: () => SearchOutcome | null;
  readonly getSelectHandler: () =>
    | ((selection: SearchSelection) => void)
    | undefined;
  readonly changeQuery: (value: string) => void;
  readonly retry: () => void;
}
