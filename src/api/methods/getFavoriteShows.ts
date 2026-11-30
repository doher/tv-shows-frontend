import type { ApiResponse, FavoriteList } from "../types";
import { request } from "./request";

export const getFavoriteShows = (
  signal: AbortSignal,
  token: string,
): Promise<ApiResponse<FavoriteList>> =>
  request("/favorites", { signal }, token);
