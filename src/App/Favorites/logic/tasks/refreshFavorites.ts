import { action, runInAction } from "mobx";
import { apiService } from "~/api";
import type { FavoriteState } from "../../types";
import { favoritesRequests } from "../favoritesRequests";
import { favoritesStore } from "../stores/favoritesStore";

export const refreshFavorites = action(async (): Promise<void> => {
  if (favoritesRequests.pending) {
    return;
  }

  const signal = favoritesRequests.start();
  if (favoritesStore.confirmed.status === "error") {
    favoritesStore.setConfirmed({ status: "loading" });
  }

  const shows = await apiService.getFavoriteShows(signal);
  if (!favoritesRequests.finish(signal)) {
    return;
  }

  runInAction(() => {
    if (shows !== null) {
      favoritesStore.setConfirmed({ status: "ready", shows });

      return;
    }

    const { confirmed } = favoritesStore;
    const stateAfterRefreshFailure: FavoriteState =
      confirmed.status === "ready"
        ? { ...confirmed, refreshFailed: true }
        : { status: "error" };
    favoritesStore.setConfirmed(stateAfterRefreshFailure);
  });
});
