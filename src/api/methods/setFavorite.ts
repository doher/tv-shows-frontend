import type { ApiResponse, FavoriteUpdate } from "../types";
import { request } from "./request";

export const setFavorite = (
  id: number,
  shouldFavorite: boolean,
  token: string,
): Promise<ApiResponse<FavoriteUpdate>> => {
  const method = shouldFavorite ? "PUT" : "DELETE";

  return request(`/favorites/${id}`, { method }, token);
};
