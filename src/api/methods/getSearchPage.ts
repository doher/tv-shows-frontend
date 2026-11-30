import type { SearchOutcome, SearchPage, SearchRequest } from "../types";
import { request } from "./request";

const HTTP_TOO_MANY_REQUESTS = 429;

export const getSearchPage = async (
  { query, genre, page }: SearchRequest,
  signal: AbortSignal,
  token?: string,
): Promise<SearchOutcome> => {
  const params = new URLSearchParams({ q: query, page: String(page) });

  if (genre !== null) {
    params.set("genre", genre);
  }

  const response = await request<SearchPage>(
    `/shows?${params}`,
    { signal },
    token,
  );

  if (response.ok) {
    return { status: "success", results: response.data };
  }

  const errorReason =
    response.status === HTTP_TOO_MANY_REQUESTS
      ? "rateLimited"
      : "requestFailed";

  return { status: "error", errorReason };
};
