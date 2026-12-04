import { requestJson } from "../../core/requestJson";
import type { ApiResponse } from "../../core/response";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import type { FavoriteUpdate } from "../types";

export const setFavorite = (
  id: number,
  shouldFavorite: boolean,
  token: string,
): Promise<ApiResponse<FavoriteUpdate>> => {
  const method = shouldFavorite ? "PUT" : "DELETE";

  return requestJson(`${apiBaseUrl}/favorites/${id}`, {
    method,
    headers: createAuthorizationHeaders(token),
  });
};
