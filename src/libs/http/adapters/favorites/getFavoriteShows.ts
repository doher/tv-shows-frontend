import { requestJson } from "../../core/requestJson";
import type { ApiResponse } from "../../core/response";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import type { FavoriteList } from "../types";

export const getFavoriteShows = (
  signal: AbortSignal,
  token: string,
): Promise<ApiResponse<FavoriteList>> =>
  requestJson(`${apiBaseUrl}/favorites`, {
    headers: createAuthorizationHeaders(token),
    signal,
  });
