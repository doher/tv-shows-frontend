import { runInAction } from "mobx";
import { apiService } from "~/api";
import type { Show } from "~/api/types";
import { favoritesRequests } from "../../favorites/favoritesRequests";
import { favoritesStore } from "../../stores/favoritesStore";
import { refreshFavorites } from "../refreshFavorites";
import {
  applyFavoriteResponse,
  type FavoriteChangeResult,
} from "./applyFavoriteResponse";

interface PendingSave {
  request: Promise<void>;
  finish: (result: FavoriteChangeResult) => void;
}

const pendingSaves = new Map<number, PendingSave>();

const writeLatestFavorite = async (
  id: number,
  pending: PendingSave,
): Promise<void> => {
  if (pendingSaves.get(id) !== pending) {
    return;
  }

  const { changes, confirmed } = favoritesStore;
  const shouldFavorite = changes.get(id) !== null;
  const confirmedAtSend = confirmed.status === "ready" ? confirmed.shows : null;
  const update = await apiService.setFavorite(id, shouldFavorite);
  const shouldRefresh = favoritesRequests.pending || update === null;
  favoritesRequests.cancel();

  runInAction(() => {
    const result = applyFavoriteResponse({
      id,
      shouldFavorite,
      confirmedAtSend,
      update,
    });
    if (!favoritesStore.changes.has(id)) {
      pendingSaves.delete(id);
      pending.finish(result);
    }
  });

  if (shouldRefresh) {
    void refreshFavorites();
  }
};

export const saveFavorite = (
  id: number,
  selection: Show | null,
): Promise<FavoriteChangeResult> | null => {
  const changes = new Map(favoritesStore.changes);
  changes.set(id, selection);
  favoritesStore.setChanges(changes);

  const pending = pendingSaves.get(id);
  if (pending) {
    pending.request = pending.request.then(() =>
      writeLatestFavorite(id, pending),
    );

    return null;
  }

  return new Promise<FavoriteChangeResult>((finish) => {
    const first = { request: Promise.resolve(), finish };
    pendingSaves.set(id, first);
    first.request = writeLatestFavorite(id, first);
  });
};
