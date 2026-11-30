import type { SearchOutcome, SearchRequest } from "~/api/types";

export type CompletedSearch = {
  request: SearchRequest;
  token: string | undefined;
} & SearchOutcome;

export type SuccessfulSearch = Extract<CompletedSearch, { status: "success" }>;

export type PendingSearch = {
  status: "pending";
  request: SearchRequest;
  previous: CompletedSearch | null;
};

export type SearchState = { status: "idle" } | PendingSearch | CompletedSearch;
