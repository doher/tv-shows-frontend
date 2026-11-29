import { runInAction } from "mobx";
import { apiService } from "~/api";
import { favoritesRequests } from "../../favoritesRequests";
import { favoritesStore } from "../../stores/favoritesStore";
import { refreshFavorites } from "../refreshFavorites";
import {
  applyFavoriteResponse,
  type FavoriteChangeResult,
} from "./applyFavoriteResponse";

export const writeLatestFavorite = async (
  id: number,
): Promise<FavoriteChangeResult> => {
  const { changes, confirmed } = favoritesStore;
  const shouldFavorite = changes.get(id) !== null;
  const confirmedAtSend = confirmed.status === "ready" ? confirmed.shows : null;
  const update = await apiService.setFavorite(id, shouldFavorite);
  const shouldRefresh = favoritesRequests.pending || update === null;
  favoritesRequests.cancel();

  const result = runInAction(() =>
    applyFavoriteResponse({ id, shouldFavorite, confirmedAtSend, update }),
  );

  if (shouldRefresh) {
    void refreshFavorites();
  }

  if (result === "superseded") {
    return writeLatestFavorite(id);
  }

  return result;
};
