import type { Show } from "../types";
import { request } from "./request";

export const getFavoriteShows = async (
  signal: AbortSignal,
): Promise<Show[] | null> => {
  const response = await request<{ shows: Show[] }>("/favorites", { signal });

  return response.ok ? response.data.shows : null;
};
