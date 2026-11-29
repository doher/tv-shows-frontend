import type { FavoriteUpdate } from "../types";
import { request } from "./request";

export const setFavorite = async (
  id: number,
  shouldFavorite: boolean,
): Promise<FavoriteUpdate | null> => {
  const method = shouldFavorite ? "PUT" : "DELETE";
  const response = await request<FavoriteUpdate>(`/favorites/${id}`, {
    method,
  });

  return response.ok ? response.data : null;
};
