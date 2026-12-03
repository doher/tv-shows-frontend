import type { SearchOutcome, SearchRequest } from "~/api/types";

export type CompletedSearch = {
  readonly request: SearchRequest;
  readonly token: string | undefined;
} & SearchOutcome;

export type SuccessfulSearch = Extract<CompletedSearch, { status: "success" }>;

export type PendingSearch = {
  readonly status: "pending";
  readonly request: SearchRequest;
  readonly previous: CompletedSearch | null;
};

export type SearchState =
  | { readonly status: "idle" }
  | PendingSearch
  | CompletedSearch;
